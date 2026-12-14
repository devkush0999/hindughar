# Release checks · Ayodhya pilot

[PRD](README.md) · [59 individual checks](screens.csv) · [Rules](rules.md) · [Field plan](ayodhya.md)

**Status · all production tests pending.** Visual review is complete. Prototype demo controls bypass permissions. Test production behavior in staging with fictional records and controlled accounts. Keep one dated result per platform, build, test ID, expected and observed result, evidence reference, owner and retest. Remove secrets and personal information from evidence.

## A · Public notices

| ID | Given and action | Pass condition |
|---|---|---|
| A1 | In M01 submit a claim. Attempt direct publishing before W04 approval and from another district after approval. | Both blocked. Reviewer must independently verify scope, callback and backup. W08 records the decision. |
| A2 | Create fictional A100 for 16 Jan 2027, 18:00 IST. Open QR, public share and local-domain link in a fresh browser without the app. | Same notice, correct district, timestamp and source. No install, OTP or permission prompt. |
| A3 | Two editors open revision 1. First moves 18:00 to 17:00. Second submits stale update. | Second sees conflict. Original QR, E01, E05, C01, H01 and T01 agree on 17:00. Old time accessible as “पहले”. No other occurrence changed. |
| A4 | Cancel at M08 twice with the same request. Reopen old link, then share from E08 and return. | One cancellation. Reason and timestamp retained. E05 shares cancelled copy, Back returns to E08. No “सभी आमंत्रित हैं”, reminder or highlighted cancelled time. Next valid event promoted or empty state. |
| A5 | Choose locality, search a Hindi and Roman alias, select one of two namesakes. Report an error offline then retry. | Correct locality persists. Report text retained and one reference created. Pending report cannot alter the public time. Samiti can resolve or escalate. |
| A6 | Test a missing time, empty result, offline reopen, media failure and duplicate suggestion. | No invented time or automatic listing. Stale public copy dated. Text usable without artwork. Manual duplicate review retains existing links. |
| A7 | Remove editor access from W07, retry open editor tab, attempt to remove last owner. Freeze and withhold a disputed notice. | Stale write and last-owner removal blocked. Withheld notice has no public details. Redacted history records actions. Verified backup can act on a different active scope. |
| A8 | Try expired OTP, resend, wrong code, role bypass, sign-out and account removal. | No protected content until verification. Pending route restored once. No code or identifiers in logs. Removal produces tracked receipt. |

**A gate** Product and field owners verify written authority, backup, correction hours and release copy. Rehearse with the first site before its public link. Observe three real event cycles before wider rollout. Where corrections are needed, record latency to the visible link. During outage, use existing committee communication channels.

## B · Device saves and follow

Test clock for B1–B3 is 15 Jan 2027 at 14:00 IST. A100 is active at 17:00 IST on 16 Jan. Reset the test fixture between scenarios.

| ID | Action | Pass condition |
|---|---|---|
| B1 | Try two days, one day, then one hour before. Move clock to 15 Jan 17:00. | Two days already disabled. One day initially points to 15 Jan 17:00 and disables at equality. One hour points to 16 Jan 16:00. |
| B2 | Deny permission, save quietly, reopen V01, return from settings with permission granted. | No promise of delivery. No duplicate. Only a still-valid explicit reminder choice can activate. |
| B3 | Follow changes and set a reminder. Correct start twice, retry worker, cancel before trigger. Open an old N01 entry. | One correction per device per eligible revision. No stale queued sends. Latest cancellation replaces active reminder. Old entry resolves E08. |
| B4 | Unfollow, edit a separate reminder, globally mute, then unmute after trigger. | Unfollow preserves independent reminder. Mute wins. No catch-up burst. Friday summary respects mode and empty weeks. |
| B5 | Open same URL on installed Android and iOS, cold start, background, signed out, no app and offline. | Latest event on connected clients. Browser fallback without app. No private cache. Back restores locality, filters and scroll. |
| B6 | Load W09 with 0 eligible households, a cohort of 4 and missing weeks. | NA for zero denominator, suppress small shared cohorts, blank stays unknown. Never display prototype metrics as live. |

**B gate** Check real permission states and notification behavior on Android and iOS. Save proof of opted-out, stale and duplicate handling. Do not report platform delivery as awareness.

## C · Closed family trial

| ID | Action | Pass condition |
|---|---|---|
| C1 | Create private invitation. Omit reference, correct it, submit twice. Committee returns conflicting slot. | One review. No sharing before approval. Reviewer sees only allowed fields. Host can edit and resubmit. |
| C2 | Forward to guest and stranger. Inspect link preview, page source, network response, notification, search and history before approval. | Zero private fields including title, host, venue, time or photo. Identity verification alone does not grant entry. |
| C3 | Approve one requester, deny another, edit first guest's reply twice and individually revoke. | One latest response. Host counts update. No guest can see others. Next view, resume, offline and Back cannot reveal revoked content. |
| C4 | Rotate, then revoke the new link. Test expiry boundary and direct access to G02. | Both obsolete links reach G03. Old grants invalid. Expired content cannot be fetched. |
| C5 | Repeat with venue-only, forwardable and public modes. Withdraw consent on the public one. | Venue-only has no card. Forwardable warns before sharing. Public needs consent plus publisher approval. Withdrawal removes discovery, active previews and sends. Warn about existing copies. |
| C6 | Change venue after approval and try to reuse old grants or reveal private draft through public conversion. | Fresh review and audience confirmation required. No unapproved content in public record, audit or logs. |

**C gate** Host, reviewer and engineering owner witness access tests. Confirm contact deletion process, incident owner and support path before real invites. If a mode fails, keep it disabled. Test forwarding exclusively with controlled accounts.

## Checks across release groups

- 320 px width, 200% text, Hindi matras, 48-unit tap areas, visible focus and keyboard navigation on staff web. Test screen readers on both mobile platforms. Keep original H01 styling while fixing conditional states.
- Public link on slow connection, no image, browser refresh and stale cache. Initial media targets from the [store study](../store-study/report.md) are 60 KB thumbnail and 180 KB hero. Publish or correct while exercising 100, 500 and 1,000 requests per minute. Record p95, failures, database saturation, queue delay and stale responses. These are rehearsal levels only.
- Rehearse backup restore before real content, confirm authorized scopes and cancellations survive, prevent replay of already delivered alerts. Stop rollout on unauthorized access, uncontained private exposure, unresolved incorrect notices or unauthorized fund collection.
- Known local demo gaps from [Home review](../home-review/review.md) include cancelled-state emphasis and stale attendance copy. The additional A4 and B3 checks cover these in implementation. User approval keeps the original visual direction.
