// Only public paths are fetched. Never forward user cookies, query strings or headers.
export async function readGuide(request: Request): Promise<Response> {
  const path = new URL(request.url).pathname;
  if (
    !/^\/(?:(?:(?:hi|mr)\/)?(?:blog(?:\/(?:[a-z0-9-]{1,80}|page\/[1-9]\d{0,4}))?\/?|blog-feed\.xml)|blog-sitemap\.xml)$/.test(
      path,
    )
  )
    return new Response("Not found", { status: 404 });
  try {
    const result = await fetch(
      "https://admin.namobudh.com/read/hindughar" + path,
      {
        signal: AbortSignal.timeout(10000),
        redirect: "error",
        cache: "no-store",
      },
    );
    if (result.status === 404)
      return new Response("Page not found", {
        status: 404,
        headers: { "Cache-Control": "no-store" },
      });
    const mime = path.endsWith(".xml") ? "application/xml" : "text/html";
    if (!result.ok || !result.headers.get("Content-Type")?.startsWith(mime))
      throw Error("Reader offline");
    const body = await result.text();
    if (
      mime === "text/html" &&
      !body.includes('rel="canonical" href="https://hindughar.com/')
    )
      throw Error("Incorrect publication");
    if (mime === "application/xml" && !body.startsWith("<?xml"))
      throw Error("Invalid XML");
    return new Response(body, {
      headers: {
        "Content-Type": mime + "; charset=utf-8",
        "Cache-Control": "public, max-age=0, s-maxage=60",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      },
    });
  } catch {
    return new Response(
      "Guides temporarily unavailable. Please retry shortly.",
      {
        status: 503,
        headers: { "Cache-Control": "no-store", "Retry-After": "60" },
      },
    );
  }
}

export default {
  async fetch(request: Request) {
    const url = new URL(request.url);
    const route = url.searchParams.get("route") ?? "";
    if (
      !/^[a-z0-9./-]+$/.test(route) ||
      route.includes("..") ||
      route.startsWith("/")
    )
      return new Response(null, { status: 404 });
    return readGuide(new Request("https://hindughar.com/" + route));
  },
};
