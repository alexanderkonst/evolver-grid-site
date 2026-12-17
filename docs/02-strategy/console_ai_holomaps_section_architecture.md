# Console landing: the family of AI holomaps (conceptual architecture v0.2, decisions in W8)

Status: draft by Evolver, 2026-12-16 21:30 MST, on Sasha's 20:02 MST: «ставь сразу на страницу, тут нечего ждать, карты все есть. Надо просто придумать сначала конц. архитектуру визуализации и навигации по ним. И порционную подачу». Built by [templates/conceptual-architecture.md](../templates/conceptual-architecture.md) W1–W7. Build and publish only on Sasha's yes.
Related: [core/holomap_presentation_etalon.md](../core/holomap_presentation_etalon.md) (staged reveal + transition card) · [core/synthesis/ai-synthesis-architecture.md](../core/synthesis/ai-synthesis-architecture.md) · [holomaps/ai_self_improvement_holomap.md](../holomaps/ai_self_improvement_holomap.md)

## W1 Object
One section of the Console landing: the family of maps by which the AI sees itself and grows. Part of the Console page; under the hood of the Console it is the same sequence the AI runs on itself.

## W2 Sources (the family)
| # | Map | Axes | Home |
|---|---|---|---|
| 1 | Body: what an AI is made of | 8 modules × 7 stages | `.agent/self-awareness-skill.md` |
| 2 | Growth of growth: how the AI gets better at improving | 7 steps per octave, octaves 1–4 (5–7 hypothesis) | holomaps/ai_self_improvement_holomap.md |
| 3 | Instance: our AI company | sides (site, code, Console, prompts, corpus, memory) × octave step | ai-synthesis-architecture.md facet 4 |
Open slots (marked, not filled): values, links between AIs.

## W3 Person and shift
- Who: a founder or a master visiting the Console page.
- Before (draft): «AI is a chat: I ask, it answers.»
- After (draft): «This AI sees where it stands, what holds it back, and what its next step is, and it can do the same for me and my work.»

## W4 The whole in one sentence (draft)
Three maps show what the AI is made of, how its growth grows, and where our own AI stands now; the AI reads them the way you will read yours.

## W5 Structure: staged reveal per map, one entrance for the family
| # | Portion | Job | Rule |
|---|---|---|---|
| 0 | Family entrance | three cards: name + one line each | nothing else visible |
| 1 | Name | one map opened | one map at a time |
| 2 | Whole map at a glance | the grid, no text in cells | glance only |
| 3 | Columns only | names + logic of their growth | one line per column |
| 4 | Rows only | names + logic of their growth | one line per row |
| 5 | How to use it | the essence of the map (tutorial) | ≤3 sentences |
| 6 | Center of gravity | live example: our AI's current phase | example is real, with date |
| 7 | From / to | phase before, phase after | two lines |
| 8 | This phase across every aspect | the column read down | one line per aspect |
| 9 | Bottleneck and driver | lagging and leading aspect | named, with evidence |
| 10 | Zoom in on each | one at a time | opens the transition card |
| 11 | Transition card | Sasha's 8 fields: duration, goals, actions, tools, experts and roles, success criteria and metrics, risks and mitigation, integration with other areas | metrics field = button shift measure |
| 12 | One action | «run it on my work» → the Console | the only button |
Navigation: next / back between portions; any portion can be skipped to; family entrance always one tap away.

## W6 Content
- Steps 0–5: from the map files as they are.
- Steps 6–11 (live example): our own AI on map 3 today. Draft reading, to verify before build: corpus between «one voice» and «remembers by links»; check of my work at step 1 (scattered in chats, Sasha catches me). Bottleneck: checking; driver: corpus.
- Nothing invented; empty transition-card fields stay empty until written.

## W7 Decisions for Sasha
1. Volume of holonavigation (already open): show the sequence openly, or show the experience («sees the whole, finds the bottleneck and the driver, takes the next step») with the sequence inside. Evolver recommends the second.
2. Live example: our own AI (recommended, it is real and ours) or a neutral one.
3. Order of the three maps in the entrance: Body → Growth of growth → Instance (recommended: from what it is, to how it grows, to proof).

## W8 Sasha's answers (2026-12-16 22:57 MST, verbatim; status: decided)
«открывай целиком; б) … по твоей рекомендации в) … по твоей рекомендации»
1. Holonavigation is shown openly, the whole sequence (not hidden under the hood).
2. Live example: our own AI.
3. Order: Body → Growth of growth → Instance (our AI now).
