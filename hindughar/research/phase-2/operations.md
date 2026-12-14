# Oracle pilot · deployment, recovery and scale

[System design](README.md) · [Data flow](data.md) · [Load worksheet](load-plan.csv)

## Host budget

The founder reports 2 OCPU and 12 GB. Confirm shape, OS architecture, region, quota usage, storage and networking in the tenancy before provisioning. If this is A1 Flex, build linux/arm64 images and confirm dependencies run on ARM. A 31-day month uses 1,488 OCPU-hours and 8,928 GB-hours. [Oracle's published allowance](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) is 1,500 and 9,000 respectively for A1. Do not budget a second continuous VM from that remaining allowance. Actual costs, eligibility and idle reclaim risk need monitoring. Free features for users do not eliminate SMS, storage, backup or operating costs.

| Component | Planning envelope | Initial control |
|---|---:|---|
| OS, proxy, monitoring | 2 GB | Rotate structured logs, cap retention, external uptime check |
| PostgreSQL | 4 GB | Start with 1 GB shared buffers, conservative per-query memory, review active query and vacuum metrics |
| Go API and HTML | 1.5 GB | Start with 12 pooled connections, 3 s public handler budget and bounded request bodies |
| Worker | 0.5 GB | Start with 4 DB connections, 2 delivery workers and 50 jobs per claim. Process only as many as can finish within lease. |
| Reserve | 4 GB | Filesystem cache, maintenance and bursts. Observe swap and memory pressure. |

Initial connection budget of 30 includes 12 API + 4 worker + 4 reporting, maintenance and migration + 10 spare including reserved connections. Never multiply per-instance pools without revisiting the total. Worker and API share 2 OCPU. Avoid competing CPU-heavy transformations. Measure disk growth weekly including WAL, temporary files, jobs and backup staging.

## Network and cache policy

- Expose only HTTPS and HTTP for redirect or certificate validation. Restrict operator access separately. Use private container networking for PostgreSQL and worker. No public DB port. Keep secrets outside images and repository. Separate database credentials by privilege including migrations.
- Static bundle and permanent non-sensitive artwork use content hashes and long cache lifetimes. Pilot public event, calendar and Home responses revalidate with the primary before reuse. Cache only rendered components keyed by revision, language and template version after a current visibility check. Never serve an old time when freshness cannot be checked. Disable stale-on-error for live notices. Private, staff and authenticated responses bypass shared caches and use no-store.
- Scope list validators to geography, filters, language, current publication generation and time boundaries. Skip conditional responses for time-dependent lists until these checks exist. Refresh visible notice on foreground, before a share or write, and at a bounded interval while connected. If unavailable, label deliberately saved public summaries as last checked and disable writes.
- Start with image targets of 60 KB thumbnail and 180 KB hero. Text loads first. Use an object store for approved variants. Keep a manifest of rights, expiry and removal owner. Avoid hosting video or running AI inference on the pilot host.

## Release pipeline

1. Local Compose and CI use disposable PostgreSQL, synthetic households and fake delivery adapters. Isolate staging from production credentials, databases and push destinations. Never assume an extra free host.
2. Pull request checks run Go tests and race tests, TypeScript strict checks, lint, migration tests, OpenAPI compatibility, policy matrix, concurrency tests and release-specific [acceptance scenarios](../phase-1/acceptance.md). Run browser tests for unauthenticated QR and protected history. Run native flows on Android and iOS test builds before B.
3. GitHub Actions builds pinned images for the verified host architecture. Publish immutable version identifiers. Use environment approvals for production secrets. Prepare Android internal and iOS TestFlight builds through Fastlane after account access and signing are verified. Separate bundle IDs, deep-link hosts and push projects by environment.
4. Take and verify a backup, deploy additive schema changes once, start compatible API and worker, run readiness and synthetic read checks, then enable a feature for a single approved temple. Retain compatibility with older app builds and outstanding jobs. Remove old columns only after the compatibility window and validated backfill.
5. On regression disable affected writes or sends, retain current data, revert API and worker to compatible image digests, then rerun the old-link and cancellation tests. A one-host release can interrupt service. Schedule changes outside festival windows. Never replay messages blindly.

## Failure response

| Signal | Immediate behavior | Recovery evidence |
|---|---|---|
| Database unavailable | Readiness fails. Block live confirmations and all writes. Show temporary failure, with dated public saves separately. | Restore DB connectivity, verify latest known notice and authority, then resume workers |
| Push service unavailable | Publication continues. Queue eligible jobs only. | Re-evaluate expiry, opt-out and revisions before draining. Compare attempts with accepted jobs |
| OTP outage | Public reading continues. New verification and sensitive reauthentication wait. | Validate test delivery and throttles. No login bypass |
| Host unavailable | Use pre-agreed committee phone, existing WhatsApp and noticeboard. External monitor alerts operator. | Rebuild on available host, reconcile off-host evidence and perform controlled reopening |
| Incorrect or private disclosure | Disable affected surface, revoke access and contain caches. Assign incident owner. | Document affected scope and verify denied access before restoring |
| Disk pressure or delivery backlog | Pause low-priority work and digest. Prioritize cancellations and interactive corrections. | Confirm healthy free space, queue age and public read latency |

### Backup and recovery drill

Daily encrypted consistent database backup plus restricted object manifest and media backup in separately controlled storage. Keep restore credentials separately. Proposed retention 7 daily and 4 weekly copies subject to capacity and deletion policy. Track checksum, age and last successful isolated restore. Rehearse weekly. Initial targets are RPO up to 24 hours with successful daily backups and RTO 4 hours subject to host availability. Neither has been proven.

During restore leave external sends disabled. Validate migrations, counts, sample QR, current revision, role expiry, revoked invitations and case history. Reconcile the gap using independent records of committee changes and withdrawals. If revocation history cannot be reconstructed, invalidate restored sessions and private links, reverify scope and keep questionable notices hidden until confirmed. Replace push registrations where needed. Suppress historic sends. Measure actual elapsed recovery time and record missing updates. Add continuous WAL archival if a day of possible loss becomes unacceptable.

## How to evaluate a million hits

Count **dynamic origin requests** separately from page opens, artwork requests, devices and actions. One million requests per day is 11.57 requests/s on average. The same million in 10 minutes is 1,666.67/s. If a million page opens each generate three uncached API calls, model three million requests. Averages are insufficient for a festival commitment.

Use [load-plan.csv](load-plan.csv) only against isolated authorized staging with synthetic data and mocked OTP/push. These are scenarios, not measured capacity. Start at the smallest row. Record host shape, build, dataset, traffic mix, timeouts, achieved rate, p95/p99, 5xx, CPU, memory, pool wait, locks and queue age. Warm and cold runs both matter. Apply pressure from a separate load generator. Recheck the normal workload after each step.

- Fixture proposal for A and B uses 3 sites, 1,000 historical and upcoming occurrences, 1 hot occurrence and 1,000 synthetic installations. Mix 70% event detail, 20% calendar and 10% temple reads. Separately submit an editor correction then cancellation under load. Try both evenly distributed and 90% single-link traffic. Suppress live outbound messages.
- Proposed gates at each sustained step are public p95 ≤500 ms, correction commit p95 ≤1 s over at least 30 independent synthetic edits, errors including timeouts <1%, no stale current detail on a fresh request after commit, connected active pages updated within 30 s and no obsolete job dispatched after a known cancellation. Measure p95 from the whole sample, not a mean of percentiles. Report already in-flight provider calls separately.
- Stop on privacy or state failure, resource exhaustion or sustained overload. Retry at a lower rate after tuning. Repeat passing steps three times. Record the highest stable tested rate, then reserve at least 30% headroom before setting any planning limit. Do not extrapolate from a short burst to daily availability.

## When to add infrastructure

| Observed bottleneck | First step | Next investment |
|---|---|---|
| Public reads dominate query time | Measure plans, indexes, response sizes, N+1 queries and single-link contention | Cache safe immutable projections at edge. Keep a current visibility check for mutable content. |
| More than one API instance needs shared hot data | Measure repeated reads and invalidation cost | Add Redis only for bounded cache or coordination with tested expiry and DB fallback. PostgreSQL retains authority. |
| CPU stays above 70% with latency breach after tuning | Remove heavy tasks and move worker to separate host | Load balancer plus stateless API replicas. Budget aggregate DB connections first. |
| Worker oldest eligible job exceeds 60 s for 5 minutes | Inspect provider limits, lock wait and batch size, isolate high-priority sends | Dedicated workers, then broker if database queue contention persists. Retain outbox and deduplication. |
| Database saturates or host outage exceeds recovery budget | Isolate reports, tune queries, prove restores | Separate or managed PostgreSQL with tested failover. Lag-tolerant aggregates alone may use replicas. |
| Search quality degrades across districts | Add verified aliases and benchmark index-backed search | Dedicated search service only with evidence of unmet latency or relevance needs. |

Track structured request IDs, safe route names, result classes and timings. Avoid raw URLs, phones, invite tokens, OTPs, message bodies and guest identities. Dashboard delivery acceptance separately from survey awareness. Set operating cost alerts and review the single-host risk with the founder before any uptime commitment.
