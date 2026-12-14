# Oracle deployment

The API runs as its own systemd service on Ubuntu ARM64. PostgreSQL and the API bind to loopback. Caddy handles public HTTPS after the API domain points at the VM.

## Build and verify

Run the Backend workflow on GitHub. Download and extract the ARM64 artifact for the commit you want to deploy. It contains the API executable, the three SQL migrations, and the systemd and Caddy configuration.

## Prepare Ubuntu

Install PostgreSQL and Caddy. Create the unprivileged OS user and the install paths.

```sh
sudo apt-get update
sudo apt-get install -y postgresql postgresql-contrib caddy
sudo useradd --system --user-group --no-create-home --shell /usr/sbin/nologin hindughar
sudo install -d -m 0755 /opt/hindughar/bin
sudo install -d -m 0700 /etc/hindughar
```

Create a dedicated database. Run the three migrations in order as a database administrator on the new database. Give the runtime role only the schema and read access the directory queries require.

```sh
sudo -u postgres createdb hindughar
sudo -u postgres createuser --pwprompt hindughar_api
for migration in migrations/*.sql; do
  sudo -u postgres psql -X -v ON_ERROR_STOP=1 -d hindughar < "$migration" || exit 1
done
sudo -u postgres psql -X -v ON_ERROR_STOP=1 -d hindughar <<'SQL'
REVOKE CONNECT ON DATABASE hindughar FROM PUBLIC;
GRANT CONNECT ON DATABASE hindughar TO hindughar_api;
GRANT USAGE ON SCHEMA hg TO hindughar_api;
GRANT SELECT ON hg.public_events TO hindughar_api;
GRANT SELECT (id, public_id) ON hg.occurrences TO hindughar_api;
GRANT SELECT (occurrence_id, version, starts_at) ON hg.revisions TO hindughar_api;
GRANT SELECT (id, name, district_id, locality_id, landmark, checked_at, timings, status) ON hg.temples TO hindughar_api;
GRANT SELECT (temple_id, status, recheck_at) ON hg.claims TO hindughar_api;
SQL
```

Create `/etc/hindughar/api.env` with root ownership and mode 0600. Set `DATABASE_URL` to the loopback PostgreSQL connection string for the runtime role. URL-encode password characters as needed. Set `HTTP_ADDR=127.0.0.1:8080`.

```sh
sudo install -m 0755 api /opt/hindughar/bin/api
sudo install -m 0644 hindughar-api.service /etc/systemd/system/hindughar-api.service
sudo systemctl daemon-reload
sudo systemctl enable --now hindughar-api
curl -fsS http://127.0.0.1:8080/readyz
```

Point `api.hindughar.com` at the VM public IP. Allow TCP 80 and 443 in OCI and the host firewall. Restrict SSH ingress to the operator network. Add the supplied Caddy site block to the existing Caddy configuration, then validate and reload Caddy. Verify with `curl -fsS https://api.hindughar.com/readyz`. PostgreSQL port 5432 and Go port 8080 are used locally on the VM.

Before replacing a release, keep the previous executable and a verified database backup. Apply new schema migrations according to the release plan. If a binary-only release fails readiness, restore the previous executable and restart the service.

## Existing Mumbai A1 instance

HinduGhar runs as `hindughar-api.service` beside the existing services. Its dedicated database is `hindughar` and its runtime role is `hindughar_api`. The API listens on 127.0.0.1:18084 on this host. Check it over authenticated SSH with `curl -fsS http://127.0.0.1:18084/readyz`.

The host already serves HTTPS through Nginx. For the public API, create the `api.hindughar.com` A record at the domain's DNS provider, then add a dedicated Nginx virtual host proxying to 127.0.0.1:18084. Validate with `nginx -t`, reload Nginx and provision a TLS certificate for the new hostname with Certbot. Use the existing Nginx listener on ports 80 and 443.
