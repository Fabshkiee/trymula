# Material recipes

Every raw value lives in `src/tokens.css`; every recipe is implemented once in `src/material.css` as a class. `scripts/check.mjs` fails any `box-shadow` or `backdrop-filter` outside that file, and any hex outside `tokens.css`.

## Desktop

- **Wallpaper**: `var(--wallpaper-base)` plus `public/assets/wallpaper.jpg`, `cover`, centre 62% — local file, so the demo renders offline.
- **Menu bar**: `var(--mb-veil)` + `blur(24px) saturate(1.6)` + 0.5px `var(--mb-rule)`. Text carries a 1px dark shadow so it survives a bright wallpaper.
- **Dock**: `var(--dock-glass)` + `blur(30px) saturate(1.8) brightness(1.06)`, 0.5px `var(--dock-edge)`, two-layer drop shadow plus an inset top highlight. Radius 20px, 54px art.
- **App icon plate**: 0.5px dark ring + two contact shadows, radius 23%.

## Windows

- **Active window**: white fill, 0.5px `var(--win-edge)`, four layers — white 0.5px outer ring, 2px contact, 12px mid, 40px ambient.
- **Inactive window**: no white ring, three softer layers, lighter titlebar, grey traffic lights.
- **Titlebar**: `var(--win-titlebar)` with a 180° sheen gradient to 60%, 0.5px bottom hairline.
- **Sidebar**: `rgba(246,246,247,0.72)` + `blur(24px) saturate(1.5)`, 0.5px right hairline.
- **Toolbar**: `rgba(250,250,251,0.82)` + `blur(24px) saturate(1.4)`, 0.5px bottom hairline.

## Floating

- **Popover / menu**: `rgba(250,250,251,0.86)`, 0.5px hairline, `blur(30px) saturate(1.8)`, 0.5px ring + 6px + 18px shadows.
- **Spotlight**: `rgba(252,252,253,0.97)` — deliberately near-opaque (see `polish.md`) — 0.5px white edge, `blur(40px) saturate(1.8)`, 0.5px ring + 10px + 44px shadows.
- **Sheet** (context, confirm): white fill, 0.5px `var(--win-edge)`, 0.5px ring + 10px + 30px shadows.
- **Scrim**: `var(--sheet-scrim)` + `blur(2px)`; sits inside the window, so a modal dims the app and nothing else.
- **Arrival pill**: the only gradient — two-stop vertical `var(--bar-dark)` to `var(--bar-dark-end)`, 0.5px `var(--bar-edge-color)`, brand-tinted 8px shadow, inset top highlight, 26px radius.

## Content

- **Origin block**: `var(--brand-50)` fill, 0.5px `var(--brand-100)`, 8px radius.
- **Source tile**: white fill, 0.5px hairline, one contact shadow.
- **Selection**: `var(--brand-50)` fill with `var(--brand-600)` text.
- **Focus**: 2px `var(--brand-500)` ring, 2px offset, `:focus-visible` only.

## Polish rules

Tabular numerals wherever numbers appear; `text-wrap: balance` on titles; 0.5px hairlines everywhere; one radius family 4 / 6 / 7 / 8 / 14 / 20; optical alignment of every icon to the first text line; nothing animates that the user did not cause.
