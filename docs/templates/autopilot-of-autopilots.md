---
protocol: etalon/v1
id: autopilot-of-autopilots
kind: etalon
button: "🛫🛫 Autopilot of autopilots: every part of the project follows its own road, and the whole rolls up by itself"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: autopilot-button
shift: "214 Autopilot of Autopilots"
etalon: "One parent autopilot holds the whole roadmap and runs a sub-autopilot for each part of the project (first: the Theory of Everything); each sub-autopilot has its own queue, etalon, judge, pile and button; the parent gives builders to the parts by leverage, reads their statuses and rolls up one honest percentage"
calibration: "After a parent pass: every sub-autopilot has a fresh status line; the roll-up number equals the sum of the parts' own counts; no two autopilots worked on one file; no part did work that belongs to another part's queue; no fork went to Sasha"
attunement: "Be the conductor, not a second player: the parent never builds a part's item itself; it allocates, reads, rolls up, and starts a new sub-autopilot only when a part has its own queue and etalon"
input: "The roadmap (docs/02-strategy/roadmap.md), the register of sub-autopilots (§3 below), each sub-autopilot's queue, etalon, judge, pile and status, the agents and their limits, the approval rules"
output: "A parent pass: builders allocated to parts, each part's latest status read, one roll-up line (% per part and % of the whole), new sub-autopilots proposed or started, conflicts between parts resolved, the pile for Sasha updated"
examples: []
feeds: []
summary: "The parent level of the Autopilot (Technology 214): a parent autopilot that spawns and orchestrates domain sub-autopilots (first the Theory of Everything), each made by autopilot-button §6; allocation of builders, roll-up of statuses, the self-organisation ladder"
status: "draft v0.1 (2026-12-24, on Sasha's word 17:05 CST; first sub-autopilot: Theory of Everything, being built by Sasha the same evening; not yet run as a parent)"
when:
  - task: "Run or design an autopilot of autopilots: a parent autopilot over several sub-autopilots (one per part of the project, e.g. the Theory of Everything), with allocation of builders and a roll-up of statuses"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Autopilot of autopilots (the parent level)

> Button (= the result): **🛫🛫 Autopilot of autopilots: every part of the project follows its own road, and the whole rolls up by itself.**
> Technology: [Technology 214 «Autopilot of Autopilots»](../01-vision/phase_shift_technology_library.md) (search «Technology 214») (one home of the insight; this file is its etalon, the how).

Sasha, 2026-12-24 17:05 CST, verbatim: «Друг, мы тут делаем под-автопилот автопилота - на теорию всего. Кажется это гениальный прорыв! Следующая ступень само-организации проекта. Не просто автопилот, а автопилот автопилотов. Это ТЕХНОЛОГИЯ, и какая. И не только. Задокументируй как рекомендуешь.»

**Kind and status.** The idea, the name, «a sub-autopilot of the autopilot for the Theory of Everything» and «the next rung of the project's self-organisation» are **Sasha's**. Everything below about how the parent works (allocation, roll-up, register, rules) is **guess, Evolver**, until it has run. Template: [meta-template.md](./meta-template.md) v3 via [template-creation.md](./template-creation.md). Trace: Template: template-creation · Version: v0.1 · Shift check: unknown.

### Awakened holon: four fields (§6a)
- **Input:** the roadmap, the register of sub-autopilots (§3), each sub-autopilot's five slots and status, the agents and their limits, the approval rules.
- **Output:** a parent pass: builders allocated, statuses read, one roll-up line, new sub-autopilots proposed or started, the pile updated.
- **Examples:** pending (first parent pass after the Theory of Everything sub-autopilot runs on its own).
- **Place:** parent [autopilot-button.md](./autopilot-button.md) (the single autopilot; its §6 «Scoped autopilot» is how one sub-autopilot is made). Judge: [honest-judge.md](./honest-judge.md). Multi-agent rules: [multi_agent_etalon.md](../core/multi_agent_etalon.md). The faces of the whole: [deepest-core.md](../core/deepest-core.md).

## 1. The ladder of self-organisation
| Rung | Who holds the road | What moves by itself | Source |
|---|---|---|---|
| 0 · Manual | Sasha prompts each step | nothing | the project before 2026-12-19 |
| 1 · Autopilot | one autopilot reads one roadmap | the items of one queue, with a status on each | Sasha, 2026-12-19 01:35 MST ([autopilot-button.md](./autopilot-button.md)) |
| 2 · Autopilot of autopilots | a parent autopilot over sub-autopilots, one per part | the parts, each on its own queue, in parallel; the whole rolls up | Sasha, 2026-12-24 17:05 CST (this file) |
| 3 · Next *(guess, Evolver)* | the autopilots themselves | a sub-autopilot notices that a part has grown its own queue and etalon and proposes its own child; the tree of autopilots grows like the tree of etalons, and the parent only keeps the form (the key and the six faces) | not yet said by Sasha |

*(guess, Evolver)* Rung 3 is the same move as the Etalon Protocol: from a master who connects the parts to a form that connects them ([etalon-protocol.md §7](../core/etalon-protocol.md), craft to infrastructure).

## 2. A sub-autopilot: five slots plus a judge and a pile
A sub-autopilot is made by [autopilot-button.md §6](./autopilot-button.md) (one home of that form). The parent level adds two slots to its five, so each part is complete on its own:

| Slot | What it is | Worked example: Theory of Everything |
|---|---|---|
| Queue | what is next in this part | `docs/01-vision/toe_hole_map.md` (autopilot-button §6) |
| Etalon | how to build an item | [theory-formalization.md](./theory-formalization.md) |
| Status write-back | where each pass writes its result | the hole's row |
| Hold list | what it never does alone | autopilot-button §6 |
| Report | one line per pass | autopilot-button §6 |
| **Judge** *(guess, Evolver)* | a checker that did not build the item | [honest-judge.md](./honest-judge.md), with the part's own acceptance (for the theory: the formalization rules) |
| **Pile** *(guess, Evolver)* | what only Sasha can decide, in this part | a section «Theory of Everything» in [autopilot-pile.md](../02-strategy/autopilot-pile.md) (one pile file, one section per part) |
| **Button** | the press that starts one pass of this part | a Console button per sub-autopilot, labelled by its result |

## 3. Register of sub-autopilots (one row per part)
| Part | Face ([deepest-core.md](../core/deepest-core.md)) | Queue | Status |
|---|---|---|---|
| Whole roadmap (the parent itself) | all | `docs/02-strategy/roadmap.md` | running (task 3593e564, December sequence) |
| Theory of Everything | Калибрация | `docs/01-vision/toe_hole_map.md` | being built by Sasha, 2026-12-24 evening; launch steps in the roadmap January entry «2026-12-24 17:05 CST» |

*(guess, Evolver)* The natural next parts are one per face of the core: Path (the etalon library and shop), Attunement (the Console), Growth (the game), Form (the whole), Etalon (the collective). A part gets a sub-autopilot only when it has its own queue file and its own etalon; until then its items stay in the parent's queue.

## 4. The parent pass *(guess, Evolver)*
| # | Step | Gate |
|---|---|---|
| P0 | Clock and limit: time from the clock; Hark limit read; above 85% only cheap steps (autopilot-button A0) | time and limit in the report |
| P1 | Read the register (§3) and each part's latest status line | every part has a status read this pass |
| P2 | Allocate builders by leverage: the part whose next item unlocks most other items gets the strongest free builder; no part waits idle while a builder is free (autopilot-button § No idle passes) | one line per builder: which part |
| P3 | Guard the borders: one agent per file across all parts; work a part notices for another part goes to that part's queue (autopilot-button §6 scope guard); a conflict between two parts is settled by the parent by the core order, and only goes to the pile if both readings are Sasha's | no file touched by two parts in one pass |
| P4 | Roll up: % of the whole = done items / all items, summed over the parts' own counts (each part counts by autopilot-button § Counting rule); show % per part beside it | the roll-up equals the sum; a script can recount it |
| P5 | Grow the tree: if a part's items in the parent queue have grown their own queue and etalon, propose a sub-autopilot (rung 3 is a guess, so starting one needs Sasha's yes until he says otherwise) | proposal in the report or the pile |
| P6 | Report: one line per part that moved, the roll-up, the Hark limit; silence for parts that did not move | Sasha reads the whole in 30 seconds |

## 5. Rules
1. **The parent never builds a part's item.** It conducts. A part builds; its judge judges.
2. **One status vocabulary for all parts** (autopilot-button §1.1), so a roll-up is honest.
3. **Each part keeps one home for each fact.** The parent links, never copies (documentation_etalon rule 3).
4. **The hold list of the whole binds every part** (autopilot-button §2, approval rules): no outbound letters, warm contacts, LinkedIn, Stripe, money beyond allowed Lovable credits, private data.
5. **Starting a new scheduled sub-autopilot task** is build work: it goes through the roadmap (Sasha, 2026-12-19 18:14 MST: build tasks only through the roadmap).

## changes
- v0.1.0 · 2026-12-24 17:20 CST · first card, on Sasha's 17:05 CST message; ladder, slots, register, parent pass; all parent mechanics marked guess. Evolver.
