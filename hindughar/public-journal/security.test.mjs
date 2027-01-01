import assert from "node:assert/strict";
import test from "node:test";
import { pageLimit, secure } from "./public-cache.ts";
test("public reads use edge limits, user-agent cannot grant bypass", async () => {
  const req = new Request("https://example.org/blog/", {
    headers: { "cf-connecting-ip": "192.0.2.1", "User-Agent": "Googlebot" },
  });
  const limit = { limit: async () => ({ success: false }) };
  const denied = await pageLimit(req, limit);
  assert.equal(denied.status, 429);
  assert.equal(denied.headers.get("Retry-After"), "60");
  Object.assign(req, { cf: { botManagement: { verifiedBot: true } } });
  assert.equal(await pageLimit(req, limit), undefined);
});
test("response protection preserves stricter existing policy and cache", () => {
  const out = secure(
    new Response("content", {
      headers: {
        "Content-Security-Policy": "default-src 'none'",
        "Cache-Control": "no-store",
      },
    }),
  );
  assert.equal(
    out.headers.get("Content-Security-Policy"),
    "default-src 'none'",
  );
  assert.equal(out.headers.get("X-Frame-Options"), "DENY");
  assert.equal(out.headers.get("Cache-Control"), "no-store");
  assert.equal(out.headers.get("X-Content-Type-Options"), "nosniff");
});
