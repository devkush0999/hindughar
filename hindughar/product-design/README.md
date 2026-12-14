# HinduGhar • Ayodhya pilot

[Interactive prototype](HinduGhar.html) · [Desktop preview](Desktop.png) · [Phone](Mobile.png) · [Local edition](Ayodhya.png) · [Invitation](Invitation.png)

HinduGhar.com aur AyodhyaWale.com founder ne purchase kiye hain. Dono ka proposed use is offline prototype mein hai. DNS, hosting aur real users ko touch nahi kiya. **Browser mein HinduGhar.html kholen.** Phone par top demo strip aur desktop par left panel se role badalta hai. Demo OTP 246810. Real details enter na karein. Refresh ya Reset se state clear hota hai. January 2027 ka fictional schedule aur custom illustrative artwork hai. Mandir, locality, time aur affiliation verified nahi hain.

## Pehle 5 minute

1. Event kholen. Purana aur naya samay dekhein. Ek ghanta pehle ka reminder save karein. Event ke mandir ko follow karke alerts chunein. Report a mistake se correction submit karein.
2. Mandir samiti mein report dekhein. Event kholkar time badlein, publish karein aur public view par same event verify karein. Cancel karne par Saved se reminder hatega aur cancellation public page par rahega.
3. Family host → Create invitation → demo verification → family event title, 18 Jan 2027, HG123 → approved guests → preview → submit. Venue review mein private title hide hota hai. Confirm karne par host view par lautenge.
4. Open as guest → Request as Seema → Switch to host → Approve guest → Open as guest → RSVP. Phir host side se access revoke karke guest view dobara dekhein. Reset karke link-only, public aur venue-only compare karein.
5. AyodhyaWale entry chunein. Locality se seedha mandir kholen. HinduGhar entry par same saved state dekhein. Language switch profile aur preview controls mein hai.

## Domain decision

| Entry | User need | Proposed production route | Measure |
|---|---|---|---|
| HinduGhar.com | Family link, search aur saved temples across districts | /, /t/{slug}, /e/{opaque-id} | Confirmed notice se reminder, 28-day second action |
| AyodhyaWale.com | Local poster, QR aur samiti ki weekly khabar | Pilot redirect to hindughar.com/ayodhya with source tag | Visitor → locality → event → useful action |
| Invite | Recipient-controlled details | Only hindughar.com/i/{random-secret} | Access denials, revokes, RSVP completion |

Ek event ID, ek publisher aur ek correction history rakhein. Public QR ko stable public route par bhejein. Private link ko campaign redirect, analytics aur social preview se alag rakhein. Source tag mein family ya temple preference na jodein. Dono domains ke liye independent account system ki zarurat pilot mein nahi dikh rahi. Ayodhya demand aur committee access validate hone tak local edition ko hypothesis rakhein. Kisi official authority se affiliation imply na karein.

## Design review

- Main palette deep berry #772343, paper #FFFBF5 aur marigold #FFCC75. Headline ke neeche exact latest time aur crossed-out old time. Hindi default aur English switch. Real listing ke pehle samiti-approved recent photo aur independently checked schedule lagayein.
- Public page bina sign-in. OTP demo host ke liye hai. Private default hai. Samiti venue/time approve karti hai. Host guest approval decide karta hai. Public event ke liye separate explicit public consent hai.
- Report aur publish do alag actions. Cancellation ko public rakhna zaroori hai kyunki purane links forward hote rahenge. Static images se update ka promise avoid karein.
- User test mein 5 local elders, 5 outstation devotees aur 5 hosts. Help dene se pehle time-to-find, wrong locality, old time read, wrong audience, backtracking aur self-completion record karein. 12/15 correct latest time aur zero private disclosure ko first design gate rakhein. Ye proposed targets hain.

## Build boundary

One-session React TypeScript interaction model. Ek family draft aur ek guest ka scenario. Role switcher demo control hai. Authentication, recipient identity, access checks, availability, persistent requests, SMS, delivery, device reminders, real invite links, live changes, QR generation aur server integrations simulated ya pending hain. Browser state ko secure private storage mat samjhein. App mein captured data reload par chala jaata hai. Samiti onboarding aur platform moderation production se pehle design karne hain. Demo browser testing native Android/iOS ya field validation ka substitute nahi hai.

Production mein server-enforced temple role scope, OTP throttling, register verification, guest-level grants, expiry/revoke checks, private no-store responses, revision conflicts, idempotent notification jobs aur audit trail implement karein. Compression aur list pagination ke saath low-end device par performance profile karein. Data mutations ke integration tests mein repeated approvals, stale calendar, cancellation after reschedule, network retry aur private link preview include karein.

## Reproduce

Node project in this directory. npm ci, npm run check, npm run build. npm test uses Chrome on macOS and regenerates screenshots in this folder. Update executablePath for another machine. React, Lucide, DM Sans aur Noto Sans Devanagari bundled hain. Notices licences folder mein hain.

Automated checks cover reminder save, private invitation review, guest approval, RSVP, revoke, committee edit, cancellation, mobile locality follow, bilingual controls, notice publish and home width checks at 320, 360, 390 and 430 px. Other paths need further testing before launch.
