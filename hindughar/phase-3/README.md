# HinduGhar · Phase 3 · PostgreSQL database design

**Ayodhya pilot · 14 December 2026 · Schema candidate v1**

[Architecture](../phase-2/README.md) · [Business rules](../phase-1/business-logic.md) · [Column dictionary](columns.csv) · [Index definitions](indexes.csv) · [Service transaction guide](transactions.md)

Samiti ek baar notice publish karegi. Corrected time aur cancellation alag revisions hongi. Public link ka ID stable rahega. Event history aur notification queue same transaction mein update hote hain. Family details alag records mein hain. Public page ko sirf approved public copy milegi.

## Schema map

31 tables, 221 columns, 76 indexes including keys and exclusion indexes. The inventory was exported from the migrated database using [catalog.sql](catalog.sql) and pg_indexes. SQL files contain exact checks, partial predicates, domains and trigger bodies. In columns.csv, optional indicates a nullable column. A state-dependent CHECK can still require it.

| Migration | Records and purpose |
|---|---|
| [001 · identity and operations](migrations/001_core.sql) | accounts, staff, challenges, sessions, districts, localities, temples, aliases, staff_scopes, claims, assignments, cases, audit, receipts |
| [002 · public and family](migrations/002_events.sql) | drafts, occurrences, revisions, spaces, invitations, invite_versions, guests, media and the public_events read view |
| [003 · delivery and measurement](migrations/003_delivery.sql) | installations, follows, saves, outbox, deliveries, delivery_attempts, panel, observations, weekly_metrics |

### Directory, authority and public events

```mermaid
erDiagram
  districts ||--o{ localities : contains
  localities ||--o{ temples : locates
  temples ||--o{ aliases : names
  temples ||--o{ media : approves
  temples ||--o{ claims : receives
  accounts ||--o{ claims : applies
  claims ||--o{ assignments : authorizes
  accounts ||--o{ assignments : holds
  staff ||--o{ staff_scopes : holds
  districts ||--o{ staff_scopes : limits
  staff o|--o{ cases : handles
  accounts o|--o{ sessions : signs_in
  staff o|--o{ sessions : signs_in
  temples ||--o{ drafts : owns
  drafts o|--o| occurrences : publishes
  temples ||--o{ occurrences : hosts
  occurrences ||--|{ revisions : records
  accounts ||--o{ revisions : publishes
  revisions ||--o| outbox : queues
```

Challenges use a keyed phone reference before account creation. Audit, case subjects and request receipts use opaque references across modules. They are intentionally independent of a single parent table. Services validate their type, scope and existence.

### Family and notifications

```mermaid
erDiagram
  accounts ||--o{ invitations : hosts
  temples ||--o{ spaces : defines
  spaces ||--o{ invite_versions : schedules
  invitations ||--|{ invite_versions : rotates
  invite_versions ||--o{ guests : admits
  accounts ||--o{ guests : requests
  invite_versions o|--o| occurrences : public_copy
  installations ||--o{ follows : chooses
  temples ||--o{ follows : receives
  installations ||--o{ saves : sets
  occurrences ||--o{ saves : targets
  installations ||--o{ deliveries : receives
  revisions o|--o{ deliveries : references
  deliveries ||--o{ delivery_attempts : attempts
  temples ||--o{ panel : anchors
  panel ||--o{ observations : measures
  temples ||--o{ weekly_metrics : summarizes
```

## Reproduce in an empty test database

Validated on local PostgreSQL 18.6. Target PostgreSQL 15+ syntax including UNIQUE NULLS NOT DISTINCT. Verify the actual deployment version and availability of btree_gist in public. Use a disposable cluster with a trusted migration owner, a fresh database name and no production credentials. Run from this folder with psql and Python 3 available.

```sh
set -eu
export PGDATABASE=hg_test_phase3
createdb "$PGDATABASE"
for file in migrations/001_core.sql migrations/002_events.sql migrations/003_delivery.sql tests/check.sql
do
  psql -X -v ON_ERROR_STOP=1 -f "$file"
done
python3 tests/race.py
```

Each migration is transactional, ordered and intended to run once. The [constraint checks](tests/check.sql) roll back fixtures. [Concurrent tests](tests/race.py) commit synthetic rows and require a new empty migrated test database on each run. Never enable Python optimization during these checks. Test-only dates and byte strings are fixtures.

## Verification record

| Check | Local result |
|---|---|
| Apply all three migrations on two clean databases | Passed |
| Public correction, IST day mismatch, append-only history, cancellation terminal, withdrawal, transactional outbox count | Passed |
| Pending guest reply, duplicate logical delivery and unsupported reminder lead | Rejected as expected |
| Two sessions confirm overlapping slots | Second waited, then SQLSTATE 23P01. Adjacent interval committed |
| Two sessions submit revision 2 | Second waited, then SQLSTATE 23505. First reason remained and two total outbox rows existed |

No production migration or Oracle connection. This is the persistence layer. API policies, account authorization, data encryption, worker dispatch, restore rehearsal, field approval and load testing are still pending. Before deployment review the [service requirements](transactions.md), especially the separation of database and service enforcement.
