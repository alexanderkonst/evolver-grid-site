---
protocol: etalon/v1
id: invitation-strategy
button: "Whom to invite first, and in what order"
version: 0.2.1
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "Map → scored list → order → process: three calibration waves of 5–7 authors each, each wave one end-to-end chain of the whole that names the next-order whole its authors form together, the waves differing on purpose (facet, author type, warmth, channel) so we learn what varies; entered warm or through connectors where they exist; the order rebuilt after every reply"
calibration: "Each wave's modules form one chain with no hand mapping and one «together» sentence; every name on the list has gap, reach and likely-yes scored 1–3 with a reason, guesses marked; no two from one organization in a wave; the three waves differ on at least facet and author type; each name has a channel (warm, connector, or none yet); alternates are listed"
attunement: "Cut the list to one dense chain and the people who open the door to it"
input: "The module map (adopted works and their place), Sasha's warm base as he gives it, connectors who know the authors, the open gaps in the whole"
output: "campaign-NN/list.md (the scored list with its re-ranking log) and campaign-NN/waves.md (three calibration waves: chain, whole sentence, alternates); nothing is sent"
examples: []
feeds:
  - invitation-operations
  - invitation-to-a-respected-author
shift: "Recognition before recruitment, wave by wave (Etalon Protocol §5a; candidate, awaits Sasha)"
summary: "How to choose whom to invite and in what order: map → scored list (gap × reach × likely yes, 1–3 each) → three calibration waves of 5–7 authors, each one dense chain that names its next-order whole, varied on purpose; calibrate after each wave, then decide wave 4+; warm and connector-introduced first; re-rank toward the most enthusiastic; ask every yes and no «who would you point us to?». Seven primitives SP1–SP7 from an integral synthesis of 9 sources"
status: "draft v0.2 (2026-12-18; lines approved by Sasha 22:01 marked; synthesis: docs/core/synthesis/invitation-strategy-synthesis-2026-12.md; no invitation sent)"
changes: "0.1.0 (2026-12-18, Evolver): born from Sasha's message of 21:08 MST; primitives from invitation-strategy-synthesis-2026-12.md · 0.2.0 (2026-12-18, Evolver): Sasha's 22:01 approvals recorded; one first wave → three calibration waves of 5–7 that differ on purpose; outputs list.md + waves.md (plan.md retired); scores 1–3; W9 calibrate after each wave; first application: campaign-01 · 0.2.1 (2026-12-19, Evolver): pointer added, nothing changed in meaning: Sasha 2026-12-18 23:38 MST asked for a map of the first seven waves (his player taxonomy, categories 1–7), one or more full chains each; the chain rule (SP4) and spread (SP5) are applied per category in seven-wave-map.md; each author stands in one wave only"
when:
  - task: "Choose the three calibration waves (or any next wave) of authors to invite to confirm their adopted modules (Etalon Protocol §5a step 4 «Invite»)"
  - task: "Re-rank who comes next after a reply arrives"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Invitation strategy: whom to invite first, and in what order

> Sasha, 2026-12-18 21:08 MST, verbatim: «Дальше, когда мы это записываем на январь, возникает вопрос: как выбрать стратегию приглашений, и как операционализировать их обработку? Создай первый черновик эталонов по каждому.»
>
> *Translation:* "Next, as we put this down for January, the question arises: how to choose the invitation strategy, and how to operationalize their processing? Create a first draft of etalons for each."
>
> Sasha, 2026-12-18 22:01 MST, verbatim, approving the lines of this etalon as Evolver had put them to him («я» = Evolver, «ты» = Sasha):
> «Из карты получается список, из списка порядок приглашений, из порядка процесс, который их ведёт. - делай, докладывай» · «…5–7 авторов… - только я бы сказал что 3 таких волны по 5-7 авторов чтобы откалибровать вариации. Задокументируй, делай.» · «После каждого ответа порядок пересобирается. Вес достаётся тем, кто загорелся сильнее всех, и у каждого «да» и каждого «нет» спрашиваем: «кого ещё позвать?» - да! Задокументируй» · on the states chain: «Задокументируй, да» · «Черновики пишу я, ты одобряешь каждое письмо. - Задокументируй, да» · «Тёплым контактам я ничего не пишу без тебя. Задокументируй, да!»
>
> *Translation:* "From the map comes a list, from the list the order of invitations, from the order the process that carries them. Do it, report." · "…5–7 authors… only I'd say three such waves of 5–7 authors each, to calibrate the variations. Document it, do it." · "After each reply the order is rebuilt. Weight goes to those who caught fire most, and every yes and every no is asked: who else should we invite? Yes! Document it." · "Document it, yes." · "I [Evolver] write the drafts, you [Sasha] approve each letter. Document it, yes." · "I [Evolver] write nothing to warm contacts without you. Document it, yes!"
>
> **Status:** draft v0.2 (v0.1 written by Evolver (Hark) on 2026-12-18 from [invitation-strategy-synthesis-2026-12.md](../core/synthesis/invitation-strategy-synthesis-2026-12.md); v0.2 the same evening on Sasha's 22:01 approvals). **Nothing is sent by this etalon.** Sasha picks the names and sends (launch plan gate). Among his warm contacts he alone decides whom and when; this etalon only lists them, it never ranks his relationships or proposes timing for them.

## Meta-description
- **Level / parent:** L2 · parent [meta-template.md](./meta-template.md). Used at step 4 «Invite» of [Etalon Protocol §5a](../core/etalon-protocol.md), before any letter.
- **Siblings:** [invitation-operations.md](./invitation-operations.md) (how each invitation moves once chosen), [invitation-to-a-respected-author.md](./invitation-to-a-respected-author.md) (the letter itself).
- **Built on (link, not copy):** [launch_plan.md § First wave](../02-strategy/modular_collaboration/launch_plan.md) (10–15 by hand; warm base → authors inside integrated sources → connectors; four starred fields; nothing cold) and [partner_intake.md § Card flow v2](../02-strategy/modular_collaboration/partner_intake.md) (we suggest the card, they confirm).
- **As a part of the whole:** a network starts dense, not big (Chen); the whole grows by recognition, one chain at a time.

## The core move
0. **Map → list → order → process.** *(approved by Sasha 2026-12-18 22:01)* The module map gives the scored list; the list gives the order (waves); the order is carried by [invitation-operations.md](./invitation-operations.md).
1. **Choose by three scores.** Gap in the whole × reach (whom they bring) × likely yes, 1–3 each.
2. **Three calibration waves, each one chain.** *(approved by Sasha 2026-12-18 22:01)* 5–7 authors per wave whose modules feed one another, so a player's shift runs end to end through their works; the three waves differ on purpose (facet, author type, warmth, channel) so we learn what varies. After each wave: calibrate the letter, the order and the process; then decide wave 4+.
3. **Let answers steer.** *(approved by Sasha 2026-12-18 22:01)* After every reply the order is rebuilt: weight goes to whoever caught fire most, and every yes and every no is asked «who else should we invite?».

## The seven primitives (from the synthesis, §4a)
| # | Primitive | Does | Check |
|---|---|---|---|
| SP1 | **Gap** | scores how much the whole needs their part (module map: missing or thin) | the map row it fills is named |
| SP2 | **Reach** | scores whom they bring: readers, students, other authors | one line naming their circle |
| SP3 | **Likely yes** | scores warmth and fit: warm or connector-introduced, work already adopted with a credited card | the channel is named |
| SP4 | **Chain** | each wave = 5–7 authors whose modules feed one another, three calibration waves varied on purpose *(approved by Sasha 2026-12-18 22:01)* | the chain is drawn through `feeds` with no hand mapping; one «together» sentence per wave |
| SP5 | **Spread** | across waves, the facets of the whole get covered; never two from one organization in one wave | no org appears twice in the wave |
| SP6 | **Follow** | after each reply, rebuild the order: the most enthusiastic and their circle move up *(approved by Sasha 2026-12-18 22:01)* | the re-ranking log has a line per reply |
| SP7 | **Point** | every yes and every no is asked «who else should we invite?» *(approved by Sasha 2026-12-18 22:01)* | the pointer is recorded as a new listed name |

## Wizard
- **W1 · Read the map.** From the [module map](../core/synthesis/meta-meta-etalon-module-map-2026-12.md), list adopted works with fit «strong» and their credited cards. A work without a card goes back to §5a step 2 (adopt first).
- **W2 · Score each.** Gap, reach, likely yes: 1–3 each (3 high), product = score, each with one reason; guesses marked. Cap the list near 40 rows; leave out works with no living author or active home. Warm contacts get listed with Sasha's name in the channel column; their score and timing are his.
- **W3 · Find the chains.** Pick three chains of the whole, each completed by 5–7 high-scoring authors (each feeds the next), and write each wave's «together» sentence naming the next-order whole. Vary the three on purpose: facet, author type (academic / practitioner / org / builder), warmth, channel. Density wins over a higher score outside the chain.
- **W4 · Check the spread.** No two from one organization; if two collide, keep one and move the other to alternates.
- **W5 · Name the channel.** For each: warm (Sasha) / connector (who) / none yet. «None yet» means: find a connector first (launch plan: introductions via connectors; nothing cold in wave one).
- **W6 · List alternates.** 3–5 alternates for the chain's weakest links, so a no never breaks the chain.
- **W7 · Write the list and the waves** to `campaign-NN/list.md` and `campaign-NN/waves.md` (first: [campaign-01 list](../02-strategy/modular_collaboration/campaign-01/list.md), [waves](../02-strategy/modular_collaboration/campaign-01/waves.md)); add the waves to `state.md` as *listed*. Evolver drafts; Sasha approves each letter *(approved by Sasha 2026-12-18 22:01)*.
- **W8 · Rebuild the order on every reply.** *(approved by Sasha 2026-12-18 22:01)* Add the pointer names (SP7), move enthusiasts and their circle up (SP6), log the reason in list.md.
- **W9 · Calibrate after each wave.** *(approved by Sasha 2026-12-18 22:01)* What got a yes, a correction, a no, silence; which «together» sentence landed; which channel opened. Write it into the libraries of results of this etalon, [invitation-operations.md](./invitation-operations.md) and [invitation-to-a-respected-author.md](./invitation-to-a-respected-author.md); adjust the next wave; after wave 3, decide wave 4+.

## Wave selection rule
*(2026-12-19, v0.2.1: Sasha's 23:38 request for a map of seven waves, one per player category 1–7 of [player-taxonomy.md](../02-strategy/modular_collaboration/player-taxonomy.md), applies the same rule per category: [seven-wave-map.md](../02-strategy/modular_collaboration/seven-wave-map.md). Each author stands in one wave only.)*
*(Three calibration waves approved by Sasha 2026-12-18 22:01.)* For each of the three waves, take one chain of the whole that 5–7 authors complete together; among chains, prefer the one whose authors score highest on gap × reach × likely yes, entered warm or through a connector, with no two from one organization. Everyone else in the 10–15 of the launch plan is a connector or an alternate.

## Calibration (all must pass)
1. **One chain per wave:** the wave's modules chain through `feeds` with no hand mapping, and one sentence names the whole they form.
2. **Scored with reasons:** every name has gap, reach and likely yes, each with one line.
3. **Spread:** no organization twice in the wave.
4. **Channel named** for every name; none is cold.
5. **Alternates** exist for the weakest links.
6. **Warm contacts** are listed only, with no proposed line or timing.
7. **Size:** 5–7 authors per wave (plus connectors and alternates), three waves before wave 4+.
8. **Variation:** the three waves differ on facet and author type at least.

## Anti-patterns
A big list blast (density beats size). Ranking by fame alone (reach without gap fills nothing). Scattering the wave across unrelated facets, so no chain runs. Two from one org in one wave. Writing cold when a connector exists. Proposing strategy or timing for Sasha's warm relationships.

## Genealogy
| Source | Date | What it contributed |
|---|---|---|
| Sasha's message (quoted at the top) | 2026-12-18 21:08 MST | the request for this etalon |
| [launch_plan.md § First wave](../02-strategy/modular_collaboration/launch_plan.md) | 2026-12-17 | 10–15 by hand, sources in order, connectors, nothing cold |
| [invitation-strategy-synthesis-2026-12.md](../core/synthesis/invitation-strategy-synthesis-2026-12.md) | 2026-12-18 | facets F1–F9, best-of S1–S9, primitives SP1–SP7 |
| [integral-synthesis.md](./integral-synthesis.md) v0.2 | 2026-12-18 | the method (three core questions) |
| Sasha's approvals (quoted at the top) | 2026-12-18 22:01 MST | map → list → order → process; three calibration waves; rebuild after every reply; drafts by Evolver, each letter approved by Sasha; warm contacts only with him |

## Library of results
| Date | Result | Why it entered | What it changed |
|---|---|---|---|
| 2026-12-18 | campaign-01: [list](../02-strategy/modular_collaboration/campaign-01/list.md) (39 scored) and [waves](../02-strategy/modular_collaboration/campaign-01/waves.md) 1–3 chosen; nothing sent | first application of v0.2 | showed that dead authors and author-less platforms must leave the list (W2) |
