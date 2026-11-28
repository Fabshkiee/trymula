# Mula art direction — shipped build

## What this is

A hi-fi, clickable prototype of Mula inside a macOS desktop, running in the browser. The shell exists only so the product has somewhere to live: wallpaper, menu bar, dock, two windows. Nothing in the shell opens a second product.

## Environment (the macOS shell)

- **Wallpaper**: the Blue Ridges photograph used by `StarKnightt/macos-web` (MIT), downloaded to `public/assets/wallpaper.jpg` so the pitch works offline. Credited in `build-log.md`.
- **Menu bar**: 24px, translucent white veil with `blur(24px) saturate(1.6)`, 0.5px rule. Apple glyph, app name in 600, then File / Edit / View / Window / Help. Right side: wi-fi, battery, search, control centre, clock, Mula's tag glyph with the review badge.
- **Dock**: 54px icons on a 30px-blur glass plate with a hairline edge and a 0.46 magnification peak on pointer move. Finder, Mula, a divider, Trash. Running dots under live windows. No Launchpad, no stacks, no other apps.
- **Windows**: 938×606 Mula window and a 700×336 Finder window. 38px titlebar with 12px traffic lights at 8px pitch, centred 500 title, drag by titlebar, double-click to zoom, minimise to a scale-away, inactive windows drop to a lighter titlebar and lose the traffic-light colour.
- **Desktop icon**: `Mula.app` at the top right — the only desktop object.

## Motif — the luggage tag

The logo silhouette: a chamfered tag with a punched hole and a cord that loops up and breaks the squircle's edge. It appears where provenance is claimed:

- the app icon (dock, desktop, onboarding, activation card),
- the menu-bar extra, as a 17px template glyph and nothing else,
- the origin block inside the file-context sheet,
- the plan block in Declutter (before → after, with the source under it).

The tag is reconstructed as SVG from measured geometry (hole 626.08/507.28 r50.94, tag 483.42×606.50 at 12°, cord apex 98.65px, 5px cord gap). **Assumption:** no 512/1024 PNG export was available; the SVG is built to those measurements and the whole icon swaps by replacing `public/assets/app-icon.svg`.

## Colour

Tokens only (`src/tokens.css`, the one file allowed to hold raw colour). Canvas, surface, ink, ink-secondary, brand-500, brand-50 and the black button are the whole palette; verified green, needs-review amber and danger red are the only other hues.

One saturated surface per screen:

| Screen | Saturated surface | Share |
|---|---|---|
| Home | none — the number and the provenance gauge carry it | ~4% |
| Declutter | the origin-tinted plan block | ~10% |
| Cleanup | selection fill and the ticked boxes | ~6% |
| File context | the lavender origin block | ~14% |
| Search | the selected row and the match wash | ~9% |
| Onboarding | the mark and the chosen option | ~8% |

No gradients outside the arrival bar. No shadows outside `material.css`.

## Type

13px body, 11px mono meta, 15px headings, 22px sheet title, 44px hero number, 26px onboarding headline. Weights 400 / 500 / 600 only. Sentence case everywhere; the check script fails Title Case labels. Numbers are tabular.

## Motion

120ms for state, 200ms for entrances, `cubic-bezier(0.2, 0, 0, 1)`. Reduced motion collapses every duration to 0 through `useDur` and `MotionContext`. No idle animation, no parallax, no pulsing.

## References

| Surface | Reference |
|---|---|
| Desktop chrome | `StarKnightt/macos-web` (behaviour, wallpaper, MIT) |
| Window + sidebar metrics | macOS Sonoma Finder |
| Home ledger | Things 3 Today, Willow home |
| Search layer | macOS Spotlight, Raycast |
| Arrival pill | Willow floating bar (dark, single line, one action) |
| File context sheet | iA Writer authorship panel |
