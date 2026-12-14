# HinduGhar · Frontend workspace

Phase 6.3 · Ayodhya · [Approved design](stitch-design/navigation.md) · [API contract](phase-4/README.md) · [Architecture](phase-2/README.md)

Three runnable development entry points share one fictional notice. Switch between revisions to check the original 18:00 time, the corrected 17:00 time and a cancellation with no active time. These screens verify the setup. Approved H01, production navigation, authentication and full API integration are scheduled separately.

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
| npm run admin | Staff demo on http://localhost:5173 |
| npm run committee | Committee demo on http://localhost:5174 |
| npm run android | Build and install a local Android development client with Android Studio SDK and an emulator or device |
| npm run ios | Build and install a local iOS development client with Xcode and a simulator on macOS |
| npm run mobile | Start Metro for an already installed development build |
| npm run check | Strict web and mobile type checks, Node tests and both Vite builds |
| npm run build:mobile | Export Android and iOS JavaScript bundles. No signing, store upload or native binary creation |

## Boundaries

- apps/mobile uses Expo SDK 58 and TypeScript. The development IDs are com.hindughar.mobile.dev. Select production IDs and signing separately.
- apps/admin and apps/committee are independent Vite applications. packages/web-shell shares the demo only. Real staff and committee permissions must be enforced on the server.
- packages/types models the getEvent preview. packages/api-client takes a transport and checks public identity and shape via packages/validation. packages/mocks holds synthetic revisions. No network credentials or live backend needed. The preview validator is intentionally limited. Phase 6.5 owns generated OpenAPI types and full integration.
- packages/design-tokens and packages/translations contain starter values. Phase 6.2 provides a shared design system for both themes. Do not publish these demo screens.
- npm workspaces include only apps/* and packages/*. The existing research, prototypes and phase-4 validator keep independent dependency trees.

## Checks and next step

The GitHub Actions workflow at repository root runs the checks on changes to application sources. No secrets, signing or publishing required. The Phase 6.1 local checks used Node 24, headless Chrome for both web apps at 360 px, and Expo exports for both mobile platforms. Device startup, accessibility, native signing and hosted CI execution remain unverified.

## Phase 6.2 · Design system

Use [shared tokens](packages/design-tokens/src/index.ts) for spacing, radius, elevation, touch targets, typography and paired status colors. The [mobile theme](apps/mobile/theme.ts) follows the device setting. The [web adapter](packages/web-shell/src/theme.ts) maps those tokens to CSS variables using light-dark() on modern browsers. The original [H01](home-review/stitch-a.png) is the approved light reference. The dark palette is a proposed extension.

- Hindi uses Noto Sans Devanagari at 500 and 700. DM Sans handles Latin labels and times. Both are packaged locally. Reserve serif type for the wordmark. Leave text scaling enabled. On native, select the script when calling text(role, language).
- Use a status icon and explicit text together. Hide obsolete time on cancellation and label the previous time on changes. Prefer per-icon native imports to keep Metro exports small.
- Use touch targets of at least 48 logical units. Keep controls flexible when text grows. Test focus, contrast, 320 px layouts and 200% text. Run npm run check and npm run build:mobile without a simulator.
- Phase 6.2 verification covers contrast checks, static exports and browser interactions. Native appearance, screen readers and text rendering on real devices remain to be checked in a later device pass.

## Phase 6.3 · Component usage

[Mobile controls](apps/mobile/src/ui/controls.tsx) consume the root ThemeContext. [Web controls](packages/web-shell/src/controls.tsx) inherit the CSS variables from the workspace. Use the existing preview to exercise the components with synthetic data.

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
