import assert from "node:assert/strict";
const origin = "https://hindughar.com";
const preview = "https://hindughar-web.devesh7664.workers.dev";
const paths = [
  "/",
  "/mr/",
  "/en/",
  "/blog/",
  "/hi/blog/",
  "/mr/blog/",
  "/sitemap.xml",
  "/blog-sitemap.xml",
  "/blog-feed.xml",
  "/robots.txt",
];
async function read(host, path, expected = 200) {
  const response = await fetch(host + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(20000),
  });
  assert.equal(response.status, expected, host + path);
  if (host === preview && expected === 200)
    assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
  return response.text();
}
for (const path of paths) {
  const [old, next] = await Promise.all([
    read(origin, path),
    read(preview, path),
  ]);
  if (path.endsWith("/")) {
    const canonical = /rel="canonical" href="([^"]+)"/;
    assert.equal(next.match(canonical)?.[1], origin + path, path);
    const analytics = /data-project="([a-zA-Z0-9]{32})"/;
    assert.ok(
      next.match(analytics) &&
        next.match(analytics)[1] === old.match(analytics)?.[1],
      path,
    );
    assert.equal(
      next.match(/<title>(.*?)<\/title>/s)?.[1],
      old.match(/<title>(.*?)<\/title>/s)?.[1],
      path,
    );
  } else if (path.endsWith("sitemap.xml")) {
    const locations = (text) =>
      [...text.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]).sort();
    assert.deepEqual(locations(next), locations(old), path);
    for (const loc of locations(next)
      .filter((loc) => /\/blog\/[a-z0-9-]+\/$/.test(loc))
      .slice(0, 2)) {
      assert.ok(loc.startsWith(origin + "/"));
      const body = await read(preview, new URL(loc).pathname);
      assert.ok(body.includes('rel="canonical" href="' + loc + '"'));
    }
  }
  console.log("OK", path);
}
await read(preview, "/unknown-check-123/", 404);
