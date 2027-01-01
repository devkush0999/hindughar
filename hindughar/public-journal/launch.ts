import { createHash } from "node:crypto";
import { limited, type Limit } from "./public-cache.ts";
export interface SignupBindings {
  TURNSTILE_SECRET: string;
  FORM_BURST: Limit;
  FORM_LIMIT: Limit;
  SIGNUP_DB: { fetch(url: string, init: RequestInit): Promise<Response> };
}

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
  async fetch(req: Request, env: SignupBindings) {
    if (req.method !== "POST") return reply(405);
    if (
      new URL(req.url).hostname !== "hindughar.com" ||
      req.headers.get("origin") !== "https://hindughar.com" ||
      req.headers.get("content-type") !== "application/json"
    )
      return reply(403);
    if (Number(req.headers.get("content-length")) > 16384) return reply(413);
    const ip = req.headers.get("CF-Connecting-IP") || "unknown";
    if (!(await env.FORM_BURST.limit({ key: ip })).success)
      return limited(10, "forms");
    if (!(await env.FORM_LIMIT.limit({ key: ip })).success)
      return limited(60, "forms");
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
    if (data.website) {
      console.warn({ event: "security", reason: "honeypot" });
      return reply(200);
    }
    const action = item.collection === "launchSignups" ? "signup" : "temple";
    if (
      typeof data.token !== "string" ||
      !data.token.trim() ||
      data.token.length > 2048
    ) {
      console.warn({ event: "security", reason: "token_missing", action });
      return reply(403);
    }
    try {
      if (!env.TURNSTILE_SECRET) throw Error();
      const result = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          redirect: "error",
          signal: AbortSignal.timeout(6000),
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET,
            response: data.token,
            remoteip: ip,
          }),
        },
      );
      if (!result.ok) throw Error();
      const check = (await result.json()) as {
        success: boolean;
        hostname: string;
        action: string;
      };
      if (
        check.success !== true ||
        check.hostname !== "hindughar.com" ||
        check.action !== action
      ) {
        console.warn({ event: "security", reason: "token_rejected", action });
        return reply(403);
      }
    } catch {
      console.error({ event: "security", reason: "verification_unavailable" });
      return reply(503);
    }
    // Deterministic ID prevents duplicate entries. No list reads or email delivery here.
    const id = createHash("sha256").update(item.seed).digest("hex");
    try {
      const result = await env.SIGNUP_DB.fetch(
        "https://firestore.googleapis.com/v1/projects/hindughar-cms/databases/(default)/documents/" +
          item.collection +
          "?documentId=" +
          id,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fields: item.fields }),
          signal: AbortSignal.timeout(12000),
          redirect: "error",
        },
      );
      if (result.status === 409 || result.ok) return reply(200);
      console.error("Signup storage unavailable", result.status);
    } catch {
      console.error("Signup storage request failed");
    }
    return reply(503);
  },
};
