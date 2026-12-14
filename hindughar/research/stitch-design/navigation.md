# HinduGhar | Stitch design handoff

[Design project](https://stitch.google.com/projects/479958506897357498) · [Earlier interactive prototype](../product-design/HinduGhar.html) · [Growth study](../store-study/report.md)

## Visual foundation

All UI labels are Hindi first. HinduGhar.com is the product, AyodhyaWale.com the local entry to H01 in Ayodhya. Same public event IDs, same four tabs. Sample data only. Friday 15 Jan 2027, 14:00 IST is the pilot clock. No official affiliation or live service implied.

| Token | Value | Rule |
|---|---|---|
| Paper / surface / ink | #FFF9EF / #FFFFFF / #291B26 | Text on flat surfaces, never on a busy image |
| Primary | #772343 with white | Exactly one primary decision per sheet |
| Accent | #FFC363 on #772343 | Doorway logo and forward arrow. Use dark text on gold |
| Verified | #0D6055 on #E3F4ED | Scope + person or office + timestamp |
| Changed | #94350F on #FFE8CD | Pair status with explicit old and new time |
| Hindi | Noto Sans Devanagari 500 16/24, 700 22/30, 700 28/38 | Avoid tracking on conjuncts, reserve space above matras |
| English and digits | DM Sans 500/700 | Tabular times. Serif brand wordmark only |
| Grid | 390 × 844, 20 gutters, 8 spacing, 16 radius | 48 touch targets, safe areas, 320 width, 200% text test |

## Navigation contract

```mermaid
flowchart TD
 Root --> PublicLink
 PublicLink --> E01
 PublicLink --> InvitationGate
 Root --> Drawer
 Drawer --> Tabs
 Tabs --> H01
 Tabs --> Calendar
 Tabs --> Saved
 Tabs --> Profile
 H01 --> E01
 H01 --> FindTemple
 H01 --> Location
 H01 --> Updates
 E01 --> Reminder
 E01 --> Share
 E01 --> Report
 E01 --> Temple
 Temple --> Follow
 Drawer --> Host
 Drawer --> Committee
 Host --> VenueReview
 Committee --> VenueReview
 InvitationGate --> Approval
 Approval --> RSVP
 Root --> StaffLogin
 StaffLogin --> AdminWeb
```

Use one root native stack with full-screen public details and modal sheets above a drawer containing the four tab stacks. Back dismisses the active sheet, returns to its caller with scroll, selected locality and search intact, then pops that stack. Cold public links back to district Home. Same event tapped twice reuses the route. Preserve drafts on interruption, confirm discard. Host and committee are role workspaces. Platform admin is a separate guarded desktop experience with no public drawer entry.

| Surface | Reach | Exit |
|---|---|---|
| H01 Home | Open app or district link | Home second tap scrolls up |
| Bell | Updates → relevant event revision or expired notice | Back to inbox |
| Pin | District → locality → Apply | Replace H01 scope, preserve follows |
| Search | Alias / area → matches → temple → next programme | Back restores query |
| Hero / programme row | E01 with immutable public ID | Back restores caller |
| All events | Calendar tab in active locality | Preserve date filter |
| Drawer | Language, help, family tools, authorized committee, sign in | Back closes without switching |
| Deep invite | Token gate, proof of identity, host approval | Never render protected details before grant |

Review order is depth first. Finish the active branch and confirm that its submit, back, error and empty states are covered before starting a sibling. State variants may use one component. Do not treat these specifications as implemented connections in Stitch.

## Home → Event details, including every action

| ID | Tap or trigger | Required interface | Completion and fallback |
|---|---|---|---|
| E01 | H01 hero, list row, shared link | Saturday 16 Jan, 17:00 IST replaces 18:00. Committee confirmed 15 Jan 14:00. Venue, free entry, reminder, share, report | Latest revision. Cancelled E08 overrides all scheduled actions |
| E02 | Bell CTA | Sheet shows chosen programme, new time, options 1h, 1 day or 2 days before with actual alert date | 2 days disabled for this clock. Back keeps previous preference |
| E03 | Save → permission granted | Confirmation 16 Jan 16:00 IST. Change or remove, see Saved | Same event and device update in place. Never stack two alerts |
| E04 | Permission denied | Show settings handoff and explicit list-only choice | Recheck on resume. No delivery promise. Keep content usable |
| E05 | Share icon or family button | Preview latest time + public permalink + copy + system share | Copied feedback, share dismiss returns E01. No success claim after share sheet |
| E06 | Report | Wrong time / venue / other, details, submit | Blank form error, preserve text on network failure |
| E07 | Report submitted | Reference and scope of review | Return to same revision until reviewed |
| E08 | Cancellation | Dated notice with reason and original time. No reminder CTA | Share cancellation, inspect venue, clear pending reminder |
| T01 | Venue row | Photo and district, follow state, upcoming notices and dated daily timings | Back to E01, next event reuses E01 |
| T02 | Follow | Changes, weekly digest + changes, silent. Confirm | Followed view, edit or unfollow with confirmation. Saved event alerts independent |

Presentation rules apply to all branches. Avoid invented popularity metrics. Loading uses reserved layout; empty search offers an actionable suggestion. Offline saved context includes the last check time. Never surface a cached private card after revocation. Confirmed venue and verified committee are different claims. Never render a payment action. All actions must work without location permission. Anonymous browsing and public links stay available.

## Role boundaries and acceptance

| Context | Minimum view | Forbidden exposure | Back or failure |
|---|---|---|---|
| Anonymous visitor | Search and dated public notice | Attendee list, booking reference | Open public notice without login |
| Family host | Own draft, guest requests, permissions | Other families | Keep draft, ask before discard |
| Forwarded private invite | Generic envelope and request | Host, photo, venue or time until approved | Expired guest returns to public home |
| Committee approver | Venue, date, time, reference and consented public copy | Private title, message and guest list | Return reason to host |
| Publisher | Own temple, event revisions, approved media | Authority for unrelated temple | Stale write → compare new version |
| Platform staff | Assigned district or authorized case | Personal lists or full proof by default | Denied → request access. Log sensitive decisions |

### Checks for design review

1. Show Home for five seconds to an older reader. Ask for the place, next event and latest time. Record whether they read the old one first.
2. Start from a forwarded event with notifications disabled. Complete a list-only save and prove the UI makes no alert promise.
3. Search the shared name in both scripts. Ask the user to choose the correct area without help.
4. Try private, public, venue-only and forwardable modes with fictional data. Ask what a stranger with a screenshot can see.
5. Compare notice before and after a time edit. The original link should resolve to the new version and a cancelled event cannot offer a reminder.
6. Audit the desktop experience with a restricted reviewer. Check keyboard order, masked details, permission denial, restoration and duplicate handling.

