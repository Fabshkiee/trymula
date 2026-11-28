# Gate

Checked against the shipped build, `references/previews/01…20`.

| Rule | Evidence | Result |
|---|---|---|
| R1 brand present, but page still white | The lavender plan block in Declutter, the origin block in the context sheet, the selected row in search, the reviewed badge in the menu bar | pass |
| R2 every action has an icon or a plain word | Nav rows carry icons; `openApp`, `Bring Forward`, `Review cleanup` and `New Window` carry inline SVG; text buttons are deliberately word-only | pass |
| R2b no dead controls | Every visible button either changes screen, changes state, or raises a toast that names what it would do | pass |
| R3 the environment is real | Wallpaper, 24px menu bar with live clock, 54px dock with magnification and running dots, draggable windows, inactive window state | pass |
| R4 before → after is visible | Declutter plan block (`Document(1).pdf` → `Meeting_Notes_Oct12.pdf`), Finder row (`was Document(1).pdf · Gmail`), Home ledger (`was download.pdf`), arrival pill | pass |
| R5 a stranger can name the product | Origin-led rows, "Named from Gmail", "312 of 368 files have an origin" — none of it is generic file management | pass |
| R6 squint test | `references/previews/squint-*.png`: hero number, plan block, search panel and arrival pill survive a 9px blur | pass |
| R7 one primary per surface | Home one black button; Declutter one; Cleanup one destructive; activation one; onboarding one | pass |
| R8 macOS metrics | 13px body, 28px nav rows, 30px controls, 38px titlebar, 0.5px hairlines, traffic lights 12px at 8px pitch | pass |
| R9 numbers reconcile | 312/368 origin, 303 of 312 renamed, 12 = 4 + 7 + 1, 368/500 indexed | pass |
| R10 nothing loud | No gradient except the arrival pill, no shadow outside `material.css`, no idle animation, reduced motion collapses to 0ms | pass |

## What this gate does not cover

- No accessibility audit (contrast was eyeballed, focus rings exist via `focus-material`).
- No performance measurement.
- No Safari/Firefox run; only the bundled Chromium at 1440×900 and the in-app preview.
