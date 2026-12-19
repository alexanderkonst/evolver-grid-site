---
protocol: etalon/v1
id: site-routing-change
button: "A place renamed or moved in one pass, nothing left pointing at the old one"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: spec-handoff
etalon: "A place renamed, moved or added in one pass with nothing left pointing at the old one"
calibration: "A live check of the map, the place, each room and the old route, all resolving"
attunement: "Change every row of the «Where a place lives» table in one issue and one diff, with a redirect from any old route"
input: "The place being renamed, moved or added, the grep list of every occurrence, and Sasha's yes where a hard line is touched"
output: "One issue and one diff over the files in the table, a redirect from any old route, and a live check of the map, place, rooms and old route"
examples: []
feeds: []
shift: "Craft (nearest 115)"
summary: "Rename, move or add a village place, room or route: rename the label and keep the key, redirect old routes, the file map of where a place lives, steps and DoD"
status: "draft v0.1 (2026-11-25, first application: Workshop → Collective, #512)"
when:
  - task: "Rename, move or add a village place, a room or a site route (Workshop → Collective, new building, moved page)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Site routing change: rename, move or add a place, a room or a route

> Button (= the result): **A place renamed or moved in one pass, nothing left pointing at the old one.** Source: Sasha, 2026-11-25 18:38 MST («сделай шаблон по изменению раутинга сайта для ИИ агентов которые будут брать эту задачу в будущем (и добавь в наш раутер)»), first applied to Workshop → Collective (#512). Template: meta-template.

## Meta-description
- **Level / parent:** L2 · Ops & Agents · parent: [spec-handoff.md](./spec-handoff.md)
- **Lens:** Blueprint (where every name and route of a place lives) with Causal (one change, every place it reaches)
- **Shift carried:** Craft (nearest 115). The village stays one coherent map while it grows.
- **Siblings:** [module-form.md](./module-form.md) (copy of the place), [qa-pass.md](./qa-pass.md) (checking it), [spec-handoff.md](./spec-handoff.md) (the issue)
- **Status · last reviewed:** v0.1 · 2026-11-25

### Awakened holon: four fields (§6a)
- **Input:** The place being renamed, moved or added (old name and key, new name), the `grep` list of every occurrence in `src`, `e2e` and `public` (Steps, step 1), and Sasha's yes to the exact change where a hard line is touched (Rules, item 3).
- **Output:** A place renamed or moved in one pass with nothing left pointing at the old one: one issue and one diff over the files in the «Where a place lives» table, a redirect from any old route, and a live check of the map, the place, each room and the old route.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** L2 Ops & Agents, child of [spec-handoff.md](./spec-handoff.md) (the issue it is written with). Related: [module-form.md](./module-form.md) (the copy of the place), [qa-pass.md](./qa-pass.md) (checking it). First applied: Workshop to Collective (#512).

## Rules
1. **Rename the label, keep the key.** A place key (`workshop`), pane id (`build`), room id and route are internal ids used by state, tests, the tour and saved progress. A rename changes `name`, `line`, copy, image and i18n strings only. Change a key only when Sasha asks for it explicitly.
2. **A route that moves keeps a redirect** from the old path (App.tsx `<Navigate replace>`), so links in mail, videos and docs still work.
3. **Hard lines need Sasha's yes to that exact change:** title, intro, reveals, entry, themes, existing nav order, `/ubb` screens, `/playbook`. Quote his yes (date, time) in the issue.
4. **en / es / ru** for every visible string; 390 px; reduced motion; no new dependency; no DB.
5. **One issue, one diff.** List every file below that the change touches; touch nothing else.

## Where a place lives (check every row)
| What | File | What to change |
|---|---|---|
| The place: name, line, element, ENTER route, open rule, scene, marker | `src/data/villagePlaces.ts` | label fields; key stays |
| Scene image | `public/game/village/<name>.webp` (1024×1024, night, same style) | new file; old one kept until nothing uses it |
| Rooms in pane 2 (order = order on screen) | `src/data/placeRooms.ts` | add / reorder rooms; each needs `result` |
| Pane-2 space behind the place | `src/lib/railPlaces.ts` (`PANE_BY_PLACE`, `PLACE_BY_PANE`, `HOME_PATHS`) | only when the place changes pane |
| Pane-2 rows and title | `src/components/game/SectionsPanel.tsx` (`SPACE_SECTIONS`), visibility in `src/data/founderTools.ts` | labels, new rows |
| Browser tab title | `src/lib/pageTitles.ts` | label |
| Routes | `src/App.tsx` | new route + redirect from the old |
| Place header on module screens | `src/components/game/VillagePlaceHeader.tsx` and callers | usually nothing (reads the place) |
| Familiar / possibility lines | `src/modules/familiar/possibilityMap.ts`, `familiarState.ts` | copy that names the place |
| Lunar paths, colours, quarters | `src/lib/lunarWorld.ts`, `src/lib/placeColor.ts` | only if the key or element changes |
| Strings | `src/locales/{en,es,ru}/common.json` (`village.*`, `villagePlaces.*`, `rail.*`) | all three |
| Other pages naming the place | `grep -rn -i "<old name>" src` (e.g. InvestorRoom, Marketplace, MyProducts buttons) | copy only |
| Tests | `src/**/__tests__`, `e2e/` naming the place | update expected labels; never weaken an assertion |

## Steps
1. `grep -rn -i "<old name>\|<key>" src e2e public` and paste the list into the issue.
2. Write the issue with [spec-handoff.md](./spec-handoff.md): Sasha's yes, the rows above that change, DoD.
3. Build; run unit tests and the e2e suite; check the map marker label at 390 px and desktop.
4. Merge on green + DoD, publish (Lovable Publish, no prompt), open the live map, the place, each room, and the old route.
5. Report: what moved, the live link, one question.

## DoD
- The new name shows on the map, in the place scene, in pane 2, in the tab title, in en/es/ru.
- Every room opens; the old route redirects; saved progress unchanged.
- `grep` for the old visible name returns only history, docs and ids.
- All tests green.

## Freeze before rewrite: page versions (draft, 2026-12-18)
*Sasha, 2026-12-18 16:18 MST: «Сохрани текущую версию страницы, как? может что-то вроде karima/v0.9? И применим это ко всем страницам?» First applied: /karima → /karima/v0.9.*

1. Before a page's copy or architecture is rewritten, its current component is copied whole to `<Page>V<major><minor>.tsx` (e.g. `KarimeIntroductionV09.tsx`) and routed at `/<slug>/v<X.Y>` (e.g. `/karima/v0.9`). The copy is frozen: never edited again; its SEO carries `noIndex` and its own path.
2. The live page stays at `/<slug>`; its header comment names its version and the frozen one before it.
3. Every check of the slug's pathname (shell chrome, logo, language switcher, chat launcher) also matches `/<slug>/v…`.
4. Version numbers: the page as it stood = the last v0.x; the first rewrite from a canvas = v1.0.
5. Applies to every page from its next rewrite on; no back-fill of pages that are not being rewritten.

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
