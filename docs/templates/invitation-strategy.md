---
protocol: etalon/v1
id: invitation-strategy
button: "Whom to invite first, and in what order"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A ranked first wave of 5–7 authors whose modules feed one another, so one chain of the whole runs end to end, entered through people who already know them, with a rule that re-ranks after every reply"
calibration: "The wave's modules form one chain with no hand mapping; every name has gap, reach and likely-yes scored with a reason; no two from one organization; each has a channel (warm, connector, or none yet); alternates are listed"
attunement: "Cut the list to one dense chain and the people who open the door to it"
input: "The module map (adopted works and their place), Sasha's warm base as he gives it, connectors who know the authors, the open gaps in the whole"
output: "campaign-NN/plan.md: the ranked wave, the chain it completes, channel per name, alternates, and the re-ranking log; nothing is sent"
examples: []
feeds:
  - invitation-operations
  - invitation-to-a-respected-author
shift: "Recognition before recruitment, wave by wave (Etalon Protocol §5a; candidate, awaits Sasha)"
summary: "How to choose whom to invite and in what order: score by gap in the whole × reach × likely yes; first wave = one dense chain of 5–7 authors; warm and connector-introduced first; re-rank toward the most enthusiastic; ask every yes and no «who would you point us to?». Seven primitives SP1–SP7 from an integral synthesis of 9 sources"
status: "draft v0.1 (2026-12-18; synthesis: docs/core/synthesis/invitation-strategy-synthesis-2026-12.md; no invitation sent)"
changes: "0.1.0 (2026-12-18, Evolver): born from Sasha's message of 21:08 MST; primitives from invitation-strategy-synthesis-2026-12.md"
when:
  - task: "Choose the first wave (or any next wave) of authors to invite to confirm their adopted modules (Etalon Protocol §5a step 4 «Invite»)"
  - task: "Re-rank who comes next after a reply arrives"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Invitation strategy: whom to invite first, and in what order

> Sasha, 2026-12-18 21:08 MST, verbatim: «Дальше, когда мы это записываем на январь, возникает вопрос: как выбрать стратегию приглашений, и как операционализировать их обработку? Создай первый черновик эталонов по каждому.»
>
> *Translation:* "Next, as we put this down for January, the question arises: how to choose the invitation strategy, and how to operationalize their processing? Create a first draft of etalons for each."
>
> **Status:** draft v0.1, written by Evolver (Hark) on 2026-12-18 from [invitation-strategy-synthesis-2026-12.md](../core/synthesis/invitation-strategy-synthesis-2026-12.md). **Nothing is sent by this etalon.** Sasha picks the names and sends (launch plan gate). Among his warm contacts he alone decides whom and when; this etalon only lists them, it never ranks his relationships or proposes timing for them.

## Meta-description
- **Level / parent:** L2 · parent [meta-template.md](./meta-template.md). Used at step 4 «Invite» of [Etalon Protocol §5a](../core/etalon-protocol.md), before any letter.
- **Siblings:** [invitation-operations.md](./invitation-operations.md) (how each invitation moves once chosen), [invitation-to-a-respected-author.md](./invitation-to-a-respected-author.md) (the letter itself).
- **Built on (link, not copy):** [launch_plan.md § First wave](../02-strategy/modular_collaboration/launch_plan.md) (10–15 by hand; warm base → authors inside integrated sources → connectors; four starred fields; nothing cold) and [partner_intake.md § Card flow v2](../02-strategy/modular_collaboration/partner_intake.md) (we suggest the card, they confirm).
- **As a part of the whole:** a network starts dense, not big (Chen); the whole grows by recognition, one chain at a time.

## The core move
1. **Choose by three scores.** Gap in the whole × reach (whom they bring) × likely yes.
2. **Make the first wave one chain.** 5–7 authors whose modules feed one another, so a player's shift runs end to end through their works.
3. **Let answers steer.** After every reply, re-rank toward the most enthusiastic, and ask everyone «who would you point us to?».

## The seven primitives (from the synthesis, §4a)
| # | Primitive | Does | Check |
|---|---|---|---|
| SP1 | **Gap** | scores how much the whole needs their part (module map: missing or thin) | the map row it fills is named |
| SP2 | **Reach** | scores whom they bring: readers, students, other authors | one line naming their circle |
| SP3 | **Likely yes** | scores warmth and fit: warm or connector-introduced, work already adopted with a credited card | the channel is named |
| SP4 | **Chain** | the first wave = 5–7 authors whose modules feed one another | the chain is drawn through `feeds` with no hand mapping |
| SP5 | **Spread** | across waves, the facets of the whole get covered; never two from one organization in one wave | no org appears twice in the wave |
| SP6 | **Follow** | after each reply, move the most enthusiastic and their circle up | the re-ranking log has a line per reply |
| SP7 | **Point** | every yes and every no is asked «who would you point us to?» | the pointer is recorded as a new listed name |

## Wizard
- **W1 · Read the map.** From the [module map](../core/synthesis/meta-meta-etalon-module-map-2026-12.md), list adopted works with fit «strong» and their credited cards. A work without a card goes back to §5a step 2 (adopt first).
- **W2 · Score each.** Gap, reach, likely yes: high / mid / low, each with one reason. Warm contacts get listed with Sasha's name in the channel column; their score and timing are his.
- **W3 · Find the chain.** Pick the one chain of the whole that 5–7 high-scoring authors complete together (each feeds the next). Density wins over a higher score outside the chain.
- **W4 · Check the spread.** No two from one organization; if two collide, keep one and move the other to alternates.
- **W5 · Name the channel.** For each: warm (Sasha) / connector (who) / none yet. «None yet» means: find a connector first (launch plan: introductions via connectors; nothing cold in wave one).
- **W6 · List alternates.** 3–5 alternates for the chain's weakest links, so a no never breaks the chain.
- **W7 · Write the plan** to `campaign-NN/plan.md` (see [campaign-01](../02-strategy/modular_collaboration/campaign-01/)); hand it to Sasha. He picks and sends.
- **W8 · Re-rank on every reply.** Add the pointer names (SP7), move enthusiasts and their circle up (SP6), log the reason.

## First-wave selection rule
Take the one chain of the whole that 5–7 adopted authors complete together; among chains, prefer the one whose authors score highest on gap × reach × likely yes, entered warm or through a connector, with no two from one organization. Everyone else in the 10–15 of the launch plan is a connector or an alternate.

## Calibration (all must pass)
1. **One chain:** the wave's modules chain through `feeds` with no hand mapping.
2. **Scored with reasons:** every name has gap, reach and likely yes, each with one line.
3. **Spread:** no organization twice in the wave.
4. **Channel named** for every name; none is cold.
5. **Alternates** exist for the weakest links.
6. **Warm contacts** are listed only, with no proposed line or timing.
7. **Size:** 5–7 authors (plus connectors and alternates).

## Anti-patterns
A big list blast (density beats size). Ranking by fame alone (reach without gap fills nothing). Scattering the wave across unrelated facets, so no chain runs. Two from one org in one wave. Writing cold when a connector exists. Proposing strategy or timing for Sasha's warm relationships.

## Genealogy
| Source | Date | What it contributed |
|---|---|---|
| Sasha's message (quoted at the top) | 2026-12-18 21:08 MST | the request for this etalon |
| [launch_plan.md § First wave](../02-strategy/modular_collaboration/launch_plan.md) | 2026-12-17 | 10–15 by hand, sources in order, connectors, nothing cold |
| [invitation-strategy-synthesis-2026-12.md](../core/synthesis/invitation-strategy-synthesis-2026-12.md) | 2026-12-18 | facets F1–F9, best-of S1–S9, primitives SP1–SP7 |
| [integral-synthesis.md](./integral-synthesis.md) v0.2 | 2026-12-18 | the method (three core questions) |

## Library of results
| Date | Result | Why it entered | What it changed |
|---|---|---|---|
| (none yet: no wave has been sent) | | | |
