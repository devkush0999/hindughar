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
export default {
  async fetch(req: Request) {
    if (req.method !== "POST") return reply(405);
    if (
      req.headers.get("origin") !== "https://hindughar.com" ||
      req.headers.get("content-type") !== "application/json"
    )
      return reply(403);
    if (Number(req.headers.get("content-length")) > 1024) return reply(413);
    const data = await req.json().catch(() => null);
    const email =
      typeof data?.email === "string" ? data.email.trim().toLowerCase() : "";
    if (
      !data ||
      data.consent !== true ||
      !["en", "hi", "mr"].includes(data.lang) ||
      email.length > 254 ||
      !/^[a-z0-9][a-z0-9._+%-]{0,63}@[a-z0-9.-]+\.[a-z]{2,63}$/.test(email) ||
      email.includes("..")
    )
      return reply(400);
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
    const id = createHash("sha256")
      .update("hg-launch-v1/" + email)
      .digest("hex");
    try {
      const result = await post(
        "https://firestore.googleapis.com/v1/projects/hindughar-cms/databases/(default)/documents/launchSignups?documentId=" +
          id,
        {
          fields: {
            email: { stringValue: email },
            language: { stringValue: data.lang },
            consent: { stringValue: "one-launch-email-v1" },
            createdAt: { timestampValue: new Date().toISOString() },
          },
        },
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
