# Clock etalon pictures

- `etalon-2026-12-19.jpg`: Sasha's picture of the final clock, sent 2026-12-19 17:47 CST (screenshot of an image showing Saturday 2026-12-05, fading crescent). LOCKED by [§0](../README.md#0-final-etalon-v20-2026-12-19-locked).
- `etalon-2026-12-19-dial.png`: the dial cropped from it, for pixel comparison.

## Etalon commit (found 2026-12-20, row 19 step 1)

**Result: `64e31f0` is the closest commit, but no commit is the picture.** The picture is the *premium sketch v12* ([bioclock-premium-v12.png](../../../../02-strategy/research/iconic-mechanics/mockups/bioclock-premium-v12.png), the same layout with the side menu, «Full screen» and «Chat with us»), not a screenshot of the running site. Nothing on main at 2026-12-05 17:27 MST drew it: the Week lit the future (Saturday and Sunday) where the picture lights Monday to Friday; the centre was plain clay (`64e31f0`) or a coarse net with dark plates (`f6c463e`, `c83d363`) where the picture has a fine guilloché rose; the Year track on the rim with a birthday dot was not drawn in the default view.

How it was measured (script: [tools/render-candidates.mjs](tools/render-candidates.mjs), [tools/compare-ssim.py](tools/compare-ssim.py); images: [render-2026-12-05-1727/](render-2026-12-05-1727/)): each commit served by its own Vite dev server, Playwright Chromium, clock frozen at `2026-12-05T17:27:00-07:00`, time zone America/Mazatlan, guest, Moonlit, `/equilibrium` at 1280×800, DPR 2, dial scaled to 884 px and compared by grey SSIM per ring-polar mask with the picture's dial crop.

| Element (mask) | `64e31f0` | `f6c463e` | `c83d363` = main |
|---|---|---|---|
| whole disc | **0.386** | 0.329 | 0.325 |
| face (guilloché plate, r < 0.42) | **0.437** | 0.220 | 0.234 |
| Week ring | **0.358** | 0.284 | 0.258 |
| centre words | **0.432** | 0.216 | 0.267 |
| Moon ring | 0.392 | 0.393 | 0.395 |
| emblem | 0.456 | 0.456 | 0.456 |
| wordmark | 0.271 | 0.271 | 0.279 |
| rim (r > 0.97) | 0.062 | 0.213 | **0.239** |

Reading it:
- `main` renders exactly as `c83d363`: `git diff c83d363 main` is empty for `BiologicClock.tsx`, `MoonDial.tsx`, `ClockStagePage.tsx` and `public/assets/equilibrium`.
- At 17:27 MST the live clock commit was `64e31f0` (`5de5c98c`, the Year burn-down, landed at 17:51; `f6c463e` at 19:55).
- The numbers rank, they do not pass or fail. A sketch against a vector render stays far below the 0.9 of L-1 and L-15 for every commit; the judge needs a stricter per-element method (colour, geometry and DOM checks) for those rows.
- Limits of this run: guest has no birthday, so the Year ring (shown only in view 3, outside the dial) was not compared; the 390 and Village renders were taken but not scored; the picture is a screenshot of a screenshot (JPEG) and its centre was placed by eye.

Per element, §0.1 rule 3 gives: **face, centre words, Week, emblem: `64e31f0`** (no plate, no guilloché net); **rim: `f6c463e`/`c83d363`** (electrum rim; the blue seam is not in the picture); **fine guilloché rose, past-lit Week, past-lit Year, thin Year track on the rim: no commit has them**, they are new drawing from the picture (agents A, B). Nothing from before `64e31f0` is taken back.
