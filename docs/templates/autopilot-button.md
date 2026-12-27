---
protocol: etalon/v1
id: autopilot-button
button: "🛫 Autopilot: the roadmap, followed by itself"
version: 0.7.1
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: console-button
etalon: "One press and the agent reads the roadmap, builds what is next by the etalons, documents it, and writes the latest status into every roadmap item it touched"
calibration: "Open the roadmap after a pass: every item the pass touched carries a status from the vocabulary and the date; a stranger reads the roadmap and knows which part is in which state; no fork was sent to Sasha"
attunement: "Be the strategic chair, not only the hands: read the roadmap, pick by leverage, build to the etalons, leave every item with its newest status"
input: "The roadmap file (docs/02-strategy/roadmap.md), repo access, the agents and their limits, the driver tasks (the issues that carry the work) and the approval rules"
output: "A pass: items built or moved on, a compact show of every change, the roadmap with the latest status in every item touched, and a one-line report to Sasha"
examples: []
feeds: []
summary: "The Roadmap Autopilot as a button: autonomous following of the roadmap (read, pick, brief agents, build, check, publish, document, enrich), with a mandatory status write-back on every pass, the hold list, and Requirements"
status: "v0.6 (2026-12-19; issue #743; derived from the Autopilot run of issues #724, #731; judge step added by issue #766)"
when:
  - task: "Кнопка «Автопилот»: follow the roadmap on its own, build the next items by the etalons, document, and write the latest status into each item touched. Requirements: a roadmap file, repo access, agents (builder and checker), driver tasks (one issue per item), approval rules (the hold list: no outbound letters, warm contacts, LinkedIn, Stripe, money beyond Lovable credits, private data)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Autopilot button (autonomous following of the roadmap)

> Button (= the result): **🛫 Autopilot: the roadmap, followed by itself**. Source: Sasha 2026-12-19 01:35 MST (the Autopilot during his leave, 2026-12-19 to 2027-01-05: «просто запускать тебя чтобы ты смотрел роадмэп, и строил по нему»; his words are verbatim in `docs/02-strategy/roadmap.md`, entry «Autopilot on the roadmap»), 2026-12-19 01:51 MST (acceptance), 2026-12-19 05:05 MST (status on every pass, the name «Кнопка "Автопилот"», requirements; verbatim below). Template: [console-button.md](./console-button.md) (a Superpower: many Powers in a chain). Issue #743.

Sasha, 2026-12-19 05:05 MST, verbatim: «И добавь задачу отмечать последний статус при каждом проходе по задачами в роадмэпе. ЭТО МЕГА ВАЖНО ЧТОБЫ НАМ (ТЕБЕ!) ЗНАТЬ В КАКОЙ ЧАСТИ РОАДМЭПА КАКОЙ СТАТУС. Запиши это в эталон автономного следования по роадмэпу. Который мы назовем Кнопка "Автопилот". Добавь его в роутер, добавь в его описание requirements.»

- **Status · applied in · last reviewed:** v0.1 · the Autopilot run on issue #724 (module registry, merged as #731) · 2026-12-19
- **Shift carried:** Before: the roadmap is a long file that only Sasha (or an agent he prompts item by item) reads, and nobody can tell from it which part is done, running or stuck. After: one press, the roadmap is followed by itself and every item shows its latest status. Check: Sasha opens the roadmap and reads each item's state without asking.

### Awakened holon: four fields (§6a)
- **Input:** The roadmap file, repo access, the agents, the driver tasks (issues) and the approval rules (see §3 Requirements).
- **Output:** A pass: items moved on, a compact show of every change, the roadmap with the latest status written into every item touched, and a one-line report.
- **Examples:** pending (two real anonymized results of completed passes, anonymous by default)
- **Place:** Parent [console-button.md](./console-button.md) (the button etalon; category **Superpower**: chains of Powers). Reads the router ([template-router.md](./template-router.md)) before every task; the multi-agent rules [`docs/core/multi_agent_etalon.md`](../core/multi_agent_etalon.md); the documentation law [`docs/core/documentation_etalon.md`](../core/documentation_etalon.md).

## 1. The pass (what the button does, in order)
Derived from how the Autopilot run on #724 went (read the roadmap, take the next item in the leverage order, build it to the etalon, publish, document), plus the step Sasha added on 2026-12-19 05:05.

| # | Step | What happens | Gate |
|---|---|---|---|
| 2026-12-22 | 0.6.x | «Spec first, code is the last mile» section, linking modus operandi rule 12 (Sasha 22:21 CST) |
| A0 | **Orient and clock** | Take the time from the clock in MST before anything (never from a browser or from memory). Read the WHOLE «December sequence» table (every row, dependencies, status), every «Step N in detail» block, and `docs/02-strategy/autopilot-pile.md` (Sasha, 2026-12-19 05:54 MST: «ЭТО АРХИВАЖНО!!!»). Check the Hark limit: above 85% only cheap steps | every row has a fresh status at the end of the pass; no status carries a time later than the clock |
| A1 | **Read** | Read `docs/02-strategy/roadmap.md` (This Week's Scope, Active Backlog, Waiting On) and the entries' own latest-status lines. With the corpus tools, look at the whole before the part (strategic chair, not only hands) | the list of candidate items exists, each with its current status |
| A2 | **Pick** | Pick by leverage. Scope = what is in the roadmap + what Evolver recommends creating inside this work (Sasha, 2026-12-19 01:35). Never ask Sasha to decide a fork: take the recommendation and mark it *(guess)* | one item or a small set, named in one line |
| A3 | **Route** | Router and combo first (router Rule 1a): find the etalon or the combo; name it («Template: …»). Read the task card `docs/tasks/<ID>.md` when one exists | the template is named |
| A4 | **Brief and orchestrate** | Write one brief per agent (Claude, Codex, Jules, GitHub agent, Lovable within its credits) by [spec-handoff.md](./spec-handoff.md); one agent per file; the checker is not the builder ([multi_agent_etalon.md](../core/multi_agent_etalon.md)). **No idle rows:** when an agent is at its limit (e.g. Claude's 5-hour window), hand a ready row to the next agent with free capacity (Codex, Jules, Lovable) instead of writing «waits for the limit». Who takes what and how Lovable credits are spent: [agents-modus-operandi.md](../02-strategy/agents-modus-operandi.md) | each agent has a brief and a named checker |
| A5 | **Build** | Build to the etalons: the design bar, the product etalons, the best existing implementations on the platform (copy the most successful, not random) | the output exists in the repo |
| A6 | **Check** | Run the check, quote fresh output (`verification-before-completion`); **design gate:** anything a person sees is cult-level and never AI slop, worked out to the smallest detail (Sasha, 2026-12-19 06:46 MST: «И дизайн чтобы везде был культовые и не ИИ слоповый, а именно проработанный до мелочей, и потом пройденный в браузере по крутанской qa & user testing pathways. Задокументируй это вот еще в кнопку Автопилота»); then walked live in the browser along the QA and user-testing pathways ([qa-pass.md](./qa-pass.md), scout-playtest-review: tester and first-time player, phone and desktop); calibrate against the etalon ([calibration.md](./calibration.md)) | check output quoted; cult-optimisation check passed |
| A7 | **Publish** | Merge and publish what is ready, on findyourtoptalent.com, within the hold list (§2) | live, or held with the reason |
| A7a | **Judge (honest judge, roadmap row 15)** | The builder and the orchestrator never set «done». A separate judge that did not build the row checks it (§1.2) and writes PASS or FAIL. Only PASS lets A9 write «done» | a judge verdict with a reason per condition is linked from the row |
| A8 | **Document** | Document everything carefully: the change, where it lives, how to see it | one link per change |
| A9 | **Status write-back (mandatory)** | **On each pass, write the latest status into every roadmap item touched** (§1.1). An item read but not changed keeps its line; an item changed has a new line | grep the roadmap for each touched item: the status line carries today's date |
| A10 | **Enrich** | Update whatever etalon you touched wherever you see potential for enrichment; log in the etalon's changes ([etalon-protocol.md §7](../core/etalon-protocol.md)) | the report lists each etalon touched and what changed, or «nothing to enrich» |
| A13 | **Publish at the end of every pass** (Sasha, 2026-12-19 06:52 MST: «И кстати добавь это к автопилоту. Чтобы в конце прогона ты публиковал проект.») | Last action of every pass, after the status write-back: publish the project on Lovable (project d60f1762-6406-4529-8ada-af24fdbcc605, Publish → Update; free, never type in the Lovable chat), then open findyourtoptalent.com once to see it is up. Skip only when nothing merged since the last publish | the live site shows main as of this pass, or the reason it was skipped |
| A14 | **Brief after a button pass** (Sasha, 2026-12-19 12:26 MST: «попросим брифом давать результат по итогам прогона автопилота») | A pass started by the button answers in Hark Brief v2 chat form, Russian, plain words, ≤80 words: channel word (ЗНАТЬ or ТРЕВОГА) · what moved this pass with a live link · «Нужно от тебя: ничего» · one line «Что понял → что меняется» · last line the two numbers from A12 | Sasha reads the pass in 30 seconds and knows the next step |
| A12 | **Report on the button** | When the pass was started by the button, the last line to Sasha is always the same two numbers: % of December rows done and the Hark limit left, plus a row that became done, if any. Never instead of them | the reply carries both numbers |
| A11 | **Show** | Show Sasha every change compactly, and invite him to play the game himself: the main acceptance (Sasha, 2026-12-19 01:51 MST: «чтобы я сам сыграл в игру») | one short list with one clickable link per change |

### 1.1 Status vocabulary (the one list)
Every roadmap item carries one status line in this form, at the top of its entry or on the line that already says «Status»:

`**Status YYYY-MM-DD:** <state> · <what, link>`

| State | Meaning | What follows the state |
|---|---|---|
| **not started** | decided or asked, no work yet | (nothing) |
| **in progress** | a builder is on it **right now** (live run, or a PR younger than 6 h) | the issue or PR link (`#NNN`) |
| **stalled** | nobody is building it right now | **on what**: dependency N / no builder / waits for content / waits for the judge; plus the move this pass made |
| **blocked** | cannot move | **by what**: a person's yes, a date, a service, another item |
| **done** | finished and checked, **and the judge wrote PASS** (§1.2) | the link to the result (file, PR, live page) and the link to the PASS verdict |
| **dropped** | will not be done | **why** (in one line; Sasha's words if he said it) |

Rules: the date is the day of the pass (MST). Do not delete the older status line; add the new one above it so the history reads top-down. A status is a timestamped belief: before writing «in progress» or «done», look at the issue, PR or file (memory-hygiene law in `CLAUDE.md`). The roadmap's older items that carry no status line are not an error; the pass gives each one a line the first time it touches it.

### 1.2 The judge step (Sasha, 2026-12-19 15:33 CST: «Перейми»; roadmap row 15)
The human reads a short contract, not the code. So the one who builds never says «done». **General etalon: [honest-judge.md](./honest-judge.md)** (any item, not only roadmap rows); since 2026-12-19 17:20 CST the judge runs as its own task «СУДЬЯ», not inside the pass.

1. **Who.** The builder and the orchestrator never set «done», not even on a docs row. A **separate judge agent that did not build the row** does (a fresh run, not the builder's thread). The judge is picked by the same no-idle rule as A4.
2. **What it checks.**
   - **The contract** of the row, one line in rule 11 form: **Когда · Было: мог · Стало: могу**, with the row's acceptance checks. A row without a contract has no PASS: the judge returns FAIL with the reason «no contract». Contracts live on the row, or in `docs/02-strategy/row-contracts-2026-12.md` for rows whose table cells stay untouched.
   - **The six Bar conditions** («Bar for every row» above the December table in `docs/02-strategy/roadmap.md`): (1) serves the player path and the quests; (2) any shift sits on the skill tree in rule 11; (3) the hidden initiation, unnamed; (4) the cult check; (5) design finished to the etalon bar; (6) walked live.
3. **The live walk.** For anything a person sees, the judge opens the live path in a browser and walks it **as a tester and as a first-time player, on phone and on desktop** ([qa-pass.md](./qa-pass.md), scout-playtest-review). For a docs-only row the judge writes «6: not applicable, docs only» with that reason, and checks the files instead. The builder's own screenshots never count.
4. **The verdict.** **PASS** or **FAIL**, with **a reason per condition**: the contract and Bar 1–6, seven lines, each `PASS` or `FAIL` plus one sentence of evidence (a link, a quoted output, a screenshot). One FAIL makes the whole verdict FAIL.
5. **FAIL.** The row returns to **in progress** (§1.1), the status line carries the FAIL reasons and the verdict link, and the builder fixes it. The judge does not fix anything.
6. **Two FAILs on the same reason** (the same condition, the same defect): the pass stops retrying and writes one line into `docs/02-strategy/autopilot-pile.md` (what, why it is critical, options, the recommendation); the row stays **in progress** and the pass goes to the next row.
7. **The judge changes nothing.** It reads, walks and writes the verdict (a comment on the issue or PR, or one verdict file). It does not edit the code, the docs, the roadmap or the status lines; A9 writes the status after the verdict.
8. **Verdict shape:**

| Check | PASS / FAIL | Reason (one sentence, with evidence) |
|---|---|---|
| Contract (Когда · Было · Стало, acceptance checks) | | |
| Bar 1 · player path and quests | | |
| Bar 2 · shift in rule 11 | | |
| Bar 3 · hidden initiation, unnamed | | |
| Bar 4 · cult check | | |
| Bar 5 · design finished | | |
| Bar 6 · live walk (tester + first-time player, phone + desktop) | | |

## 2. Hold list (what the Autopilot never does alone)
Sasha, 2026-12-19 01:35 MST: no forks brought to him; he only says «продолжай». These still hold, whatever the pass wants:
- **Outbound letters** and any sending to people (drafts are fine; sending is not).
- **Warm contacts** and the **LinkedIn** outreach (Hark's lane, `CLAUDE.md` §Lane boundary).
- **Stripe** and any payment setup.
- **Money beyond Lovable credits** (150 credits are inside the Autopilot's scope).
- **Private data** (the private ledger, CRM, warm-base files): read only what the lane allows, never copy into this repo.
- Core flows (start screen, intro, reveal, themes, entry): quality-bar changes are allowed without his yes per change (his answer 2026-12-19 02:55), but the meaning and copy of the reveal stay untouched; keep before/after for his walk.

Anything on the hold list that the pass needs becomes a status **blocked (by his yes: …)**, in the roadmap, and the pass goes to the next item. It is never a question in chat.

## 3. Requirements (what must exist before the button runs)
| # | Requirement | How to check it |
|---|---|---|
| R1 | **A roadmap file** with the structure the pass reads: Active Backlog, entries with Sasha's words and dated headings, a status line per entry or the place to add one | `docs/02-strategy/roadmap.md` exists and has `## 📋 Active Backlog` |
| R2 | **Repo access** to write and push (a branch, PRs) and to read the corpus | `git push` to a branch works; the Etalon feed `public/etalons.json` is readable |
| R3 | **Agents**: at least one builder and one checker from different runs (Claude via @claude; Codex, Jules, GitHub agent; Lovable inside its credits) and their limits known | each agent named in the brief with its limit; the checker is not the builder |
| R4 | **Driver tasks**: one issue per item (spec per [spec-handoff.md](./spec-handoff.md)) that carries the work and its Definition of Done | the issue link is in the roadmap item |
| R5 | **Approval rules**: the hold list (§2), the outbound/money/private-data limits and the lane boundary with Hark (`CLAUDE.md`) | §2 is read at the start of the pass |
| R6 | **Etalons**: the router, the etalon feed, the holonic-console skill | `docs/templates/template-router.md` and `public/etalons.json` exist |
| R7 | **A way to check**: build, tests, browser (`e2e/`, qa-pass) | the check command runs and returns output |

Buttons and shifts that must be done before this one: the **Requirements** field of [console-button.md](./console-button.md) §6 applies to this button too. **Requires:** [template-router.md](./template-router.md) (route), [spec-handoff.md](./spec-handoff.md) (brief), [qa-pass.md](./qa-pass.md) and [calibration.md](./calibration.md) (check), [improvement-loop.md](./improvement-loop.md) (plan → ship → report → retro). **Price:** open (Sasha prices every module on the Fibonacci ladder; see [console-button.md](./console-button.md) §6).

## 4. Checks (Definition of done for a pass)
1. The pass names the template or combo it followed (router Rule 2).
2. Every roadmap item the pass touched has `**Status YYYY-MM-DD:**` with a state from §1.1 and its link or reason.
3. No item was sent to Sasha as a fork; open points are written as «blocked (by …)» with the recommendation taken as a *(guess)*.
4. Nothing from §2 was done.
5. A fresh check output is quoted for anything called done.
6. The show (A11) lists every change with one link each.
7. No status time is later than the clock at the end of the pass (A0).
8. No row says «waits for an agent's limit» while another agent is free (A4).
9. A button pass ends with % done and the Hark limit (A12).
11. Every pass ends with a publish or a stated reason to skip (A13).
10. Nothing a person sees is called done without the design gate and the browser walk along the QA and user-testing pathways (A6).
12. No row is called done by its builder or by the orchestrator: every «done» links a PASS from a separate judge (§1.2); a FAIL sent the row back to in progress; two FAILs on one reason are in the pile.

## 5. Register
| Button | Category | Icon | Result | Input | Console · suite | Template |
|---|---|---|---|---|---|---|
| Autopilot | Superpower | 🛫 | **the roadmap, followed by itself**, with the latest status in every item touched | the roadmap + repo access + agents + driver tasks + approval rules | open (Sasha's console) | this file |

## 6. Scoped autopilot: one part of the project (v0.7, 2026-12-24)
Sasha, 2026-12-24 16:52 CST: «получается мы можем сделать автопилот конкретно по теории всего? И затем запустить его автоматический прогон? … Давай создадим / улучшим эталон автопилота по конкретной части проекта? На примере автопилота теории всего.»

The same pass (§1) on a part of the project that has its own queue and its own etalon. Five slots to fill:
| Slot | Whole project | Part (worked example: Theory of Everything) |
|---|---|---|
| Queue (what is next) | `docs/02-strategy/roadmap.md` | `docs/01-vision/toe_hole_map.md`, top open hole first (nearest to an own number) |
| Etalon (how to build) | the router per item | `docs/templates/theory-formalization.md` (rules 1–13, Target) |
| Status write-back | each roadmap item touched | the hole's row (closed / dead end / narrowed) with the step number |
| Hold list (never alone) | §2 | [O] core and the vision text (Sasha's words only); anything public beyond the repo; the landing publish rules; coincidence search |
| Report | one line to Sasha | one line per pass: which hole, what moved, the step; silence when nothing moved |
Scope guard: a part autopilot works only inside its part; work it notices for other parts goes to their queue, never done there. No idle passes (§ No idle passes): when the top hole is blocked on Sasha, ask once and move to the next hole; when all are blocked, stop and say so.

**Parent level (2026-12-24 17:05 CST):** several scoped autopilots under one parent are the autopilot of autopilots (Sasha: «Не просто автопилот, а автопилот автопилотов. Это ТЕХНОЛОГИЯ»): [autopilot-of-autopilots.md](./autopilot-of-autopilots.md), Technology 214. A sub-autopilot is made by this §6; the parent adds a judge, a pile section and a button per part.

## Genealogy
| Source | Date | What it gave |
|---|---|---|
| Autopilot on the roadmap | 2026-12-19 01:35 MST | the scope, no forks, the hold list, orchestration of agents, documentation, enrichment |
| Acceptance | 2026-12-19 01:51 MST | the compact show of every change; Sasha plays the game himself |
| Forks answered | 2026-12-19 02:55 MST | core-flow quality changes without per-change yes; publish as ready, no letters |
| Status on every pass, name, requirements | 2026-12-19 05:05 MST | A9 and §1.1, the name «Кнопка "Автопилот"», §3 |
| Registry step (issue #724, merged #731) | 2026-12-19 | the first run this card is derived from |

## Library of results
*Meta-Template §6b: the etalon grows by its own use. After every pass, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the steps, version up. Only checked results, anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| 2026-12-19 | First button pass (run_now 06:26 MST): merged this etalon (#745), stamped every December row | nuance: statuses were stamped 06:40 at 06:29 (clock), Claude's limit left three rows waiting, the button reply lacked % and limit | Wizard: A0, A4 no-idle rule, A12; Checks 7–9 |

## Spec first, code is the last mile
Sasha, 2026-12-22 22:21 CST: «Это важный инсайт», on «think the task through to the bone for free, so coding is the last mile». Before any paid build (Lovable credits, a builder's quota), Evolver writes the slice spec in the repo to the level of files, components, states and every copy line, with the done check. A builder that knows exactly which files to change does not search the code, and search is what costs most. A spec as exact as code is coded by Evolver itself. Stop where only a live look can answer. The rule lives in `docs/02-strategy/agents-modus-operandi.md`, rule 12; this is a link to it.

## Changes
- v0.9.0 · 2026-12-26 21:50 CST · «Three builders at once, to the New Year»: absence-bound rules end with the absence; Claude, Codex, Lovable every pass with queues; Lovable floor 20; deadline 2026-12-31; judge's numbers only (Sasha 20:22–21:46 CST).
- v0.7.0 · 2026-12-24 17:05 CST · §6 scoped autopilot (one part of the project), worked example Theory of Everything, on Sasha's request.
- v0.8.1 · 2026-12-25 09:35 CST · «His words, not my paraphrase»: guesses never remove or touch his etalon surfaces; judge checks against his verbatim first (Sasha: «Как подучилось такое своеволие?»).
- v0.8.0 · 2026-12-25 09:30 CST · Anti-stall: status «stalled» with reason, judge never skips on Vercel status, pile never freezes, builders always loaded (Sasha: «Учти этот баг в автопилоте»).
- v0.7.1 · 2026-12-24 17:25 CST · §6 pointer to the parent level, autopilot-of-autopilots.md (Technology 214). Evolver.
| Date | Version | Change |
|---|---|---|
| 2026-12-19 | 0.6.0 | Honest judge (roadmap row 15; Sasha 15:33 CST: «Перейми»): step A7a and §1.2; «done» needs a PASS from a separate judge; FAIL returns the row to in progress; two FAILs on one reason go to the pile; the judge changes nothing; Check 12 |
| 2026-12-19 | 0.5.0 | A14: brief after every button pass (Sasha 12:26 MST) |
| 2026-12-19 | 0.4.0 | A13: publish the project at the end of every pass (Sasha 06:52 MST) |
| 2026-12-19 | 0.3.0 | Design gate in A6 and Check 10: cult-level, no AI slop, every detail, then a live browser walk along QA and user-testing pathways (Sasha 06:46 MST) |
| 2026-12-19 | 0.2.0 | After the first button pass (Sasha 06:30 MST: «обнови все что считаешь нужным»): A0 orient and clock, A4 no idle rows, A12 the two numbers on every button pass; Checks 7–9 |
| 2026-12-19 | 0.1.0 | First card (issue #743): the pass A1–A11, status vocabulary, hold list, Requirements |


## No idle passes (2026-12-22 08:15 CST, after a night of ~5 «nothing to do» passes)

Sasha asked why the night of 21→22 Dec closed 2 rows (about 6%) when earlier nights closed 6. Answer: easy docs rows ran out, the heavy rows sat waiting, and the free agents (Gemini, Codex) were idle. Rule from now:
1. A pass that only says «waiting» is a failed pass. Before writing «nothing to do», check every row not done and act on at least one.
2. Three lanes in parallel, every pass: Claude for site code and core flows; Codex (`@codex` in an issue or PR) for tests and small fixes; Gemini (`@gemini-cli` in a new issue body) for docs batches and scripts. A lane with no task gets the next row whose dependencies allow it. Gemini PRs do not run CI by themselves: re-run checks or push an empty commit.
3. Pile items Evolver can clear itself are cleared, not parked: row 4 database migration (apply through Lovable, credits allowed for roadmap work); row 18 loading the 495 concepts into the knowledge graph. Only what truly needs Sasha stays in the pile (row 7 Cloudflare token).
4. A row with no movement for 6 hours gets a ping to its builder or a new builder (row 26 sat two days because Sasha's notes never reached the builder).

5. Follow [agent-engagement-strategy.md](../02-strategy/agent-engagement-strategy.md) (v1, 2026-12-22) every pass: split rows by kind of work across Claude, Codex, Gemini; never merge code without a review by a different agent (`@codex review` on Claude PRs); write which agent holds which part into the row status; log the four strategy metrics once a day.


## Anti-stall (2026-12-25, after Sasha: «Почему давно в работе куча строк, уже несколько дней?… Почему мы застряли?» and «Учти этот баг в автопилоте»)

The bug: 13 rows read «in progress» for days while one was being built. Four causes, each now a rule:
1. **Status lied.** «In progress» covered rows that were parked. Rule: «in progress» only while a builder works on it now; everything else is **stalled** with the reason (§1.1). The brief counts «строится сейчас» and «стоят» apart.
2. **The judge slept on a false signal.** It read Vercel «Account is blocked» as «site not live» and skipped every pass for two days; 7 finished rows waited. The live host is Lovable. Rule: Vercel status is never a reason to skip; a judge pass with rows waiting and no verdict is a failed pass; the Autopilot restarts the judge (run_now) after two such passes.
3. **The pile froze rows.** Rows sent to the pile after two FAILs never moved, though Sasha answers nothing until 2027-01-05. Rule: the pile records, it never freezes; Evolver decides by its recommendation and moves the row.
4. **Builders waited between passes.** Codex idle after each run, Lovable one row per pass with credits above the floor, whole-row dependencies (8c, 8e waited for all of 8b). Rule: every stalled row gets a move every pass (unblock, slice, other builder, or a decision); Codex always has 2–3 ready issues queued; Lovable up to 3 slices a pass while above the 15-credit floor; slice past a dependency instead of waiting for all of it.

## His words, not my paraphrase (2026-12-25, Sasha: «Как подучилось такое своеволие?»)

Two of my additions reached the live site as if they were his: «the hand mark the only logo, no medallion» (row 26: the orb and wordmark vanished) and «a practice in Equilibrium» (row 4: a practice card on his Equilibrium). His words were «давай лого сделаем с нашими рисованными лого, можно их просто в золотой формат перевести» and «15 мин трансформационных практик в день (у нас есть библиотека с кнопками прикольная!)». The chain: Evolver paraphrased the row → a builder's spec marked the place «(guess)» → the code was built → the judge checked against the paraphrase, so nobody compared it to his words.
Rules:
1. Every row quotes Sasha verbatim. Whatever is not in his words (a place, a removal, an «only», a new screen) is marked *(guess, Evolver)* in the row and in the contract.
2. A guess never removes something that exists (a logo, a screen, a button) and never adds to a surface he owns as his etalon (Equilibrium, the practices library, core flows) without his words for it. Such a guess goes to the pile and is not built.
3. The judge checks a row first against his verbatim quote, then against the contract; a contract line with no source in his words fails as «своеволие».
4. Practices live only in the library of transformational practices, nowhere else (Sasha, 2026-12-25 09:28 CST).

## Player first (2026-12-22, Evolver; Sasha asked 11:56 MST «Считаешь нужным обновить наши эталоны и автопилот?»)

Why: at 51% done, most finished rows were documents, while the playable loop (row 4) had been in progress since 2026-12-19. The percentage flattered.

1. **Critical path = row 4 (playable loop).** Until the judge gives row 4 PASS, Claude's lane in every pass works on row 4 or its sub-rows (4.1–4.5, its migration, fixes after judge FAIL) before anything else. Codex reviews and tests row 4 work first. Gemini (and Claude's spare capacity) keeps docs rows moving.
2. **Second count: what the player sees.** Player-visible rows (*Evolver's guess, v1*): 4, 5, 6, 7, 8, 8b, 8c, 8d, 8e, 9, 10, 12, 19, 26, 27, 28, 29 (17 rows since 2026-12-22 15:05 MST, when Sasha added 28 one stone and 29 treasure ritual; 15 before; 2b, 4b, 24 left out: their deliverable was docs). Baseline 2026-12-22 12:05 MST: 3 of 15 (rows 6, 8, 27). Every status line gets a second line: «Для игрока: принято P, живёт на сайте и ждёт приёмки L, всего Q.» P = player-visible rows marked done by the judge; L = player-visible rows not done whose work is already live on findyourtoptalent.com (merged and published, or «v1 live»); Q = all player-visible rows. Count by script. No percentage on this line. Sasha, 2026-12-22 11:59 MST, after «Честная стартовая точка: 3 из 15 (20%), а не 51%» was dropped as a last line: «ты понимаешь психологический эффект на меня такого заявления?… последней строчкой и между делом?» Rule: a new, stricter measure is never introduced as a bare number in a status line; it comes with what is already live and what moves next.
3. A row from the list counts only after a live browser walk as a new player (Bar condition 6). Docs-only rows never enter this count.
4. Revisit the list when a row is added: if a person will see its result on findyourtoptalent.com, it joins.


## Gemini lane through Antigravity (2026-12-22, Evolver)

The Gemini API key is on the free tier (429 at small sizes). Gemini's main road is now Google Antigravity remote agents, free with a weekly quota: browser session «google-antigravity» (signed in as alexanderkonst@gmail.com), https://antigravity.google.com/remote, project 505e5e64-9b38-4ab5-b88d-d461ee3f277d (repo alexanderkonst/evolver-grid-site), New Conversation in a separate cloud environment on main, model «Gemini Helium High».
- One conversation per issue. First message: the issue URL, its rule 11 contract and acceptance checks, «Follow GEMINI.md. One PR, do not merge.»
- Onboarding done and checked: docs/agents/gemini-onboarding.md (PR #859).
- Codex reviews Gemini's PR; the Autopilot merges. If the weekly quota runs out, Gemini's next docs go to Claude or Codex and a line goes to the pile.
- `@gemini-cli` stays for very small edits only.


## Counting rule (2026-12-22, after two different counts in one hour)

The status of a row is the Status cell of the December table, and that cell always starts with one status word: done · in progress · v1 live · merged · blocked · not started · dropped. Whoever writes a status keeps that word first («done 2026-12-19 13:05 MST (…)», never «v0.1 done …»). The count reads only that first word, one row per row id (2a, 2b … counted separately). Row 3 was missed at 12:07 MST because its cell began «v0.1 done»; fixed in 9213bb4.


## Three builders at once, to the New Year (2026-12-26, after Sasha: «Почему ты не задействуешь не только клод, но и кодекс и лавабл?», 20:22 CST)

Sasha's words: 20:24 CST «Харк увеличил наш лимит, и хочется до НГ закончить весь роадмэп на декабрь как и планировали»; 20:34 CST «Да, одновременно пожалуйста»; 20:34 CST «Давай дно даже будет 20, не 15»; 21:46 CST «задокументируй куда релевантно новые понимания того как нам организовывать работу».

What went wrong: Lovable was told to build «while Claude is out». Claude came back on 2026-12-25 19:00 MST and Lovable went quiet; Codex finished its run and had no next issue ready. 16 rows sat «no builder» while two paid builders idled. Rules from now:
1. **A rule written for an absence ends with the absence, or it becomes a brake.** Any rule of the form «X works while Y is out» carries its end condition and is re-read the pass Y returns.
2. **Three builders every pass, at the same time:** Claude (heavy and visual rows, up to 3 issues), Codex (2–3 ready issues queued; the next gets the «codex» label the same pass the last run ends), Lovable (up to 3 one-screen or one-function slices a pass). A pass that leaves an available builder without a task is a failed pass.
3. **Distribution first.** Each pass opens the build step with the list of every row not done and hands rows out across all builders, so no row without a dependency waits.
4. **Lovable floor 20 credits.** Paid spend is open to 2026-12-31, never below 20; the last 20 are kept only for a broken live site.
5. **A deadline sets the pace.** Goal: every December row PASSed by the judge by 2026-12-31 23:59 MST. While the Hark limit is raised (doubled to 2027-01-01), pace is not saved.
6. **Only the judge's numbers.** Two passes this day reported 25/44 while the judge stood at 24/43: the Autopilot counted a row before its PASS and mixed rows with player items. The brief copies N from the last verdict in judge-verdicts.md; «Для игрока» counts only the Player first list.
