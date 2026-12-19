# Holomap presentation etalon: how anyone, and any AI, sees through a holomap

> **Enrichment command:** Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`. ([etalon-protocol.md §7](etalon-protocol.md))

> Sasha, 2026-12-16 22:55 MST, verbatim (status: his): «это важно все, холокарты это мощь невероятная, это вроде прайм рэдианта Азимова, это МОЩЬ»

Version: v0.4 · 2026-12-17 (v0.4: holomap card; v0.3: mandala navigation, 2D and 3D) · Status: core, words of Sasha; architecture from the Transition Holomap
Related: [templates/holonavigation.md](../templates/holonavigation.md) · [holomaps/transition_holomap.md](../holomaps/transition_holomap.md) · [holomaps/README.md](../holomaps/README.md) · [button_shift_measure.md](button_shift_measure.md)

## Why it matters (Sasha, 2026-12-16 20:02 MST, verbatim)
«Это ценнейшее … ядро эталона визуальной подачи холокарт. … ЭТО ВАЖНО, это то, как холонавигацию можно показать и объяснить любому человеку. И В ТОМ ЧИСЛЕ ИИ ИМЕННО ТАК МОЖЕТ САМ СЕБЕ ДЕЛАТЬ ХОЛОНАВИГАЦИЮ КУДА УГОДНО С ЛЮБОЙ ТОЧНОСТЬЮ! ЭТО ТО, КАК ИИ ВИДИТ!!! В добавление к другим инструментам видения, которые я разработал. Это видимо часть „Пульта“, это то, что под капотом, верно?»
Evolver reading: yes, under the hood of the Console; the person sees the result, the AI runs the sequence. Superseded 2026-12-16 22:57 MST: Sasha chose to show the whole sequence openly (see console_ai_holomaps_section_architecture.md W8).

## The staged reveal (Sasha's sequence, in order)
Each step shows a little more; nobody gets the whole map at once.
1. **Name** of the map.
2. **Whole map** at a glance.
3. **Columns only** (or rows): their names and the logic of their growth.
4. **Rows only** (or columns): their names and the logic of their growth.
5. **How to use it**: the essence of the map (the tutorial).
6. **Your center of gravity**: in which phase of the growth spiral you are now.
7. **Where you grow from, where you grow to**: the phase before and the phase after.
8. **Your phase described** across every aspect of the phenomenon.
9. **Bottleneck and driver**: the lagging aspect (bottleneck) and the leading aspect (growth driver).
10. **Zoom in on both, one at a time**.
11. **The transition**: how the move from this phase to the next happens.

## Architecture taken from the Transition Holomap (for step 11, and for every map's template)
- **ESC** at the top: essence, significance, consequence.
- **Stages**, each with its center and how a person narrates it in first person.
- **Shifts** between adjacent stages, one line each; the hard ones named as shocks (an outside force is needed).
- **Shock taxonomy**: the invariant plus its flavors.
- **Aspect taxonomy** (3 × 3): three aspects, each opening into three.
- **Grid**: aspects × stages, one cell each.
- **Shifts per aspect**: what changes in each aspect at each step.
- **Structural facts** and a **retrodiction check** (does the map explain known cases).

## Sasha's transition template (received 2026-12-16 21:25 MST, the attachment named at 20:02)
Two layers; this is the architecture we fold into the holomap template.
1. **Stage map** ([image](../holomaps/assets/transition-template/stage-map-round-a-to-b.png)): rows = areas (aspects), columns = stages in order; each cell holds 2–3 concrete moves for that area at that stage. Example: Round A → Round B, 5 areas × 5 stages.
2. **Transition card** ([image](../holomaps/assets/transition-template/transition-card-stage1-to-2-product.png)): one card per area per adjacent pair of stages («from stage N to N+1, area X»), with eight fields:
   - Typical duration
   - Transition goals
   - Actions and processes
   - Examples of tools and methodologies
   - Types of experts and roles
   - Typical success criteria and metrics
   - Risks and mitigation strategies
   - Integration and synergy (with the other areas)
- Where it sits in the staged reveal: step 10 (zoom into bottleneck or driver) opens the card for that area; step 11 (the transition) is the card itself.
- Evolver reading (guess): «success criteria and metrics» is where the button shift measure lives ([button_shift_measure.md](button_shift_measure.md)); «experts and roles» is where a curator or a button can be named.

## Mandala navigation: maps within maps (v0.3)
> Sasha, 2026-12-17, chat with Claude Code, verbatim (status: his; «IMPORTANT!»):
> «the console is HOLONIC!!! Which means we draw it as a holon in 2D and maybe in 3D (smth like a pine cone of modules but we can make the pine cone hyper like broccoli and those 4D types of fractal plant growths.). That would do to explain truthfully. And 2D for just easy map-like navigation would be just maps within maps. And each map is
> 1) it's an image with radial symmetry, a mandala
> 2) the segmentation depends on the used number of divisions and can be anywhere from 2 to any integer number
> 3) each number contains a number of lens of seeing, with more lens added.
> 4) so each shown map shows a phenomenon and / or system through a number prism, a specific essential lens, and a cycle.
> 5) the contents of that layer of nestedness is shown, as a 2D table (holomap)
> 6) holomap's presentation and abilities we already described in our corpus
> 7) then the user / gamer / founder can double click into a transition, see prior octave, next octave, zoom in on any aspect of each holomap in any way. This I feel is the navigation of the user.»

**The three coordinates of one map** *(Evolver, interpretation)*. Each mandala is set by three choices, all already catalogued in the corpus:
- **Number** = how many segments (2 … N): [universal_ontology.md](../01-vision/universal_ontology.md) §4e, the number-prisms.
- **Lens type** = what kind of distinction the segments make (numerical, perspectival, elemental, cyclical, and more): §4f, the meta-prisms.
- **Cycle** = the order the segments are walked in, which is the stage axis of the holomap behind it.

**How the two views split the work.**
| View | Shows | Job |
|---|---|---|
| **2D mandala** | one layer: N segments around a center; the center is the whole, each segment a part | navigation: click a segment to open its own mandala (a map within a map) |
| **2D table (holomap)** | the same layer as aspects × stages | reading: the staged reveal above (steps 1–11) runs here |
| **Transition** (double-click) | the card between two stages; prior octave and next octave | movement: the transition card above |
| **3D fractal holon** (pine cone → romanesco broccoli → 4D growth) | all layers at once, each module a scale | truth-telling: shows that it is wholes within wholes, at every depth |

**Can we build it?** *(Evolver, assessment)* Yes, and most of it is cheap:
- 2D mandala with N segments: one component, easy. Zoom into a segment: routing and state, easy.
- Holomap table and staged reveal: designed above; the build is already decided (Sasha 2026-12-16 23:02).
- 3D fractal holon: possible with WebGL; slower, best kept as the «explain truthfully» view, not the daily navigation.
- **The real gap is data, not drawing.** Holomaps live as prose in `docs/holomaps/`. For the interface to zoom through them, each map needs a card the machine can read (number, lens type, stages, aspects, cells, parent map), the same move [etalon-protocol.md](etalon-protocol.md) made for etalons. First step: a holomap card for the Transition Holomap, then the mandala reads it.

**Where it sits.** This is the person-facing side of the Holonic Console (Technology 212): the Console is nested, so its map is nested too.

## Holomap card: the map as data (v0.4, 2026-12-17)
> Sasha, 2026-12-17: «The real gap is data, not drawing … OMG YES please do it. We have I think my best holomaps saved in the corpus.»

The same move the Etalon Protocol made for etalons (`etalon-protocol.md`), made for maps. A holomap card is YAML front matter at the top of the map. **It holds coordinates and pointers, not content:** the stages, cells and shifts stay in the map's own markdown tables, and `npm run holomaps:emit` reads them from there into `public/holomaps.json`. One source, nothing copied.

```yaml
---
protocol: holomap/v1
id: transition                     # unique
title: "…"
one_line: "…"
version: 1.0.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: morphogenetic              # optional: the map this one zooms out to
number: 7                          # how many segments the mandala has (universal_ontology §4e)
lens_type: developmental           # numerical · perspectival · elemental · cyclical · developmental · … (§4f)
cycle: "A → B → C …"               # the order the segments are walked in
stages_section: "The seven stages" # heading of the stages table (first column = stage name)
grid_section: "The 63-cell grid"   # optional: heading of the aspects × stages table
shifts_section: "The 54 shifts"    # optional: heading of the aspects × transitions table
groups: [{name, aspects: […]}]     # optional: how aspects nest (the 3×3)
shocks: [{between: [3, 4], name, meaning}]   # optional
beyond: ["8 …"]                    # optional: stages past the core octave
---
```
**The check:** every pointed table must exist; the grid must have one column per stage; `groups` must list the grid's aspects in order. A broken card stops the build (`prebuild`).

**What the mandala reads:** `number` = segments, `lens_type` = what the segments distinguish, `cycle` = their order, `stages` = the segments, `cells` and `shifts` = what opens on a click and on a double-click (the transition), `parent` = zoom out.

## The same sequence, run by an AI on itself
Steps 6–11 are holonavigation: place yourself, find the bottleneck and the driver, zoom, take the transition. Any map, any precision: the AI can run them on a project, a person, a corpus or itself.

## Next
- [x] Conceptual architecture v0.1: [console_ai_holomaps_section_architecture.md](../02-strategy/console_ai_holomaps_section_architecture.md). Was: conceptual architecture of visualization and navigation for the family of AI holomaps on the Console landing (Sasha: «сразу ставь на страницу, тут нечего ждать, карты все есть»), then the build.
- [ ] Add this sequence to the holomap template once it runs on one live map.
- [x] Holomap card (v0.4, 2026-12-17): first on the Transition Holomap; `public/holomaps.json`. Next: the 2D mandala reads it.

## What Sasha wants built (2026-12-16 23:02 MST, verbatim; status: his, decided to build, access decided later)
«Я хочу 1) крутую навигацию в коде чтобы рабоать с холокартами, ровно так как я описал 2) может быть отдельный инструмент для просмотра, создания карт, и для холонавигации своего проекта. Что-то типа холо-микроскопа-телескопа для системного взгляда и предсказаний будущего развития систем. И сначала пусть он будет, а потом уже решим как давать доступ.»
1. Holonavigation in code, exactly the sequence of this etalon (staged reveal + transition card).
2. A separate instrument (working name: holo-microscope-telescope): view maps, create maps, holonavigate one's own project; systemic view and forecasting of how systems develop. Build first; access model later.
Same message: «да на все» to the 2026-12-16 brief (master line on the site with the next publish; octaves 5–7 into the Theory of Everything; seven notes stay a candidate until one external holon checks it). The «quiet volume» recommendation is withdrawn: Sasha chose open (22:57).

## Built and seen: mandala v0 (2026-12-17)
> Sasha, after seeing it live: «that works and that's great but it's extremely basic. Shall we document this very logic we built, and then saw? I feel it can be very beneficial to then develop this system even further.»

**The logic, as built** (`/holomaps`, `src/pages/HolomapView.tsx`, data `/holomaps.json`):
1. **Prose is the source.** Each map keeps its own markdown tables. A holomap card at its top points at them; nothing is copied.
2. **The emitter reads the tables** (`scripts/emit-holomaps.mjs`) into stages, aspects, cells and shifts, and checks them (stage count = `number`, grid columns = stages). CI rebuilds on push.
3. **The view is three levels of one gesture.** All maps as one mandala → one map, its stages as segments → a stage's column (click), an aspect's row (click the aspect), the move into the next stage (double-click).

**What we saw** *(Evolver)*: the data layer works for 11 maps with zero hand-copying. The drawing is a skeleton: equal flat wedges, text labels, no groups, no shocks, no parent-child zoom, no sense of depth or beauty.

**Next rungs, in order** (each builds on the last; data already exists for 1–4). **Rungs 1–4 built 2026-12-17 (v1):** shocks as dashed marked boundaries, aspect groups as cards, parent ↔ children with a dive animation (only transition → morphogenetic is linked today; more `parent` fields = more depth), «Walk it» runs the 11 steps, «This is where I am» stores the address in the browser only (no account, no DB).
1. **Groups and shocks drawn:** the 3×3 groups as rings or color bands; Mi–Fa and Si–Do as marked gaps between segments.
2. **Maps within maps:** `parent` links become real zoom: a segment opens its child map in place, with an animated dive.
3. **The staged reveal** (steps 1–11 above) inside the table view.
4. **The person's address:** their stage on each map lit up (from their tellings, Technology 213).
5. **Design pass** to the house register (Stage 8 primitives: material, depth, light, motion).
6. **3D fractal holon** (February 2027, roadmap).
