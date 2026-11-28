# Build status

## What is built

A clickable macOS desktop in the browser with Mula as its only product. Vite + React 19 + TypeScript, plain CSS custom properties, `motion` only. No router, no boot sequence, no lock screen, no Launchpad, no notification or control centre, no app launcher, no second product.

| Surface | Where | State |
|---|---|---|
| Desktop, menu bar, dock, window chrome | `src/desktop/` | working |
| Onboarding (5 steps) | `src/app/MulaApp.tsx` | working, `?firstRun=1` |
| Activation | same | working, `?phase=activate` |
| Home | same | working |
| Declutter | same | working |
| Cleanup + confirm sheet | same | working |
| Settings | same | working |
| File context sheet | same | working |
| Mula search (⌘Space) | `src/app/Spotlight.tsx` | working |
| Finder window + download beat | `src/FinderWindow.tsx` | working, key `1` |

## Demo path

1. `npm run dev` → desktop with the Mula window on Home.
2. Press `1` → Finder comes forward, a download lands as `Document(1).pdf`, then renames itself to `Invoice_Pixelwork_Nov.pdf` with "was Document(1).pdf · Gmail", and the arrival pill offers Review.
3. Review → file-context sheet: origin, path, snippet, actions.
4. ⌘Space (or Ctrl+Space, or the menu-bar magnifier) → Mula search over the wallpaper, origin-led rows, ↑↓ ↵ esc, ⌘↵ reveal.
5. Home → Review cleanup → pick a candidate → evidence → Move 4 items to Trash → confirm → toast with Undo.
6. Declutter → one before/after plan block → Apply plan · 303 files → toast "Batch organized, 303 files · 6 folders" with Undo.
7. Apple menu → Replay setup, or `?firstRun=1`.

## Numbers and how they reconcile

- 312 of 368 watched files have an origin (provenance gauge).
- 312 renames proposed; 303 can be named from their origin; 9 are unclear and wait for the user.
- 12 files wait for review = 4 selected for Trash + 7 already verified + 1 origin unknown (`Project_Archive_Jun.zip`) that stays unchecked.
- 368 of 500 files indexed on the Community plan.

## Deliberately not real

- Menu items that promise OS behaviour only raise an honest toast: About This Mac, Sleep, Help, destination Change, Upgrade, Trash when empty.
- Edit menu items are disabled.
- No file system, no network, no persistence: refresh returns the seeded state. That is intended for a pitch build.
- The Finder window shows a seeded list of six files; it is not a real Finder.

## Known limits

- ⌘Space is intercepted by macOS Spotlight in a real browser; Ctrl+Space and both menu-bar search entry points are the fallbacks.
- `public/assets/app-icon.svg` is reconstructed from measurements (no 512/1024 export was available). Replacing the file updates dock, desktop, onboarding, activation and the window icon at once.
- The onboarding role choice changes the Downloads destination copy in step 3; it is not wired to folder routing in Settings.

## Commands

- `npm run dev` — Vite on `127.0.0.1:4173`
- `npm run check` — hex/shadow/font/Title Case/stack gate
- `npm run build` — `tsc -b && vite build`

The 23 screenshots in `references/previews/` are the record of the build; the throwaway script that captured them was removed.
