# Mula — handoff

**Project:** `~/Documents/Coding/mula-proto` — hi-fi, clickable prototype of Mula (macOS file-context utility) for the BA 234 pitch.
**Stack:** Vite 7 + React 19 + TypeScript, plain CSS custom properties, `motion`, `pulsoicon-react`. No router, no backend, no persistence.
**Run:** `npm run dev` → http://127.0.0.1:4173 · `npm run check` · `npm run build`

---

## What this pass changed

### 1. First run is the only run
- `src/state.tsx`: `phase` starts at `'onboarding'`. No `localStorage`/`sessionStorage` anywhere, so every refresh restarts at step 1.
- Mula ▸ **Replay setup** re-enters onboarding; `?phase=app` / `?skipLaunch=1` are demo jumps.

### 2. Launch sequence (`src/launch/`)
- Purple paper field with a faint grid and glow.
- Ticket halves unfold along a perforation, a ribbon draws around the logo, wordmark fades up (~2.9s).
- The mark then morphs into the app squircle at the dock's measured rect while the desktop shows through and onboarding is already open underneath.
- Click or any key skips; `prefers-reduced-motion` drops to a static squircle and 420ms.

### 3. Real brand assets
- `public/assets/app-icon.svg` is the real export (`~/Downloads/mula/App icon/1024 v2.svg`), re-framed to `184.5 184.5 1024 1024` so the squircle fills its box.
- `public/assets/logo.svg` is `LOGO NO SQUIRCLE.svg`.
- Desktop icon label is now **Mula** (not Mula.app) and desktop icons sit under windows (`z-index: 10` vs windows `20/40`).

### 4. Design system on paper, not white
- New tokens in `src/tokens.css`: `--paper`, `--paper-deep`, `--paper-edge`, `--card-tint`, washes, launch ramp, guide scrim.
- Shared pieces in `components.tsx/css`: `StatTile`, `FolderChip`, `SectionHead`, `ProvenanceBar`, `EmptyCard` + ticket illustration, `FolderPicker`, `IconBtn` (in `MulaApp`).
- Home: three stat tiles, segmented provenance rail, "Today" timeline with time ticks, origin → destination chip, always-visible preview/reveal/undo icons.
- Cleanup: one plain sentence per row, checkbox, one Trash action + confirm; no evidence lists, verdicts, meta boxes or tags.
- Empty states: Home "Nothing waiting today" (green ticket, zeroed tiles), Cleanup "Nothing to clean up today", Finder "This folder is clear".

### 5. One store owns everything
`src/state.tsx` now holds `entries`, `trash`, `decisions`, `destinations`, `applied`, `licensed`, `plan`, `guide`, `toast`, `arrival` plus derived `cleanup`, `queue`, `unclear`, `reviewCount`, `filedToday`.

Actions: `rename`, `moveTo`, `decide`, `approveAllSafe`, `applyApproved`, `fileOne`, `undoEntry`, `trashEntries`, `restoreTrash`, `emptyTrash`, `startDownload`, `finishDownload`, `setDestination`, `learn`, `startGuide`/`stopGuide`/`setGuideStep`/`setGuideEnabled`.

No control is toast-only: renaming updates the row, breadcrumb, Home ledger and search; approve moves the card and the counter; apply moves rows and folder counts; trash changes Cleanup, Home and Trash; destination pickers change paths everywhere.

### 6. Declutter = review queue
- One card at a time (`src/app/Declutter.tsx`): origin, junk name, message snippet, **editable name input** (pre-filled with Mula's suggestion), destination picker, Approve / Keep / Skip.
- Progress "n of m approved", up-next strip, sidebar grouped by destination with approved counts.
- Apply files only approved entries and is undoable. Unknown origins cannot be approved until named.

### 7. File viewer (`src/files/`)
- Sidebar: Downloads, Desktop, Documents (+ the four category folders with live counts), Trash.
- List with origin, destination chip, size; live search per folder; folder rows inside Documents.
- Detail pane: origin, snippet, rename field, destination picker, "Apply to N similar" (learns the naming), Preview, File now / Move back, Move to Trash.
- Trash: Put back, Empty trash.
- `Preview.tsx`: mock document page / image sheet.
- Download beat: key `1` (or Home actions) lands `Document(1).pdf` in Downloads, renames to `Invoice_Pixelwork_Nov.pdf`, files it into Documents/Reports & drafts, updates counts and raises the arrival pill.

### 8. Guide (`src/guide/`)
- 10 anchored steps: dock → Home → Declutter → read context → approve → apply → Cleanup → Finder → Search → done.
- Four scrim bands leave a real hole, a cursor points at it, card has Back/Next/Skip.
- Auto-starts once after activation, never during onboarding; toggle in Settings, restart from Help ▸ Show guide.
- Missing anchor falls back to a centred card.

### 9. Menus and dead ends
- Apple menu: About This Mac (real sheet), System Settings. Sleep removed.
- Mula: About, Settings, Replay setup, Quit.
- File: Close, Open Downloads, Review cleanup.
- View: Search, Home, Declutter, Plans.
- Window: Minimise, Zoom, Mula, Downloads.
- Help: Show guide, Mula help.
- **Edit menu removed.** Dock Trash opens the Trash folder. Upgrade/Cancel/"Choose" go to real screens or pickers.
- Settings: plan/licence, guidance toggle + replay, watched folders + live destinations, storage bar, plans.
- Plans screen: Community / Standard / Team; choosing Standard or Team continues to activation.

### 10. Icons
- `src/app/ui-icons.tsx` deleted. `src/app/icons.tsx` wraps 24 PulsoIcon icons with `autoAnimated={false}` (still at rest) and `play` for success only. Menu-bar/dock art stays hand-drawn in `src/desktop/icons.tsx`.

---

## File map

```
src/main.tsx              shell: boot stage, windows, preview, reveal, download, guide seeding
src/state.tsx             one store + actions
src/data/files.ts         ~40 entries, categories, plans, onboarding file
src/tokens.css            all colour/metrics (only file allowed hex)
src/material.css          all depth (only file allowed shadow/blur)
src/components.tsx/.css   tiles, chips, picker, empty card, toast, arrival
src/desktop/Desktop.tsx   menu bar, dock, windows, desktop icon
src/desktop/types.ts      Screen + MenuAction unions
src/launch/               Launch.tsx + launch.css
src/guide/                Guide.tsx + guide.css
src/files/                Finder.tsx, Preview.tsx, finder.css
src/app/MulaApp.tsx       shell/sidebar/routing + shared bits
src/app/{Home,Declutter,Cleanup,Settings,Plans,Context,Onboarding,Activate}.tsx
src/app/{app,spotlight}.css
scripts/check.mjs         hex/shadow/font/Title Case/stack gate
references/               status, build-log, direction, gate, material, polish, fonts
public/assets/            app-icon.svg, logo.svg, wallpaper.jpg, tray glyphs
```

---

## Demo path

1. Load `/` (fresh every time): launch → squircle → onboarding.
2. Four Continue steps → Start organizing → activation (any email + 8 chars, or "I'll activate later").
3. Tour starts on the desktop.
4. Home is empty ("Nothing filed yet"). Open Downloads to see 30 cluttered files.
5. Declutter → type a name → Approve two files → **File 2 files**.
6. Home now has tiles, provenance 312/368 and a Today timeline with folder chips.
7. Cleanup → review installers → confirm Trash → Home reads "Nothing waiting today".
8. Dock Trash → Put back / Empty trash.
9. `1` or sidebar Search → Mula search; ⌘↵ reveals in Finder.

---

## Verified vs. not

- `npx tsc -b` — clean.
- `npm run check` — passed (after allowing Downloads/Desktop/Documents/Trash/Declutter/Cleanup as proper nouns in labels).
- `npm run build` — passed (476 kB JS / 62 kB CSS, gzip 150/11 kB).
- Dev server renders `/?skipLaunch=1` with onboarding step 1, no console errors, all assets 200.
- **Not yet clicked through:** onboarding steps 2–5, activation, guide steps, declutter approve/apply, cleanup/trash, download beat, Finder actions, plans, preview. The remaining check was interrupted; do that walk before the pitch.
- No automated test harness (removed earlier by request).

## Gotchas

- `⌘Space` is captured by macOS Spotlight in a real browser; use Ctrl+Space, the menu-bar magnifier, or the sidebar Search.
- `scripts/check.mjs` bans hex outside `tokens.css`, `box-shadow`/`backdrop-filter` outside `material.css`, Title Case/ALL CAPS labels, unknown deps, and >24 PulsoIcon imports.
- All data is in-memory; refresh resets. Numbers after applying the plan: 312/368 origin, 368/500 indexed, 5 installers in Cleanup.
- The store's `entries` model: `{ id, name, was?, source, origin, minutesAgo, size, folder, category, suggestion, destination, snippet, sentence?, filedAt?, recent?, incoming? }`.
- `recent: true` (not `filedAt`) is what puts a file in Home's "Today" list.

## If there is time

1. Finish the manual walk above; fix what breaks.
2. Add a `?screen=plans` deep link check.
3. Consider a small "N approved, file them" state when every queue item is approved.
4. Re-shoot `references/previews/` — they still show the old UI.
