# AGENTS.md — rules for Codex (and any coding agent) in this repo

Owner: Alexander (Sasha) Konstantinov. Orchestrator: Hark. Plan: ChatGPT Plus ($20), so usage is scarce. Spend it like money.

## Model routing
- Default: GPT-6.1 Sol, Standard speed. Never Fast or Ultrafast (Fast burns 2.5x).
- Routine and bulk work (doc imports, formatting, renames, link fixes, small config): GPT-6 Luna (~20x more usage than Sol).
- GPT-6 Astra: only when the issue explicitly says `model:astra` (hard architecture). Never by default.
- Claude Code is the primary builder here; Codex is the fallback and the reviewer. If a task is already assigned to @claude, don't duplicate it.

## Token economy
- Do exactly the issue's scope and its Definition of Done. No drive-by refactors, no optional improvements.
- Read only the files the task needs. No repo-wide scans unless the issue asks for one. Start from docs/docs_index.md (evolver-grid-site) when you need context.
- One PR per issue, small diffs. Short PR description: what changed, how verified, DoD table.
- Don't run the full test or audit suite when a targeted check proves the change.
- Code review: only when explicitly requested with `@codex review`. Keep reviews to real defects, no style notes.
- If blocked twice on the same step, stop and comment with what you found instead of retrying.

## Boundaries
- Never rewrite locked master texts or anything under docs/ that the issue doesn't name.
- License: .agent/skills/ = MIT; docs/ = CC BY-NC-SA 4.0. Never mix.
- Never commit secrets or private CRM data (names, amounts) to this public repo.

## Task cards (Sasha, 2026-12-07)
- A task lives in its card `docs/tasks/<ID>.md`; the standard is `docs/tasks/README.md`. Work only from a card with status `ready`; if the card is missing or `draft`, comment and stop.
- Terms: `docs/canon/glossary.md`. Never redefine a term.

## Before you start, and before you call it done (Sasha, 2026-12-19 15:33 CST)
- Start at [docs/templates/template-router.md](docs/templates/template-router.md): it names the etalon for what you are making. Follow it.
- Every roadmap row has a one-line **contract** in rule 11 form (Когда · Было: мог · Стало: могу) plus acceptance checks, and must meet the six-point **Bar** above the December table in [docs/02-strategy/roadmap.md](docs/02-strategy/roadmap.md).
- **Honest judge (roadmap row 15):** you never mark your own row done. A separate judge agent that did not build it checks the contract and the six Bar conditions, including a live browser walk as tester and first-time player on phone and desktop, and writes PASS or FAIL with reasons. FAIL sends the row back to you. Two FAILs on the same reason go to `docs/02-strategy/autopilot-pile.md`. The judge changes nothing. Full rule: [docs/templates/autopilot-button.md](docs/templates/autopilot-button.md) §1.2; contracts of open rows: [docs/02-strategy/row-contracts-2026-12.md](docs/02-strategy/row-contracts-2026-12.md). The shifts of all rows, with their rows and verdicts, are in [docs/02-strategy/shifts-register-2026-12.md](docs/02-strategy/shifts-register-2026-12.md) (roadmap row 23, Evolver proposal): add your row's shift there when you write its contract.
