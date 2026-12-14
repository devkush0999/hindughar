# HinduGhar · Phase 2 · System architecture

**Phase 3 · PostgreSQL** · [Schema and ER diagrams](../phase-3/README.md) · [Column dictionary](../phase-3/columns.csv) · [Transactions](../phase-3/transactions.md)

**Ayodhya pilot · 14 December 2026 · Architecture proposal v1.0**

[Product contract](../phase-1/business-logic.md) · [Screen ownership](ownership.csv) · [Data and delivery](data.md) · [Oracle, deployment and scale](operations.md)

## Pehla technical decision

Samiti shaam 6 ka bhajan 5 baje kar deti hai. Bahar rehne wala parivaar purana WhatsApp link kholta hai. Link wahi rahega. Browser aur app current published revision padhenge. Samiti ko save karne ke liye hazaaron notifications deliver hone ka intezar nahi karna padega. Agar worker band hai, correction phir bhi dikhega.

Use one Go codebase with explicit feature boundaries, two process entry points and one PostgreSQL primary. This follows the [project-specific pilot plan](../proper.md). Go is a proposed choice for this project given the earlier learning goal. The usual Node/Prisma stack would be viable with the same contracts. Avoid running a second application backend for the pilot.

| Decision | Starting choice | Why and cost |
|---|---|---|
| Service | Go standard HTTP router, pgx pool, SQL migrations, sqlc typed queries | One transaction spans approved edit, audit and job. SQL and query plans are visible. Requires disciplined module ownership. |
| User surfaces | React Native + TypeScript for Android/iOS. Public pages rendered by Go templates. React + TypeScript static staff application | Public links render with JS disabled. Separate staff entry. Native and web share contracts and design tokens, with separate rendering tests. |
| Background work | Same release image, separate worker command, PostgreSQL jobs | Survives process restart. Shares disk and CPU with public requests, so bound batches and observe contention. |
| Caching | Immutable assets cached, mutable status read from primary. No Redis initially | Keeps withdrawal and cancellation simple. Costs a DB read on each current notice. |
| Infrastructure | One OCI VM, Docker Compose, Caddy, external object storage and off-host backup | Small operational footprint. Host failure takes down web, writes and alerts together. |
| Deferred | Service splitting, managed broker, cross-region failover, search cluster | Revisit against the [capacity gates](operations.md). No availability or throughput guarantee. |

## Deployment view

```mermaid
flowchart TB
  QR["WhatsApp / QR / browser"] --> Edge["Caddy · HTTPS"]
  Mobile["React Native · Android / iOS"] --> Edge
  Staff["Staff browser"] --> Edge
  subgraph VM["OCI · 2 OCPU / 12 GB"]
    Edge --> Web["Go API process · HTML and JSON"]
    Edge --> Static["Staff and committee JS bundles"]
    Static -. "browser calls API" .-> Web
    Web --> DB[("PostgreSQL primary")]
    Worker["Go worker · timers and delivery"] --> DB
    Backup["Backup task"] --> DB
  end
  Web --> OTP["OTP service"]
  Worker --> Push["Push gateway"]
  Worker --> Media["Approved media store"]
  Backup --> Vault["Separate backup storage"]
```

### Domain routing

| Entry | Destination | Data boundary |
|---|---|---|
| ayodhyawale.com | Temporary redirect to hindughar.com/d/ayodhya or matching public /e/{id} | Allowlisted public routes and campaign codes only. No alternate accounts or mirror writes. |
| hindughar.com/e/{id} | Canonical public HTML or verified native app link | Same query as mobile detail, no login. Dated preview image points back to the live URL. |
| hindughar.com/invite | Generic invitation shell, web fallback when app absent | Secret carried in fragment and exchanged in request body. Never redirect through local brand or external analytics. |
| hindughar.com/committee | Responsive authenticated workspace for A | Same commands and checks as mobile M screens in B. |
| staff.hindughar.com | Isolated static bundle and same-origin staff API proxy | Distinct identity and host-only session. Staff routes unavailable on consumer origin. |

These are planned routes. DNS, TLS, Android App Links, iOS Universal Links, staff identity and provider credentials have not been configured. Test fragment preservation through actual forwarding apps. If lost, show generic unavailable and request a fresh complete link. Never weaken the gate.

## Code boundaries

```text
mobile/src/     app, navigation, features, design-system, generated
admin-web/        committee, staff, shared-ui
backend/cmd/         api, worker
backend/internal/    identity, directory, notices, cases, delivery,
                     authority, invitations, staff, insights
backend/platform/    config, postgres, httpserver, telemetry, providers
backend/web/         public templates and assets
research/phase-4/    OpenAPI and examples
admin-web/shared/    shared TypeScript packages and generated types
db/                  migrations, queries, synthetic fixtures
deploy/              compose, proxy, release checks, restore runbooks
```

Each Go module owns HTTP handlers → application service → repository. Handlers parse typed inputs and return safe error codes. Services enforce policy, own transactions and define small provider interfaces. Repositories use parameterized SQL and the transaction supplied by the service. A cross-module change calls the owning module through a narrow service interface inside that transaction. Only the composition root wires actual implementations. No HTTP calls between pilot modules. Workers call the same service rules as interactive requests.

| Business modules | Owner | Authoritative writes |
|---|---|---|
| 01, 06 | identity | Sessions, re-verification, account removal. Drawer and language are local UI state. |
| 02 | directory | Temples, aliases, areas and suggestions. Calendar reads current notices. |
| 03, 08 | notices | Occurrences, public revisions, publication and cancellation |
| 04 | cases | Reports, escalation and resolution. Safety holds call notice and authority services. |
| 05 | delivery | Installations, preferences, alert schedules, inbox and delivery attempts |
| 07 | authority | Claims, scope, expiry, delegates and backup |
| 09, 10 | invitations | Slot review, consent, invite versions, grants and RSVP. Public copies go through notices. |
| 11 | staff | Staff access, duplicate review and audit interface |
| 12 | insights | Restricted panel imports and aggregated pilot outcomes |

[Ownership CSV](ownership.csv) maps every approved screen to its first release, owner and Phase 1 test IDs. Ownership denotes the lead module. M03 still requires authority and W05 requires staff authorization.

## Client architecture

- Root stack handles public event, invite gate and modal sheets above the drawer and four tab stacks. Preserve each tab's scroll and locality. Persist only the allowlisted public destination for cold start. Revalidate after login and on foreground. No automatic replay of a sensitive action.
- Redux Toolkit owns selected geography, enabled features and UI preferences. RTK Query owns server reads, request cancellation and cache invalidation. Keep form drafts scoped to screens. Use listener middleware for connectivity and foreground refetch. Introduce Saga only if multi-step orchestration outgrows these flows.
- Key lists by district, locality, IST date, filters and language. The occurrence ID links detail, calendar, temple and home cache tags. Reject an older response after a newer revision. Refetch on focus, notification tap and before share. Only deliberately saved public summaries may appear offline, clearly dated. Recheck live before actions.
- Keep invitation bodies, booking references and recipient identity out of persisted Redux, debug traces and analytics. Use ephemeral component state for protected details. Clear protected screens on background or loss of access. Store session secrets in OS-backed storage per [React Native security guidance](https://reactnative.dev/docs/security). A generic push is a hint to fetch authorized content.
- Virtualize feeds, reserve image dimensions, defer below-fold media and support large Hindi fonts and dark theme. Content stays usable if art fails. Test 320 px, 200% text, TalkBack and VoiceOver. A uses responsive web for every enabled workflow. C includes the browser guest flow.

## Delivery sequence and handoff

1. **Walking prototype in staging** · Synthetic scoped publisher → confirmed notice → QR → unauthenticated browser → correction → cancellation → audit. Validate old links from a second client with the worker stopped.
2. **Release A** · Real authentication, claims, backup delegation, directory, case resolution, roles, public web and recovery rehearsal. Block rollout until the [A checks](../phase-1/acceptance.md) and field permissions pass.
3. **Release B** · Native verified links, installation-scoped preferences, worker, delivery, opt-out and W09. Test supported Android and iOS devices. Public browser detail remains available.
4. **Release C** · Venue concurrency and invitation isolation tests before any private trial. Enable each audience independently. Stop affected flow on exposure.
5. **Next design work** · Phase 3 schema and migrations should implement the [invariants](data.md). Phase 4 freezes OpenAPI and generates client types. No production code, deployment or external accounts changed by this document.
