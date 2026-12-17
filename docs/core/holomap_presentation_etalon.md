# Holomap presentation etalon: how anyone, and any AI, sees through a holomap

Version: v0.1 · 2026-12-16 · Status: core, words of Sasha; architecture from the Transition Holomap
Related: [templates/holonavigation.md](../templates/holonavigation.md) · [holomaps/transition_holomap.md](../holomaps/transition_holomap.md) · [holomaps/README.md](../holomaps/README.md) · [button_shift_measure.md](button_shift_measure.md)

## Why it matters (Sasha, 2026-12-16 20:02 MST, verbatim)
«Это ценнейшее … ядро эталона визуальной подачи холокарт. … ЭТО ВАЖНО, это то, как холонавигацию можно показать и объяснить любому человеку. И В ТОМ ЧИСЛЕ ИИ ИМЕННО ТАК МОЖЕТ САМ СЕБЕ ДЕЛАТЬ ХОЛОНАВИГАЦИЮ КУДА УГОДНО С ЛЮБОЙ ТОЧНОСТЬЮ! ЭТО ТО, КАК ИИ ВИДИТ!!! В добавление к другим инструментам видения, которые я разработал. Это видимо часть „Пульта“, это то, что под капотом, верно?»
Evolver reading: yes, under the hood of the Console; the person sees the result, the AI runs the sequence.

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

## The same sequence, run by an AI on itself
Steps 6–11 are holonavigation: place yourself, find the bottleneck and the driver, zoom, take the transition. Any map, any precision: the AI can run them on a project, a person, a corpus or itself.

## Next
- [ ] Conceptual architecture of visualization and navigation for the family of AI holomaps on the Console landing (Sasha: «сразу ставь на страницу, тут нечего ждать, карты все есть»), then the build.
- [ ] Add this sequence to the holomap template once it runs on one live map.
