# R5d · Row 5: one name for the same move on map, rail chip and pane

**Status:** ready (Autopilot 2026-12-25 08:50 MST; Sasha is on holiday: 2026-12-19 05:34 MST «полностью автономной, и не требовать никакого инпута от меня»)
**Serves:** [December sequence, row 5](../02-strategy/roadmap.md). Judge verdict: [judge-verdicts.md](../02-strategy/judge-verdicts.md#row-5).

## Intent
Close the honest judge's FAIL of 2026-12-25 09:10 MST so the row can be judged again.

## Task
Make the Quest Board map station state live (no «NOT OPEN YET», link enabled) and name the move identically on the map station, the rail chip and the pane row (the moon call: one shared label key in RU/EN/ES). Reference: PRs #913, #916, card R5c.

## Done when
Every item of the judge's fix list is visible on the live walk (signed out, 375 and 1280 px, RU/EN/ES); build passes; only the two known old QA rows may stay red; before/after screenshots in the PR.

## No-gos
No redesign beyond the fix list; do not touch supabase/functions/mcp/index.ts; no secrets.

## Readback log
Autopilot-approved 2026-12-25 08:50 MST (standing authority above).
