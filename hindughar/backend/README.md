# HinduGhar Go backend

The first server slice serves the Phase 4 public event and temple detail contracts from the Phase 3 PostgreSQL schema. The mobile and web clients still use their existing mock transport.

## Run locally

Use Go 1.25 or later and PostgreSQL with the `btree_gist` extension available. From the HinduGhar root, point `DATABASE_URL` at a new local database and apply migrations as the database owner.

```sh
export DATABASE_URL='postgresql://localhost/hindughar_dev'
for migration in research/phase-3/migrations/*.sql; do
  psql -X -v ON_ERROR_STOP=1 "$DATABASE_URL" -f "$migration" || break
done
cd backend
go run ./cmd/api
```

The API listens on `127.0.0.1:8080` by default. Set `HTTP_ADDR` to override it. The server requires a database URL. Readiness checks access to the public event schema.

| Route | Response |
|---|---|
| GET /healthz | Process status |
| GET /readyz | Database and schema readiness |
| GET /api/v1/public/events/{publicId} | Current published revision with the previous start when available. Cancellation remains visible without an active start. |
| GET /api/v1/public/temples/{templeId} | Public directory detail with verification based on a current approved claim |

Records must already exist in PostgreSQL. An empty database returns 404 for detail routes. This slice exposes a dated timings summary when the stored JSON is a string. Structured timings need a shared format before publication.

## Verify

```sh
go test ./...
go vet ./...
```

To run the PostgreSQL integration test, create a fresh disposable database, apply all three migrations, then run `HG_TEST_DATABASE_URL=<dsn> go test -count=1 ./...`. The test writes fixed fictional records to that database. Use a new database for each run.

The app starts with at most 12 database connections and a three-second request deadline. Public reads send `Cache-Control: no-store` so clients can fetch the current status. The first queries use parameterized pgx SQL. Before rollout, define a least-privilege read role, wire production TLS and test capacity under representative load.
