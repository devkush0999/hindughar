# Data, access and reliable delivery

[Architecture](README.md) · [Business decisions](../phase-1/business-logic.md) · [Failure drills](operations.md)

## A correction from 18:00 to 17:00 IST

```mermaid
sequenceDiagram
    participant S as Samiti
    participant A as Go API
    participant P as PostgreSQL
    participant W as Worker
    participant D as Push provider
    participant R as Reader
    S->>A: Correct A100, expected revision 1, request key K
    A->>P: Begin, lock authority and event, check scope and version
    alt Not authorized or stale
        P-->>A: Roll back
        A-->>S: Denied or conflict with safe current version
    else Valid
        A->>P: Append v2, update pointer, audit, outbox and receipt
        P-->>A: Commit
        A-->>S: v2 confirmed
        R->>A: Open the old URL
        A->>P: Check visibility and current revision
        A-->>R: 17:00, previously 18:00
        W->>P: Claim change and expand recipients in bounded batches
        W->>P: Recheck current state, preference and dedupe key
        W->>D: Send eligible generic update
        R->>A: Open alert and fetch current version again
    end
```

On cancellation the same transaction advances the version and marks the occurrence terminal. Old reminder jobs immediately fail the revision guard even if physical cleanup is delayed. A withdrawal hides the record before any cached rendering. In-flight or delivered provider messages cannot be recalled. Never put a potentially stale time or private detail into the notification body.

## PostgreSQL design inputs for Phase 3

Use internal immutable IDs and separate opaque public identifiers. Store instants as timestamptz, calculate calendar boundaries in Asia/Kolkata and keep local date separate when time is unknown. Money, payments and patient records have no place in this schema.

| Conceptual records | Invariant | First query or constraint to validate |
|---|---|---|
| districts, localities, temples, aliases | Locality belongs to district. Namesakes remain distinct. | Normalized alias prefix plus district and temple. Use explicit Hindi/Roman aliases before fuzzy search. |
| occurrences, revisions | Permanent public ID per occurrence, monotonically increasing revision, single current pointer | Unique public ID and occurrence/revision. Partial public upcoming index by district, start instant, ID. Separate temple and date-only paths. |
| accounts, sessions, challenges, assignments | Verified identity plus unexpired scoped role. No permanent authority from a token. | Unique active challenge per purpose and number. Lookup by actor, temple, role and expiry. |
| installations, follows, saves, schedules | One preference per installation and temple. One save per installation and occurrence. | Unique pairs and due-time index for outstanding schedules. A push token is a replaceable endpoint. |
| venue requests, confirmed slots | Competing exclusive bookings cannot both confirm | Lock scoped space, recheck register and apply a PostgreSQL range exclusion constraint for confirmed exclusive intervals. Use half-open intervals. Unknown duration stays pending. Verify required extension before migration. |
| invitations, invite versions, guest decisions, replies | One current version, one decision and latest reply per version and account | Lock current invitation before approval, revoke, rotate or RSVP. Count only current approved identities. |
| cases, audit entries, request receipts | Case references expose no private text. Privileged changes include redacted audit. | Actor plus scope plus action plus request key unique. Keep only safe result references. |
| outbox, delivery attempts | A published revision creates one logical change. Retry cannot duplicate a logical recipient job. | Unique change identity, outstanding due time plus ID, unique occurrence/revision/installation/kind. |
| panel observations, aggregates | No inference of household identity from devices | Separate restricted panel codes, primary site and window. Public reports suppress small groups. |

Use read committed plus guarded updates and consistent lock order. For commands that cross modules lock applicable authorization first, then venue space, invitation, occurrence and dependent rows in stable ID order. On a conflict roll back and re-read. Use bounded retries for transient database conflicts only. Never retry a business rejection automatically. No external provider calls inside a transaction. Review query plans against populated fixtures before indexing every filter.

## API conventions and examples

REST under /api/v1 with UTF-8 JSON, stable machine error codes, field errors, request ID and localized client messages. OpenAPI is the handoff between Go, mobile and web. Examples are design contracts for review.

| Example | Guard and response |
|---|---|
| GET /public/events/{id} | Public projection only. Cancelled returns 200 with cancelled state. Missing or withheld returns neutral 404. |
| GET /public/events?district=ayodhya&date=2027-01-16 | Scope and date filter. Opaque cursor bound to filters, default 20 and max 50. Deduplicate by occurrence on refresh. |
| POST /committee/events/{id}/corrections | Publisher scope, Idempotency-Key and expected revision. Return current safe receipt after commit. |
| POST /committee/events/{id}/cancellations | Same guards, explicit confirmation and reason. No resurrection on retry. |
| PUT /installations/current/saves/{id} | Bound installation credential. Validate future trigger. Return effective save mode and revision. |
| POST /invites/exchange | Accept opaque secret in body. Return a short-lived scoped handle. Private mode stays generic pending separate verification and host approval. |
| PUT /invitations/{id}/me/reply | Current guest identity, live grant, current invite version, before start. Never accept a client-supplied guest identity. |
| POST /staff/claims/{id}/decisions | Staff session, district assignment, independent review and audit. |

Example correction request body for fictional A100 with a fresh random Idempotency-Key header.

```json
{
  "expectedRevision": 1,
  "startsAt": "2027-01-16T17:00:00+05:30",
  "reason": "समिति ने कार्यक्रम का समय बदला है।"
}
```

Authenticate and recheck scope before replaying a receipt. For the same key and input return the original receipt without another write. Different input with the same key returns 409. Client refetches current state after replay. Use 401 for missing authentication, 403 for known restricted actions, neutral 404 for protected object discovery, 409 for stale revisions, 422 for field validation, 429 with retry guidance for throttling and 503 for temporary overload. Never reveal another user's version history. Retry only safe reads or the identical keyed command after uncertain outcomes.

## Worker and notification contracts

1. Publish one outbox entry in the same database transaction as a successful change. No synchronous loop over followers. Worker claims small batches with [PostgreSQL row locking](https://www.postgresql.org/docs/current/sql-select.html) using FOR UPDATE SKIP LOCKED for queue work only. Set lease owner, deadline and attempt count, then commit before external work.
2. Expand eligible followers and active reminder owners in pages. Persist page progress and deduplicated jobs atomically. Track each subscription's effective start so a newly enrolled follower does not receive historical changes. Capture eligible reminder owners before changing their old reminders to quiet saves. Suppress superseded revisions. A terminal cancellation must still reach eligible recipients.
3. Recalculate upcoming schedules using current start and lead time. Deduplicate reminder jobs by installation, occurrence and schedule generation. A save edit advances generation. Digest is unique by installation and IST Friday. One change notification per revision survives overlapping subscriptions.
4. Recheck authority to disclose, visibility, status, timing, mute, endpoint and current generation immediately before sending. Cancellation messages require cancelled status. Discard reminders at or after programme start. Skip obsolete changes. A superseded outbox record cannot overwrite a newer schedule.
5. On provider acceptance record accepted, separate from opened. On transient failure retry with jitter and bounded delays while useful. Invalidate dead endpoints. Move exhausted work to review with redacted reason. Lease recovery checks ownership before updating results. A crash after provider acceptance can lead to a repeated message. Use stable message identities and client deduplication. Provider acceptance does not establish awareness. Bound push lifespan using [FCM delivery controls](https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-lifespan).
6. Device-only preference means no account sync. To support server dispatch store a pseudonymous installation, credential hash, endpoint and necessary subscriptions on the server. Explain this before opt-in. Quiet saves can remain entirely local. If a device cannot be reached, the in-app list reconciles on reconnect. No client-only alarms in the pilot because an offline alarm can announce a cancelled event.

## Trust boundaries

- Follow [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) for default denial and permission checks per request. Separate browser, installation, consumer account and staff principals. Browser cookies are host-only, Secure, HttpOnly and SameSite, with CSRF protection for writes. Native uses short-lived access credentials and revocable rotating refresh sessions. Require separate MFA and recent reauthentication for staff privileges.
- OTP purpose, challenge and expiry are bound together. Store a keyed verifier and atomic attempt counters, never plaintext OTP. Apply the Phase 1 throttles centrally across instances and use fictional test accounts only outside production. No secrets in logs, query parameters, client bundles or analytics.
- Private invite shell sends no third-party requests. Strip the fragment from history immediately after reading it. Store only a digest of the random link secret server-side. Enforce current version, expiry and grant at every read. Return no-store, no-referrer and generic metadata. Mask on background. Revoke cancels active private requests where possible, clears known clients on invalidation and denies subsequent reads. No guarantee of erasing already seen content.
- Approved public images use versioned, optimized variants. Sensitive proof stays in a separate restricted store with time-bound access and audited staff checks. Never use public object URLs for family content. Purge withdrawn assets and avoid permanent external copies of revocable media.
- Sign-out revokes account sessions and disconnects protected notification routes. Keep anonymous public preferences separate. Expiry and deletion jobs track completion without retaining guest content. Before reopening a restored backup, reapply recorded withdrawals, revocations and deletions.
