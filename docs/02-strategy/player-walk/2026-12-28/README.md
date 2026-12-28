# Player walk 2026-12-28 (etalon: docs/templates/player-walk.md v1)

- **Frozen build:** `assets/index-D3A0KP5-.js`, live findyourtoptalent.com, 2026-12-28 09:15 MST.
- **Personas walked (all read-only, by taps):** A stranger on phone 390 (EN/RU/ES), B stranger on laptop (full map), C returning player (Evolver test account), D RU/ES, E adversary/edges. Raw station cards: `raw/` (C summarised here only: its raw notes carry other residents' names).
- **Findings:** 38 rows in [findings.csv](./findings.csv), grouped into 7 root causes in [clusters.md](./clusters.md).
- **Sasha's bar (2026-12-28 09:24 MST, verbatim):** «Что я точно знаю это то что я хочу продукт который бы одобрил бы Стив Джобс. Пока что он бы разругался.»

## Verdict
The parts are beautiful, the whole is not a product yet: thirteen places on the map, half of them locked or empty, a reveal moment that turns into a wall of engineer's text, and a shell that often says you are somewhere else. Jobs would not ask for more features; he would ask what to remove.

## Experience arc (Persona B, confirmed by A and C)
Rises fast from the title and intro into the village map (peak craft) → drops at the reveal paste screen (peak confusion) → recovers at the waterfall lock and the quest board (peak clarity) → falls through Learning's priced ladder, the wordless Equilibrium, empty Town Hall / Collectives / Forum, the example shop and the plain sign-in → ends on an excellent 404.

## Scores by lens (average over stations, 1–5, judged)
| Lens | Avg | Read |
|---|---|---|
| Works | 3.9 | mostly loads; dead controls (My AI, tour ×), slow loads signed in (8–21 s) |
| Looks | 3.7 | map, waterfall, Equilibrium 5; Forum, auth, shop, collectives 2 |
| Path | 3.1 | quest board 5; Equilibrium 1, collectives 2, wrong shell context |
| Usability | 3.2 | broken key sentence, 14k prompt, keyboard 32 Tabs, RU/ES gaps |
| Intent | 3.0 | empty social spaces, Live Room → sales page, shop «not a real shop» |
| Cult | 3.8 | world vocabulary strong; Forum/auth/shop look like another product |
| Experience | 3.2 | 3 peaks, 5 drops |

## What works (keep it)
Village map art and the moon dial; the waterfall lock («Find your Uniqueness first» + the way to unlock it); the quest board («This moon's call», WHY NOW, I'LL TAKE IT / LATER / NOT MINE, DONE WHEN); the 404 («This page is not in the village»); Journey's «WHAT HAPPENED» history; the Fibonacci price ladder idea; Excalibur popover's close behaviour.

## Root causes, ranked by value per effort (details: clusters.md)
1. **R1 Too much half-built surface (focus).** 4 locked pins, 4 empty social spaces, Live Room and Café lead to a $222 card, a shop that says it is not a shop, a Learn ladder of unshipped and priced courses, ABOUT/CODE on the title menu.
2. **R3 The shell lies about where you are.** Wrong sidebar on Town Hall, Settings switches the rail to Home and unlocks it, one door with four names, Equilibrium's back goes to the title, Esc throws you out of spaces, sign-in opens sign-up with no return.
3. **R2 The reveal moment collapses (core flow).** 14,000-character prompt with internal jargon, no time or result preview, no way on without pasting, a broken instruction sentence.
4. **R6 One world, one hand.** Map labels illegible on mist, phone shows only 3 tappable pins, Stone unreachable, Forum/auth/shop/collectives drawn by another hand.
5. **R7 Keyboard and controls.** CTA at Tab 32, no focus ring, no focus trap, two dead controls.
6. **R5 Language.** RU/ES title screen and reveal prompt in English, RU/ES skip the intro, glued numerals, English tab titles.
7. **R4 Memory and state.** No resume for a returning player, level contradicts the forum's own rule, matches empty while the directory shows 24+, 8–21 s loads.

## Next (Sasha, 09:25–09:26 MST)
«Думаю что нам нужен фокус на редизайн. А для этого эталон страницы которая проходит наш фильтр. Так? А для этого ее нужно создать. А для этого нужен эталон.» · «Чтобы при проходах делать калибрацию. Иначе не с чем калибровать.»
So: (1) the filter written as an etalon (interface-etalon §3a Jobs calibration grows into the bar), (2) one reference page built to pass it, (3) every next walk calibrates each station against that page. Fixes enter the roadmap only on Sasha's yes.

Sasha, 09:29 MST (his part, verbatim): «С моей стороны, хочу сделать список меню первой панели. И путь героя. Чтобы от этого можно было тоже отталкиваться. И структуру страниц сайта. У нас есть карта сдвигов / модулей / продуктов. Потом с ней состыкуемся.» Status: Sasha writes these three; Evolver meanwhile sharpens the Jobs filter (interface-etalon §3a → pass/fail) and prepares the live inventory of every place for docking. The reference page is chosen after his menu.

Naming canon (Sasha, 2026-12-28 10:47 CST, verbatim): «Стоп! Каких комнат! Давай будем впредь максимально строги с топонимикой и называнием!!! ДЕРЕВНЯ -> ПРОСТРАНСТВА (с функцией сдвигов этого пространства) -> последовательность шагов в пространстве, то есть КВЕСТЫ И РАБОЧИЕ ИНСТРУМЕНТЫ.» This report now says «spaces». Finding added: the live UI itself labels the inner list «ROOMS» (drawer on Reception, Waterfall, Village); by canon it holds quests and work tools. Home of the terms: docs/canon/glossary.md.
