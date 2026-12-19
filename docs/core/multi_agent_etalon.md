# Multi-agent work etalon

> **Enrichment command:** Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`. ([etalon-protocol.md §7](etalon-protocol.md))

Version: v0.1 · 2026-12-16 · Status: working rules, first check done
Origin: Sasha, 2026-12-16 19:26 CST, «Да!!!» to collecting the scattered rules into one etalon and using the 03:45 MST run on #701 as the first check.
Related: [documentation_etalon.md](documentation_etalon.md), [etalon.md](etalon.md)

## Function
Large work moves without stalling: no single agent's limit, error or blind spot stops it.

## Rules
1. **Specialization.** Each agent gets what it does best (Sasha, 2026-10-27). Profiles are hypotheses, updated from real runs.
2. **Parallel fan-out.** Independent pieces go to different agents at the same time (Sasha, 2026-10-27).
3. **Fallback on limit.** When one agent hits its limit, the piece goes to the next; a silent agent is replaced after a set time (Sasha, 2026-10-27; 2026-12-16 01:05 MST).
4. **One builds, another checks.** Cross-review on anything that matters; best-of-N on critical pieces *(Evolver additions, 2026-10-27)*.
5. **Never two agents in one file.** Parallel work writes to separate files and is merged afterwards (2026-12-16 01:04 MST).
6. **Right weight of model.** Default Sonnet, Haiku for simple, Opus only for core work or where Sasha asks (2026-10-16; 2026-12-16 01:04 MST).
7. **Spread across families.** Claude, Gemini (Jules) and ChatGPT (Codex), not one family alone (Sasha, 2026-10-29).
8. **Evolver routes and reviews, workers build.** My tokens go to deciding, routing, reviewing (2026-10-15).

## Check 1: inventory run #701 (2026-12-16)
Source: commit history of main (#703, #705, #707).

| Rule | Held? | What happened |
|---|---|---|
| 2 Parallel | partly | Part 4 ran as its own piece (#703) beside the remainder (#705). |
| 3 Fallback | no | Claude hit its 5-hour limit repeatedly; the fix was restarting Claude, not switching agent. |
| 4 Builder/checker | not seen | No separate check by another agent shows in the commits. |
| 5 Separate files | yes | Part 4 written to its own file, then merged (#707): 646 rows, no duplicate ids, 1544 rows total. |
| 6 Model weight | yes | Work done on Claude Sonnet. |
| 7 Families | no | Jules (#704) and Codex (#703 comment) were pinged; all merged work came from Claude. |

**Result:** the work finished, but by one agent family restarted three times. Next run: give the parallel piece to Jules or Codex from the start, and name the checker before launch.
