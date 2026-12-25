# R7b · Forum reachable: /forum, /ru/forum, /es/forum and a nav link

**Status:** ready (Autopilot 2026-12-25 08:50 MST; Sasha is on holiday: 2026-12-19 05:34 MST «полностью автономной, и не требовать никакого инпута от меня»)
**Serves:** [December sequence, row 7](../02-strategy/roadmap.md). Judge verdict: [judge-verdicts.md](../02-strategy/judge-verdicts.md#row-7).

## Intent
Close the honest judge's FAIL of 2026-12-25 09:10 MST so the row can be judged again.

## Task
Wire routes /forum, /ru/forum, /es/forum (StaticForumSource when the Worker URL env var is unset, so it never 404s), add a forum link in the nav or village, localize the 404 body on RU and ES routes. Worker deploy stays out (token invalid: in the pile).

## Done when
Every item of the judge's fix list is visible on the live walk (signed out, 375 and 1280 px, RU/EN/ES); build passes; only the two known old QA rows may stay red; before/after screenshots in the PR.

## No-gos
No redesign beyond the fix list; do not touch supabase/functions/mcp/index.ts; no secrets.

## Readback log
Autopilot-approved 2026-12-25 08:50 MST (standing authority above).
