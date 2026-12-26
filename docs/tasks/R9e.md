# R9e · Row 9: console tour clip and stuck message

**Status:** ready (Autopilot 2026-12-25 08:50 MST; Sasha is on holiday: 2026-12-19 05:34 MST «полностью автономной, и не требовать никакого инпута от меня»)
**Serves:** [December sequence, row 9](../02-strategy/roadmap.md). Judge verdict: [judge-verdicts.md](../02-strategy/judge-verdicts.md#row-9).

## Intent
Close the honest judge's FAIL of 2026-12-25 09:10 MST so the row can be judged again.

## Task
Fix the two items left by the fourth judge pass: the tour clip and the stuck message of the Console (see verdict row 9 for the exact lines).

## Done when
Every item of the judge's fix list is visible on the live walk (signed out, 375 and 1280 px, RU/EN/ES); build passes; only the two known old QA rows may stay red; before/after screenshots in the PR.

## No-gos
No redesign beyond the fix list; do not touch supabase/functions/mcp/index.ts; no secrets.

## Readback log
Autopilot-approved 2026-12-25 08:50 MST (standing authority above).

## Result (Claude Code, 2026-12-26)
Template: calibration (judge fix list) + test-driven-development. Closes the two FAILs of verdict 2026-12-25 09:10 MST that this card names:
- **Tour clip** (`/ai` holomaps rail): the step rail wraps instead of scrolling inside a clipped box, so chips 1 to 12 are all reachable; «Next →» got its light label back (the `.hm button` reset outranked `.hm-go`; now `:where(.hm button)`). Before/after at 375 and 1280 px: [R9e-shots/](./R9e-shots/).
- **Stuck message** (guest «My AI» in the village): `useAirNote` closes it on a second tap, on Escape and when the player moves to another place.
- Not in this card, still open in the verdict: the five placeholder cards («Screenshot coming», «Open slot») and the phone check of the live site.
