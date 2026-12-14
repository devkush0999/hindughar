# Stitch review • HinduGhar

[Local search demo](Local.html) · [Detailed flow map](map.md) · [Open project](https://stitch.google.com/projects/479958506897357498) · [Browse and copy screen prompts](index.html) · [Tap map](navigation.md) · [Route matrix](routes.csv)

**14 December 2026 · Visual review approved** for all 50 mobile and 9 desktop frames. Original H01 remains selected. The notes below are historical review observations and implementation checks. [Ayodhya PRD](../phase-1/README.md) · [Production acceptance](../phase-1/acceptance.md)

## How to read this handoff

The linked project is the editable design. PNGs are canvas references. The local index links each design prompt to its corresponding prototype screen. The earlier interactive prototype remains a separate test aid. All temple imagery, programme times, confirmations, alerts and invitations here are illustrations. Check spelling, imagery rights, screen reader output, scaling and service integration before launch.

| Branch | What I saw | Detail to verify before sign-off |
| --- | --- | --- |
| [H01](H01.png) | Hindi-first header, Ayodhya pin, search, painted temple and river scene, 5 pm large with former 6 pm struck out, four bottom tabs | Screen reader needs the word “पहले” on the old time. H01 is taller than the target viewport in the canvas. Keep tabs pinned while content scrolls |
| E01 | Full-stack details, CTA pair, date, change panel, verification, venue and correction entry | Check the lower whitespace on short phones. Keep confirmation visible above fold |
| [E02–04](Reminders.png) | One-hour selection, two-day stale option disabled, saved state with change/remove, permission-off alternative | Confirm 15 Jan 17:00 remains enabled only before that time. System permission is device-owned. Verify return from settings |
| [E05–08](Actions.png) | Share preview, 180-character correction, receipt HG27, cancelled notice without active reminder | Copied banner and required hint are feedback variants only. Switch cancellation preview to cancelled copy when sharing a cancelled notice |
| [T01–03](Temple.png) | Temple landmark, follow settings, next event, dated aarti and following state | A separate reminder must survive unfollow. Verify access to cancellation updates. Check entry labels against approved copy |
| [L01](District.png) | District picker with Ayodhya selected. Removed the rollout assumption from the brief. | Check against the current project before implementation. |
| [L02–S03](Search.png) | Area choice, two same-name results, manual review suggestion and receipt. | Check against the current project before implementation. |
| [N01–D03](Drawer.png) | Updates, Hindi and English choices, help and left drawer. Confirmed that the initially clipped drawer was corrected. | Check against the current project before implementation. |
| [C01–V01](Calendar.png) | Selected date, changes, cancellation, filters, saved alerts and followed temples. | Check against the current project before implementation. |
| [P01–A02](Account.png) | Profile workspace, notification choices, private account controls, phone sign-in and OTP. | Check against the current project before implementation. |
| [F01–F05](Family.png) | Private family creation, booking reference, audience, preview and venue review. | Check against the current project before implementation. |
| [F06–F08](Manage.png) | Host access, invite requests and revocation. | Check against the current project before implementation. |
| [G01–G03](GuestFixed.png) | Private gate, approved invitation and unavailable invitation. | Check against the current project before implementation. |
| [M01–M03](Samiti.png) | Verification, editor inbox and private slot check. | Check against the current project before implementation. |
| [M04–M06](Publish.png) | Notice draft, confirmation and publication. | Check against the current project before implementation. |
| [M07–M10](Revision.png) | Schedule edits, cancellation, report triage and delegate history. | Check against the current project before implementation. |
| [W01–W03](Staff.png) | Staff sign-in, operational overview and claims inbox. | Check against the current project before implementation. |
| W04–W06 | Verification, reported notices and duplicates. | Check against the current project before implementation. |
| W07–W09 | Staff roles, activity and pilot outcomes. | Check against the current project before implementation. |

## Canvas and review status

[All 59 frames](Canvas.png) · [Guest correction](GuestFixed.png) · [Test walkthrough](walkthrough.md)

All 50 mobile and 9 desktop frames rendered. The original guest gate combined conflicting states. The revised pending gate hides approval, denial and event information. The drawer was also corrected to fit its labels. The earlier images are references from the design process. The latest editable project takes precedence. Stitch reports connected actions. Full interaction testing was carried out on selected paths of the offline version only. Stitch uses Hindi on desktop and the local admin uses English.

[Claim](Admin4.png) · [Cases](Admin5.png) · [Duplicates](Admin6.png) · [Permissions](Admin7.png) · [Audit](Admin8.png) · [Pilot metrics](Admin9.png)

## Clickable review

[Open the 59-screen prototype](HinduGhar-UX.html) · [Stitch design](https://stitch.google.com/projects/479958506897357498)

59 Stitch frames visually confirmed at handoff. The canvas images are snapshots, including alternate states. The prototype is a separate local implementation of all 59 routes. The menu above the phone jumps to a design state, including staff and guest scenarios. It intentionally bypasses access gates for design review. Switching a frame does not clear test state. Reload for a new session. Do not use real personal information.

- H01 → select a locality → find Anand → distinguish two temples → follow → notification preference. H01 → event → reminder → saved. C01 → filters → cancel or apply.
- D01 → Family → use 9876543210 with demo code 246810 → send to committee → confirm slot → guest access request → host approves → RSVP → F06 revoke.
- M02 → publish a notice, then M06 → change the 16 January sample time → cancel. W04 → confirm the callback check → approve scope. W05 → give a reason and freeze publication. Verify M02 and W08.
- Staff web starts at W01. Enter a demonstration email and 246810. Metrics are hypothetical. All permissions, OTP, visibility, approval, report, reminder and sharing flows are design examples. No external notifications or booking activity. Language selection is a preference preview. No full English translation. Route rendering and selected local paths were tested in Chrome. Stitch connections require separate device testing.
- Run npm ci, npm run build, npm run check and npm test in this directory. Browser test uses Chrome on macOS. The previous [local search prototype](Local.html) remains separate. The screen index contains individual prompts and links.
