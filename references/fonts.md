# Fonts used

Declared in `src/tokens.css` and referenced only through custom properties.

- Sans: `-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, sans-serif`
- Mono: `ui-monospace, Menlo, monospace`

Weights: 400 body, 500 provenance and window title, 600 headings, buttons, hero number.

Sizes: 44 hero number, 26 onboarding headline, 22 sheet title, 21 activation title, 17 search field, 15 heading, 13 body, 12 button, 11 mono meta, 10 badge.

Numbers use `font-variant-numeric: tabular-nums`. Titles use `text-wrap: balance`. Filenames and paths are mono at 11px with `letter-spacing: 0` so a rename can be read character by character.

Inter is a declared fallback; the runtime picks SF Pro Text on macOS. No web font is downloaded at runtime.
