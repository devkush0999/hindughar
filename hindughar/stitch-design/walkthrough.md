# HinduGhar design review · 14 December 2026

[Prototype](HinduGhar-UX.html) · [Screen index](index.html) · [Full route diagram](map.md)

The screen selector is a review tool. It can jump to any route, including staff and protected examples. Close the prototype or refresh to clear local state. Never enter production data.

| Start | Walkthrough | Passing result |
|---|---|---|
| [Home](HinduGhar-UX.html#H01) | Ask a family member for the new time before they open the card | They say 5 pm on 16 Jan and recognize 6 pm as the old time |
| [Location](HinduGhar-UX.html#L01) | Pick Ayodhya and फूल बाग, return to Home, search Anand | Two similarly named temples have distinct areas |
| [Alerts](HinduGhar-UX.html#E02) | Try 2 days before, save one day before, switch to M07. Change 17:00 to 13:00. Inspect V01 | Expired options disabled. The item remains in Saved without a stale alert |
| [Family](HinduGhar-UX.html#F01) | Enter demo mobile 9876543210 and OTP 246810. Confirm private visibility. Submit for review. Use the committee preview, grant access from host and revoke | Private event title hidden during venue-only review. A revoked guest sees no details |
| [Committee](HinduGhar-UX.html#M02) | Draft, preview and publish a test event. Inspect it in public view. Return to M06 and cancel the sample event | Existing event and new publication are distinct. Cancelled sample stays visible |
| [Staff](HinduGhar-UX.html#W01) | Open with prefilled demo email and 246810. Inspect a claim. Try approval before callback. Freeze publication and open M02 | Incomplete checks block approval. Publishing is disabled after the freeze |

## Differences to resolve before development

- The Stitch project uses illustrated ghat imagery. The offline prototype uses original placeholder artwork. Replace both with temple-approved visuals in production.
- The local demo has example form values and a simulated calendar. The screen selector deliberately supports independent review of alternate states. OTP, permissions, identity, sharing, staff authorization and moderation are UI demonstrations.
- The calendar and form states are examples. Full recurrence, real QR links, production translations, server validation, live delivery and audit retention require implementation.
- Test each selected language at large text sizes. Always announce the old and new time separately. Verify that date, temple and private information stay out of unapproved previews and logs.

