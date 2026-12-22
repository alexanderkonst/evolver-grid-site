# Agent engagement strategy (v1)

`Status: v1, Evolver · 2026-12-22 · asked by Sasha 08:58 CST: «нам нужна стратегия задействования разных агентов. Создай её»`
`Home: this file. Routing table lives in [agents-modus-operandi.md](./agents-modus-operandi.md); the Autopilot reads both every pass.`

## 1. Why

One builder is a queue; three builders are a team. The night of 21→22 Dec closed 2 rows while Gemini and Codex sat idle, because work went to Claude by default. The goal: every hour, every agent is doing the work it is best and cheapest at, and no agent checks its own work.

## 2. The team

| Agent | How it is called | Strong at | Weak at | Cost / limit |
|---|---|---|---|---|
| **Claude** (Opus 5.6 / Sonnet 5.6, via `@claude`) | `@claude` in issue or PR; label `model:opus` for heavy | site code, core flows, design to the pixel, architecture, long multi-file work | slow queue when overloaded; one job at a time per issue | subscription; Opus for design/architecture only |
| **Codex** (via `@codex`) | mention `@codex` in a comment (a label does nothing) | code review, tests, small bounded fixes, finding bugs in someone else's PR | big design work, long docs | ChatGPT plan; fast |
| **Gemini** (`gemini-3.5-flash-lite`, via `@gemini-cli`) | `@gemini-cli` in a new issue body or comment | many documents at once, summaries, inventories, scripts, doc edits, link fixing | site code, visual design; its PRs don't start CI by themselves | free AI Studio tier; rate limits, so batch |
| **Lovable** | browser session «lovable» | publishing the site, applying database migrations | anything else (costs credits) | credits allowed for roadmap work |
| **Evolver (Hark)** | itself | choosing, splitting, merging, judging nothing it built | building (it orchestrates) | Hark pool |

## 3. Five rules

1. **Split by kind of work, not by row.** A roadmap row is cut into parts: code part → Claude, tests and review → Codex, docs/scripts → Gemini. One row can run on three lanes at once.
2. **Every lane always busy.** Each Autopilot pass checks: does each agent have a live task? If not, give it the next part whose dependencies allow it. An idle lane is a failed pass.
3. **Never self-check.** Claude's work is reviewed by Codex (`@codex review`) before merge; Gemini's docs are checked by Codex or the judge; the honest judge never judges what it built. Different models have different blind spots (news of 2026-12-21: models that share blind spots make mistakes look verified).
4. **Right weight for the job.** Opus only for design, visual, architecture, judge-FAIL fixes; Sonnet for normal code; Codex for small; Gemini flash-lite for volume. Cheapest agent that can do it well.
5. **Stall rule.** No movement on a task for 6 hours → one ping; still nothing after the next pass → hand the task to another agent. A sign-in, key or quota wall goes to the pile the same pass.

## 4. Each pass, in order

1. Merge what is green and reviewed by a different agent.
2. Give judge-FAIL reasons back to the row's builder.
3. Fill every empty lane (≤3 new issues per pass, one per lane), each issue opening with the row contract «Когда · Было: мог · Стало: могу».
4. Clear own pile items (migrations through Lovable, graph loads).
5. Publish if site code changed.
6. Record in the roadmap row which agent holds which part: `in progress (#N Claude · #M Gemini · review Codex)`.

## 5. How we know it works

- Rows done per day (target: back to 5+ while rows remain).
- Lanes busy: share of passes where all three agents had a live task (target: 100%).
- Reviews by a different agent before merge (target: every code merge).
- First-pass judge PASS rate (should rise as cross-review catches problems early).

The Autopilot writes these four numbers into the Library of results of `docs/templates/autopilot-button.md` once a day.

## Changes

- v1 · 2026-12-22 · Evolver · first version after Sasha's request.
