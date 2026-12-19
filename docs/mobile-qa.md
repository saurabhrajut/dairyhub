# Mobile QA Checklist (permanent guardrails)

Added 2026-12-19 after user screenshots: Sarathi panel not full-screen,
side gap on mobile, keyboard overlapping the input.

## Rules for every future update
1. Viewport: `src/app/layout.tsx` exports `viewport` with
   `width=device-width, initialScale=1, viewportFit=cover,
   interactiveWidget=resizes-content`. Do not remove.
2. No horizontal page scroll: `html,body { overflow-x: clip }` in
   `globals.css`. Never use `100vw`/`w-screen` for page content
   (scrollbar/safe-area makes it wider than the screen = side gap).
   Use `w-full` + `max-w-*`. Decorative blobs: `min(500px,90vw)`.
3. Inputs >= 16px on phones (global rule) — smaller makes iOS Safari
   auto-zoom and leaves a side gap/overlap after keyboard closes.
4. Full-screen panels/modals: use `.app-fullscreen-panel`
   (100dvh + `--app-vh` from visualViewport + safe-area padding) so
   they shrink above the keyboard; input stays visible. Lock body
   scroll while open.
5. Dialogs: base `DialogContent` capped at `min(32rem,100vw)` and
   `max-h-[100dvh]`; full-screen topic modals use `w-full h-[100dvh]`
   pattern already in info-modals.
6. Wide tables: wrap in `overflow-x-auto` container; table itself
   never widens the page.
7. Flex headers: text container `min-w-0 flex-1`, actions `shrink-0`,
   title `truncate` — no clipped/overlapping header buttons.
8. Capacitor/Play Store: `Keyboard.resize='body'` in
   `capacitor.config.ts` + `android:windowSoftInputMode="adjustResize"`
   in AndroidManifest. Keep both in every new AAB build.

## Check before merge (390x844 + desktop)
- Homepage, Jobs + job detail, Tools calculators, Resume wizard,
  topic modal, Profile, login: no side gap, no horizontal scroll.
- Sarathi orb tap: panel full-screen edge-to-edge on mobile.
- Tap any input: keyboard opens, input visible above keyboard,
  no zoom jump, closing keyboard restores layout.
- Rotate / resize: panel and orb stay inside screen.
