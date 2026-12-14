# Implementation guide · Go and PostgreSQL

[Schema](README.md) · [Phase 2 data flow](../phase-2/data.md) · [Phase 1 decision tests](../phase-1/decision-tests.csv)

## Contracts for Phase 4

Use pgx transactions with one connection per command. Fully qualify hg objects. Use explicit column lists and sqlc parameter types. Store all timestamps as instants, display in Asia/Kolkata. A label accepts nonblank text up to 512 database characters. Enforce tighter visible-grapheme limits and Unicode rules in Go. UUID defaults must be overridden with opaque public or request IDs only where appropriate.

| Command | Transaction boundaries and service checks |
|---|---|
| OTP and session | Serialize issuance per keyed normalized phone, enforce rolling send limits, close expired or superseded challenges, insert replacement. Lock the challenge on verify, commit failures even on a rejected attempt. On success consume once and issue a session. Require MFA for staff. |
| Committee approval | Resolve staff and account identity independently to prevent self-review. Check district, callback, backup, proof, validity and recheck deadline. Lock temple before changing roles. Expired assignments must be revoked before replacement. Serialize last-owner checks. Freeze blocks edits, withholding hides public content separately. |
| First publication | Check scope and draft ownership, lock draft, insert occurrence with version 1 and the initial revision in the same transaction. Deferred FK requires a valid pointer at commit. Version 1 creates an outbox entry. Worker treats initial publication separately from corrections. |
| Correction and cancellation | Lock authorization then occurrence. Compare expected version, validate timing, old/new difference, status and reason. Insert version N+1 only. Triggers advance pointer and queue the change. Include actor audit and idempotent receipt before commit. Never update the pointer directly. |
| Venue confirmation | Lock space then invitation and version. Verify active host, generation, reviewer scope, offline reference and state. Pilot treats all spaces as exclusive. Require a known end to confirm, even if the initial request had none. PostgreSQL excludes overlapping confirmed/live intervals. A 23P01 returns a conflict for manual review. |
| Invite rotation | Lock invitation. Revoke old version, clear digest and set closed_at before inserting the next generation and advancing invitations.generation. Reset grants via the new compound key. An expired version needs explicit closure before its slot is freed. A digital cancellation never cancels a physical booking. |
| Guest request and RSVP | Join current generation, require private mode, live state, correct identity, valid digest at exchange, unexpired grant at read and no host closure. Lock invitation before guest row. Accept RSVP only before start. On revoke clear reply and replied_at together. Grant changes never reveal other guests. |
| Public family consent | Require explicit consent for the exact copy and separate scoped publication. Link only a sanitized occurrence at the same temple. Submit withdrawal and occurrence withholding together. A newly approved public copy after rotation gets a new occurrence if prior one is retained as withdrawn. |
| Notifications | Recompute trigger on edit. Generate a fresh saves.generation on each replacement. Claim queue rows in short transactions with FOR UPDATE SKIP LOCKED, set lease deadline and token. Expand eligible audience before clearing superseded reminders. Commit cursor and deduplicated jobs together. Recheck version, generation, opt-out, expiry and state before send. Complete only with matching lease. |
| Panel and reports | Use separate consented pseudonyms. occurrence_ref can identify an independent register event missing from the public app. Compute paired outcomes and distinct event dates from observations. Weekly metrics are partial aggregates. Keep the Phase 1 pilot CSV for workload, cost, host and acquisition measures pending import design. |

### Public read example

```sql
SELECT public_id, temple_name, title, local_day, starts_at, state, reason,
       source, confirmed_at, version
FROM hg.public_events
WHERE public_id = $1;
```

For changed-time display use a restricted query joining the immediately preceding revision for old time only. Avoid exposing a previous title or private fields. Display cancellation before evaluating time. Frozen temples can retain visible notices pending an explicit hold. Do not render a verification badge from status alone. Caches must check current visibility before reuse.

### Concurrency and retries

Lock in the order authority, venue space, invitation, occurrence and dependent rows. Sort IDs for multi-object changes. Read committed plus these locks is the starting policy. On serialization failure or deadlock retry the whole keyed transaction with bounded jitter. Interpret uniqueness violations by named constraint and operation. Stale revision conflicts return 409. Duplicate jobs can be ignored only when their exact dedupe identity matches. A duplicate request key requires matching payload digest and reauthorization before replay. Never assume every 23505 is success. Transactional audit and receipts are service responsibilities. The database automatically creates the revision outbox only.

## Privacy, retention and operations

- Use separate non-owner database identities for migrations, API, worker, public reads and reporting. Revoke schema creation from untrusted users, restrict default privileges and grant public readers only schema usage and SELECT on hg.public_events. Do not expose tables to clients. No deployment grants or row-level security policies are installed here. Scope enforcement belongs to the API. Test least privilege before deployment.
- Store authenticated ciphertext envelopes including key version for cipher fields. Keep keys outside the DB. Use purpose-separated keyed digests for phone lookup and OTP verification, random high-entropy secrets for links and refresh credentials. bytea types do not perform encryption. Keep draft JSON, audit differences, reasons and object references free of sensitive content. Proof references must point to restricted storage.
- Revisions and audit are append-only for ordinary DML. Keep family identifiers out of immutable public copy. Do not store confidential fields in public revisions. Withdrawal hides rows without erasing history. Establish a reviewed exceptional redaction and backup deletion procedure before public family data.
- On account closure revoke sessions, links and grants, resolve ownership transfer, clear phone material and retain only justified opaque references. Proposed 30-day guest cleanup after closure deletes guests and clears version content and booking ciphertext, recording purged_at. Use restricted scheduled jobs. Purge expired challenges and receipts after their throttle and retry windows. Define actual retention and backups before launch.
- Start unpartitioned. Review EXPLAIN ANALYZE with synthetic data for public lookup, calendar, aliases, overdue reminders, fan-out and queue backlog. The first version indexes revision dates and temple joins separately. Add a transactional current-event projection only if plans warrant it. Investigate monthly partitioning for append-heavy attempt or audit logs only after measuring retention cost. Rework global uniqueness and FKs before partitioning.
- Apply migrations through a version ledger with checksums in deployment. Back up first, test restore and validate the older client against expanded schema. Prefer corrective forward migrations after writes. Do not drop the schema to roll back a live release. Keep notifications paused on recovery until revoked access, cancellations and delayed jobs are reconciled.

## Explicit limits

The initial design covers core persistence for all 12 modules. It uses generic cases for suggestions, support and duplicate review, typed columns for the most common delivery kinds and a manual register for some pilot metrics. Generic family notification inbox, detailed recurring aarti validation, staff invitations, provider-specific endpoint metadata, a complete W09 import and production grants need follow-up before enabling their flows. The two concurrency checks exercise database invariants, not complete end-to-end authorization.
