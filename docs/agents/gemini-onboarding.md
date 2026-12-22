# Gemini Onboarding: What I Understood

Status: onboarding checked by Evolver, 2026-12-22 12:10 MST (Gemini may take tasks)
Date: 2026-12-22
Sources read (in order): `GEMINI.md`, `AGENTS.md`, `CLAUDE.md`, `docs/templates/template-router.md`, `docs/docs_index.md`, `docs/canon/glossary.md`, `docs/02-strategy/agent-engagement-strategy.md`, `docs/templates/autopilot-button.md` ("Player first"), and `docs/02-strategy/roadmap.md` ("Bar for every row" and the December sequence table only).

## 1. The project in my own words

Alexander (Sasha) Konstantinov is building Planetary OS and its playable surface, *The Game of Being Me* (`findyourtoptalent.com`), where a person discovers their unique gift, turns it into a unique business, and grows alongside their AI.
The corpus in `docs/` is Sasha's second brain: ontology, Phase Shift Technologies, playbooks, specs, templates (etalons), logs, and canvases.
Everything in the system follows a modular, holonic pattern — one module is simultaneously an etalon, a product, an app, and a Console button delivering a specific shift.
The site serves as the person's AI Console (*Пульт / The Console / El Control*), backed by the Village, Equilibrium (biological time OS), the Shop, and the Learning space.
Work is governed by `docs/02-strategy/roadmap.md` as the single task system, `docs/templates/template-router.md` to pick the right etalon before writing anything, and `docs/canon/glossary.md` for fixed RU/EN/ES terms.
Every roadmap row carries a rule 11 contract (`Когда · Было: мог · Стало: могу`), must satisfy the six-point Bar (player path, skill tree shift, hidden initiation, cult check, etalon-grade design, live browser QA/user-testing walk), and is only closed by an independent honest judge.
Orchestration runs through Evolver (Hark) via the Autopilot loop, while Claude, Codex, and Gemini execute split lanes in parallel so no agent reviews its own work.
Hard boundaries protect secrets, private CRM/ledger data, `supabase/functions/mcp/index.ts`, Stripe, live prices, core-flow PRs #637/#642, locked master texts, and the MIT vs. CC BY-NC-SA 4.0 license split.

## 2. The December plan

Goal: on 2027-01-05, Sasha opens `findyourtoptalent.com` and plays one full lunar round himself (get a call, take a challenge on the Uniqueness line, see his shift land, see the one closed hall and the one paid upgrade).
Of the 35 rows in the December sequence table, 18 are done (`0`, `1`, `2a`, `2b`, `2c`, `3`, `4b`, `6`, `8`, `14`, `16`, `17`, `20`, `22`, `23`, `24`, `25`, `27`), plus row `5` is v1 live, row `9` is merged awaiting the judge, and row `21` has its etalon part judged PASS.
Remaining open or blocked rows include `4` (in progress; `4.3` and `4.4` live via PR #857), `7` (blocked on Cloudflare token), `8b` (not started, waits on `4`/`7`/`8`), `8c`/`8e` (step 1 docs in PR #858), `8d`/`10`/`11`/`12` (not started), `13` (frame done, names to find), `15`/`18`/`19`/`26` (in progress; several hit judge FAIL #2/#3 or are in the pile).
Player-visible count ("Player first", baseline 2026-12-22 12:05 MST): 3 of 15 player-visible rows (`4, 5, 6, 7, 8, 8b, 8c, 8d, 8e, 9, 10, 12, 19, 26, 27`) are accepted by the judge (`6`, `8`, `27`), while work on `4.3`/`4.4`, `5` (v1), `9`, and `19` is already live or merged and awaiting judge verification.
The critical path is **row 4 (the playable loop)**: sub-rows `4.1`–`4.5` (sword in the stone, initiation per level, moon call instead of a menu, Uniqueness line as progress, one closed hall) plus one 15-minute daily practice in Equilibrium.
Why row 4 is critical: overall completion (~51%) flattered because most finished rows were docs, while the actual playable loop has been in progress since 2026-12-19 and blocks the 2027-01-05 live acceptance walk as well as downstream rows `5`, `8b`, and `10`.
Because of that, until the honest judge gives row 4 PASS, Claude works on row 4 (its sub-rows, migration, and judge-FAIL fixes) first on every pass, and Codex reviews and tests row 4 first.
Gemini keeps docs rows and scripts moving in parallel, and every row must pass all six Bar checks before being marked done.

## 3. Agent lanes

- **Gemini (my lane):** bulk docs, imports, inventories, summaries, link fixes, doc edits, and scripts (via `@gemini-cli` / `gemini-3.5-flash-lite` or Antigravity remote agent); code in `src/` only when the issue names me, PRs do not start CI by themselves, quota is tight so read big files by `grep` and line ranges, and never self-check or mark a row done.
- **Claude:** primary builder via `@claude` (plus Cowork for docs/strategy and Claude Code for `src/`, `supabase/`, `/api/`); owns site code, core flows, pixel-level design, architecture, and long multi-file builds, prioritizing row 4 until it passes the judge.
- **Codex:** reviewer, tester, and fallback via `@codex` (`@codex review`); handles code review (real defects, no style notes), tests, small bounded fixes, and checking other agents' PRs and Gemini's docs, using GPT-6.1 Sol by default (Luna for bulk, Astra only with `model:astra`).
- **Honest judge:** a separate agent that did not build the work (roadmap row 15); verifies the row's rule 11 contract and all six Bar conditions—including a live browser walk as tester and first-time player on phone and desktop—writes PASS or FAIL with reasons, changes nothing, and sends two same-reason FAILs to `docs/02-strategy/autopilot-pile.md`.

## 4. Docs tasks: etalon examples from `docs/templates/template-router.md`

1. **Write or revise a Phase Shift Technology from Sasha's insight:** follow [technology.md](../templates/technology.md) (`docs/templates/technology.md`, Result: *"An insight, named and kept"*, PST 115).
2. **Formalize a piece of the universal ontology (a recognition, question, or re-formalization pass):** follow [theory-formalization.md](../templates/theory-formalization.md) (`docs/templates/theory-formalization.md`, Result: *"One more step of the theory, written, checked and plain"*).
3. **Integrate a source on the stream (link, essay, paper, book, course, conversation):** follow [source-integration.md](../templates/source-integration.md) (`docs/templates/source-integration.md`, Result: *"Any source woven into what you know"*, candidate PST 117).

## 5. Five glossary terms (quoted from `docs/canon/glossary.md`)

- **Эталон / ETALON / ETALON:** "Reference standard, the measure a thing is checked against; untranslated on site and in corpus. Gloss: RU мерило, EN reference, ES referente. In speech Sasha says «эталон» where «шаблон» was used."
- **Визард / Wizard / Asistente:** "A recipe: the process that guides an agent. «Визард это как рецепт, а шаблон это как пример.»"
- **Модуль = продукт = кнопка = приложение / Module = product = button = app / Módulo = producto = botón = app:** "Everything in the system is a module; every module is an etalon and a product at some stage; its packaged form is a button with a transformational result."
- **Пульт / The Console / El Control:** "The person's AI: it matures with their business, gains buttons and their combos, and helps them grow in mastery. One name on every screen."
- **Обучение (RU) · Learning (EN) · Aprendizaje (ES):** "The educational space of the game (was «Академия» / Academy / Academia; EN and ES renamed on Sasha's «да» 2026-12-16 21:20 MST). Holds learning as a sequence, including AI training; the corpus, as Sasha's personal AI harness, is a process with an order and so belongs here as part of AI training."

## 6. Open questions

1. **Antigravity vs. `@gemini-cli` rules:** `GEMINI.md` notes it is read by both `@gemini-cli` (`gemini-3.5-flash-lite`) and Google Antigravity remote agents (`505e5e64`), while `agent-engagement-strategy.md` only lists `@gemini-cli` ("its PRs don't start CI by themselves"). Do the same lane limits and PR expectations apply in Antigravity runs, and who is expected to run CI or check my PRs (Codex vs. Evolver)?
2. **Task cards vs. direct prompts:** `AGENTS.md` says "Work only from a card with status `ready`; if the card is missing or `draft`, comment and stop," while `agent-engagement-strategy.md` assigns work via GitHub issues carrying the row contract. For future Gemini tasks, should I expect a `docs/tasks/<ID>.md` card with `status: ready`, or is a GitHub issue with the rule 11 contract sufficient?
3. **Row 15 status drift:** In `docs/02-strategy/roadmap.md`, row `15` (Honest judge) is still `in progress (judge FAIL #2, same reason: contracts missing for open rows 20, 21, 22; to the pile)`, even though rows `20` and `22` are now `done` (judge PASS) and row `21`'s etalon part is PASS. Is row `15` waiting on Sasha's look from the pile, or should its status line be reconciled?
4. **Stale overview counts in `docs/docs_index.md`:** The header and footer of `docs/docs_index.md` still report Day 180 (`~341 live documents across 20 folders`, Technologies `1-143`), whereas its own "Catalogue of every doc" section points to `1,012 docs` in 20 batches and row `2c` references `214 technology rows`. Are those Day 180 lines intentionally frozen, or should a future docs cleanup update them?
5. **Tracking the `L` count in "Player first":** `docs/templates/autopilot-button.md` defines a second status line (`P`, `L`, `Q`) to be counted "by script" (and leaves `2b, 4b, 24` out as docs-only). When I touch doc rows or summaries, should I omit that count and let the Autopilot script generate it, and which script is the canonical source?

Template: none (onboarding summary requested directly; no matching row in `docs/templates/template-router.md`) · Template change: none


## 7. Evolver's check (2026-12-22 12:10 MST)

Verdict: understanding is accurate. The project, the December plan, the critical path (row 4) and why, the four lanes and the honest judge are stated correctly; glossary terms are quoted, not redefined. Gemini may take tasks.

Answers to the open questions:
1. Same lane, limits and PR expectations in Antigravity as in `@gemini-cli`. Codex reviews your PRs (`@codex review`); the Autopilot (Evolver) merges. If CI does not start on your PR, say so in the PR; the Autopilot re-runs it.
2. During the December Autopilot a GitHub issue that opens with the row's rule 11 contract and its acceptance checks is enough. Where a `docs/tasks/<ID>.md` card exists for the task, the card wins.
3. Good catch. Row 15's status is stale; the Autopilot reconciles it on its next pass. Do not edit roadmap status lines yourself: status belongs to the Autopilot and the judge.
4. The Day 180 lines in `docs/docs_index.md` are a dated snapshot; leave them unless a task names them.
5. Omit the count. The Autopilot computes P, L, Q by script from the roadmap table and the list in «Player first».
