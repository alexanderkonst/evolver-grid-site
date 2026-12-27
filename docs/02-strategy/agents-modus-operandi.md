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

## Update 2026-12-26 21:50 CST (Sasha: «Почему ты не задействуешь не только клод, но и кодекс и лавабл?»; «Да, одновременно пожалуйста»; «Давай дно даже будет 20, не 15»)

- All three paid builders work every pass at the same time, not as substitutes for each other. Lovable's «while Claude is out» line is retired: Lovable builds up to 3 slices every pass. Codex keeps 2–3 ready issues queued. Full rule: [autopilot-button.md](../templates/autopilot-button.md) § «Three builders at once, to the New Year».
- Lovable floor raised from 15 to 20 credits; paid spend open to 2026-12-31 above the floor.

## The rule in one line

Every free agent works on its own surface at the same time; nobody waits for Claude's limit.

## Who takes what

| Agent | Takes | Never takes | How to call |
|---|---|---|---|
| Claude (@claude) | Site code in `src/`, core flows, features across many files, fixes after a judge FAIL | Lovable-only backend steps | `@claude` in the issue |
| Codex (GitHub) | `@codex review` on a PR | Sasha's ChatGPT plan | builds unavailable from issues and from PR comments (bot replies, tested 2026-12-22 22:29 CST on draft PR #876) | reviews of PRs |
| Codex (GitHub builder) | label `codex` on an issue (Evolver adds it; workflow `.github/workflows/codex-builder.yml` runs only when the repo owner adds the label, or by manual run) | Sasha's ChatGPT plan through `auth.json` in secret CODEX_AUTH_JSON_B64 (OpenAI's documented CI path); Codex refreshes it after ~8 days | secret present; ChatGPT usage limit hit 2026-12-25 12:41 MST, retry about 20:17; one run at a time; a lapsed sign-in comments on the issue | code slices, tests |
| Codex (web) | chatgpt.com/codex | Sasha's ChatGPT plan | Hark's browser is blocked there | code slices, when Sasha starts one |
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
6. **Budget:** the 150 cover the leave to 2027-01-05. Paid spend at most 10 credits a day; above that, the task goes to Claude. Exception (Sasha, 2026-12-22 22:15 CST: «В лавабл 150 кредитов, давай использовать. Только умно!»): while Claude is out (to 2026-12-25 19:00 MST) and Codex cannot take tasks, Lovable is the row 4 builder, up to 25 paid credits a day. Floor (Sasha, 2026-12-22 22:18 CST: «Лавабл доводи до 15 кредитов дна, и останавливайся. Чтобы были кредиты на всякий случай»): spend stops when the balance reaches 15 credits; those 15 are an emergency reserve, used only for a broken live site.
11. **Builders while Claude is out (Evolver's recommendation, 2026-12-22 22:18 CST):** (a) Gemini through Antigravity takes code slices too, not only docs (it builds and opens a PR in the repo), within its weekly quota; (b) Evolver orchestrates and does not build (Sasha, 2026-12-22 22:24 CST: «Гораздо лучше нам когда ты оркестрируешь, нет?»): it codes only a tiny fix of a few lines when every builder is unavailable; otherwise the slice waits for a builder; (c) Lovable for backend and one-screen live slices down to the 15-credit floor; (d) Codex stays on reviews: on GitHub `@codex` takes no tasks («Starting coding tasks by mentioning @codex on GitHub issues is currently unavailable», 2026-12-22 20:41 MST); its tasks start only in chatgpt.com/codex, which Hark's browser cannot open.
12. **Think to the bone outside Lovable, code is the last mile** (Sasha, 2026-12-22 22:20 CST: «бесплатное обсуждение задач может можно доводить «до абсурда»? … чтобы сам кодинг становится последней милей с малой тратой?»). Evolver writes the slice spec in the repo first (free for credits): exact files and components, data and states, every copy line in RU/EN/ES, the done check. One Lovable Chat question checks it against the live code when needed. The Build message then names files and says what to change, so Lovable does not search. The exact spec goes to the cheapest available builder (see Build roster). Stop thinking when a question can only be answered by seeing it live.
9. **Size: one screen or one feature per Build, not one giant task.** Build is billed by work done, so a giant vague task costs the most and fails into repair loops. A medium slice with the exact spec, files and done check is the cheapest unit.
10. **Stop the loop:** after two failed fixes on one thing, stop and hand it to Claude, or paste the exact console error instead of «it is broken». Never use `/goal` (it keeps going and costs more). Small fixes are collected into one list and sent as one Build.
7. **Ledger:** every Lovable message is logged in `docs/02-strategy/lovable-credits-log.md` (date, row, mode, credits used as Lovable shows them, result).
8. Lovable writes to the same repo: before a Lovable Build, no open agent PR may touch the same files.

## When an agent is silent

24 h without a PR: check the app is installed and the trigger is right, then hand the row to the next free agent and write what was missing into [autopilot-pile.md](./autopilot-pile.md).

Gemini agent connected 2026-12-21.

## Two modes and the Build roster (Sasha, 2026-12-22 22:24 CST)
Sasha: «есть два режима - когда мы работаем в целом и когда мы пишем код… И когда пишем код - какие агенты в наличии и какие у них схемы оплаты и использования».
- **General mode** (thinking, decisions, docs, specs, judging): Evolver's own work.
- **Build mode** (code): Evolver is the orchestrator. It writes the exact spec (rule 12), picks the cheapest available builder from the roster, reviews and merges. Evolver's tokens are the most expensive per line of code, so it does not code beyond a tiny fix when every builder is out.
- Every Autopilot pass starts build work by checking the roster: who is available now, and what it costs.

| Builder | How to call | How it is paid | Limits now | Best for |
|---|---|---|---|---|
| Claude | `@claude` in issue or PR | Sasha's Claude plan, weekly limit | back since 2026-12-25 19:00 MST, up to 3 issues at once | site code, core flows, design |
| Gemini (Antigravity) | antigravity.google.com, project 505e5e64, one conversation per issue | free Starter plan, weekly quota | available | code slices and docs |
| Gemini (GitHub) | `@gemini-cli` | API key on free tier | 429 on big inputs | small doc batches |
| Lovable | browser session «lovable», project d60f1762 | credit pool + 5 free a day | floor 20 credits; up to 3 slices every pass to 2026-12-31 | backend, migrations, one-screen live slices, publish (free) |
| Codex | «codex» label on an issue (workflow codex-builder.yml); `@codex review` on PRs | Sasha's ChatGPT plan | one run at a time; 2–3 ready issues always queued | tests, fixes, focused features |
| Evolver (Hark) | itself | Hark plan pool, most expensive per line of code | orchestration | specs, review, merge; a tiny fix only when all are out |

Update this table the same turn a builder's availability or payment changes.
