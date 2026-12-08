# Task cards: the standard (v1)

Approved by Sasha 2026-12-07 19:59 MST («да» to v1). Etalon: Mission Command (commander's intent + backbrief), carried into the agent era by spec-driven development (GitHub Spec Kit, AGENTS.md). Any agent (Claude Code, Codex, Lovable, Hark) reads a task here, not in chat.

## Where
- One card per task: `docs/tasks/<ID>.md`. The roadmap row stays one line + a link to its card (single source of truth).
- Terms: [`docs/canon/glossary.md`](../canon/glossary.md). Cards link terms there; never redefine a term inside a card.
- Etalons: the router `docs/etalons/etalon-router.md` (moved from `docs/templates/` with issue #651, 2026-12-07).

## The card
1. **Serves**: the roadmap block or goal one level up.
2. **Intent**: why, one line.
3. **End state**: what exists when done.
4. **Sasha's words**: verbatim, dated. Every requirement cites one of his lines; a line without a citation is marked *(Hark, inferred)*.
5. **Terms**: glossary links.
6. **Context**: links to docs, specs, decisions.
7. **Done when**: 1–3 checks anyone can verify. The reviewer accepts them; the doer never self-approves.
8. **No-gos**: what we deliberately don't do; known traps.
9. **Open questions**: at most 5, each with a ready option.
10. **Readback log**: Hark's readback, Sasha's answer, date.

## Readback (closed loop, as in aviation and surgery)
Before any work Hark writes one line in Sasha's words: «Понял так: <end state> ради <intent>; готово, когда <checks>; не делаем <no-gos>.» Sasha answers «Да» or «Нет: …». After a correction Hark reads back again. Work starts only on «Да» to the exact text. Status `draft` until then, `ready` after.
Big tasks add a backbrief: how Hark will do it, 3 lines.

## Scale
- Trifle: readback only, no card.
- Normal: card + readback.
- Big (money, public, irreversible, core flow): card + readback + backbrief + cold-agent test.

## Cold-agent test (calibration against the etalon)
A fresh agent with no history gets only the card and restates intent, end state, checks, no-gos in 4 lines. A mismatch with Sasha's approved readback means fix the card or the glossary, never the agent. Method: `docs/etalons/calibration.md` («Сверка с эталоном»).
