## What and why

<!-- One or two lines. Link the issue. -->

## Template followed

<!-- CLAUDE.md «Templates first»: name the template from docs/templates/template-router.md you followed, or say none fits. -->

## Clock

<!-- Only if this PR touches the clock (BiologicClock, src/lib/clock/, the stage, the village watch, the clock's assets). Law: docs/specs/equilibrium/clock/README.md. Otherwise write «not a clock PR». -->

- K-IDs this PR touches: <!-- e.g. K-MAT-5, K-CTL-2 -->
- Manual §13 rows fixed (set to «fixed in #PR»): <!-- e.g. F-5, F-7, or none -->
- Does it change the look? <!-- yes / no. Yes: the manual is edited in this same PR, the PR carries the label `hold`, and Sasha says yes on screenshots of both places (village and stage, 390 and 1280, views 1 and 3). -->
- 5-second test without a legend (K-WHY-4), for a look change: <!-- done / not a look change -->
- Screenshots: <!-- /village and /equilibrium at 390 and 1280, views 1 and 3, Moonlit clay -->

## Checks

- [ ] Tests run, output read (`npm test`, e2e where the PR touches a page)
- [ ] `node scripts/clock-manual-check.mjs` is green (clock PRs)
