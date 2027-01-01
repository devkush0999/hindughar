import { publicPage, pageLimit, secure, type Limit } from "./public-cache.ts";
import { readGuide } from "./api/guide.ts";

import launch, { type SignupBindings } from "./launch.ts";
export default {
  async fetch(
    req: Request,
    env: SignupBindings & { PAGE_LIMIT: Limit },
    ctx: { waitUntil(task: Promise<unknown>): void },
  ) {
    const url = new URL(req.url);
    if (/^\/api\/launch\/?$/.test(url.pathname))
      return secure(await launch.fetch(req, env));
    if (!["GET", "HEAD"].includes(req.method))
      return secure(new Response(null, { status: 405 }));
    const denied = await pageLimit(req, env.PAGE_LIMIT);
    if (denied) return secure(denied);
    if (
      /^\/(?:hi\/|mr\/)?blog(?:\/[a-z0-9-]+|\/page\/\d+)?$/.test(url.pathname)
    ) {
      url.pathname += "/";
      return secure(Response.redirect(url.href, 308));
    }
    return secure(
      await publicPage(req, ctx, () => readGuide(req), "hindughar.com"),
    );
  },
};
