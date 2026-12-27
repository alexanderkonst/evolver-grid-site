# Shifts register: one place to calibrate against the etalon (2026-12, draft v0.1)

`Template: calibration + honest-judge + shift-offer §1b (rule 11) + integral-synthesis (compact survey) · Version: v0.1 · Shift check: unknown`

> **Status: Evolver's proposal *(guess)* until Sasha confirms.** Written 2026-12-22 for [roadmap row 23](./roadmap.md) (gap row of row 20, issue #844; sheet: КАЛИБРАЦИЯ → «СДВИГИ / SHIFTS» in [great-synthesis-2026-12.md](../core/synthesis/great-synthesis-2026-12.md)). Docs only: no code, no table, no status cell is changed by this file. Where a rule 11 line below has no source line in the corpus, it is marked *(guess)* and is Evolver's reading of the row.
>
> **Linked from:** [roadmap row 23](./roadmap.md) · [template-router.md](../templates/template-router.md) (hand-kept routes) · [row-contracts-2026-12.md](./row-contracts-2026-12.md) · [docs_index.md](../docs_index.md) · [AGENTS.md](../../AGENTS.md).

**Contract (rule 11, row 23).** **Когда** я или судья хотим сверить сделанное с эталоном · **Было:** мог найти сдвиги только россыпью по строкам, модулям и курсам · **Стало:** могу открыть один реестр сдвигов и увидеть у каждого сдвига его формулу, строку, судью и вердикт.

**changes:** v0.1 (2026-12-22, issue #844) first version: §1 where shifts live today, §2 the proposed home and its rules, §3 register of the shifts of the December rows, §4 shifts inside a row's deliverable, §5 families indexed not copied, §6 gaps the listing found, §7 how a judge or a check reads it, §8 open for Sasha.

---

## 0. The idea in four lines

- A **shift** is one line in rule 11 form: **Когда · Было: мог · Стало: могу** ([shift-offer.md §1b](../templates/shift-offer.md)).
- The register has one **entry** per shift: its formula, the row that claims it, and the verdict on that row (or «not judged»).
- **The register indexes; it does not own wording.** The wording of a shift lives in one source file; the register quotes it word for word and names the source. If the two differ, the source is right and the register is stale.
- The judge ([honest-judge.md](../templates/honest-judge.md), rule 2 «Contract first») and the checks open this file to see which shifts exist, who claims them and which were judged.

## 1. Where shifts live today (the survey the row asks for first)

Counted on main, 2026-12-22. «Rule 11» = every entry has the three parts Когда · Было · Стало.

| # | Home | What is there | Count | Rule 11? | Claimed by |
|---|---|---|---|---|---|
| 1 | [roadmap.md](./roadmap.md) December table (the **Contract** inside a row's text) | the row's own shift, on rows 23, 24, 27 only | 3 | yes | those rows |
| 2 | [row-contracts-2026-12.md](./row-contracts-2026-12.md) | one contract per open row | 25 rows | yes | rows 1 to 20 (not 2a, 2b, 3, 21 to 24, 26, 27) and 25 |
| 3 | [uniqueness-line-2026-12.md](../core/synthesis/uniqueness-line-2026-12.md) | the line: U1–U11, Excalibur E1–E8, Built \| PMF B1–B9, plus the $37 shift in §4.3 | 28 + 1 | yes | rows 2b, 4b, 25 |
| 4 | [player-path-v1-quests-2026-12.md](./player-path-v1-quests-2026-12.md) | eight quests, each quoting a node of the line | 8 (no new wording) | yes, quoted | row 4b |
| 5 | [growth-tree-draft-2026-12.md](../core/synthesis/growth-tree-draft-2026-12.md) | trunk T1–T9 and branches ①.1–⑨ | 9 + 31 | yes | D10 (no December row owns the file) |
| 6 | [game-core-loop-2026-12.md](../core/synthesis/game-core-loop-2026-12.md) §3 | three worked levels | 3 | yes | row 2a |
| 7 | [technology-buttons-2026-12.md](../core/synthesis/technology-buttons-2026-12.md) | every technology as a button, with its shift (RU and EN) | 214 | yes (checked by script) | row 2c claims its Requires and Price columns; the shift lines come from issues #725 and #734 |
| 8 | Module registry `docs/modules/registry/` (207 files) and `src/data/modules.ts` | requires, price, description, outcomes | 0 shift fields | **no** | row 2c (prices only) |
| 9 | Cards in `/shop` and the learning space (`src/lib/cardLines.ts`, locales) | «The shift» line on every product and course card | 18 cards (3 shop, 7 Academy landing, 8 course; per the row 22 verdict) | yes | row 22 |
| 10 | `src/data/nextThingNodes.ts`, `nextThingCatalog.ts` | the nodes and items the My AI card picks from | 11 nodes, 17 items | yes (tree lines verbatim) | row 5 |
| 11 | Courses on the platform (`src/data/courses/`) | five course data files | 0 shift lines | **no** | row 21 (the etalon asks for one per course; none is packaged yet) |
| 12 | Templates (`docs/templates/*.md`, field «Shift carried») | one before / after / check per template | 49 of 64 files | partly (before / after form, not always rule 11) | no December row as a whole; rows 14 and 21 add their own |

**What the survey shows.** The wording of shifts is well kept: homes 3 to 7 and 9 are in rule 11 form. What is missing is the other half of the row's promise: nothing lists them **by row with a verdict**. The verdicts sit in [judge-verdicts.md](./judge-verdicts.md) (one section per row, newest first), the contracts in two other files, and three kinds of home (8, 11, and part of 12) hold no shift line at all.

## 2. The proposal: one home, one file, five rules

**Home: this file, `docs/02-strategy/shifts-register-2026-12.md`**, beside [row-contracts-2026-12.md](./row-contracts-2026-12.md) and [judge-verdicts.md](./judge-verdicts.md). The three files form one triangle: the contract says what a row promises, the verdict says whether it was kept, the register says which shifts exist across all rows. A file under `docs/core/synthesis/` was the alternative; it was not chosen because the judge already reads `docs/02-strategy/` for contracts and verdicts, so one folder keeps the check short *(guess)*.

1. **One entry per shift, in rule 11.** An entry without all three parts is not an entry. A shift written only as «Было → Стало» or as a title fails the register.
2. **The source owns the wording.** An entry quotes its source word for word and names the file. Edit the source first, then the register.
3. **Itemize where a row claims by id; index where a file is a table of its own.** Rows 2b, 4b and 2a claim single nodes, so §4 lists each. The 214 technology shifts and the 40 tree nodes are tables that already carry rule 11 on every line, so §5 indexes the family with a count and a check, not 254 copies.
4. **A new row adds its shift when its contract is written**, not when it is built (the same moment the footer of [row-contracts-2026-12.md](./row-contracts-2026-12.md) already names). A shift that appears in a deliverable and not here is a finding for the judge.
5. **The verdict column is written by the loop that runs the judge**, after the verdict, as it writes the roadmap status; the judge itself stays read-only (honest-judge rule 6). The column holds the latest verdict and a link, never a summary.

**Not built here.** Wiring the judge loop to update the column, and a script that checks the register against its sources, are proposals for Sasha's yes (§8). Nothing in `src/`, `supabase/`, or `roadmap.md` is touched.

## 3. Register A: the shift of every December row

One entry per row of the December table, 44 rows. «Roadmap status» is the word the table carries on 2026-12-22. «Verdict» is the newest section of that row in [judge-verdicts.md](./judge-verdicts.md).

| Row | Shift (rule 11) | Wording lives in | Roadmap status | Verdict (latest) |
|---|---|---|---|---|
| **0** · Autopilot button | Когда я хочу, чтобы дорожная карта двигалась сама · Было: мог двигать её только руками, шаг за шагом · Стало: могу нажать одну кнопку и увидеть, что следующий шаг сделан, статус записан, а критичное собрано в одну кучу | *(guess)* Sasha 2026-12-19 05:34 MST, quoted in the roadmap above the table | done | not judged |
| **1** · Unblock: stale PRs and old QA failures | Когда на пути к игре стоят старые открытые PR и красные проверки · Было: мог вливать работу только через чужие конфликты и красные тесты · Стало: могу вливать работу, и каждая красная проверка либо чинится, либо названа. | [row-contracts](./row-contracts-2026-12.md) · Row 1 | done | PASS 2026-12-21 01:35 MST · [verdict](./judge-verdicts.md#row-1-also) (judged against its own narrower line (the 11 QA failures)) |
| **2a** · Game etalons and core loop | Когда проектируешь шаг игры. Было: мог сделать экран с контентом и кнопкой «дальше». Стало: могу построить шаг как порог (дверь, переход, возвращение), после которого игрок называет, что теперь может | *(guess)* the Shift carried of [game-level.md](../templates/game-level.md), copied from the router; the row's own deliverable also holds the action-chain etalon | done | not judged |
| **2b** · Uniqueness line of the skill tree | Когда я смотрю на свой рост · Было: мог видеть дерево всего и не видеть своего пути · Стало: могу увидеть одну линию сдвигов, от «дар назван» до первого продукта, и своё место на ней | *(guess)* Sasha 2026-12-19 05:27 MST («линии сдвигов по одной траектории»), quoted in [uniqueness-line-2026-12.md](../core/synthesis/uniqueness-line-2026-12.md) §0 | done | not judged |
| **2c** · Requirements and Fibonacci prices | Когда выбираю кнопку или модуль · Было: мог видеть, что это, но не видел цены и того, что нужно сделать раньше · Стало: могу видеть цену по лестнице Фибоначчи и что нужно пройти до неё. | [row-contracts](./row-contracts-2026-12.md) · Row 2c | done | PASS 2026-12-19 16:30 MST · [verdict](./judge-verdicts.md#row-2c) |
| **3** · Business model v0.1 | Когда спрашиваю, на чём игра стоит экономически · Было: мог называть цифры из разных старых файлов · Стало: могу открыть одну модель v0.1, где три десятых части названы по именам и цифры совпадают везде | *(guess)* the row text (three names, old numbers reconciled) and [business-model.md](./business-model.md) | done | not judged |
| **4** · Playable loop, build | Когда прихожу в игру на первый лунный круг · Было: мог открывать страницы и выбирать из меню · Стало: могу получить зов на луну, взять один вызов на линии Уникальности, увидеть свой сдвиг на линии и дойти до закрытого зала Экскалибура. | [row-contracts](./row-contracts-2026-12.md) · Row 4 | in progress | not judged |
| **4b** · Player path v1 and quests | Когда открываю доску квестов · Было: мог видеть набор задач без пути · Стало: могу пройти один лунный круг по квестам, где каждый квест это один шаг на линии Уникальности со своим сдвигом. | [row-contracts](./row-contracts-2026-12.md) · Row 4b | done | PASS 2026-12-20 01:20 MST · [verdict](./judge-verdicts.md#row-4b) |
| **5** · AI one-next-thing card | Когда открываю доску квестов и не знаю, с чего начать · Было: мог выбирать из всего · Стало: могу взять одну вещь, которую игра подобрала по моему месту на линии, или сказать «Позже». | [row-contracts](./row-contracts-2026-12.md) · Row 5 | v1 live, next part waits | not judged |
| **6** · $37 upgrade-shift | Когда прочитал первое предложение и думаю, что дальше · Было: мог не понять, что даёт апгрейд за $37 · Стало: могу увидеть апгрейд как рост проявленности и решить, брать ли его. | [row-contracts](./row-contracts-2026-12.md) · Row 6 | done | PASS 2026-12-20 05:10 MST · [verdict](./judge-verdicts.md#row-6) |
| **7** · Форум проекта and forum Phase B | Когда хочу написать в форум проекта · Было: мог увидеть пространство под старым названием и без работающего форума · Стало: могу открыть «Форум проекта» и оставить запись, которая остаётся после перезагрузки. | [row-contracts](./row-contracts-2026-12.md) · Row 7 | blocked | not judged |
| **8** · Shop opens in the Village | Когда хочу найти, что предлагают в игре · Было: мог увидеть предложения только вне игры, на отдельных страницах · Стало: могу зайти в магазин в Деревне и увидеть цену по лестнице Фибоначчи. | [row-contracts](./row-contracts-2026-12.md) · Row 8 | done | PASS 2026-12-20 02:35 MST · [verdict](./judge-verdicts.md#row-8) |
| **8b** · Order in the spaces | Когда ищу место в игре · Было: мог попасть в место, названное именем продукта (FMF), или в дверь без места · Стало: могу по названию понять, что это за место, и дойти до него по любой старой ссылке. | [row-contracts](./row-contracts-2026-12.md) · Row 8b | not started | not judged |
| **8c** · Five elements, five addresses | Когда хочу попасть в одно из пяти главных мест · Было: мог искать его по карте и меню · Стало: могу нажать символ стихии и прийти в своё место одним касанием. | [row-contracts](./row-contracts-2026-12.md) · Row 8c | not started | not judged |
| **8d** · Treasure at the waterfall | Когда прихожу к водопаду в Деревне · Было: мог увидеть только камень · Стало: могу увидеть сундук с сокровищем *(guess: урожай луны на этапе Celebrating)* в лучах солнца сквозь брызги. | [row-contracts](./row-contracts-2026-12.md) · Row 8d | not started | not judged |
| **8e** · Creating villages | Когда хочу создать свою деревню *(guess: игрок, коллектив или автор с магазином)* · Было: мог жить только в одной общей Деревне · Стало: могу создать свою из мест, карты, лунного циферблата и магазина существующей. | [row-contracts](./row-contracts-2026-12.md) · Row 8e | not started | not judged |
| **9** · Console visual design | Когда открываю консоль · Было: мог видеть набор кнопок без общего облика · Стало: могу найти нужную кнопку по виду консоли и узнать её как одно целое. | [row-contracts](./row-contracts-2026-12.md) · Row 9 | merged, waits on the judge | FAIL 2026-12-21 06:20 MST · [verdict](./judge-verdicts.md#row-9) (whole row; merged after, waits on the next pass) |
| **10** · Guided play script | Когда 5 января Саша садится играть · Было: мог открыть сайт и не знать, куда идти · Стало: могу пройти один лунный круг по сценарию и увидеть до/после каждого изменения. | [row-contracts](./row-contracts-2026-12.md) · Row 10 | not started | not judged |
| **11** · January prep, no sending | Когда приходит январь и пора звать людей на групповые сессии Экскалибура · Было: мог не иметь списка и текстов · Стало: могу открыть список приглашённых в LinkedIn и черновики писем волны 1. | [row-contracts](./row-contracts-2026-12.md) · Row 11 | not started | not judged |
| **12** · Polish layers | Когда все ряды 0–11 готовы · Было: мог играть и натыкаться на поломки · Стало: могу пройти сайт от старта до Деревни без поломок и тупиков. | [row-contracts](./row-contracts-2026-12.md) · Row 12 | not started | not judged |
| **13** · AI and Uniqueness waves | Когда пора искать людей волнами по двум линзам · Было: мог иметь карту волн без имён · Стало: могу открыть клетку карты и увидеть 5–7 реальных людей с их частью в одной фразе. | [row-contracts](./row-contracts-2026-12.md) · Row 13 | in progress | not judged |
| **14** · Homes for three design etalons | Когда делаю вывеску, процесс дизайна или лёгкий 3D-объект · Было: мог делать каждый раз заново, из памяти · Стало: могу открыть один эталон из роутера и делать по нему. | [row-contracts](./row-contracts-2026-12.md) · Row 14 | done | PASS 2026-12-19 22:05 MST · [verdict](./judge-verdicts.md#row-14) |
| **15** · Honest judge | Когда строитель говорит «готово» · Было: мог принять его слово, потому что он сам ставил «done» · Стало: могу прочитать короткий договор и вердикт отдельного судьи PASS или FAIL с причиной по каждому условию. | [row-contracts](./row-contracts-2026-12.md) · Row 15 | in progress | FAIL 2026-12-19 19:28 MST · [verdict](./judge-verdicts.md#row-15) (second FAIL, same reason; in the pile) |
| **16** · Inventory of the remaining docs | Когда ищу документ среди примерно 660 нераскатанных · Было: мог не знать, что он есть, где его дом и чем он дублируется · Стало: могу найти его в каталоге: что это, один дом, дубли, какому пространству и ряду служит. | [row-contracts](./row-contracts-2026-12.md) · Row 16 | done | PASS 2026-12-21 19:50 MST · [verdict](./judge-verdicts.md#row-16) |
| **17** · Theory of Everything to a milestone | Когда ищу, как в теории связаны её основные понятия · Было: мог найти понятия только россыпью по корпусу, без одного места и без пометки, чьи это слова · Стало: могу открыть один файл (веха v1): у каждого основного понятия определение, связи с другими и цитата-источник, а открытые вопросы стоят списком. | [row-contracts](./row-contracts-2026-12.md) · Row 17 | done | PASS 2026-12-19 17:40 MST · [verdict](./judge-verdicts.md#row-17) |
| **18** · Knowledge graph: 495 concepts | Когда ищу понятие в графе знаний · Было: мог найти его только в корпусе, а граф не знал 495 понятий из [inventory](../core/synthesis/inventory-2026-12.md) · Стало: могу открыть узел понятия в графе: одно понятие, один узел, ссылка на его единственный дом в корпусе и связи с ToE v1 и пачками документов. | [row-contracts](./row-contracts-2026-12.md) · Row 18 | in progress | FAIL 2026-12-19 22:58 MST · [verdict](./judge-verdicts.md#row-18) (second FAIL, same reason; in the pile) |
| **19** · Equilibrium clock | Когда игрок смотрит на часы в Деревне, на /equilibrium или в продукте · Было: мог увидеть три разные версии, плашки под словами, полоску в центре, подсвеченное будущее недели и оставшееся в году · Стало: могу видеть одни и те же часы, как на эскизе Саши, где во всех трёх циклах (год, луна, неделя) подсвечено прожитое. | [row-contracts](./row-contracts-2026-12.md) · Row 19 | in progress | FAIL 2026-12-20 18:10 MST · [verdict](./judge-verdicts.md#row-19) (third pass, same reasons) |
| **20** · Six cores as the roadmap frame | Когда Саша смотрит дорожную карту · Было: мог видеть 26+ строк без общей рамки · Стало: могу видеть у каждой строки одно из шести ядер Великого Великого Синтеза, и что ни одно ядро не пустое. | [row-contracts](./row-contracts-2026-12.md) · Row 20 | done | PASS 2026-12-19 20:50 MST · [verdict](./judge-verdicts.md#row-20) |
| **21** · Course packaging etalon | Когда автор или игрок проходит курс на платформе · Было: мог пройти курс без вступления и итога · Стало: могу получить Intro до курса и Outro после, оценить сдвиг 1–10 и описать своими словами, как он случился. | [course-packaging.md](../templates/course-packaging.md) (Contract line) | in progress | PASS 2026-12-19 19:28 MST · [verdict](./judge-verdicts.md#row-21) (etalon part only; Intro and Outro videos not judged) |
| **22** · Product card in three lines | Когда выбираю продукт или курс в магазине · Было: мог читать описание и не понять, для кого это и что изменится · Стало: могу за три короткие строки увидеть, для кого это, как оно устроено и какой сдвиг получу | *(guess)* the row text (For whom · How it works · The shift) and the Accept line the judge used | done | PASS 2026-12-20 18:10 MST · [verdict](./judge-verdicts.md#row-22) (third pass; phone from builder screenshots) |
| **23** · Shifts register (this file) | Когда я или судья хотим сверить сделанное с эталоном · Было: мог найти сдвиги только россыпью по строкам, модулям и курсам · Стало: могу открыть один реестр сдвигов и увидеть у каждого сдвига его формулу, строку, судью и вердикт. | the row text («Contract»), issue #844 | not started (this file) | not judged |
| **24** · Ultra fast learning in Настройка | Когда я или строитель модуля настраиваю моего ИИ · Было: мог настраивать его долго и заново на каждом шаге · Стало: могу получить настройку за несколько ответов и увидеть, что ИИ запомнил. | the row text («Contract») | not started | not judged |
| **25** · One launch sequence, players and ToE scientists | Когда игрок или учёный, работающий над Теорией Всего, впервые заходит в проект · Было: мог увидеть путь игрока и не видеть, где в нём учёный · Стало: могу пройти один и тот же стартовый путь и в конце выйти в своё: игрок на линию Уникальности, учёный в модули Теории Всего. | [row-contracts](./row-contracts-2026-12.md) · Row 25 | done | PASS 2026-12-20 10:45 MST · [verdict](./judge-verdicts.md#row-25) |
| **26** · Site logo in gold | Когда открываю сайт · Было: мог видеть логотип, не похожий на нарисованные от руки знаки проекта · Стало: могу узнать проект по золотому рисованному знаку в шапке, на вкладке и в превью ссылки | *(guess)* the row text (Sasha 2026-12-19 21:31 MST) and its Accept line | in progress | FAIL 2026-12-20 05:10 MST · [verdict](./judge-verdicts.md#row-26) (second FAIL, same reasons; in the pile) |
| **27** · J8 without a 1:1 with Sasha | Когда я думаю, вступать ли в круг · Было: мог только поверить сайту или просить час у основателя · Стало: могу сам увидеть, спросить и решить, готов ли я. | the row text («Contract») | done | PASS 2026-12-20 23:20 MST · [verdict](./judge-verdicts.md#row-27) |
| **28** | **Когда** подхожу к камню Экскалибура на сайте · **Было:** мог видеть нарисованный, сказочный камень · **Стало:** могу видеть один настоящий камень, в котором соединены камень-пирамида и неоновый камень, а меч, трещины и кнопка работают как раньше. | [Row 28](./row-contracts-2026-12.md#december-contracts) | — | — |
| **29** | **Когда** моя уникальность найдена *(guess: top talent saved)* и я прихожу в Деревню · **Было:** мог прочитать её только в профиле · **Стало:** могу найти место ритуала на карте Деревни, открыть водопад крупным планом, открыть сундук и прочитать своё одно предложение, кристалл. | [Row 29](./row-contracts-2026-12.md#december-contracts) | — | — |
| **30** | **Когда** я прошёл профиль и нажал «Я готов вытащить меч» · **Было:** мог только ответить на вопросы готовности · **Стало:** могу одной кнопкой собрать свои бизнес-артефакты (UBB), и Саша видит их рядом с моими ответами, сравнивает с другими фаундерами и выносит вердикт. | [Row 30](./row-contracts-2026-12.md#december-contracts) | — | — |
| **31** | Когда смотрю на Деревню утром или в золотой час · Было: мог различить только смену освещения · Стало: могу увидеть лиловую дымку в складках джунглей у водопада. | [Row 31](./row-contracts-2026-12.md#december-contracts) | — | — |
| **32** | Когда хочу узнать о сдвигах других игроков · Было: мог искать их по отдельности · Стало: могу открыть Зал славы в ратуше и увидеть сдвиги, которыми игроки согласились поделиться. | [Row 32](./row-contracts-2026-12.md#december-contracts) | — | — |
| **33** | Когда наш коллектив фаундеров собран · Было: мог искать партнёров в коворкинге · Стало: могу зайти в нашу комнату на пляже, увидеть участников, общий чат и проект. | [Row 33](./row-contracts-2026-12.md#december-contracts) | — | — |
| **34** | Когда задерживаюсь на карте или в локации · Было: мог видеть только неподвижную сцену · Стало: могу заметить движение воды, дымки и света или отключить его. | [Row 34](./row-contracts-2026-12.md#december-contracts) | — | — |
| **35** | Когда подхожу к сундуку впервые · Было: мог открыть его без подготовки · Стало: могу ответить на два вопроса и попасть на подготовку, на путь с ИИ или сразу к сокровищу. | [Row 35](./row-contracts-2026-12.md#december-contracts) | — | — |
| **36** | Когда человек впервые встречает Теорию Всего · Было: мог только читать длинную формальную запись · Стало: могу за минуту пролистать серию карточек и понять цепочку от точки до вещества, видя, где доказано, а где прочтение. | [Row 36](./row-contracts-2026-12.md#december-contracts) | — | — |

Rows 28–36 were added after the December 22 snapshot. Dashes indicate no snapshot data.

## 4. Register B: shifts that a row's deliverable carries

Itemized because rows claim them one by one. Wording from [uniqueness-line-2026-12.md](../core/synthesis/uniqueness-line-2026-12.md) §2, §5 and the core loop, word for word. «Claimed by» lists every row that uses the shift; «as T#» means the same line sits on the growth tree trunk (U1, U2, U6 and U7 match T1, T2, T4 and T5 word for word; checked by script).

### 4.1 The Uniqueness line: 28 nodes (row 2b)

| ID | Node | Shift (rule 11) | Claimed by | Verdict |
|---|---|---|---|---|
| **U1** | Дар назван *(Gift named; = T1)* | Когда не можешь сказать, в чём ты силён · Было: мог описывать себя списком качеств и не узнавать себя в нём · Стало: могу назвать свой дар одним предложением и узнать себя в нём; с него начинается всё остальное | 2b, 5 (as T1) | 2b not judged |
| **U2** | Дар узнан людьми *(Gift recognized; = T2)* | Когда получил описание себя (например, результат теста таланта) · Было: мог прочитать его и остаться в сомнении, правда ли это про меня · Стало: могу показать его людям, которые меня знают, и по их ответам понять, видят ли они во мне то же, а значит, можно ли на это опираться | 2b, 4b (Q1), 25, 5 (as T2) | 2b not judged · 4b PASS ([verdict](./judge-verdicts.md#row-4b), quoted in Q1) |
| **U3** | Камень назван *(What holds me named; ①.4)* | Когда дар назван, а к следующему шагу не идёшь, и появляется чувство «я не готов» · Было: мог ждать, пока почувствую себя готовым · Стало: могу назвать вслух, что именно держит меня (чувство неготовности, старый страх, одно убеждение), и сделать один маленький шаг вопреки ему (cards `X02`, `P10`) | 2b, 4b (Q3), 25 | 2b not judged · 4b PASS ([verdict](./judge-verdicts.md#row-4b), quoted in Q3) |
| **U4** | Старое правило заменено *(Old rule replaced; cleansing)* | Когда одни и те же реакции повторяются, хотя ты знаешь, что они не помогают · Было: мог объяснять их обстоятельствами · Стало: могу заметить правило, по которому я реагирую, назвать, откуда оно, поставить на его место другое на одну неделю и записать, что изменилось (cards `old-os`, `I01`, `I06`; `P05`: когда тень отпускает, виден простой обход) | 2b, 4b (Q6), 25 | 2b not judged · 4b PASS ([verdict](./judge-verdicts.md#row-4b), quoted in Q6) |
| **U5** | Бытие и действие вместе *(Being and doing held; harmonisation; = T6 in part)* | Когда дело растёт, а покоя и сил становится меньше · Было: мог тянуть либо дело, либо покой · Стало: могу вести небольшую практику в своём ритме и конкретные дела дня одновременно, начинать и заканчивать вовремя и видеть по неделям, что в этом держится (cards `I02`, `I05`, `X12`, `spectrum`) | 2b, 4b (Q8), 25, 5 (as T6 (in part)) | 2b not judged · 4b PASS ([verdict](./judge-verdicts.md#row-4b), quoted in Q8) |
| **U6** | Известно, ради чего *(Myth; = T4)* | Когда не знаешь, ради чего всё это · Было: мог объяснять себя через биографию · Стало: могу сказать одной фразой, что я зажигаю в мире, и сверять по ней свои решения | 2b, 4b (Q2), 25, 5 (as T4) | 2b not judged · 4b PASS ([verdict](./judge-verdicts.md#row-4b), quoted in Q2) |
| **U7** | Известно, для кого *(Tribe; = T5)* | Когда работа важна, а кому она нужнее всего, непонятно · Было: мог помогать всем подряд · Стало: могу назвать человека в его ситуации, которому мой дар нужнее всего, и искать его там (cards `ideal-client-01`–`09`: идеальный клиент на несколько ступеней позади, на своём пороге) | 2b, 4b (Q4), 25, 5 (as T5) | 2b not judged · 4b PASS ([verdict](./judge-verdicts.md#row-4b), quoted in Q4) |
| **U8** | Предложение одним дыханием *(First offer sentence; = ④.2, signal А «Моё»)* | Когда у тебя много идей и ни одного предложения · Было: мог предлагать «всё, что умею» · Стало: могу сказать одним дыханием, кому, какой сдвиг и в какой форме, и почувствовать «это моё» | 2b, 4b (Q5), 25 | 2b not judged · 4b PASS ([verdict](./judge-verdicts.md#row-4b), quoted in Q5) |
| **U9** | Узнали *(Recognized; = ④.3, signal Б)* | Когда предложение готово и сомневаешься, твоё ли оно · Было: мог доверять только своему ощущению · Стало: могу показать его знающим меня людям и увидеть, говорят ли они «да, это ты» | 2b, 4b (Q7), 25 | 2b not judged · 4b PASS ([verdict](./judge-verdicts.md#row-4b), quoted in Q7) |
| **U10** | Нужно *(Asked for; = ④.4 and T7, signal В)* | Когда предложение узнали, а просьб нет · Было: мог ждать, что придут сами · Стало: могу рассказать честную историю с одной просьбой одному человеку и получить первую просьбу о встрече или цене (cards `clients-warm`, `clients-laser`) | 2b, 5 (as T7) | 2b not judged |
| **U11** | Обмен *(Exchange; = ④.5, signal Г)* | Когда просят, а платить ещё никто не платил · Было: мог давать бесплатно или продавать «не своё» · Стало: могу получить первый реальный обмен (деньги или договорённость) за свой сдвиг от человека, которому он нужен | 2b | 2b not judged |
| **E1** | Три предложения *(`X01`)* | Когда идей много, и непонятно, с чего начать говорить о деле · Было: мог описывать себя и дело длинно · Стало: могу сказать три предложения подряд: кто я, какое у меня дело и за что мне заплатят | 2b | 2b not judged |
| **E2** | Неготовность названа *(`X02`)* | Когда перед тем как назвать своё предложение, появляется чувство «я не готов» · Было: мог принять его за ответ «пока рано» · Стало: могу заметить его, назвать и сказать предложение вслух, а потом увидеть своё дело яснее | 2b | 2b not judged |
| **E3** | Миф между ложью и убеждением *(`X03`)* | Когда непонятно, ради чего дело · Было: мог объяснять дело через биографию · Стало: могу назвать, во что верит скрытая во мне часть, и убеждение, ради жизни по которому я иду, и сверять дело по ним | 2b | 2b not judged |
| **E4** | Слоган, который возвращают своими словами *(`X04`)* | Когда рассказываешь о себе, и тебя понимают по-разному · Было: мог описывать метод · Стало: могу сказать «я помогаю [кому] в [каком переходе] сделать [какой сдвиг] с [каким способом]» и услышать от человека то же его словами | 2b | 2b not judged |
| **E5** | Клиент описан ясно *(`X05`, `X06`)* | Когда клиентов не видно · Было: мог ждать, кто придёт · Стало: могу описать клиента на несколько ступеней позади меня, там, где он застрял на пороге, и узнавать таких людей глазами | 2b | 2b not judged |
| **E6** | Тень первой *(`X08`, `X07`)* | Когда ждёшь, пока залечишься, прежде чем вести других · Было: мог откладывать · Стало: могу начинать каждую сессию с работы с тенью и вести следующего человека, не будучи «исцелённым до конца», опираясь на то, как быстро у меня проходит низкое состояние | 2b | 2b not judged |
| **E7** | Сдвиг, а не часы *(`X09`)* | Когда берёшь деньги за время · Было: мог продавать часы · Стало: могу назвать предложение сдвигом, который человек сможет показать, и цену за этот сдвиг | 2b | 2b not judged |
| **E8** | Excalibur вытащен *(the milestone; four signals)* | Когда предложение сказано, узнано, запрошено, но не обменено · Было: мог считать это просто хорошей идеей · Стало: могу увидеть все четыре сигнала подряд (Моё · Узнали · Нужно · Обмен), и Саша ответил «Да, готов» | 2b | 2b not judged |
| **B1** | Дело одной картиной *(vision integrated; `D03`, `D05`)* | Когда у дела много частей, и они не складываются · Было: мог держать части в голове и путаться · Стало: могу увидеть дело одной картиной с уникальностью в центре и отдать детали ИИ-обвязке, не держа их в голове | 2b | 2b not judged |
| **B2** | Антенна *(`clients-real-estate`, `clients-antenna`)* | Когда тебя находят в разных местах, и везде по-разному · Было: мог писать о себе каждый раз заново · Стало: могу записать своё дело точно на каждой своей странице один раз, чтобы мои люди узнавали себя | 2b | 2b not judged |
| **B3** | Лазер *(`clients-laser`, `clients-warm`, `clients-sequence`)* | Когда клиентов нет, и ты ждёшь · Было: мог ждать, что придут сами · Стало: могу найти онлайн-профили людей, похожих на моих идеальных клиентов, написать одному и просто поговорить | 2b | 2b not judged |
| **B4** | Реальность и запись *(`P08`, the container's third beat)* | Когда сделал шаг, а что произошло, не записано · Было: мог действовать и забывать · Стало: могу записывать каждый контакт с рынком и проверять на нём новые идеи в тот же день, ведя сегодняшних клиентов | 2b | 2b not judged |
| **B5** | Продукт в руках *(`D02`, `X10`, `X11`; = playbook PMF)* | Когда знание есть, а продукта нет · Было: мог давать содержание · Стало: могу дать продукту имя, страницу, цену, длительность и метод и передать его человеку | 2b | 2b not judged |
| **B6** | Первая покупка *(guarantee, [brief §0.4](../04-products/product_brief.md))* | Когда продукт есть, и никто за него не платил · Было: мог предлагать его знакомым и не доводить до конца · Стало: могу провести пять личных сессий с людьми, которым он нужен, и увидеть, купил ли кто-то (деньги, обмен, благодарность деньгами или подарок с реальной ценностью; «спасибо» словами не считается) | 2b | 2b not judged |
| **B7** | Проверено на тех, кто получил *(playbook TEST: «People who got it say yes to more»)* | Когда продукт есть, и неясно, работает ли он у других · Было: мог верить своему ощущению · Стало: могу подарить или продать его нескольким людям и по их словам увидеть, просят ли они большего | 2b | 2b not judged |
| **B8** | Первый платящий клиент *(playbook LAUNCH: «I have my first paying client»)* | Когда продукт проверен, а постоянного потока нет · Было: мог пробовать всё сразу · Стало: могу выбрать один способ, довести его до конца и увидеть, платит ли первый клиент | 2b | 2b not judged |
| **B9** | Рост без нажима *(playbook SCALE: «My income is organically growing without me pushing»)* | Когда первые клиенты есть, а рост держится на моих усилиях · Было: мог подталкивать каждый шаг вручную · Стало: могу видеть по месяцам, растёт ли поток, и что в нём идёт без моего нажима *(guess)* | 2b | 2b not judged |

### 4.2 The $37 upgrade-shift (row 2b §4.3, row 6)

| ID | Node | Shift (rule 11) | Claimed by | Verdict |
|---|---|---|---|---|
| **$37** | Upgrade as growth of visibility | Когда дар назван, и ты видишь, что в том, как ты говоришь о себе и показываешься, его пока не видно · Было: мог знать своё предложение умом и говорить о себе общими словами · Стало: могу найти, где мой дар уже виден в моей работе, прожить его в теле в короткой практике и сказать о себе на один шаг точнее | 2b, 6 | 2b not judged · 6 PASS 2026-12-20 05:10 MST ([verdict](./judge-verdicts.md#row-6)) |

### 4.3 Three worked levels (row 2a)

| ID | Level | Shift (rule 11) | Claimed by | Verdict |
|---|---|---|---|---|
| **L3.1** | Level «Показать описание себя одному человеку» (T2 / U2) | Когда получил описание себя (например, результат теста таланта). · Было: мог мог прочитать его и остаться в сомнении, правда ли это про меня · Стало: могу могу показать его людям, которые меня знают, и по их ответам понять, видят ли они во мне то же, а значит, можно ли на это опираться | 2a | not judged |
| **L3.2** | Level «Свой ритм» (T6) | Когда узнал о себе важное, а через неделю всё по-старому. · Было: мог мог вдохновиться и вернуться к прежнему · Стало: могу могу вести небольшую практику в своём ритме (день, луна, тело) и видеть по неделям, что в ней меняется | 2a | not judged |
| **L3.3** | Level «Вытащить меч» (Excalibur) | Когда у тебя есть своё предложение, и ты не знаешь, готово ли оно выйти к людям. · Было: мог мог шлифовать его и ждать уверенности · Стало: могу могу собрать пять фраз о себе и четыре следа из жизни и услышать от Саши, готов ли я, а по его ответу понять, какой сигнал ещё слабый | 2a | not judged |

### 4.4 The eight quests (row 4b)

The quests add no wording; each quotes a node of 4.1. The row 4b verdict checked this («2 · Shifts: PASS, quoted from the line», [verdict](./judge-verdicts.md#row-4b)).

| Quest | Node | Quest | Node |
|---|---|---|---|
| Q1 | U2 | Q5 | U8 |
| Q2 | U6 | Q6 | U4 |
| Q3 | U3 | Q7 | U9 |
| Q4 | U7 | Q8 | U5 |

## 5. Register C: families indexed, not copied

Every entry of a family has its rule 11 line in the source table; the check column is what a reader runs to confirm that.

| Family | Source | Count | Claimed by | Verdict | Check |
|---|---|---|---|---|---|
| Growth tree trunk and branches | [growth-tree-draft-2026-12.md](../core/synthesis/growth-tree-draft-2026-12.md) §2.1, §2.2 | 9 + 31 = 40 | D10 ([card](../tasks/D10.md)); read by rows 2b, 2c, 4b, 5 | not judged | 9 rows `T1`–`T9` and 31 rows `①.1`–`⑨.n`, each with Когда, Было, Стало |
| Technology buttons | [technology-buttons-2026-12.md](../core/synthesis/technology-buttons-2026-12.md) | 214 | row 2c (Requires, Price); the shift lines: issues #725, #734 | 2c PASS ([verdict](./judge-verdicts.md#row-2c): «the row adds no new shift»); the 214 shift lines themselves not judged | 214 table rows contain Когда, Было and Стало |
| Card shift lines | `src/lib/cardLines.ts`, locales EN / RU / ES | 18 cards | row 22 | PASS 2026-12-20 18:10 MST ([verdict](./judge-verdicts.md#row-22)) | the verdict lists the cards; the live cards are the source |
| Next-thing nodes and items | `src/data/nextThingNodes.ts`, `src/data/nextThingCatalog.ts` | 11 nodes, 17 items | row 5 | not judged | node lines are the tree's lines verbatim; an item without its own `shift` takes its node's |
| Template shifts («Shift carried») | `docs/templates/*.md` | 49 of 64 files | rows 14 and 21 add theirs; no row owns the rest | row 14 PASS ([verdict](./judge-verdicts.md#row-14)); the rest not judged | `grep -l "Shift carried" docs/templates/*.md` |
| Course shifts | `src/data/courses/` (5 files) | **0** | row 21 | etalon PASS ([verdict](./judge-verdicts.md#row-21)); no course packaged | each course data file needs a signed rule 11 line; none has one |
| Module shifts | `src/data/modules.ts`, `docs/modules/registry/` | **0** (no field) | none | n/a | see §6 |

## 6. What the listing found (for the judge and for Sasha; nothing here is fixed by this file)

1. **Four rows are «done» with no verdict:** 0, 2a, 2b, 3 (all marked done on 2026-12-19 before Sasha asked for the judge at 15:33 CST that day). Row 2b alone holds 29 shifts of §4 and 8 quests lean on it, so a row-2b verdict would calibrate the most.
2. **Ten rows have no contract in [row-contracts-2026-12.md](./row-contracts-2026-12.md):** 0, 2a, 2b, 3, 21, 22, 23, 24, 26, 27. Rows 21, 23, 24, 27 carry one elsewhere (course-packaging, the row text). Rows 0, 2a, 2b, 3, 22, 26 have none; §3 carries a *(guess)* line for each so that no row is without a shift, and Sasha or the row's author should replace them. The judge's own rule says the same: no contract, no PASS.
3. **Row 1 is judged on a narrower line than its contract:** the verdict reads «Когда запускаю QA · Было: мог видеть 11 старых красных тестов · Стало: могу видеть их зелёными»; the contract in row-contracts also lists the stale-PR triage. The verdict says the stale PRs stay open by design.
4. **Latest verdict is FAIL on five rows:** 9, 15, 18, 19, 26 (rows 15, 18, 26 are in the pile after a second FAIL; row 9 merged after its FAIL and waits on the next pass).
5. **Courses carry no shift:** five platform courses, zero rule 11 lines. Row 21 is where one per course arrives (its Intro and Outro). Until then the course part of the row's wish («course shifts of row 21») is empty by fact.
6. **Modules carry no shift:** the registry's 206 modules hold requires and price, not a shift. Their shift lives on the technology row they come from (home 7). A module with no technology row has none.
7. **Two homes can disagree:** technology rows, tree nodes and card lines say the same shift three times. The register checks the four tree lines that equal Uniqueness line nodes (equal today); it does not yet compare the technology and card lines.

## 7. How a judge or a check reads it

1. Open the item's row in §3. Read the shift; confirm it matches the contract the judge reads (row-contracts, or the row text).
2. If the row carries single shifts (§4), confirm each is in the register and in its source. A shift in the deliverable and not here: a finding.
3. Read the verdict column. «Not judged» on a row marked done: a finding (§6.1).
4. After the verdict, the loop writes the new latest verdict and link into the row's cell (rule 5, §2).

**Read-only checks anyone can run on main:**

- Every entry has three parts: each line of §3, §4.1, §4.2, §4.3 contains `Когда`, `Было` and `Стало`.
- Every verdict link resolves: `judge-verdicts.md#row-…` anchors exist for 2c, 4b, 6, 8, 9, 14, 15, 16, 17, 18, 19, 20, 21, 22, 25, 26, 27 and `row-1-also`.
- Counts: 28 nodes in [uniqueness-line-2026-12.md](../core/synthesis/uniqueness-line-2026-12.md) §2 and §5; 214 rows in the technology table; 9 + 31 in the growth tree.

## 8. Open for Sasha

1. **The home.** One file in `docs/02-strategy/` as proposed in §2, or another place. *(guess: this one)*
2. **The rule-11 lines for rows 0, 2a, 2b, 3, 22, 26** in §3 are Evolver's *(guess)*; replace or confirm.
3. **The verdict column** to be written by the loop that runs the judge (a one-line addition to [autopilot-button.md](../templates/autopilot-button.md) §1.2 and [honest-judge.md](../templates/honest-judge.md)); not done here, it changes two etalons.
4. **Rows 0, 2a, 2b, 3** to be judged after the fact, or left as «done before the judge», noted in the register.

## 9. How this file meets row 23

| Accept | Where |
|---|---|
| One register file named in the router | this file; row in the hand-kept table of [template-router.md](../templates/template-router.md) |
| Every shift of the December rows listed with its row and verdict link (or «not judged») | §3 (44 rows), §4 (shifts a row's deliverable carries), §5 (families) |
| No shift without a rule 11 line | §3, §4: every entry has all three parts (check in §7); §5 families point to tables checked by script |
| Judge PASS | by the judge loop, not by the builder |
