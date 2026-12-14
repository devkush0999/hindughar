# HinduGhar · Phase 4 · API contract

**Ayodhya pilot · v0.1.0 · 14 December 2026 · Design for implementation**

[Endpoint inventory](endpoints.csv) · [Screen mapping](screens.csv) · [OpenAPI 3.0.3 JSON](openapi.json) · [Examples](examples.json) · [Test cases](test-cases.csv) · [Database](../phase-3/README.md)

| Handbook | Operations | Scope |
|---|---:|---|
| [A · Web and operations](release-A.md) | 53 | Discovery, reports, identity, staff, committee authorization, public notices and directory setup |
| [B · Mobile retention](release-B.md) | 13 | Installation credentials, follows, reminders, inbox and pilot metrics |
| [C · Family](release-C.md) | 22 | Venue review, audience consent, invitations, guest decisions and RSVP |

88 method and path combinations on 77 paths. All 59 screen IDs are accounted for. D02 changes bundled translations locally. OS permissions, calendar display, share sheet, QR generation, drawer and filters reuse existing operations. Internal workers, browser HTML and deployment health probes are outside this client API count.

**Kaise start karein** [endpoints.csv](endpoints.csv) mein operation ID dekho. Us naam ko release handbook mein search karo. Go handler aur TypeScript client mein wahi operation ID rakho. [examples.json](examples.json) mein har key ke under method, URL, headers, optional body aur expected success payload milenge. Sirf body send karo. Example domains deliberately use .invalid. They do not connect to a server.

## First implementation order

Inventory order is a reference number. Build by dependency in these slices.

| Slice | Build and prove before continuing |
|---|---|
| 1 · Public read | Apply [migrations](../phase-3/README.md) to disposable PostgreSQL. Use synthetic fixtures. Start with getEvent, listEvents, listDistricts, listLocalities, searchTemples and getTemple. Prove cancellation, withdrawal and unknown time. |
| 2 · Identity | Build OTP, session, profile and logout, account removal and staff identity. Verify expired session, resend, revocation, current role and wrong-district denials. |
| 3 · Authority | Bootstrap first staff admin and district offline through controlled provisioning. Add suggestions, pending temple, claims, reviewer callback, assignments and backup acceptance. Directory status remains pending until authorized. |
| 4 · Publishing | createDraft → replaceDraft → publishDraft → getEvent → correctEvent → cancelEvent. Test stale writes, one outbox record per version and an old QR from a second device. |
| 5 · Resolve cases | Add support, M09, staff queues, redacted audit, duplicate proposal and second review. Complete [A gates](../phase-1/acceptance.md) before public launch. |
| 6 · B | Implement device credentials and endpoint lifecycle, follows, saves, worker, inbox and aggregate metrics. Test mute, denial and late delivery. |
| 7 · C | Venue, verified guest, host and publisher flow. Test link forwarding, cancellation, expiry and simultaneous RSVPs in staging before real invites. |

For each slice write typed transport DTOs, a handler, application service, repository and integration tests against the migrated schema. Share Go authorization and transaction helpers across modules. Generate mobile types from the contract after resolving the pending decisions below. Never bind SQL rows directly to public JSON.

## Shared wire rules

- Proposed origin is https://hindughar.com/api/v1 and the separate staff origin is https://staff.hindughar.com/api/v1. The machine contract uses safe placeholder hosts. Serve JSON in UTF-8. Use Content-Type application/json when sending a body. Return X-Request-ID on every result. Client-visible JSON names use camelCase. Reject unknown JSON keys, invalid types and unexpected nulls. All successes use HTTP 200, including command receipts. A receipt confirms acceptance only.
- All path variables are required. Use repeated query keys for arrays. Collections with cursor and limit use opaque cursors scoped to principal, sort and filters. Default 20, maximum 50. Omit nextCursor at end. Small nonpaginated collections in this draft are bounded to 50. Add pagination before enabling larger cohorts. Do not silently discard records.
- UUIDs and timestamps in examples are independent shape fixtures. Replace IDs per actor and use future dates when running scenarios. UUIDs used in different contexts can repeat in the samples. Use RFC 3339 with explicit offset, Asia/Kolkata for calendar days. Use server time. Omit absent fields. Optional arrays and response properties are defined in OpenAPI. Sample data does not represent one shared database.
- Trim strings, reject blank or invisible-only required input, normalize for comparison and preserve Indic characters. Keep [Phase 1 field rules](../phase-1/business-logic.md) for user-visible lengths. JSON Schema maxLength counts code points. Resolve the grapheme mismatch described below before generating production form validators. Enforce cross-field decisions in the service even when schema checks pass.
- Writes including DELETE require a new UUID Idempotency-Key per intent. Retry uncertain outcomes using the identical key, actor, operation and payload. Reauthorize before replay. Reuse with different input returns 409. For one-time credentials never cache plaintext in receipts. If secret-bearing response was lost, reconcile state and use a fresh issuance or rotation. No sensitive commands replay automatically on sign-in.
- All protected responses use Cache-Control no-store. Revalidate live public records from the primary on refresh or share. No body, secret, raw phone, invitation link or OTP logging. Only metadata and safe request IDs. Public pages remain usable without login or device registration.

### Authentication and authorization

| Actor in handbook | Required context |
|---|---|
| public | No prior session. OTP verification, staff sign-in and refresh still require their proof. Reauth branch requires the existing matching session. |
| account, host | Native Authorization Bearer token or host-only browser session. Host checks owner on each read and write. |
| committee, owner, editor, publisher, venue | Same account session plus accepted unexpired assignment on the object’s actual temple. Check role, claim, freeze and recheck date inside the command. Never trust a supplied scope alone. |
| staff | Separate hg_staff cookie on staff origin following external work identity and MFA. Check district and operation-specific role. Never accept consumer credentials. |
| device | X-Installation-Key from registerInstallation. Keep installation independent of phone and account. Rotate invalid endpoints. |
| link, guest | X-Invite-Handle issued by exchangeInvite. Guest also needs account credentials. Verify generation, state, grant and expiry on each call. |

All cookie writes require a CSRF token in X-CSRF-Token, including pre-login staff exchanges. Generate the pre-login token in the same-origin browser shell. Native bearer clients omit this header. Proposed browser sessions use Secure, HttpOnly and host-only cookies. Staff work identity enrollment and MFA occur outside this API. Staff sign-in returns a cookie, never an access token to JS. Native refresh uses a separate rotating credential. Clients keep credentials in platform secure storage.

### Business validation beyond field types

| Flow | Enforce in service |
|---|---|
| OTP | +91 canonical number, 6 digits, 5-minute validity, 60-second resend delay, 5 failed attempts and 3 sends per number per rolling 15 minutes. These Phase 1 limits are proposed. Wrong codes consume attempts. Replays never create a second session. |
| Draft → publication | Require a real title, approved location, category and IST day. Exact start or explicit timePending. No end without start. End strictly later. expectedRevision matches stored draft or event version. Atomic commit includes receipt, audit and revision outbox. |
| Change or cancel | Validate reason and exact occurrence. If clearing a time, send timePending true and omit both times. For a new start derive or verify localDay. No terminal revival. Return E08 from original publicId. No payment or admission promise. |
| Save | Empty JSON object means quiet save. DELETE removes the save and alert. Lead time 1, 24 or 48 hours and strictly future trigger. Permission checks are device-owned. Suppress outdated jobs and deduplicate recipients. |
| Family | First client selection private. Explicit confirmation for forwardable and public modes. Require known end before slot confirmation. Match current generation on every host edit. Issued secret is shown once. Host stores it securely or rotates. Revoke stops sharing. New link after revoke requires a new reviewed version. |
| Guest | Public approval never grants access to private content. Anonymous link holders cannot RSVP. Only approved identity before event start can change its own answer. Pending or withdrawn views expose no personal details. |
| Pilot metrics | Suppress groups smaller than five and avoid subtraction leaks. Missing denominators remain absent. Metrics contract currently exposes a subset of the W09 design. |

### Errors, rate limits and retries

Use one Problem body with code, safe message, requestId and optional field or retryAfterSeconds. Example of a stale edit follows.

```json
{"code":"CONFLICT","message":"कार्यक्रम बदल गया है। नई जानकारी देखें।","requestId":"00000000-0000-4000-8000-000000000001","field":"expectedRevision"}
```

| HTTP | App behavior |
|---|---|
| 400 / 422 | Correct malformed input or field error. Keep non-sensitive edits. |
| 401 | Revalidate session once. Require login if needed. |
| 403 / 404 | Deny known forbidden action or return generic unavailable for private discovery. Clear inaccessible views. |
| 409 | Fetch current version. Compare before another decision. For slot overlap request another time. |
| 429 | Respect Retry-After and show next eligible time. |
| 503 | Retry safe reads with bounded jitter. Reconcile writes by request key. No success toast on timeout. |

Additional starting throttles for staging only, subject to shared-network and burst testing. Allow 120 public reads/minute per source, 10 anonymous reports or suggestions/hour per source, 30 writes/minute per account or installation, 10 link exchanges/minute per source and 5 staff sign-in attempts per identity in 15 minutes. Keep OTP limits separate. Return 429 and retry delay. Measure false positives on shared networks before enabling limits publicly.

## Decisions before implementing dependent flows

- The approved Phase 3 schema stores a booking reference and encrypted family content, but no typed venue return reason or dedicated notification history for hosts. Define a versioned encrypted payload for returned reasons. familyUpdates is a current-state summary. A guest must reopen the original secret link to regain the handle. No invite secret is returned in that summary.
- Use an external identity provider for staff enrollment and bootstrap. Confirm assertion format, CSRF issuance, session lifetimes and the service for restricted proof uploads. The current contract takes a pre-issued proof reference. It does not upload documents or provision MFA.
- Draft content is flexible JSON. Agree on allowed categories, verified temple timing format, and whether to expose campaign attribution before production. Reconcile visible-grapheme rules with SQL and OpenAPI limits for long Indic inputs. Delivery and audit IDs are bigint in PostgreSQL. The wire contract uses decimal strings to preserve JavaScript precision.
- Automated duplicate merge, recurring schedules, bulk export, push provider callbacks and complete W09 channel/cost import remain outside this pilot contract. Apply the [Phase 3 transaction rules](../phase-3/transactions.md) to service implementation.

## Validation

The OpenAPI JSON opens in Swagger Editor or compatible tooling. Run the checks inside `hindughar/research/phase-4` with Node 24.3+ on the 24.x release line.

```sh
npm ci --ignore-scripts
npm run validate
```

`npm test` runs the same validator. From the `hindughar` root, install with `npm --prefix research/phase-4 ci --ignore-scripts` and run `npm run api:validate`. For the phone preview, run `npm run mobile:go` from that root.

[Validator](validate.mjs) checks Swagger structure, operation names, example URLs, required header presence, parameter examples, 45 JSON request bodies, 88 success payloads, unknown JSON properties and shared error examples. [Test cases](test-cases.csv) lists expected outcomes, one negative path per operation. No live HTTP, SMS, push, production authorization or performance test was run.
