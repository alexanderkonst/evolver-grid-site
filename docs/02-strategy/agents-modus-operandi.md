# Agents modus operandi: who builds what (Claude, Codex, Gemini, Lovable)

> **Strategy:** how the agents are engaged together (lanes, cross-review, stall rule, metrics) lives in [agent-engagement-strategy.md](./agent-engagement-strategy.md) (v1, 2026-12-22). This file keeps the routing table.


Status: in force from 2026-12-20 13:00 CST. Kind: Evolver's rule on Sasha's ask. One home: this file; the Autopilot etalon ([autopilot-button.md](../templates/autopilot-button.md), A4) links here.

## Why (Sasha's words)

- 2026-12-20 12:58 CST: «Используешь кодекс жуля и клода?»
- 2026-12-20 12:59 CST: «И в лавабл у нас 150 кредитов, тоже можно. Только надо разобраться как оптимально их леверкджить. Сделаешь? И запишешь чтобы у нас было как модус операнди?»

Fact at that moment: the last 40 PRs (#745 to #812) were all Claude. Codex (#749) and Jules (#748) had a task for 24 h and gave nothing. Lovable was used only to publish.

## Update 2026-12-21 17:15 MST

- Jules removed: Google shut it down (read-only from 2026-11-11, gone 2026-12-31). Gemini replaces it.
- Codex: GitHub link re-made by Sasha 2026-12-21; `@codex review` on PR #840 answered in a minute. Codex is back in routing.
- Gemini: key saved by Sasha 2026-12-21, repo secret `GEMINI_API_KEY`, default model `gemini-flash-latest` (repo variable `GEMINI_MODEL` overrides). Test issue #841.

## The rule in one line

Every free agent works on its own surface at the same time; nobody waits for Claude's limit.

## Who takes what

| Agent | Takes | Never takes | How to call |
|---|---|---|---|
| Claude (@claude) | Site code in `src/`, core flows, features across many files, fixes after a judge FAIL | Lovable-only backend steps | `@claude` in the issue |
| Codex | Failing tests, QA failures (row 1), small typed fixes, refactors in one folder | Core flows, design decisions | `@codex` in the issue or PR comment (Codex GitHub app) |
| Gemini (@gemini-cli) | Docs batches (row 16 inventory), dependency bumps, isolated scripts, test writing | Anything a person sees, core flows | `@gemini-cli` in a new issue body or an issue comment; workflow `.github/workflows/gemini-agent.yml` opens a PR on a `gemini/` branch (CI does not auto-run on it: re-run checks or push an empty commit) |
| Lovable | Backend in Lovable Cloud: migrations, edge-function deploys, secrets; one live visual polish of a single screen when seeing it live matters; Publish | Work Claude can do through GitHub | Lovable project d60f1762, one session at a time |

One agent per surface (file or folder). The judge is never the builder.

## Lovable: 150 credits, used for leverage

What costs what (Lovable docs, checked 2026-12-20: docs.lovable.dev/introduction/credits-and-usage, /features/plan-mode, /features/chat-mode):
- Publish: free.
- Chat mode: a fraction of a credit, covered first by the daily chat allowance.
- «Try to fix»: free.
- 5 free build credits every day, expire at midnight UTC.
- Plan mode: 1 credit per message plus research.
- Build mode: by work done; small edits often under 1 credit, big ones several.

How we spend:
1. **The 5 free daily credits first, every day.** They burn at midnight UTC anyway; one Lovable task per day goes there before any of the 150 is touched.
2. **Ask in Chat mode, never in Build mode.** Questions about how the app works cost almost nothing there.
3. **Multi-screen change: one Plan (1 credit), then one Build** with the full spec. A plan is cheaper than a wrong build plus its undo.
4. **One focused Build per task**, with exact files and the done check written in; no «build me X» and walk away.
5. **Free first on errors:** «Try to fix» before a new Build message.
6. **Budget:** the 150 cover the leave to 2027-01-05. Paid spend at most 10 credits a day; above that, the task goes to Claude.
7. **Ledger:** every Lovable message is logged in `docs/02-strategy/lovable-credits-log.md` (date, row, mode, credits used as Lovable shows them, result).
8. Lovable writes to the same repo: before a Lovable Build, no open agent PR may touch the same files.

## When an agent is silent

24 h without a PR: check the app is installed and the trigger is right, then hand the row to the next free agent and write what was missing into [autopilot-pile.md](./autopilot-pile.md).

Gemini agent connected 2026-12-21.
