# HinduGhar · Product rules for implementation

[Feature business logic · 12 modules](business-logic.md) · [59-screen implementation index](feature-map.csv) · [Decision tests](decision-tests.csv)

[PRD](README.md) · [Screen checks](screens.csv) · [Release scenarios](acceptance.md)

These are proposed pilot rules. They specify what a person can see and do across browser, Android, iOS and staff web. They do not claim that the prototype enforces access.

## One public notice, one latest version

- Each temple has an internal identity, public name, locality, district, landmark, aliases, source, last check and authorized publishing scope. Same names in separate places remain separate records.
- Every occurrence has one permanent public ID. Example `hindughar.com/e/A100` is fictional. AyodhyaWale.com opens Ayodhya and resolves matching public links to the same record. Keep attribution separate from identity. Never put phone numbers or guest names in links.
- Each public release requires temple, occurrence, category, Hindi title, approved public place, local date, exact start or explicit unknown, optional end after start, IST, status, source, publisher scope, confirmation time and revision. Display IST even when the reader is abroad. No inferred end time. If a start time is unknown, show “समय की पुष्टि बाकी है” and disable reminders.
- Render the first upcoming confirmed, timed, in-scope event on H01 after filtering. Break ties by public ID. Show notices with unconfirmed times in a separate dated section. A changed event moves to its new date. A cancelled event remains in the day's history and at the old link. On an empty day say “इस दिन का कोई कार्यक्रम अभी तय नहीं है” and offer the next date or wider area.
- Pending and rejected reports never overwrite published content. Any new publish, correction, cancellation or withdrawal checks current authority and expected revision again. Two competing editors see the winner's revision before retry. Repeating a confirmed operation produces one revision and one set of eligible alerts.

| Transition | Who initiates | What readers see |
|---|---|---|
| Draft → review → confirmed | Editor drafts, authorized publisher confirms | Public only after confirmation. Venue verification alone cannot publish. |
| Confirmed / changed → changed | Scoped publisher, reason required | Latest time first, previous date/time labelled, committee and check time. Same URL. |
| Confirmed / changed → cancelled | Publisher or authorized backup, public-safe reason | “कार्यक्रम रद्द हुआ” first. Old time clearly historical, no attendance invitation or reminder. E05 shares the cancellation. |
| Confirmed / changed → past | End time, or close of the IST day when no end exists | Dated past record. After start remove advance reminders. Do not imply the programme actually happened without confirmation. |
| Public → withheld | Staff safety decision or host withdrawing public consent | Remove from discovery and share previews, disable sends and show generic unavailable page. Log restricted reason. |
| Withheld → restored | Authorized reviewer plus revalidated publisher | Recheck audience, consent, active authority, date and status. Never revive a cancelled occurrence. |

A cancellation is terminal for the pilot. Rescheduling a still-active event is a correction. A new programme after cancellation gets a new ID. Freeze blocks publishing and editing. A separate withholding decision hides suspect live content. An expired claim must not show an active verification badge.

### Copy contract with a fictional event

| Situation | Visible line | Allowed action |
|---|---|---|
| Changed | अब शाम 5 बजे · पहले शाम 6 बजे था | Latest details, reminder, share, report |
| Cancelled | कार्यक्रम रद्द हुआ · समिति ने 15 जनवरी को सूचना दी | Share cancellation, next programme, report |
| Offline | आखिरी बार 15 जनवरी, दोपहर 2 बजे जाँचा गया | Read last checked public notice, retry. Block stale sharing and new scheduling until refreshed. |
| Alerts denied | सूची में सेव है। सूचना बंद है। | Open settings or keep quiet save |
| Private forward | निजी निमंत्रण · देखने के लिए अनुमति लें | Verify and request access |
| Revoked or expired | यह निमंत्रण उपलब्ध नहीं है। | Public Home |

## Saved, followed and notified are separate states

| User action | Result |
|---|---|
| Follow silently | Device retains temple in V01. No alerts. |
| Follow changes | Material changes and cancellations for that temple. No routine marketing. |
| Friday digest + changes | Changes plus one Friday overview of next seven days, proposed 09:00 IST. Skip empty digest. |
| Save a reminder | One alert per occurrence and device, 1 hour, 1 day or 2 days before start. Opt-in includes changes or cancellation for that event, explained on the sheet. |
| Deny permission | Explicit list-only save. If delivery becomes unavailable later, show alert off. A settings return checks permission and current time before confirming any pending choice. |
| Unfollow | Stops that temple subscription. A separate reminder survives. Removing a reminder keeps the temple subscription. |
| Global mute | Stops outbound alerts and digest. Retains saved state. On unmute, only future alerts qualify. |

Use device-local preferences for the pilot. Explain that reinstalling or changing devices can lose local saves. Recheck latest status before dispatch and when opening any alert. Suppress stale queued reminders. Replace a changed reminder only if the newly calculated trigger is still future. If it passed, show the change, turn the old reminder off and offer another valid lead time. A follower with a reminder receives one correction per revision on that device. On cancellation invalidate outstanding jobs, remove active controls and retain a dated read-only record. Previously delivered messages and screenshots cannot be recalled. Offline or unsupported clients must never guarantee delivery.

## Family invitation and venue boundaries

Host verifies account before F01. F02 confirms a booking made separately. Require future date and exact time, locality, venue and reference. Keep the reference out of every invitation, guest view, notification, analytics event and public URL. Conflicting or changed slot returns to review. Submission has one stable request ID. F05 has no share action until the relevant approvals exist.

| Mode | Required first | Reach after a forward |
|---|---|---|
| Approved guests, default | Confirmed slot, verified guest identity and explicit host approval per guest | Generic envelope. New reader asks separately. Only a current grant sees G02 and can edit their own yes/no response. |
| Anyone with link | Confirmed slot and explicit host acknowledgement of forwarding risk | Any holder of the current link sees intended content. No search, public listing, guest list or anonymous RSVP. Warn against personal details. |
| Public | Confirmed slot, explicit consent to exact public copy, publisher approval | Public E01 with only consented fields. Never expose private message, booking, RSVP list or host phone. |
| Venue only | Confirmed by authorized committee | Internal slot only. No invite URL, public indication, guest actions or follower alerts. |

- Private requests expose only slot, venue and booking reference to M03. Committee reviewers cannot open private invitations. Public copy needs separate review. Venue and time confirmation gives no endorsement of a host or guaranteed admission.
- Viewer permissions are checked each time protected details are requested or resumed. Private prefetch, analytics, share previews, search, logs and notification text must expose no content. On offline, logout, denial, expiry or revocation clear protected views. Old Back history cannot reveal them. A downloaded screenshot may remain outside the service.
- A guest denial removes the pending action. Individual revoke removes that guest only. Rotation invalidates the old link, requests and grants, and produces a fresh link. Revoke-all produces no new link. Warn before either. Reapplying requires a new decision. An invalid link opens G03.
- An approved change to slot or audience suspends sharing, removes any public copy, invalidates old grants and requires fresh review and consent. Never convert a private draft to public in place without a new preview. Use separate records for a private paath and a public bhandara.
- Proposed expiry for restricted links is 24 hours after recorded end, or 24 hours after the end of the event's IST day when end is unknown. On cancellation close access immediately. Proposed deletion of event-specific guest contact and responses within 30 days after closure. Confirm retention and deletion processes before introducing real family data.

## Operations and exceptions

| Owner | Authority and fallback |
|---|---|
| Reader | Browse without sign-in. For E06 choose time, place or other, trim whitespace and count 1–180 user-visible characters. Preserve text on retry. Reference appears only after submission. |
| Host and guest | +91 and ten local digits, six-digit code. Offer edit number and resend countdown. Wrong, expired, repeated and throttled attempts keep information hidden. Restore pending route after verification, never auto-submit a sensitive action. |
| Committee | Named representative, scoped editor, publisher and backup. Independent callback, scope, evidence reference and recheck date before activation. An editor can publish only with assigned publishing rights. Withdrawal or expiry removes rights immediately. |
| District reviewer | Triage claims, suggestions, duplicates and safety reports only in assigned area. Request evidence, return, freeze, withhold or restore with reason. Monetary solicitation or private disclosure requires immediate containment. |
| Staff administrator | Separate work sign-in and second factor. Reverify before role changes. Prevent loss of last active owner. Audit role changes and decisions with redacted before/after, timestamp, actor and reason. No shared committee credentials. |
| Support | Sign-out clears protected data. Reverified deletion request issues a case ID. Track owner, status, resolution and confirmation. Check pending committee ownership transfer, disclose applicable exceptions and isolate account from public access while handling the request. |

Suggested pilot form limits for development fixtures are title 1–100, locality 1–100, private reference 1–80, public correction or cancellation reason 1–180 visible characters after trim. Preserve valid Indic characters. Test boundary values and reject empty text. Production OTP provider, delivery budget, data handling and escalation contacts remain implementation decisions.
