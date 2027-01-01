export interface Limit {
  limit(input: { key: string }): Promise<{ success: boolean }>;
}
export function limited(seconds: number, area: string) {
  console.warn({ event: "security", reason: "rate_limit", area });
  return new Response("Please try again later.", {
    status: 429,
    headers: { "Retry-After": String(seconds), "Cache-Control": "no-store" },
  });
}
const headers = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Strict-Transport-Security": "max-age=31536000",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Content-Security-Policy":
    "default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; img-src 'self' data: https:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' https://static.cloudflareinsights.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; connect-src 'self' https://api.mixpanel.com https://cloudflareinsights.com https://challenges.cloudflare.com;",
};
export function secure(response: Response) {
  const out = new Response(response.body, response);
  for (const [name, value] of Object.entries(headers))
    if (!out.headers.has(name)) out.headers.set(name, value);
  return out;
}
export async function pageLimit(req: Request, limit: Limit) {
  const ip = req.headers.get("CF-Connecting-IP");
  const verified =
    (req as Request & { cf?: { botManagement?: { verifiedBot?: boolean } } }).cf
      ?.botManagement?.verifiedBot === true;
  if (ip && !verified && !(await limit.limit({ key: ip })).success)
    return limited(60, "public");
}
// Only public, query-independent GET responses. Skip errors, cookies and writes.
export async function publicPage(
  request: Request,
  context: { waitUntil(task: Promise<unknown>): void },
  render: () => Promise<Response>,
  domain: string,
) {
  const url = new URL(request.url);
  const preview = url.hostname !== domain && url.hostname !== "www." + domain;
  url.search = "";
  const cache = (caches as CacheStorage & { default: Cache }).default;
  const key = new Request(url.href);
  const hit = await cache.match(key);
  const response = hit ?? (await render());
  const out = new Response(
    request.method === "HEAD" ? null : response.body,
    response,
  );
  if (preview) out.headers.set("X-Robots-Tag", "noindex, nofollow");
  if (
    !hit &&
    request.method === "GET" &&
    out.status === 200 &&
    !out.headers.has("Set-Cookie") &&
    /s-maxage=60\b/.test(out.headers.get("Cache-Control") ?? "")
  ) {
    context.waitUntil(
      cache
        .put(key, out.clone())
        .catch(() => console.warn("Edge cache unavailable")),
    );
  }
  return out;
}
