# Holomap presentation etalon: how anyone, and any AI, sees through a holomap

> Sasha, 2026-12-16 22:55 MST, verbatim (status: his): «это важно все, холокарты это мощь невероятная, это вроде прайм рэдианта Азимова, это МОЩЬ»

Version: v0.2 · 2026-12-16 · Status: core, words of Sasha; architecture from the Transition Holomap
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

## The same sequence, run by an AI on itself
Steps 6–11 are holonavigation: place yourself, find the bottleneck and the driver, zoom, take the transition. Any map, any precision: the AI can run them on a project, a person, a corpus or itself.

## Next
- [x] Conceptual architecture v0.1: [console_ai_holomaps_section_architecture.md](../02-strategy/console_ai_holomaps_section_architecture.md). Was: conceptual architecture of visualization and navigation for the family of AI holomaps on the Console landing (Sasha: «сразу ставь на страницу, тут нечего ждать, карты все есть»), then the build.
- [ ] Add this sequence to the holomap template once it runs on one live map.

## What Sasha wants built (2026-12-16 23:02 MST, verbatim; status: his, decided to build, access decided later)
«Я хочу 1) крутую навигацию в коде чтобы рабоать с холокартами, ровно так как я описал 2) может быть отдельный инструмент для просмотра, создания карт, и для холонавигации своего проекта. Что-то типа холо-микроскопа-телескопа для системного взгляда и предсказаний будущего развития систем. И сначала пусть он будет, а потом уже решим как давать доступ.»
1. Holonavigation in code, exactly the sequence of this etalon (staged reveal + transition card).
2. A separate instrument (working name: holo-microscope-telescope): view maps, create maps, holonavigate one's own project; systemic view and forecasting of how systems develop. Build first; access model later.
Same message: «да на все» to the 2026-12-16 brief (master line on the site with the next publish; octaves 5–7 into the Theory of Everything; seven notes stay a candidate until one external holon checks it). The «quiet volume» recommendation is withdrawn: Sasha chose open (22:57).
