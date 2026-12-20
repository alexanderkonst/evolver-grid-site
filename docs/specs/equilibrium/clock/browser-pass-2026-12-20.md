# Browser pass of all 18 L-items, every place, 390 and 1280 (row 19, last step, issue #778)

Row 19 (Autopilot), after Clock A to F were merged. Template followed: `docs/templates/template-router.md` → none of the module templates fits a check of an existing component, so the spec itself ([README.md §0](README.md#0-final-etalon-v20-2026-12-19-locked)) is the template; Clock F (`etalon/clock-f-2026-12-20.md`) was the etalon for the method. The issue body is the card (no file in `docs/tasks/`). The §0.3 verdicts are the separate judge agent's; this file is the evidence and the fixes. The roadmap row is **not** marked done here.

## Contract
**Договор · Когда** я смотрю на часы Equilibrium · **Было: мог** видеть приблизительный вид · **Стало: могу** видеть каждый элемент ровно в его финальном виде и функции.

## What was done
- Tool: [`etalon/tools/render-clock-g.mjs`](etalon/tools/render-clock-g.mjs) (new; Chromium via playwright-core, Vite dev server on this branch). Frozen etalon time `2026-12-05T17:27:00-07:00`, America/Mazatlan, a mocked signed-in player with birthday 1985-01-04 (so the Year lights what is lived), DPR 2, `reducedMotion`.
- **Every place × both widths:** Village `/village`, stage `/equilibrium`, product (`/preview/equilibrium-v2`, the same `EquilibriumV2Page` as the gated `/build/equilibrium`), profile `/game/me/overview` (reached this time through a mocked session; Clock E and F could not open it). 8 renders.
- **In each render the crown is pressed twice:** Moonlit → Wheel → Dry, a page and a dial crop per finish (24 pages), a third press returns to Moonlit and the stored `bioclock-finish` is read back.
- Per render, one JSON record: DOM rings, what sits under the words, lit shares per cycle, crown hit and dot centres, the backdrop layer per finish, the clay file the browser loaded, the open icon, the Moon order. In addition the clay file at DPR 1, 2, 3 for both widths and all three finishes (18 loads).
- Images: [`etalon/render-clock-g/`](etalon/render-clock-g/): `compare-<place>-<width>.jpg` = **Sasha's picture | before | after** (a red tile = that place had no visible clock before); `before/` and `after/` hold the dial crops and page screenshots (`after/page-<place>-<width>-<finish>.jpg` for all 3 finishes); `report-before.json` / `report-after.json` are the raw numbers.

## Anything off, and what was done (2 defects found, 2 fixed)

| # | Item | Found (before) | Fix | After |
|---|---|---|---|---|
| 1 | **L-7** words: text only | On **Moonlit, in every place and size**, a `div.bio-clock__plate` (radial gradient `rgba(5,8,16,.34)` out to 52% of the dial) lay under the centre words: a dark plate, the exact thing L-7 and §0.4 forbid. Clock F's probe checked the centre `<svg>` group for `rect`/`line`/`filter` and found none; the plate was a sibling `div` and two older tests (`BiologicClock.test.tsx` «finishes», «moonlight») still **required** it. | Removed the element (`BiologicClock.tsx`), its CSS rule and the two old pins; the tests now say no plate on any finish. New assertions in test 1a (source, CSS, rendered markup of all 3 finishes). | `plateDivs: []` in all 8 renders × 3 finishes. Words stay readable: worst contrast pearl `#efe9dc` against the face behind the words 4.7 to 5.4 : 1 (guilloché lines included), median background luminance 0.04. The face is a little lighter than before (mean luma 65.7 → 77.7; the picture's 52.6). It was not darkened again: a uniform tone is a new look, and L-7 says nothing under the words. |
| 2 | **§0.2 (d)** every mount shows the clock | On the **profile** `/game/me/overview` the dial rendered **0 × 0 px** (invisible; only the open icon floated under the name), at 390 and at 1280. `.cs-hero .cs-clock { --bc-size: min(320px, 100%) }`: a percentage is cyclic here (the watch shrinks to its content, the stage is a percentage of the watch). Clock F tested the profile in jsdom only, where layout does not exist. | `--bc-size: min(320px, calc(100vw - 48px))` (`CharacterSheet.css`), with a pin test 1c. | Profile dial 320 CSS px (358 on the 1280 page, which the sheet scales ×1.12); every number of the table below is the same as in the other places. |

## The 18 rows, measured (after the fixes)
All numbers from `etalon/render-clock-g/report-after.json`: the same in the 8 renders unless a place is named. «Pass» is my reading for the judge; the judge decides.

| ID | What was measured | Result |
|---|---|---|
| L-1 | Crown cycles Moonlit → Wheel → Dry → Moonlit in all 8 renders; three finishes render (`after/page-*-moonlit/wheel/dry.jpg`); the finish is stored and read back. Face SSIM against the picture is only a ranking (0.186 whole face, 0.415 whole disc; the picture is a sketch, [etalon/README.md](etalon/README.md)), so the 0.9 of the check cannot be shown by SSIM. | pass (cycle, render); SSIM ≥ 0.9 not measurable, as in Step 1 |
| L-2 | Backdrop layers: stage and product show **B / C / A** for Moonlit / Wheel / Dry (the picture file loaded, `stage-b-land-2880.webp`, `…-port-800.webp`); **Village and profile: none** (map and page are the background). | pass |
| L-3 | Clay tile file the browser really loads, source px ÷ drawn device px (tile drawn at 512 CSS px): DPR 1 → 2.00, **DPR 2 → 1.00**, **DPR 3 → 1.00** (the 1536 px tile), at 390 and 1280, all 3 finishes, 18 of 18 ≥ 1. | pass |
| L-4 | Crown present at 3 o'clock in every render, knurled (crop `compare-*`); press = next finish. | pass |
| L-5 | Dot centres in dial units over **3 finishes × 4 places × 2 widths (24 reads): identical**, x 196.8, y 93.6 / 100 / 106.4; the middle one is on the crown's axis; Moonlit lit = dry + moonlit, wheel hollow, as the picture. | pass |
| L-6 | Hit rect 44 × 64 (Village, product, profile, stage 390) and **56 × 64** (stage 1280); fully inside the viewport horizontally in all 8 (Village 1280: right edge 1279 of 1280). | pass |
| L-7 | Before: the dark plate (finding 1). After: no plate, rect, line, filter, mask or backdrop under the words; four `text` nodes only in the centre group. | pass after fix |
| L-8 | Centre group children: `text ×4`, nothing else; no divider in the middle (the emblem is an image). | pass |
| L-9 | Guilloché present, constant pitch 2.6 px at every size (16 to 60 rings), emblem 13% of the dial (26 px at 200). The rose is finer on the stage at 1280 than on a 200 px watch because the pitch is constant on screen (Clock A). | pass |
| L-10 | Wordmark ЭКВИЛИБРИУМ carved on the Moon ring, top right, no plate (crop). | pass |
| L-11 | DOM rings `year`, `moon`, `week` (plus the `symbols` and `centre` groups); no Day ring, no view toggle (0 in all 8). | pass |
| L-12 | Week lit: Mon to Fri **1.000**, Sat **0.727**, Sun **0.000**; Moon lit: Intending 1.000, Planning 0.253, the rest 0; Year **0.920** from 12 clockwise to «now» (335.7 of 365 days). Past lit, future dark in all three. | pass |
| L-13 | Re-run of `measure-clock-b.py` on the 1280 stage dial: lit Moon inlay luma 198.0 against 159.0 for `64e31f0` = **+24.5%** (20 to 30). | pass |
| L-14 | Same script, ΔE2000 per lit Week inlay against the picture: 0.9, 1.7, 1.3, 0.7, 1.5, 1.1 (all ≤ 3). | pass |
| L-15 | Year track on the rim, birthday dot at 12, spark at «now», arc 12 → «now» clockwise, present in all 8 (`yearTrack`, `yearLit`, `birthdayDot`, `yearSpark` = 1). | pass (arc extent differs from the picture by decree) |
| L-16 | 8 segments, current moon larger, order from Fading Half at 12: phases in DOM order `6 7 0 1 2 3 4 5`. | pass |
| L-17 | One 44 px link `Open Equilibrium` → `/equilibrium` on Village, product and profile (49.3 px on the 1280 product and profile, whose page scales the clock); **none on the stage**; no pill anywhere. | pass |
| L-18 | Present in every render: face, three rings, moons, planets, wordmark, emblem, guilloché, crown, three dots, rim seam, Year track, open icon (stage excepted by L-17). The profile was the one place where nothing but the icon showed (finding 2). | pass after fix |

Parity: `BiologicClock.parity.places.test.tsx` (Clock F) stays green after both fixes: the markup of Village, profile, product and stage is byte-identical outside the K-ONE-2 lines.

## Not changed, and why (the picture shows it differently; no L-item says to change it)
1. **Lit Moon inlay hue:** warm cream in the render, cool grey-blue in the picture. L-13 anchors the lit Moon to the etalon commit's luminance (+24.5% measured), so the hue stays.
2. **Rim:** the render has the blue moonlight seam inside the electrum rim; the picture has a thin pale rim. K-MAT-5 keeps the seam; F-5 «position off» stays with the judge.
3. **Unlit inlays** keep their silver wire (K-GRM-2); the picture's channels show it less.
4. **Year arc:** the picture's short arc is what is left; the render's long arc is what is lived (L-12, L-15, decree 2026-12-19 17:50 CST).
5. **Moonlit face** is lighter than the picture's after the plate went (see finding 1); the rose is coarser on dials under 240 px (constant pitch).
6. **The phone header on `/equilibrium` and the product page reads «VILLAGE»** (F-9, a roast item, not an L-item); the chat launcher overlaps the lower right of the profile dial at 390 (page-level launcher). Both are outside the 18 rows; left for their own card.

## Verification
- `vitest` on `src/components/game`, `src/lib` and the two `ClockStagePage` tests: 1681 passed, 7 failed in `journeyLabels`, `journeyScales`, `placeRooms`, `villageCopy` (×3), `projectRef.regression-1`, plus the `villageFeed` suite that does not load. None touches the clock; `placeRooms` and `villageCopy` are on Clock F's list of red tests on `main`. All 82 clock tests in `BiologicClock.test.tsx` are green, including the new 1a and 1c (the three changed ones were red before the fix, for the right reason).
- The Playwright suite in `e2e/` was not run (`@playwright/test` is not installed on this runner); the browser numbers come from `render-clock-g.mjs`.
- `supabase/functions/mcp/index.ts` was not touched: the Lovable plugin rewrites it when Vite runs, and it is restored to `HEAD` before the commit.
