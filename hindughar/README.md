# HinduGhar

| Folder | Contents |
|---|---|
| [research](research/proper.md) | Product research, design references, pilot plans, database migrations and API contracts |
| [backend](backend/README.md) | Go and PostgreSQL API |
| [mobile](mobile/package.json) | Expo app and frontend tests |
| [admin-web](admin-web) | Staff and committee sites, web shell and shared TypeScript packages |

Phase 6.9 · Ayodhya · [Approved design](research/stitch-design/navigation.md) · [API contract](research/phase-4/README.md) · [Architecture](research/phase-2/README.md)

The mobile, committee and admin development clients use fictional Ayodhya data. The mobile event history is read-only. Sign-in and account actions use the local API simulator.

## Local setup

Use Node 24.3 or newer within the 24.x line and npm. Node 25 on the development Mac is outside the installed Metro engine range. The system installation was left alone. Run from the hindughar directory. With a version manager use the supplied .nvmrc.

```sh
node --version
npm ci
npm run check
npm run build:mobile
```

| Command | Purpose |
|---|---|
| npm run web | Public site and both portals on http://localhost:5175 |
| npm run admin | Staff demo on http://localhost:5173 |
| npm run committee | Committee demo on http://localhost:5174 |
| npm run android | Build and install a local Android development client with Android Studio SDK and an emulator or device |
| npm run ios | Build and install a local iOS development client with Xcode and a simulator on macOS |
| npm run mobile | Start Metro for an already installed development build |
| npm run mobile:go | Start the Expo Go QR on local Wi-Fi. The phone needs an Expo Go version that supports the project SDK |
| npm run api:validate | Validate the Phase 4 contract. First run `npm --prefix research/phase-4 ci --ignore-scripts` |
| npm run check | Strict web and mobile type checks, Node tests and both Vite builds |
| npm run build:mobile | Export Android and iOS JavaScript bundles. No signing, store upload or native binary creation |

## Boundaries

- mobile uses Expo SDK 58 and TypeScript. The development IDs are com.hindughar.mobile.dev. Select production IDs and signing separately.
- admin-web/admin and admin-web/committee are independent Vite applications. admin-web/web-shell shares the demo only. Real staff and committee permissions must be enforced on the server.
- admin-web/shared/types models the getEvent preview. admin-web/shared/api-client takes a transport and checks public identity and shape via admin-web/shared/validation. admin-web/shared/mocks holds synthetic revisions. No network credentials or live backend needed. The preview validator is intentionally limited. Phase 6.5 provides generated types and public query hooks.
- admin-web/shared/design-tokens and admin-web/shared/translations contain starter values. Phase 6.2 provides a shared design system for both themes. Do not publish these demo screens.
- npm workspaces include only mobile and the admin-web workspaces. The existing research, prototypes and phase-4 validator keep independent dependency trees.

## Checks and next step

The GitHub Actions workflow at repository root runs the checks on changes to application sources. No secrets, signing or publishing required. The Phase 6.1 local checks used Node 24, headless Chrome for both web apps at 360 px, and Expo exports for both mobile platforms. Device startup, accessibility, native signing and hosted CI execution remain unverified.

## Phase 6.2 · Design system

Use [shared tokens](admin-web/shared/design-tokens/src/index.ts) for spacing, radius, elevation, touch targets, typography and paired status colors. The [mobile theme](mobile/theme.ts) follows the device setting. The [web adapter](admin-web/web-shell/src/theme.ts) maps those tokens to CSS variables using light-dark() on modern browsers. The original [H01](research/home-review/stitch-a.png) is the approved light reference. The dark palette is a proposed extension.

- Hindi uses Noto Sans Devanagari at 500 and 700. DM Sans handles Latin labels and times. Both are packaged locally. Reserve serif type for the wordmark. Leave text scaling enabled. On native, select the script when calling text(role, language).
- Use a status icon and explicit text together. Hide obsolete time on cancellation and label the previous time on changes. Prefer per-icon native imports to keep Metro exports small.
- Use touch targets of at least 48 logical units. Keep controls flexible when text grows. Test focus, contrast, 320 px layouts and 200% text. Run npm run check and npm run build:mobile without a simulator.
- Phase 6.2 verification covers contrast checks, static exports and browser interactions. Native appearance, screen readers and text rendering on real devices remain to be checked in a later device pass.

## Phase 6.3 · Component usage

[Mobile controls](mobile/src/ui/controls.tsx) consume the root ThemeContext. [Web controls](admin-web/web-shell/src/controls.tsx) inherit the CSS variables from the workspace. Use the existing preview to exercise the components with synthetic data.

| Component | Behavior |
|---|---|
| Button | Primary or secondary, disabled and loading. Keep the accessible action name stable. |
| TextField | Visible label, optional hint, inline validation. The calling form owns values and errors. |
| Card and Feedback | Group related information. Provide a retry or reset action on errors and empty results. |
| Loader | Named activity indicator. Announce the current operation. |
| Overlay | Controlled sheet for revision selection or dialog for source details. Parent owns visibility. |
| EventCard and StatusBadge | Hindi event state, source, IST dates and a clearly labelled previous time. Cancellation hides scheduled times. |

In either web preview open संशोधन इतिहास. Enter an invalid symbol for validation, B for the empty state and A100 for the available revisions. Select revision 3 to inspect cancellation. Keyboard Escape closes the dialog and returns focus to the trigger. The demo only switches fixtures. No real notice changes or notification requests are made.

Run npm run check and npm run build:mobile for regression checks. Later device testing should cover keyboard avoidance, hardware Back, focus after dismissal and accessibility announcements.

## Phase 6.4 · Mobile navigation

[Typed routes](mobile/src/navigation/routes.ts) · [Root navigator](mobile/src/navigation/AppNavigator.tsx) · [Link and access policy](mobile/src/navigation/policy.ts)

Root stack → left drawer → घर, कार्यक्रम, मेरी सूची, प्रोफ़ाइल. Each tab has its own native stack. The shared Event and Temple screens sit above the tabs. The public mock event ID is A100. Use घर → मंदिर खोजें → श्री आनंद मंदिर → कार्यक्रम देखें. Back returns to the temple and then the search query. The history and source overlays remain inside the event preview.

- Main and local URLs support /e/A100 and /d/ayodhya. The development scheme accepts hindughar-dev://e/A100. Only the main HTTPS origin accepts /invite with an opaque fragment, opening a neutral gate. The fragment is discarded. No guest access, token exchange or sensitive navigation state is implemented.
- Android intent filters and iOS associated domains are declared in app.json. Native dependency changes require rebuilding the development client later. Before external links can be verified, configure signed application identifiers and host the appropriate association files on both domains. No domain or signing configuration was published.
- Access retains only an allowlisted area while signed out. Demo identities exist only in development. Real OTP, role refresh and server authorization are pending. Staff web stays separate. District, language, settings, filters and protected workspaces are navigation placeholders.
- Tests exercise link parsing, cold and warm delivery ordering, guarded destinations and React Navigation router transitions. Hardware Back, gestures, verified link handoff, accessibility and device rendering still need native testing. The mock preview uses revision 2 initially.

## Phase 6.5 · Shared API layer

[Schema source](research/phase-4/openapi.json) → [generator](admin-web/shared/codegen/generate.mjs) → [operation types](admin-web/shared/types/src/index.ts). Run npm run api:generate after editing the contract. Commit generated schema.ts and routes.ts together. npm run check rejects drift. Only the generator uses a separate TypeScript 5 dependency.

- All 88 operations have generated types and route metadata. The active RTK Query endpoints are listDistricts, listLocalities, searchTemples, getTemple, listEvents and getEvent. Phase 6.6 adds a scoped locality picker and a mock suggestTemple mutation.
- All three clients start with mockTransport(). The injectable fixture adapter works in Metro and Vite without service workers. Unimplemented mock operations fail explicitly. The historical selector only displays local sample revisions. Remove that selector when enabling a real endpoint.
- [Store](admin-web/shared/api-client/src/store.ts) caches only public reads. Use currentData while changing arguments. Invalidate both the affected event ID and Event LIST after a future publish or cancellation. Mobile observes AppState focus. Web listens for focus and reconnect. Native network reachability is deferred.
- [HTTP transport](admin-web/shared/api-client/src/transport.ts) takes separate trusted HTTPS origins, a per-scope credential reader and a session expiry callback. Use createClient for uncached commands, supply a response guard, and reuse the same UUID for retries of one intent. Do not automatically replay writes. Live calls require real origins, platform credential storage, browser CSRF setup and a session provider. The demo session stores only role state. No real sign-in or OTP exchange is enabled.
- [Tests](mobile/tests/api.test.ts) use isolated stores and stubbed HTTP responses. No production requests, external messages or device launches are required.

## Phase 6.6 · Home and temple discovery

The [mobile screens](mobile/src/discovery) use the [approved H01](research/home-review/stitch-a.png) as their layout reference. Only the artwork region is visible from the bundled design image. Replace it with a separate licensed high-resolution asset before release. The live labels, controls and programme cards are React Native elements. The demo uses a fixed 15 January 2027 14:00 IST clock and fictional records.

| Try | Expected |
|---|---|
| Home → main card → temple | Latest time first, previous time labelled, tap through to the correct profile. History preview is restricted to A100. |
| Pin → Ayodhya → नया घाट → लागू करें | Empty feed with a way back to the area picker. Closing without Apply preserves selection. |
| Select पूरा ज़िला and search Anand or आनंद | Two temples with distinct landmarks. Back restores the search. Recent terms can be removed. |
| Search a missing temple | Submit a fictional name and locality. Repeated identical submissions in the same session reuse a mock receipt. No public listing is created. |
| Profile → मंदिर से जुड़ें → मेरी सूची | Review preferences, change area and reopen the saved temple. Confirm removal separately. |
| सभी देखें → फ़िल्टर | Apply one or more categories or reset. Pending times and cancellations stay distinct from active timed notices. |

Scope, recent terms, follows and receipts are in memory. No data goes to a real committee, notification service or backend. Production requires durable preferences, signed request IDs on writes, permission-aware alerts, live time and paginated results. Native interaction and visual checks are deferred by request.

## Phase 6.7 · Event details and actions

[Event detail](mobile/src/navigation/EventDetail.tsx) and [action sheets](mobile/src/events) share the current public revision. Demo time is fixed at 15 January 2027, 14:00 IST. Free entry is assumed only for the pilot fixtures.

| Flow | Manual acceptance check for a future device build |
|---|---|
| E01 | Open A100 from Home or a deep link. Check 17:00 replaces 18:00 and history cannot change the active event. |
| E02–E03 | Select one hour before and allow notifications. Expect 16 January at 16:00 IST. One day before is still available, two days before is disabled. Edit, close, remove the reminder and verify the event stays in Saved. |
| E04 | Deny permission. Save quietly or open Settings and return. Confirm the selected time explicitly. A103 has no start time and supports quiet saving. |
| E05 | Preview, copy the demo URL or dismiss native sharing. A revision change invalidates the preview. No delivery receipt is implied. |
| E06–E07 | Try an empty form, then a reason and 1–180 visible characters. Retry unchanged text after a transport failure with the same key. The demo reference leaves publication unchanged. |
| E08 | Open A104 from Updates. Confirm historical timing, cancellation reason, temple navigation and cancellation-only sharing. No reminder action is available. |

Rebuild the native development client for Clipboard, Crypto and Notifications before device QA. Native permissions, settings, clipboard and sharing interact with the OS. Share only fictional information. Demo links deliberately use an invalid domain. Saves and reports use one in-memory mock installation and reset on restart. No local alarms, push registration, real delivery or committee submission occur. Before release connect installation credentials, replace the pilot clock, reconcile revisions and permission changes server-side, and verify physical-device behavior on both platforms.

## Phase 6.8 · Saved, calendar and notification centre

| Screen | Device QA checklist |
|---|---|
| V01 | Save A100 with a 1-hour reminder and A101 with a 24-hour reminder. A101 comes first. Quiet saves follow timed reminders. Reopen to edit. Dismiss removal or confirm and check temple follows stay intact. On a failed refresh, check the last successful fetch time and retry. |
| C01 / C02 | Pick 16 January for A100, 17 January for A101 or 18 January for the cancellation. Combine type and locality. Return from detail and check date retention. Switch weeks or reset to all dates. |
| N01 | The Home bell initially counts two unread device deliveries. Mark one read, filter, change locality, reopen the latest notice and open the weekly digest in Calendar. Family summaries are fetched separately only while signed in and focused. They route to the existing guarded family entry. |
| P02 | Mute from notification settings. History, follows and saved choices stay intact. Check the muted message in Saved and event details, then unmute. |

The pilot uses one temporary mock installation. Each focused device screen refreshes its data. Device lists read cursor pages and render ten rows at a time. The public event cache can show the previous check during a failed refresh in the same session. The calendar starts at the fixed pilot day in India. Device timestamps for fetches use the actual system clock.

Before rollout, replace demo session and family access screens, connect installation registration, push delivery and durable storage, and load device pages incrementally with server unread totals for large inboxes. Follows still use the Phase 6.6 session store. Native behavior needs device QA.

## Phase 6.9 · Sign-in and account

| Screen | Device QA |
|---|---|
| A01 | From Profile, Family or the private invite gate, open sign-in. Check the reason and privacy sheet. Use demo mobile 9876543210. Back returns to the caller. |
| A02 | Enter a wrong code, then 246810. Check the 30-second resend cooldown, five-minute challenge expiry, number editing and return to the protected destination. |
| P01 / P03 | Open the account and check the masked mobile. Cancel sign-out, then confirm it and reopen the account as a guest. |
| P03 removal | Confirm the request, verify with a fresh OTP, submit, and check the pending reference. |

The local simulator uses the published fictional credentials and sends no SMS. Tokens stay in memory and Redux holds the navigation session only. Session refresh runs in-process. Closing and reopening the app requires a new login. The mock receipt records a request without deleting data. Live transport, secure durable credentials, scoped permissions, provider configuration and physical-device QA are production integration work.

## Deployment

The [Vercel configuration](vercel.json) builds one site with the public home at /, the admin demo at /admin/ and the committee demo at /committee/. Import the GitHub repository with Root Directory set to `hindughar` and Node.js 24.x. The combined site uses fictional data. Staff authorization and the live API connection are separate implementation work.

Run `npm run check:web` or `npm run check:mobile` from this directory. From `backend`, use `go test ./...`. The Backend workflow builds a Linux ARM64 release for the [Oracle deployment](backend/deploy/README.md).
