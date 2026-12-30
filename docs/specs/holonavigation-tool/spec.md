# Holonavigation tool · spec v0.1 (draft, Evolver)

`Template: holonavigation + conceptual-architecture · Version: v0.1 · Shift check: unknown`

> Sasha, 2026-12-29 20:36 MST, verbatim: «да, с инструментом холонавигации. Его надо сделать! […] Начни делать спецификацию инструменты холонавигации. Он предельно просто и понятен любому человеку практически.»
> **Status:** draft v0.1 by Evolver, 2026-12-29. Docs only. Build only through the roadmap (January item 2 of the one-puzzle synthesis). *(guess)* marks Evolver's reading.
> **Picture it follows:** [deepest-core.md](../../core/deepest-core.md), the 2026-12-29 sheet: a centre, six sectors, each with a rim (verb) and an inside (body), concentric hexagons growing outward.

## 1. In one sentence (the model in a person's head)
**«I see the whole as one hexagon; I tap a part, it becomes the centre, and its own parts open around it.»**

## 2. The screen
- **Centre:** Uniqueness (the 13th perspective). On a person's own map: their uniqueness sentence.
- **Six sectors** around it: rim = the step (Калибрация, Путь, Настройка, Рост, Форма, Эталон), inside = the body (Theory, Etalons, AI, Game I, Meta-Meta-Etalon, Collective).
- **Nothing else** on the first screen. At most 7 things visible at any level (centre + 6).

## 3. One gesture: tap to zoom in, back to zoom out
- Tap a sector → it slides to the centre; its **visible submodules** take the ring around it (the same hexagon one level down; fewer than six = empty seats shown faintly, more than six = grouped *(guess)*).
- Back (or tap the centre) → one level up. The path of rings is the breadcrumb.
- Same picture at every depth: fractal, so there is nothing new to learn.

## 4. The module card (opens on long press or a second tap)
1. Name and **one line of benefit for the reader** (Technology 217).
2. **Layers** as six dots, lit or dim: Landing · Infographics · Speak to it · Code · Contribute (forum) · Hall of Honor.
3. **Submodules:** only those that exist and we can see (Sasha 2026-12-29).
4. **Two gauges** (Sasha 2026-12-29 21:05 MST («отлично! делай, пожалуйста задокументируй все что считаешь нужным там где релевантно»)): *body built* (share of the six layers done) and *function lived* (people who got this module's shift and could say what it gave them, Technology 217). A sector glows fully only when both are lit.
5. **Buttons:** Open (the landing) · Lead (take this module/layer) · Add a module here.

## 5. Where it lives
- Standalone at `/etalon` (one door, from the one-puzzle synthesis).
- As the header of the seven landings (6 primary modules + the Meta-Meta-Etalon), [module-form.md §12b](../../templates/module-form.md).
- Later: inside the game as the map of the whole.

## 6. Data
Reads one file: the module map (sectors → modules → submodules, each with six layer statuses). Never keeps a copy. The autopilot reads the same file («marry»).
- **The file:** [docs/core/module-map.yaml](../../core/module-map.yaml) (v0.1, 2026-12-29): centre, six primary modules, 59 modules incl. nine game spaces under Growth, six layer statuses each.

## 7. Personal layer (later, *(guess)*)
With the 1–10 self-rating per growth vector ([growth-tree §4b](../../core/synthesis/growth-tree-draft-2026-12.md)), sectors glow by the person's own scores and the next recommended module is marked.

## 8. Rules
- Plain words, no jargon; works on a phone with one thumb.
- Symbols from the iconography pilot when it lands; until then, words.
- No lists or menus as a second map.

## 9. How we know it works
A first-time visitor, in 30 seconds and with no help, can (a) point to the sector that answers a plain task we give them (for example «where would you go to grow yourself?» → Рост), (b) say in their own words what one module gives them, (c) go back up one level. Pass = 4 of 5 people. *(v0.1.1, 2026-12-29: (a) reworded after Sasha asked «“говорит где ИИ” - это что???» at 20:53 MST; «where the AI part is» was an unclear example.)*

## 10. Open
- Relation to the in-game navigation instrument ([navigation-instrument/architecture.md](../navigation-instrument/architecture.md), the carried crystal of the village, 2026-11): *(guess)* this tool is the map of the whole; the crystal is the player's own state; later the crystal opens this map.
- Exact list of submodules per sector: from the module map file (January item 1).
