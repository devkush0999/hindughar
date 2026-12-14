# Home design review · H01 and H01B

[Compare screens](index.html) · [Open approved H01 prototype](baseline.html#H01) · [H01B comparison](HinduGhar-UX.html) · [Stitch project](https://stitch.google.com/projects/479958506897357498)

**Approved visual design · [Original H01](stitch-a.png)**

The founder selected the original Home. Keep its layout, illustration, event card and navigation. H01B remains a comparison only. The measurements and changes below document that experiment. The original prototype still needs a separate cancellation-state fix before release. The founder has since approved the full visual review. See [Phase 1](../phase-1/README.md) for the launch scope and [A4](../phase-1/acceptance.md) for the cancellation test.

| Priority | Finding | Decision and evidence |
|---|---|---|
| Blocker | The original local Home still emphasized the time of a cancelled event. The cancellation detail invited attendance. | Separate cancellation with a reason and link to E08. Promote the next active event. Remove the invitation and reminder from cancelled detail. Checked in local Chrome. |
| High | A small strike-through alone could leave two competing times. | H01B uses “नया समय शाम 5:00 बजे” and “पहले शाम 6:00 बजे था”. The local event button has an explicit Hindi accessible name. Announcement on TalkBack and VoiceOver remains unverified. |
| High | People planning a trip need to know the notice source. | Surface committee and timestamp on the changed event. Production should use the actual publisher and revision time. Sample copy is illustrative. |
| High | A fixed highlighted event and appended new events could be out of order. Newly published entries disappeared when choosing a calendar date. | Sort by date and time and apply locality before choosing the first card. Match published and public family events to the calendar date. |
| Medium | A single local event left an unexplained blank section. | Show an empty message and a control to widen the area. |
| Medium | Home controls measured as small as 44 CSS px. | Revised in-app Home controls measure at least 48 CSS px. The reviewer toolbar is outside this measurement. |

## Browser checks

Local Chrome measurements include the review toolbar above the mobile viewport. “Rows” counts complete upcoming rows below the featured event on initial load, excluding partial rows. The sample feed contains three secondary events.

| Browser size | Baseline rows | Revised rows | Horizontal overflow |
|---|---:|---:|---|
| 320 × 640 | — | 0 | No |
| 360 × 800 | — | 1 | No |
| 390 × 844 | 1 | 2 | No |
| 430 × 932 | — | 3 | No |
| 1360 × 910 desktop preview | — | 2 | No |

The smallest screen needs scrolling for the list. The main card is given priority. No conversion, comprehension or preference lift is inferred. The two art styles differ across Stitch and the local prototype. Compare within each pair.

## Interaction checks

The test covers menu, bell, district, search, card, all events, upcoming row, three other tabs, scroll restoration, single locality, cancellation and its details. The existing 59-route regression also ran at 320, 390 and 1360 px. These are design checks. Authentication, notification delivery and role enforcement remain simulated. Neither a live deployment nor a real booking was performed.

## Field test before acceptance

Use 5 older local readers, 5 outstation devotees and 5 family hosts. Alternate which design is shown first. Show one version for five seconds. Ask “कौन सा कार्यक्रम है, कहाँ है और अब कितने बजे है?” Record the first answer verbatim. Use a second example with a different time to avoid recall. Ask who supplied the update and what a guest should do if the event is cancelled. Any repeated wrong-time reading deserves a copy or hierarchy revision. Small tests identify confusion, they do not establish statistical superiority.

## Reproduction

Run npm ci, npm run check, npm run build and npm test in the extracted folder. The checks use Chrome on macOS. baseline.html is an unchanged snapshot of the earlier demo. Review tests regenerate the local preview images. The new folder is self-contained.
