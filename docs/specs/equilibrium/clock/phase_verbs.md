# Clock · Phase Verbs v1.0

Sub-module of the clock module ([README.md](README.md), the clock manual). **This file is the single source of truth for the phase verbs.** Every other doc links here; code reads one constant (see §4). Version 1.0, 2026-12-07 (Sasha's ask, 2026-12-07).

## 1. What it is
Each of the eight moon phases already has its energy in **one word** (centre words v8, K-ENG-8; code `PHASE_LABEL` in `src/lib/moonDial.ts`). The phase verb sits beside that word: **one soft imperative verb, what you do in this phase**. The energy says what the phase is; the verb says what to do with it. Wherever Equilibrium names a moon energy with one word, its verb is shown next to it, smaller and secondary.

## 2. The verbs (cycle order, phase 1 = Fading Half)

| # | Moon (display) | Energy (one word, v8) | Verb (en) | ru | es | Engine index (`segmentIndex`, New Moon = 0) |
|---|---|---|---|---|---|---|
| 1 | Fading Half | Intending | **notice** | замечай | nota | 6 |
| 2 | Fading Crescent | Planning | **note** | записывай | anota | 7 |
| 3 | New Moon | Clearing | **release** | отпускай | suelta | 0 |
| 4 | Growing Crescent | Resourcing | **receive** | принимай | recibe | 1 |
| 5 | Growing Half | Clarifying | **see** | смотри | mira | 2 |
| 6 | Almost Full | Prepping | **equip** | снаряжайся | equípate | 3 |
| 7 | Full Moon | Harvesting | **reap** | пожинай | cosecha | 4 |
| 8 | Past Full | Celebrating | **thank** | благодари | agradece | 5 |

ru and es are v1.0 proposals (Hark, 2026-12-07), used where the surface is already localized; Sasha may change them (bump the version).

## 3. Why these words
- **1–4 come from infographic M02** ([M02.card.yaml](../../../assets/infographics/book/nature/M02.card.yaml), the `act` field): notice, note, release, receive. Sasha loved them (2026-12-07): the intention is not engineered, it is noticed; first strategy glimpses are noted, not locked; fear is released, not shaped into beliefs; resources are received, not grabbed.
- **5–8 chosen by Hark in the same register** (one short, soft imperative; an act, not a state; no metaphor without instruction, as in [lunar_wisdom_map.md](../lunar_wisdom_map.md) «Verb-forward pill labels»):
  - **see** (Clarifying): the picture clicks; the work is to look and let the strategy show, then lock it.
  - **equip** (Prepping): the farmer before the harvest: storehouse, tools, helpers, workstreams.
  - **reap** (Harvesting): take what is ripe; what isn't stays on the vine.
  - **thank** (Celebrating): say the win out loud and give thanks; gratitude fuels the next Intending.
- Read in a row the verbs are the cycle in eight steps: notice → note → release → receive → see → equip → reap → thank.

## 4. Where they show (code contract)
- One constant, versioned `"1.0"`, keyed like `PHASE_LABEL` (stored phase names) or by engine index; en/ru/es via the same locale tables the one-word energies use (`village.clock.moonWord.<i>` → `village.clock.moonVerb.<i>`).
- Shown, small and secondary, beside or under each one-word moon energy on: the clock (`BiologicClock`) at `/equilibrium` (stage), `/village` (moon dial) and anywhere else it renders; the moon phase labels on `/build/equilibrium` (`EquilibriumV2Page`). No other UI change.
- Day-of-week energies have no verbs in v1.0.

## 5. Version log
| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-07 | First set: 1–4 from M02, 5–8 by Hark; ru/es proposed. |
