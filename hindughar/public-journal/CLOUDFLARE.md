# HinduGhar Worker

Run inside hindughar/public-journal using Node 24 and npm ci. Set MIXPANEL_PROJECT_TOKEN to the HinduGhar public browser token. Do not commit generated HTML containing the deployment value.

    npm test
    test -n "$MIXPANEL_PROJECT_TOKEN" && npm run build && npx --yes wrangler@4.177.0 deploy -c wrangler.jsonc --var "MIXPANEL_PROJECT_TOKEN:$MIXPANEL_PROJECT_TOKEN"
    node verify-cloudflare.mjs

Static pages and assets bypass JS. Guides use the public Studio reader with a 60 second edge cache. The preview is noindex and rejects signup writes. Keep hindughar-journal.vercel.app available for /api/launch/ because Firestore trusts Vercel OIDC. Proxied submissions may share the upstream IP throttle. Verify a consented submission after cutover. Before retiring this endpoint, replace its identity with a restricted backend identity and enforce per-client limits at Cloudflare.

## DNS handover

Export the full current zone and compare all records, including MX, TXT, CAA and service subdomains. Verify DNSSEC state. Preserve the existing origin while changing delegation. Check HTTPS and certificate readiness before attaching the apex Worker custom domain. Ensure www redirects to the apex with path and query preserved. Verify feeds, deep links, admin and API. Keep the Vercel project and domain aliases active for rollback. To revert, detach the Worker domain and restore the original DNS records from the backup.
