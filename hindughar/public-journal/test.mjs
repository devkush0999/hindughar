import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readGuide } from "./api/guide.ts";
import launch from "./launch.ts";
import "./build.ts";

for (const [lang, home, blog] of [
  ["hi", "/", "/hi/blog/"],
  ["en", "/en/", "/blog/"],
  ["mr", "/mr/", "/mr/blog/"],
]) {
  test(lang + " article and homepage promote the same app", async (t) => {
    const html = readFileSync("public" + home + "index.html", "utf8");
    for (const pattern of [
      'lang="' + lang + '"',
      'href="' + blog + '"',
      'id="launch"',
      'id="app"',
      "https://chat.whatsapp.com/",
      "https://wa.me/",
      'type="checkbox" required',
    ])
      assert(html.includes(pattern), pattern);
    for (const id of ["events", "jaap", "local", "seva"]) {
      assert(html.includes('href="#' + id + '"'));
      assert.equal(html.split('id="' + id + '"').length, 2);
    }
    assert(html.includes('id="beads"'));
    assert(html.includes('id="venues"'));
    assert.equal(html.match(/data-area=/g)?.length, 8);
    assert.equal(html.match(/data-plan/g)?.length, 8);
    assert.equal(html.match(/aria-controls="sample-/g)?.length, 4);
    for (const id of [
      "sheetla",
      "trilochan",
      "gauri",
      "jamadagni",
      "maa",
      "hanuman",
      "kanak",
      "nageshwar",
    ]) {
      assert(html.includes('id="temple-' + id + '"'));
      assert(
        html.includes(
          encodeURIComponent("https://hindughar.com" + home + "#temple-" + id),
        ),
      );
    }
    assert(html.includes('id="saved-link"'));
    assert(html.includes('class="pager"'));
    for (const asset of [
      "devotion.webp",
      "pillars.webp",
      "pillars.js",
      "pillars.css",
      "dawn.webp",
      "rituals.webp",
      "journal.css",
    ])
      assert(readFileSync("public/" + asset).length > 0);
    const url = "https://hindughar.com" + blog + "story/";
    t.mock.method(globalThis, "fetch", async (urlIn) => {
      assert.equal(
        urlIn,
        "https://admin.namobudh.com/read/hindughar" + blog + "story/",
      );
      return new Response(
        '<link rel="canonical" href="' +
          url +
          '"><style></style><main><article>Story</article></main>',
        { headers: { "content-type": "text/html" } },
      );
    });
    const resp = await readGuide(new Request(url));
    assert.equal(resp.status, 200);
    const body = await resp.text();
    for (const id of ["#temples", "#app", "#launch"])
      assert(body.includes('href="' + home + id + '"'));
  });
}
const pass = { limit: async () => ({ success: true }) };
const limits = { FORM_LIMIT: pass, FORM_BURST: pass };
test("signup requires consent, correct origin and valid input", async () => {
  const send = (body, origin = "https://hindughar.com") =>
    launch
      .fetch(
        new Request("https://hindughar.com/api/launch/", {
          method: "POST",
          headers: { origin, "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }),
        limits,
      )
      .then((r) => r.status);
  const valid = { email: "qa@example.invalid", lang: "hi", consent: true };
  assert.equal(await send({ ...valid, consent: false }), 400);
  assert.equal(await send({ ...valid, email: "bad" }), 400);
  assert.equal(await send(valid, "https://example.org"), 403);
  assert.equal(await send({ ...valid, website: "trap" }), 200);
});

import { submission } from "./launch.ts";
test("temple suggestions are private, separate and validated", async () => {
  const data = {
    kind: "temple",
    temple: "त्रिलोचन महादेव",
    village: "रेहटी",
    district: "जौनपुर",
    state: "उत्तर प्रदेश",
    lang: "hi",
    story: "याद",
    consent: true,
  };
  const item = submission({
    ...data,
    status: "published",
    email: "no@example.invalid",
  });
  assert.equal(item.collection, "templeSuggestions");
  assert.equal(item.fields.status.stringValue, "pending");
  assert(!item.fields.email);
  assert.equal(
    item.seed,
    submission({ ...data, temple: "  " + data.temple }).seed,
  );
  assert.notEqual(item.seed, submission({ ...data, story: "" }).seed);
  for (const patch of [
    { temple: " " },
    { district: "" },
    { state: "123" },
    { story: "a".repeat(1201) },
    { consent: false },
    { lang: "fr" },
    { story: "Call 9988776655" },
    { story: "https://example.org" },
  ])
    assert.equal(submission({ ...data, ...patch }), null);
  const req = new Request("https://hindughar.com/api/launch/", {
    method: "POST",
    headers: {
      origin: "https://hindughar.com",
      "Content-Type": "application/json",
    },
    body: " ".repeat(17000),
  });
  assert.equal((await launch.fetch(req, limits)).status, 413);
});

test("Worker writes only to createDocument, duplicates succeed and failures are retryable", async (t) => {
  let count = 0;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(
      url,
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    );
    assert.equal(init.body.get("response"), "test");
    return Response.json({
      success: true,
      action: "signup",
      hostname: "hindughar.com",
    });
  });
  const calls = [];
  const send = (status, host = "hindughar.com") =>
    launch.fetch(
      new Request("https://" + host + "/api/launch/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          origin: "https://hindughar.com",
          "CF-Connecting-IP": "192.0.2.5",
        },
        body: JSON.stringify({
          lang: "en",
          consent: true,
          email: "User@example.invalid",
          token: "test",
        }),
      }),
      {
        ...limits,
        TURNSTILE_SECRET: "mock",
        FORM_LIMIT: { limit: async () => ({ success: ++count <= 6 }) },
        SIGNUP_DB: {
          fetch: async (url, init) => {
            calls.push({ url, init });
            return new Response(null, { status });
          },
        },
      },
    );
  assert.equal((await send(200, "preview.workers.dev")).status, 403);
  for (const [result, expected] of [
    [200, 200],
    [409, 200],
    [403, 503],
  ])
    assert.equal((await send(result)).status, expected);
  assert.equal(calls.length, 3);
  assert.match(
    calls[0].url,
    /^https:\/\/firestore\.googleapis\.com\/v1\/projects\/hindughar-cms\/databases\/\(default\)\/documents\/launchSignups\?documentId=[a-f0-9]{64}$/,
  );
  assert.equal(calls[0].url, calls[1].url);
  assert.equal(calls[0].init.method, "POST");
  assert.equal(
    JSON.parse(calls[0].init.body).fields.email.stringValue,
    "user@example.invalid",
  );
  for (let i = 0; i < 3; i++) await send(200);
  assert.equal((await send(200)).status, 429);
});
test("Turnstile rejects replay, wrong hostname or action and outages without storing data", async (t) => {
  let check;
  let writes = 0;
  t.mock.method(globalThis, "fetch", async () => {
    if (!check) throw Error();
    return Response.json(check);
  });
  const send = async (token, bindings = {}) =>
    launch.fetch(
      new Request("https://hindughar.com/api/launch/", {
        method: "POST",
        headers: {
          origin: "https://hindughar.com",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          lang: "hi",
          consent: true,
          email: "user@example.invalid",
        }),
      }),
      {
        ...limits,
        TURNSTILE_SECRET: "mock",
        SIGNUP_DB: {
          fetch: async () => {
            writes++;
            return new Response();
          },
        },
        ...bindings,
      },
    );
  for (const token of ["", undefined, "x".repeat(2049)])
    assert.equal((await send(token)).status, 403);
  for (check of [
    { success: false, "error-codes": ["timeout-or-duplicate"] },
    { success: true, hostname: "other.example", action: "signup" },
    { success: true, hostname: "hindughar.com", action: "temple" },
  ])
    assert.equal((await send("test")).status, 403);
  check = null;
  assert.equal((await send("test")).status, 503);
  const burst = await send("test", {
    FORM_BURST: { limit: async () => ({ success: false }) },
  });
  assert.equal(burst.status, 429);
  assert.equal(burst.headers.get("Retry-After"), "10");
  assert.equal(writes, 0);
});
