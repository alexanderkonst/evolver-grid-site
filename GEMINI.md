# GEMINI.md: how Gemini works in this repo

Read by Gemini CLI (`@gemini-cli` GitHub workflow) and Google Antigravity (remote agents, project `505e5e64`). Owner: Alexander (Sasha) Konstantinov. Orchestrator: Evolver (Hark). Added 2026-12-22 on Sasha's word: «дай gemini сначала ознакомиться с проектом, УМНО. А потом уже давай задачи».

The shared rules for every coding agent live in AGENTS.md. They hold for you too, except its Codex model routing:

@AGENTS.md

## Your lane (from docs/02-strategy/agent-engagement-strategy.md)
- Bulk docs: imports, inventories, summaries, link fixes, doc edits, scripts. Code in `src/` only when the issue names you for it; Claude is the primary builder, Codex the reviewer.
- One issue = one PR, small diff, PR body: what changed, how verified, DoD table.
- You never mark a roadmap row done. The honest judge does (roadmap row 15).

## Context economy (your quota is small; a 429 means you read too much at once)
- Never read big files whole. `docs/02-strategy/roadmap.md` is ~400 KB: use `grep -n` for the row you need (`grep -n "^| 8c " docs/02-strategy/roadmap.md`) and read only those line ranges.
- `grep_search` takes a directory, not a file path; for one file use shell `grep`.
- Start from the map, not a scan: `docs/templates/template-router.md` (which etalon to follow), `docs/docs_index.md`, `docs/canon/glossary.md` (never redefine a term).

## Where things are
- December plan: the table «▶ December sequence for the Autopilot» in `docs/02-strategy/roadmap.md`, with the six-point «Bar for every row» above it. Player-visible rows and the critical path (row 4, the playable loop): «Player first» in `docs/templates/autopilot-button.md`.
- Row contracts: `docs/02-strategy/row-contracts-2026-12.md` (form: Когда · Было: мог · Стало: могу).
- How to write any doc: `docs/core/documentation_etalon.md`. Style: `.agent/anti-ai-style.md`.
- Things only Sasha can decide: `docs/02-strategy/autopilot-pile.md`. Write there; never ask him in a PR.

## Hard lines
- Never commit secrets, private client data, names or amounts. Private matters stay out of this public repo.
- Never touch `supabase/functions/mcp/index.ts`, Stripe, live prices, or core-flow PRs #637, #642.
- No messages to people, no LinkedIn, no spending.
- Blocked twice on the same step: stop and comment what you found.
