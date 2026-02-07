# Albany Grave Finder Companion (`FABFG`)

Expo app that provides native/web tab wrappers for the Albany Rural Cemetery Burial Finder PWA.

## Modernization status

- Bun-ready lockfile + package metadata (`bun.lock`, `packageManager`)
- Shared hosted experience components remove duplicate iframe/webview code
- Centralized URL routing in `constants/AppUrls.ts`

## Routing model

Configured in `constants/AppUrls.ts`.

Default base URL:

- `https://lasarsojackson.github.io/fab/`

Deep links used:

- Home: base URL
- Burial Locator tab: `?view=burials`
- Tour Finder tab: `?view=tours`

Override base URL with env variable:

- `EXPO_PUBLIC_PWA_URL`

## Shared hosted components

- `components/HostedExperience.web.tsx`
- `components/HostedExperience.native.tsx`

## Prerequisites

- Bun `>= 1.3`
- Node `>= 20` (see `.nvmrc`)

## Install

```bash
bun install
```

npm fallback:

```bash
npm install
```

## Run

```bash
bun run start:bun
```

Platform shortcuts:

```bash
bun run web:bun
bun run ios:bun
bun run android:bun
```
