## Purpose

This file gives concise, project-specific guidance for AI coding agents working on the MeetMe Expo app.

## Big picture
- This is an Expo (managed) app using `expo-router` and file-based routing. Entry points: `app/_layout.tsx` (root stacks) and `app/index.tsx` (redirect to `/auth/login`).
- Main runtime: Expo + React Native (React 19, RN 0.81). Scripts are in `package.json` (`start`, `android`, `ios`, `web`, `lint`, `reset-project`).

## Primary structure & navigation
- `app/_layout.tsx` defines two Stack groups: `(tabs)` and `auth`.
- Tab layout: `app/(tabs)/_layout.tsx` — defines bottom tabs using `Tabs` from `expo-router`.
- Auth flow: `app/auth/layout.tsx` and `app/auth/login.tsx`. Login uses a Firebase REST sign-in and stores session in `AsyncStorage` under key `meetme_session`.

## Theming & styling conventions
- Central colors: `constants/theme.ts` and `useThemeColor` hook (`hooks/use-theme-color.ts`).
- App uses `ThemedView` and `ThemedText` (components/themed-view.tsx, components/themed-text.tsx) to apply theme-aware colors.
- Styles are `StyleSheet.create` inline in screens/components (prefer this pattern for new screens/components).

## Component & code patterns to follow
- Path alias `@/` is used across imports (e.g., `@/components/themed-view`). Keep using project alias.
- External links: use `components/external-link.tsx` to open links (handles web vs native behavior).
- Animated scroll/headers: see `components/parallax-scroll-view.tsx` for `react-native-reanimated` patterns and scroll-driven transforms.

## Integration points & external dependencies
- Firebase REST sign-in in `app/auth/login.tsx` (constant `SIGN_IN_URL`). Do not change API key without coordination.
- Persistent session: `AsyncStorage` key `meetme_session` controls auth session flow.
- Uses Expo modules: `expo-router`, `expo-web-browser`, `expo-haptics`, `expo-image`, etc. See `package.json` for full list.

## Dev / build / debug workflows
- Install: `npm install`.
- Start dev server / Metro: `npm start` (runs `expo start`).
- Launch native: `npm run android` or `npm run ios`. Web: `npm run web`.
- Reset starter project: `npm run reset-project` runs `scripts/reset-project.js`.
- Lint: `npm run lint`.
- For quick debug, screens use `console.log` and `Alert` (e.g., `app/auth/login.tsx`); use Expo devtools to view logs and device output.

## Conventions & pitfalls (explicit)
- Routing: add screens under `app/` using file-based routing. For groups use directories like `(tabs)`.
- Layouts: keep layout files minimal (return `Stack`/`Tabs`), configure `screenOptions` there.
- Navigation: prefer `router.replace('/(tabs)')` or `Link`/`Redirect` from `expo-router` as seen in `app/index.tsx` and `app/modal.tsx`.
- Theme: when adding colors, prefer `useThemeColor` and `constants/theme.ts` instead of hard-coding colors.
- Async storage: if editing auth/session logic, preserve the storage key `meetme_session` to avoid breaking other code.

## Where to look for examples
- Redirect default route: `app/index.tsx`.
- Auth sign-in flow: `app/auth/login.tsx`.
- Themed primitives: `components/themed-view.tsx`, `components/themed-text.tsx`.
- Tab and stack layouts: `app/(tabs)/_layout.tsx`, `app/_layout.tsx`.
- Animated patterns: `components/parallax-scroll-view.tsx`.

## Example AI prompts (copyable)
- "Add a new tab screen at `app/(tabs)/profile.tsx` using `ThemedView` and `ThemedText`, and register it in `app/(tabs)/_layout.tsx` with an Ionicons `person` icon." 
- "Refactor `app/auth/login.tsx` to extract network calls into `lib/auth.ts` and add unitable wrapper functions while preserving `meetme_session` storage." 
- "Create a reusable `Button` component under `components/ui/` that follows existing style tokens and accepts `type = 'primary' | 'secondary'`."

## Final notes
- Keep edits minimal and focused; update `README.md` when adding developer commands. Ask maintainers before changing auth keys or major navigation flows.

If anything here is unclear or you want additional examples (tests, CI, or PR guidance), say which area to expand.
