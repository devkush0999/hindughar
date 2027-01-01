# HinduGhar Worker

Run inside hindughar/public-journal using Node 24 and npm ci. Set MIXPANEL_PROJECT_TOKEN to the HinduGhar public browser token. Do not commit generated HTML containing the deployment value.

    npm test
    test -n "$MIXPANEL_PROJECT_TOKEN" && npm run build && npx --yes wrangler@4.177.0 deploy -c wrangler.jsonc --var "MIXPANEL_PROJECT_TOKEN:$MIXPANEL_PROJECT_TOKEN"
    node verify-cloudflare.mjs

Static pages and assets bypass JS. Guides use the public Studio reader with a 60 second edge cache. The preview is noindex and rejects signup writes. SIGNUP_DB uses a Cloudflare federated credential with a Google identity pool limited to the deployed hindughar-web ID. Its launchSignup role grants only datastore.entities.create. Keep the identity binding when updating this Worker. Recreating the Worker requires updating its ID in Google IAM. The in-memory rate limit is per isolate. Public signup and temple suggestions use the same validation path.

## Live handover on 1 January 2027

Cloudflare Free now serves DNS through alex.ns.cloudflare.com and saanvi.ns.cloudflare.com. Only the apex and www are proxied. The https://hindughar.com/* route uses the hindughar-web Worker. The http://hindughar.com/* and www.hindughar.com/* routes use the nb-hg-canonical Worker in the namobudh-website repository. Its 308 redirects preserve paths and queries. Leave all other DNS records unproxied.

The current Vercel origin records and domain aliases are retained for rollback. To roll back the website, switch only the apex and www records to DNS-only and verify Vercel HTTPS. Keep the Workers deployed while caches drain. Do not change delegation for a web-only rollback.

After deploying, run python3 deploy/canonical/verify.py hindughar.com from the namobudh-website branch. Both authoritative nameservers and public resolvers 1.1.1.1 and 8.8.8.8 returned the Cloudflare addresses at cutover. Verify API health independently. Push website changes to main for automatic deployment. The commands above are a manual fallback.

## Operations

The Cloudflare website workflow uses a Worker-specific CLOUDFLARE_API_TOKEN secret and a public MIXPANEL_PROJECT_TOKEN variable. Neither DNS nor Worker routes are managed by this workflow. Use Workers & Pages → the site Worker → Metrics for request counts, errors and CPU distributions. Use Logs for exceptions or 5xx responses. Query strings are redacted. Avoid logging request bodies. Cloudflare Web Analytics is injected on the proxied domains. Workers request counts exclude static requests served without an invocation.
