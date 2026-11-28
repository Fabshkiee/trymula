# Build log

## Scope decision

The rejected checkpoint scenes and the four clone routes were deleted (`scene.tsx`, `scenes.tsx`, `screens.tsx`, `router.ts`, their CSS, the clone log and the stale previews). A prototype that showed one screen at a time could not be pitched as a product. What replaced them is one desktop with one app inside it.

Second decision: rebuild the macOS shell as React components rather than vendoring `StarKnightt/macos-web`'s single 10k-line `index.html`. The user asked to keep the stack, and the parts worth keeping from that project are its behaviour and its wallpaper — both used, MIT, credited.

## What was written, in order

1. `src/desktop/types.ts` — the contract between shell and app (`WinId`, `WinState`, `Screen`, `MenuAction`, `DesktopProps`). Writing it first stopped the shell and the app from growing two different ideas of a window.
2. `src/desktop/icons.tsx` — Apple glyph, Finder squircle with a face, trash can, wi-fi, battery, control centre, search, folder, tag. Hand-drawn so no icon package sits between the design and the pixels.
3. `src/desktop/desktop.css` — menu bar, dock with magnification hooks, window frame, traffic lights, desktop icons, minimise and zoom as CSS state.
4. `src/desktop/Desktop.tsx` — menus (Apple, app, File, Edit, View, Window, Help, status extras, tray), dock with pointer-distance magnification and running dots, draggable `WindowFrame` with click-elsewhere and Esc dismissal, desktop icon.
5. `src/app/ui-icons.tsx` — twelve 1.5px UI icons for the app, one family.
6. `src/app/MulaApp.tsx` + `app.css` — onboarding, activation, Home, Declutter, Cleanup, Settings, file context. Store-driven; no local copies of shared state.
7. `src/app/Spotlight.tsx` + `spotlight.css` — Mula's search in the system Spotlight's place: origin-led rows, match wash, scope switch, keyboard model, no-results.
8. `src/FinderWindow.tsx` + `finder.css` — sidebar, list view, and the download row that renames itself.
9. `src/main.tsx` — window state, screen routing by prop, keyboard (⌘Space, Ctrl+Space, ⌘K, `1`, Esc), arrival and toast timers, `?firstRun`, `?phase`, `?obStep`, `?screen`, `?spot`, `?download`.
10. `scripts/check.mjs` — extended so sentence-case labels may contain proper nouns (Mula, Finder, Slack…), which the old rule flagged as Title Case.
11. Screenshot pass — a throwaway headless-Chrome script captured every surface plus three squint frames into `references/previews/`, then the demo path was clicked through once end to end. The script was deleted afterwards; only the images remain.

## Fixes found by looking

Recorded in `references/polish.md`. The three that mattered: the onboarding and activation layouts were 592px strips, the modal scrim stopped at the sidebar, and Spotlight let the window bleed through its own results.

## Numbers

312 of 368 files have an origin. 303 of 312 can be renamed without asking. 12 wait for review: 4 to Trash, 7 verified, 1 unknown left unchecked. 368 of 500 indexed on the Community plan. They were chosen to add up, and the copy was rewritten until they did.

## Credits and assets

- Wallpaper: `StarKnightt/macos-web` (MIT) — the Blue Ridges photograph, saved locally.
- Source marks: `simple-icons` paths copied into `src/icons.ts` at build time, no runtime import.
- App icon: reconstructed SVG from measured vault geometry; `public/assets/tray-glyph.png` is the real 18px export, kept in the repo but replaced in the menu bar by a crisp template glyph.
- Icons: hand-drawn paths, no icon package in the bundle.

## Time

Built in one session against a same-day pitch deadline. Sub-agents were unavailable (`opus-agent` could not be spawned), so shell, app, search, Finder and verification were written in sequence rather than in parallel.
