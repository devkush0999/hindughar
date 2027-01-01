import { publicPage } from "./public-cache.ts";
import { readGuide } from "./api/guide.ts";

async function launch(req: Request) {
  if (req.method !== "POST") return new Response(null, { status: 405 });
  if (
    new URL(req.url).hostname !== "hindughar.com" ||
    req.headers.get("origin") !== "https://hindughar.com" ||
    req.headers.get("content-type") !== "application/json"
  )
    return new Response(null, { status: 403 });
  if (Number(req.headers.get("content-length")) > 16384)
    return new Response(null, { status: 413 });
  // Keep Google's Vercel OIDC trust boundary. Never forward cookies or credentials.
  const reply = await fetch(
    "https://hindughar-journal.vercel.app/api/launch/",
    {
      method: "POST",
      headers: {
        Origin: "https://hindughar.com",
        "Content-Type": "application/json",
      },
      body: req.body,
      redirect: "error",
      signal: AbortSignal.timeout(20000),
    },
  );
  return new Response(reply.body, {
    status: reply.status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(
    req: Request,
    _env: unknown,
    ctx: { waitUntil(task: Promise<unknown>): void },
  ) {
    const url = new URL(req.url);
    if (/^\/api\/launch\/?$/.test(url.pathname)) return launch(req);
    if (!["GET", "HEAD"].includes(req.method))
      return new Response(null, { status: 405 });
    if (
      /^\/(?:hi\/|mr\/)?blog(?:\/[a-z0-9-]+|\/page\/\d+)?$/.test(url.pathname)
    ) {
      url.pathname += "/";
      return Response.redirect(url.href, 308);
    }
    return publicPage(req, ctx, () => readGuide(req), "hindughar.com");
  },
};
