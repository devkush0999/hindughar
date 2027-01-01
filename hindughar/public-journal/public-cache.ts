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
