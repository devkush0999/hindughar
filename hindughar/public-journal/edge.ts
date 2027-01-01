import { publicPage } from "./public-cache.ts";
import { readGuide } from "./api/guide.ts";

import launch, { type SignupBindings } from "./launch.ts";
export default {
  async fetch(
    req: Request,
    env: SignupBindings,
    ctx: { waitUntil(task: Promise<unknown>): void },
  ) {
    const url = new URL(req.url);
    if (/^\/api\/launch\/?$/.test(url.pathname)) return launch.fetch(req, env);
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
