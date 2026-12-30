import { getVercelOidcToken } from "@vercel/oidc";
import { createHash } from "node:crypto";

const provider =
  "//iam.googleapis.com/projects/430939066855/locations/global/workloadIdentityPools/hindughar-launch/providers/vercel";
const service = "launch-list@hindughar-cms.iam.gserviceaccount.com";
async function post(url: string, data: object, token?: string) {
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
}
let cached = "",
  expires = 0;
async function credential() {
  if (cached && Date.now() < expires) return cached;
  const exchange = await post("https://sts.googleapis.com/v1/token", {
    audience: provider,
    grantType: "urn:ietf:params:oauth:grant-type:token-exchange",
    requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
    scope: "https://www.googleapis.com/auth/cloud-platform",
    subjectTokenType: "urn:ietf:params:oauth:token-type:jwt",
    subjectToken: await getVercelOidcToken(),
  });
  if (!exchange.ok) throw Error("exchange " + exchange.status);
  const grant = await post(
    "https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/" +
      service +
      ":generateAccessToken",
    { scope: ["https://www.googleapis.com/auth/datastore"], lifetime: "600s" },
    (await exchange.json()).access_token,
  );
  if (!grant.ok) throw Error("identity " + grant.status);
  cached = (await grant.json()).accessToken;
  expires = Date.now() + 540000;
  return cached;
}
const clients = new Map<string, number>();
let reset = 0;
const reply = (status: number) =>
  Response.json(
    { ok: status === 200 },
    { status, headers: { "Cache-Control": "no-store" } },
  );
type Fields = Record<
  string,
  { stringValue: string } | { timestampValue: string }
>;
export function submission(data: Record<string, unknown>) {
  if (
    data?.consent !== true ||
    typeof data.lang !== "string" ||
    !["hi", "en", "mr"].includes(data.lang)
  )
    return null;
  const fields: Fields = {
    language: { stringValue: data.lang },
    createdAt: { timestampValue: new Date().toISOString() },
  };
  if (data.kind === "temple") {
    const parts: string[] = [];
    for (const [k, max] of Object.entries({
      temple: 120,
      village: 80,
      district: 80,
      state: 80,
      story: 1200,
    })) {
      const raw = data[k];
      if (typeof raw !== "string") return null;
      const value = raw.normalize("NFC").trim().replace(/\s+/gu, " ");
      if (
        value.length > max ||
        ((k !== "story" || value) && !/\p{L}/u.test(value)) ||
        /[<>@\u0000-\u001f]|https?:|www\.|(?:\p{Nd}[ .()-]*){8}/iu.test(value)
      )
        return null;
      fields[k] = { stringValue: value };
      parts.push(value.toLowerCase());
    }
    fields.status = { stringValue: "pending" };
    fields.consent = { stringValue: "private-editorial-review-v1" };
    return {
      collection: "templeSuggestions",
      seed: "hg-suggestion-v1/" + JSON.stringify(parts),
      fields,
    };
  }
  if (data.kind !== undefined || typeof data.email !== "string") return null;
  const email = data.email.trim().toLowerCase();
  if (
    email.length > 254 ||
    !/^[a-z0-9][a-z0-9._+%-]{0,63}@[a-z0-9.-]+\.[a-z]{2,63}$/.test(email) ||
    email.includes("..")
  )
    return null;
  fields.email = { stringValue: email };
  fields.consent = { stringValue: "one-launch-email-v1" };
  return { collection: "launchSignups", seed: "hg-launch-v1/" + email, fields };
}
export default {
  async fetch(req: Request) {
    if (req.method !== "POST") return reply(405);
    if (
      req.headers.get("origin") !== "https://hindughar.com" ||
      req.headers.get("content-type") !== "application/json"
    )
      return reply(403);
    if (Number(req.headers.get("content-length")) > 16384) return reply(413);
    const reader = req.body?.getReader();
    if (!reader) return reply(400);
    const payload = new Uint8Array(16384);
    let length = 0;
    let data;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (length + value.length > payload.length) {
          await reader.cancel();
          return reply(413);
        }
        payload.set(value, length);
        length += value.length;
      }
      data = JSON.parse(new TextDecoder().decode(payload.subarray(0, length)));
    } catch {
      return reply(400);
    }
    const item = submission(data);
    if (!item) return reply(400);
    if (data.website) return reply(200);
    const ip =
      req.headers.get("x-vercel-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "unknown";
    if (Date.now() >= reset) {
      clients.clear();
      reset = Date.now() + 60000;
    }
    const count = clients.get(ip) ?? 0;
    if (count >= 6 || clients.size >= 1500) return reply(429);
    clients.set(ip, count + 1);
    // Deterministic ID prevents duplicate entries. No list reads or email delivery here.
    const id = createHash("sha256").update(item.seed).digest("hex");
    try {
      const result = await post(
        "https://firestore.googleapis.com/v1/projects/hindughar-cms/databases/(default)/documents/" +
          item.collection +
          "?documentId=" +
          id,
        { fields: item.fields },
        await credential(),
      );
      if (result.status === 409 || result.ok) return reply(200);
      console.error("Signup storage unavailable", result.status);
    } catch (e) {
      console.error(
        "Signup unavailable",
        e instanceof Error && /^(identity|exchange) \d+$/.test(e.message)
          ? e.message
          : "request failed",
      );
    }
    return reply(503);
  },
};
