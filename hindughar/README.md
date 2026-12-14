# HinduGhar · Frontend workspace

Phase 6.1 · Ayodhya · [Approved design](stitch-design/navigation.md) · [API contract](phase-4/README.md) · [Architecture](phase-2/README.md)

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
- packages/design-tokens and packages/translations contain starter values. Phase 6.2 will define the complete visual system. Do not publish these demo screens.
- npm workspaces include only apps/* and packages/*. The existing research, prototypes and phase-4 validator keep independent dependency trees.

## Checks and next step

The GitHub Actions workflow at repository root runs the checks on changes to application sources. No secrets, signing or publishing required. The Phase 6.1 local checks used Node 24, headless Chrome for both web apps at 360 px, and Expo exports for both mobile platforms. Device startup, accessibility, native signing and hosted CI execution remain unverified.

Next, build the shared colors, typography, spacing and accessible interaction states against the [original approved Home](home-review/stitch-a.png).
