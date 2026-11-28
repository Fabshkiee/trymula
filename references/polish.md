# Polish pass — what the screenshots changed

Every surface was rendered at 1440×900 and read back. These are the differences found and the fixes, in the order they were found.

## Desktop and window chrome

1. The Finder window opened behind the Mula window at launch and its column headers were cut mid-word. Fixed: the desktop starts with one window; Finder arrives on `1` and comes forward, so the download beat is never hidden.
2. The dark arrival pill never appeared in the first render because the download state was set without opening the Finder window. Fixed: `?download=1` now opens Finder, sets the done row, and raises the pill.
3. The 18px tray PNG muddied into a white blob at 16px. Fixed: a 17px template glyph drawn from the same tag geometry, so it stays crisp and takes the menu-bar ink.

## App surfaces

4. Onboarding and activation only painted a 592px strip inside the window: `.onboard` and `.activate` were auto-width flex children. Fixed: `flex: 1; width: 100%`. The footer hairline now spans the window.
5. The confirm sheet and the context sheet dimmed only the content column, leaving the sidebar bright. Fixed: the scrim's containing block is now `.mula`, not `.mula-main`.
6. Checkboxes read as solid purple squares at 1×. Fixed: `stroke-width: 3` on the tick, verified at 8× zoom.
7. Spotlight let the Home provenance bar and ledger text ghost through the panel. Fixed: fill raised to `rgba(252,252,253,0.97)` — near-opaque, like system Spotlight.
8. Settings had a stranded third row under Account with an orphaned button. Fixed: Activate sits on the "Not activated" row.
9. The storage meter touched the group-box edges. Fixed: 2/10/8px margin.
10. The cleanup evidence pane was three lines and a lot of air. Fixed: a structured block under the evidence — verdict with its state mark, location, size — so the right side answers "what happens if I tick this".
11. The trash toast said "1 file" after a batch because the store fired once per candidate. Fixed: `removeCandidates(ids)` raises one toast with the real count, and Undo restores all of them.
12. Onboarding's final step was a bare headline. Fixed: the app mark bookends the flow, and the summary is three checked lines plus the ⌘Space hint.

## Copy

13. ⌘↵ was advertised in the search keymap but did nothing. Fixed: it reveals the file (toast) instead of opening it.
14. The role answer did not change anything downstream. Fixed: step 3's Downloads destination now follows the chosen role.
