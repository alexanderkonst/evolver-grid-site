# R12 · Layer 2 · First five fixes from the QA report · 27 декабря 2026

Source: [qa-layer-1-2026-12.md](../qa-layer-1-2026-12.md) (Top 10). Issue #989. Template followed: [qa-pass](../../templates/qa-pass.md). Check: `e2e/tests/qa-layer-2-row12.spec.ts` (26 tests, 390 and 1366 px, EN / RU / ES).

| # | Defect (report) | Fix | Frames before → after, 390 | Frames before → after, 1366 |
|---|---|---|---|---|
| 1 | Medallion and home mark top-left on `/` are 36×36 and 22×36 | `BrandLockup`: both controls are at least 44 px; the mark's link has a 44 px minimum width. Also changes the same pair in the shell header (40 px) and the rail (56 px) | [before](before/fix1-home-corner-en-390.jpg) → [after](after/fix1-home-corner-en-390.jpg) | [before](before/fix1-home-corner-en-1366.jpg) → [after](after/fix1-home-corner-en-1366.jpg) |
| 2 | Element captions under START stay English in RU / ES | `GameTitle` reads the existing `intro.elements.*` strings; new key `intro.fifthHeading` in en / ru / es | RU [before](before/fix2-elements-ru-390.jpg) → [after](after/fix2-elements-ru-390.jpg) · ES [before](before/fix2-elements-es-390.jpg) → [after](after/fix2-elements-es-390.jpg) | RU [before](before/fix2-elements-ru-1366.jpg) → [after](after/fix2-elements-ru-1366.jpg) · ES [before](before/fix2-elements-es-1366.jpg) → [after](after/fix2-elements-es-1366.jpg) |
| 3 | Village building links are 28 px tall on a large screen | `.vl-pin__link { min-height: 44px }` in `Village.css`; dot and label keep their places | [before](before/fix3-village-en-390.jpg) → [after](after/fix3-village-en-390.jpg) (phone list, unchanged) | [before](before/fix3-village-en-1366.jpg) → [after](after/fix3-village-en-1366.jpg) |
| 4 | `/stone` is a 404 | Route `/stone` → `/game/stone` (keeps the `/ru` and `/es` prefix) | [before](before/fix4-stone-link-en-390.jpg) → [after](after/fix4-stone-link-en-390.jpg) | [before](before/fix4-stone-link-en-1366.jpg) → [after](after/fix4-stone-link-en-1366.jpg) |
| 5 | Under «La piedra» the task line is English | Spanish `StoneCopy` in `excaliburSignalsCopy.ts`; `copyFor("es")` returns it. Signal names match the ones the Hall already uses | [before](before/fix5-stone-es-390.jpg) → [after](after/fix5-stone-es-390.jpg) | [before](before/fix5-stone-es-1366.jpg) → [after](after/fix5-stone-es-1366.jpg) |

## Evidence

- The new spec fails on the code before the fixes (fix 1, 2, 3, 4, 5 each red) and passes after (26 of 26, desktop project).
- Existing `navigation`, `a11y`, `routes-render` specs at desktop and phone: 139 passed, 27 skipped, no failures.
- Geometry sweep (the report's method, targets under 44 px): the lockup pair, the twelve village pins and the `/stone` 404 header no longer appear in the list at 390 and 1366 in all three languages.
- Vitest: `excaliburSignals.test.ts` has a new Spanish case (passes). `SiteLogo.medallion.test.tsx` could not run in this checkout: `@testing-library/dom` is missing from the install (unrelated to this change).
- The fix 5 frames are element screenshots taller than the viewport, so the bottom of each frame is blank.

## Not in this PR

Report items 6–10 (sidebar overlaps, waterfall image, forum home link, waterfall back link, full-screen button). Item 8 may already be covered by fix 1 (the forum header uses the same logo): re-measure in layer 3. Other small targets seen in the sweep and not in the Top 10: «Sign in» on the stone page, «Replay intro», the music controls and the rail's «Minimize» bar.
