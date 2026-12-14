# HinduGhar · Feature-by-feature business logic

**Ayodhya pilot · Phase 1 · v1.1 · 14 December 2026**

[PRD](README.md) · [Screen acceptance](screens.csv) · [Decision tests](decision-tests.csv) · [Release checks](acceptance.md)

**How to use this document** Pick a screen in [the implementation index](feature-map.csv), read its numbered module below, then run the corresponding decision tests when the implementation exists. [Shared rules](rules.md) still apply. For ambiguous cases this specification sets the working default. It keeps the approved visual baseline, four tabs and free launch. Proposed numeric limits and privacy choices are listed at the end for founder review.

## Shared contract

- Check release availability, current identity, role, temple or district scope, ownership and current object state on **every** protected read or action. A visible menu, old session or shared URL grants no extra rights. A person with multiple roles must use the appropriate workspace. Staff roles never confer guest access.
- Use the service clock. Display all programme dates in Asia/Kolkata. Treat each time interval as including its start and excluding its end. At the expiry instant access ends. Never infer confirmation from a device clock.
- Trim surrounding whitespace and normalize Unicode for matching. Count visible grapheme clusters, including Hindi conjuncts as user-visible units. Reject blank or invisible-only required values, preserve legitimate Indic shaping, escape user text for display and never silently truncate. All lengths below apply after trimming.
- Retry the same logical submission with the same request identity. Return the original safe result once authorized. Changed input under the same identity needs a new submission. A stale version cannot overwrite newer data. On uncertain network outcome reconcile before resubmission. Never show success or enqueue alerts before the write succeeds.
- Validation failure keeps editable content with an inline reason. Never persist OTPs in drafts. On access loss clear protected content, including back-stack previews. Only previously checked public information may be read offline, with its check time visible. Writes require a connection.
- Hide unavailable release actions. Direct links to disabled protected flows return a neutral unavailable view. Public pages remain readable. In particular B cannot depend on family modules in C.

## 01 · Phone verification and account lifecycle

**P01 P03 A01 A02** · Public reading, reporting, device saves and following work as a guest. Host, private guest request and committee tools require verified identity. Staff use W01.

1. A01 records the pending destination and reason. Accept an optional +91 prefix and separators, normalize to ten ASCII digits beginning 6–9. Validate structure locally and at submission. An OTP challenge proves control of the number only. Do not reveal whether an account already exists.
2. A02 accepts six digits including leading zeroes. Proposed limits are 5 minutes validity, resend after 60 seconds, 5 wrong attempts per challenge and 3 sends per number in a rolling 15 minutes. On reaching the cap show next eligible time. A successful resend replaces the earlier code. Editing the number abandons the challenge. Concurrent successful submissions consume the code once.
3. On success restore the destination only after checking it still exists and is allowed. An expired invite goes to G03. A pending committee claim goes to M01. A visitor who backs out returns to public context. Never silently approve, publish or submit a pending form.
4. P03 shows public privacy information even when logged out. Signed-in actions require account ownership. Sign-out clears private caches, queued protected actions and account-bound notifications. Public device-local preferences remain, with an explicit clear-device option for shared phones.
5. Deletion follows requested → reverified → restricted → closed. Issue one trackable receipt after re-verification, end sessions, invalidate guest grants, close owned invite links and stop account-specific sends. Withdraw family public copy pending review. Preserve committee-owned public notices with institutional attribution. If sole owner, freeze administration and route transfer to staff without keeping the departing account active. Support records resolution, deletion exceptions and completion separately.

## 02 · Home, discovery and calendar

**H01 L01 L02 S01 S02 S03 T01 C01 C02** · Public, no GPS. First local entry opens Ayodhya district. An explicit temple/event link opens its own context without replacing the saved home locality. Only Apply changes that preference.

| Action | Decision | Fallback |
|---|---|---|
| Search | Accept 1–80 visible characters. Collapse spaces, compare case-insensitively against approved Hindi/Roman aliases. Rank exact, prefix, then contains. Break ties by locality then ID. | Blank shows removable device recents. No match offers S02. Never automatically select a namesake. |
| Suggest | Require temple name and locality each 1–100, selected district and optional landmark up to 120. | A retry reuses its receipt. Similar suggestions flag W03 review without exposing another submitter. S03 never confers verification. |
| Choose feed | Filter by visible public state and applied geography first. Feature earliest future exact start, ties by ID. Include changed occurrences once at latest date. | Unknown time stays under the date. Cancelled and past rows remain labelled history. No eligible hero offers widen area or next date. |
| Calendar | Use IST occurrence start date. OR within selected temples or categories, AND across groups. Empty group means all. Apply commits, Back discards, Reset clears filters only. | Scope change drops incompatible temple filters with feedback. Date changes remove the old placement and show the new date on the record. |
| Temple | Show landmark, dated aarti schedule, separate next approved event and publisher status. | Never convert daily aarti into a confirmed event. Missing or disputed information loses active verification language. |

## 03 · Event details and sharing

**E01 E05 E08** · Resolve the same occurrence on browser, app, QR, Ayodhya entry and notification tap. Re-fetch before sharing. Never trust status from the referring card.

| Current condition, in precedence order | User sees | Actions |
|---|---|---|
| Missing, withdrawn, withheld or outside visibility | Neutral unavailable page | Public Home. No cached fields, sharing or scheduling |
| Cancelled | E08 with date, public reason, source and previous time as history | Share cancellation, next temple event, report. Back from E05 restores E08 |
| End reached, or IST date ended without explicit end | Past record without a claim of attendance | View source, report, next event |
| Unknown time | Dated, awaiting time confirmation | Share qualified notice or report. No timed alert |
| Started, before end | Published start time with date | Details, current share and report. No advance reminder |
| Future confirmed or changed | Latest time first and previous date/time labelled if revised | Share, report, venue, reminder when B enabled |

A newly discovered cancellation overrides an open reminder or share sheet. A copied link remains stable. Static images and prior messages may be stale, so date the preview and include the live link. Clipboard success requires a successful copy. System share dismissal means no confirmed send.

## 04 · Help, reports and moderation

**E06 E07 D03 M09 W05** · E06 attaches the exact public object and observed version. D03 uses a general case without an unrelated event. Require category and 1–180 characters. Show a warning against entering private details. No phone required.

- On acceptance issue a reference. Received → assigned → resolved, dismissed or escalated. A reference alone cannot expose report text. Retry after timeout returns the same receipt. A pending case never modifies the public notice.
- Authorized temple reviewers see scoped schedule claims. Before correction compare the observed revision with current content. If already fixed, attach resolution to that revision. Otherwise send the reviewer through M07 or M08. Dismissal requires a reason. A reporter cannot approve their own change through a report.
- Privacy complaints, disputed authority and unauthorized fundraising go directly to scoped staff. Staff may withhold the affected notice, freeze publishing separately, preserve a redacted audit and assign a reviewer. Restoration needs recorded resolution, rechecked consent and current authority. Escalate a missed staffed correction target to the backup. No automatic publication on timeout.

## 05 · Follows, reminders and updates

**T02 T03 E02 E03 E04 V01 N01 P02** · Store one follow per temple per device, one save per occurrence per device and at most one active lead time for each saved occurrence.

| Condition | Product behavior |
|---|---|
| Silent follow or list-only save | Save without prompting. Neither enrolls the device for outbound changes. |
| Alert mode selected | Explain the permission, then ask. On denial show E04 or a silent follow option. A silent fallback requires explicit selection. Settings return recomputes eligibility before displaying success. |
| Lead time chosen | Subtract exactly 1, 24 or 48 hours from start. Require trigger strictly later than now. Save replaces prior choice after acknowledgement. Failure leaves the previously valid choice visible. |
| Unfollow or remove | Unfollow stops only temple messages. Remove reminder keeps list entry and temple follow. Removing the saved event also cancels its reminder after confirmation. |
| Material time, date, place or cancellation change | Take union of eligible change followers and event reminder devices. Deliver at most once per occurrence, revision, device and message type. Text-only edits update the record quietly. |
| Revised trigger in past or time unknown | Suppress old alert and retain a quiet save with a change notice if eligible. User selects a fresh lead time when possible. |
| Global mute or device permission loss | Stop outbound sends, retain preferences and show status. Unmute schedules only still-future choices. No catch-up burst. |
| Friday summary | One per device Friday 09:00 IST, only selected temples and public future events in the following 168 hours. Exclude cancelled or hidden records. Skip empty digest. |

At dispatch recheck device preference, active revision, status, trigger, permission where observable and prior sends. Superseded jobs exit quietly. E03 confirms a scheduled request, never guaranteed delivery. N01 distinguishes read status from delivery. Reopen latest record on tap. Guest notices stay generic and route to G01, host requests to F07 after authorization.

## 06 · Drawer and language

**D01 D02** · Back closes drawer without changing tabs. Preserve caller, scroll, filters and permitted draft on language switch. Default Hindi. Enable English only when every enabled UI action, validation and accessibility label in the flow has a translation. Original committee text retains its source language. Guests entering host tools return through A01. Pending applicants see their claim, active delegates see M02. Staff web has no drawer link.

## 07 · Committee authorization and delegation

**M01 M02 M10 W03 W04** · Application requires temple, district, trust or committee name 1–120, requested role, verified primary contact, distinct backup contact and evidence reference 1–120. Existing approved temple remains independent of a new claimant.

| Current state | Required decision | Next state and rights |
|---|---|---|
| Draft | Applicant submits complete request | Pending, own claim receipt only |
| Pending | Assigned reviewer requests missing evidence with reason | Returned, editable by applicant. Resubmit to review |
| Pending | Independent callback and reference, scope, backup, expiry and recheck date recorded | Active only for assigned roles and temple. No self-approval |
| Pending | Reviewer rejects with reason | Closed. New evidence requires a fresh review |
| Active | Dispute, expired role or removal | Frozen, expired or revoked. Stop writes immediately including open forms |
| Frozen or expired | Independent reviewer reassesses authority and expiry | Explicit reinstatement with new audit record. Revoked appointment requires new application |

Editor drafts. Publisher authorizes public changes. Venue reviewer checks slots. Temple owner manages named delegates within approved scope after re-verification. Backup needs an accepted assignment and relevant rights. No delegate grants a higher privilege than they hold. M02 temple switch clears prior scoped content and rechecks access. M10 shows only that temple's redacted history.

## 08 · Publish, edit and cancel

**M04 M05 M06 M07 M08** · Editor may save incomplete private drafts. Before publication validate the [required event fields](rules.md), title and place each 1–100, one enabled category, a real future start or explicit time pending on today or a future date, and end strictly after start if supplied. Do not accept an end without a start. Set confirmation time and actor from the service. Pilot occurrences are individually approved.

1. M05 previews exactly what will be public. Require an active publisher for that temple and explicit confirmation of the displayed revision. Editing the draft invalidates the confirmation. A second publish attempt for the same draft returns the same occurrence. Flag a similar time and title for review without silently merging separate programmes.
2. M06 produces a stable public URL, short ID and dated QR. If artwork generation fails, keep the working link and retry only the artwork.
3. M07 shows old and proposed values, requires a real difference and a 1–180 character public-safe reason. Revalidate future timing and venue. Updating a single occurrence leaves all siblings untouched. A stale edit shows current values and requires a new confirmation. Keep history and update public surfaces together.
4. M08 requires the intended occurrence, current revision, reason and explicit confirmation. Allow cancellation of an active future or unknown-time notice. Once started, route early closure or historic inaccuracies to staff review. Cancellation is terminal. Replacement programmes receive a new ID.
5. On accepted change invalidate stale views and queued actions, recompute reminders, then expose the new share preview. If notification processing fails, keep the latest publication visible and retry only eligible alerts. A withheld notice stays unavailable even when the underlying event is cancelled.

## 09 · Family draft, venue and publication consent

**F01 F02 F03 F04 F05 M03** · Verified host sees own records only. Initial mode is approved guests. Collect temple, locality, title 1–100, exact future IST start, optional end, private booking reference 1–80 and optional message up to 500. Revalidate before sending and before confirmation. This is an offline-booking check.

- Draft → submitted → returned or venue confirmed. Return requires a reason. F05 preserves inputs and disables sharing while pending. Host can withdraw a pending request. A late approval cannot resurrect a withdrawn submission. If the start passes during review, require a revised slot.
- M03 sees temple, location, times and private reference only. Verify against the actual register. For the same exclusive space, two intervals conflict if each starts before the other ends. Adjacent slots can coexist. If end or space is uncertain, hold for manual clarification. Recheck conflicts at confirmation. Record reviewer, timestamp and reference without exposing reference to guests.
- F04 renders the audience's actual view. A venue approval never creates a public notice by itself. For a public card require separate consent to exact copy and a publisher decision. After edits invalidate affected approval before any new sharing. Changing slot or audience immediately suspends old sharing and grants, withdraws public copy and requires fresh review.

| Mode | After venue confirmation | Forward, withdrawal and RSVP |
|---|---|---|
| Approved guests | F06 enables protected link | Each new reader passes G01 independently. Only approved guest can RSVP. |
| Anyone with link | Require host acknowledgement that anyone with a forward may read | No discovery or anonymous RSVP. Host can invalidate the link. |
| Public | Wait for consent and publisher sign-off. Show only approved fields in E01 | Withdrawal removes public details, discovery and pending sends. Public status never makes guest identities visible. |
| Venue only | Close as an internal slot | No URL, F06 sharing, public preview or alerts. |

Host cancellation closes the invitation and all grants immediately. Notify the venue reviewer to reconcile the register separately. Withhold any associated public family notice until the publisher verifies cancellation. Releasing a digital slot does not cancel an offline booking.

## 10 · Guest approval and revocation

**F06 F07 F08 G01 G02 G03** · The current invite version, host ownership, guest identity, grant and expiry must agree. All restricted previews remain generic. No private offline mode.

| Actor and request | Decision and next view |
|---|---|
| New visitor with valid private link | G01 → A01 if required → explicit access request. One pending request per account and invite version. Host sees chosen display name 1–60 and masked number. |
| Host approves or denies | Only active owner can decide a current pending request. Approval unlocks G02 for that identity. Denial keeps G01 neutral and blocks repeat requests on the same version unless host reopens. |
| Approved guest replies | Yes or no until the start instant. Update one response per guest. Changing yes to no subtracts one yes and adds one no. Approved without reply counts as waiting. Pending requests counted separately. |
| Individual revoke | Remove grant and exclude reply from active counts. Other guests retain access. Existing reader gets G03 on next check. |
| Rotate or revoke all | Reverify host and warn about prior copies. End old version, grants, pending requests and active replies. Rotation alone creates a new link. Old links always reach G03. |
| Expired or cancelled | Reject pending approvals, responses and subsequent private reads. G03 has only public Home. Closing access wins over a concurrent RSVP. |

Restricted access expires 24 hours after recorded end. With no end use next IST midnight plus 24 hours. For 16 January without an end the cutoff is 18 January 00:00 IST. Earlier withdrawal, revocation or cancellation wins. Proposed removal of closed event-specific guest contacts and replies within 30 days. Record completion or a reviewed exception without retaining invitation text in the audit.

## 11 · Staff access, duplicates and audit

**W01 W02 W06 W07 W08** · W01 requires separate work identity, second factor and active assignment. Unauthorized deep links reveal no counts or case metadata. W02 queue totals use exactly the same scope as drill-down. Unassigned claims are visible only to authorized district reviewers.

- W06 compares district, locality, landmark, alias, authority and linked notices. Flag suspected duplicate, choose candidate canonical ID and preview impact. A distinct reviewer must confirm. Until a manual resolution passes link and permission checks, keep both records separate. Preserve public event URLs and deduplicate follows. Never inherit another temple's publishing rights or private grants. Automatic merge stays deferred.
- W07 requires reauthentication for role or scope changes, a reason, expiry and an active replacement before removing a last owner. Reject self-elevation and recheck simultaneous requests. Revocation applies immediately to existing sessions.
- W08 stores actor, scope, action, timestamp, redacted change, reason and outcome. Restrict read access to authorized audit scope. No raw contacts, evidence documents, tokens or private text. If a required audit record cannot be recorded, do not approve a privileged write. A safety hold must remain in place until explicitly resolved.

## 12 · Pilot results

**W09** · Analysts see scoped aggregates only. Apply district, week, channel and cohort filters consistently. Use [pilot definitions](ayodhya.md) for matched awareness, coverage and repeat. Deduplicate households using the separately consented register. If unavailable, display “matched data unavailable”. Do not substitute devices or extrapolate from visits. A zero denominator is NA, measured zero remains 0, missing stays blank. Suppress shared groups with fewer than five households, including breakdowns that reveal them by subtraction. Label incomplete 28-day windows. Do not count a share sheet open as an independently shared invitation.

## Decisions before real rollout

| Owner | Proposed default to verify | When it matters |
|---|---|---|
| Founder | A public notices → B follows → C invitations. Free across all enabled functions | Before committing release scope |
| Product and engineering | OTP limits in 01, text limits, 09:00 Friday digest, device-only saves | Before production configuration and user copy |
| Host and field coordinator | Register verification, exclusive spaces, corrected booking process and independent backup | Before venue checks |
| Founder and operations | Invite expiry, removal within 30 days, handling deletion exceptions and incident owner | Before real private data |

These are product decisions for implementation. Field permissions, app behavior, production delivery and operational readiness require evidence separately.
