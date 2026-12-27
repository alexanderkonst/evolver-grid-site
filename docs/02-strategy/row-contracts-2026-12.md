# Row contracts: December sequence (2026-12)

`Template: autopilot-button §1.2 (honest judge) + shift-offer §1b (rule 11) · Version: v0.4 · Roadmap row 15 (a), issue #766`

One line per row of the «December sequence» table in [roadmap.md](./roadmap.md), in rule 11 form (**Когда · Было: мог · Стало: могу**), plus the acceptance checks the judge reads. The table cells are not edited; this file sits beside them. The judge ([autopilot-button.md §1.2](../templates/autopilot-button.md)) checks the contract and the six Bar conditions before any row becomes «done». Whoever builds a row never judges it.

- **Source of every row:** the row's own text in the roadmap and its «Step N in detail» block. Contracts below compress that text; they add no new scope. Where the contract's wording is Evolver's reading and no source says it, it is marked *(guess)*.
- **Bar 6 (live walk)** applies to everything a person sees. For rows that are docs only, the judge writes «6: not applicable, docs only» and checks the files.
- **Hold list** ([autopilot-button.md §2](../templates/autopilot-button.md)) holds for every row: nothing sent, no Stripe, no private data copied here.

---

## Coverage index (row 15, issue #968)

Use the table for the contract and initial checks. The detailed sections below retain all additional checks, dependencies and holds. Rows 0, 2a, 2b and 3 use the shifts in [Register A](./shifts-register-2026-12.md). Source links point to the exact December roadmap rows at the time of this pass.

| Row | Contract | Acceptance checks | Source |
|---|---|---|---|
| 0 | Когда я хочу, чтобы дорожная карта двигалась сама · Было: мог двигать её только руками, шаг за шагом · Стало: могу нажать одну кнопку и увидеть, что следующий шаг сделан, статус записан, а критичное собрано в одну кучу | 1. Trace one pass from the selected step to its status entry.<br>2. Match critical findings to the pile and verify the requested progress report. | [Row 0](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L262) |
| 1 | Когда на пути к игре стоят старые открытые PR и красные проверки · Было: мог вливать работу только через чужие конфликты и красные тесты · Стало: могу вливать работу, и каждая красная проверка либо чинится, либо названа. | 1. Account for all nine stale PRs and preserve both held PRs.<br>2. Check three QA shards and the disposition of each failure. | [Row 1](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L263) |
| 2a | Когда проектируешь шаг игры · Было: мог сделать экран с контентом и кнопкой «дальше» · Стало: могу построить шаг как порог (дверь, переход, возвращение), после которого игрок называет, что теперь может | 1. Find an initiation and action chain in each episode.<br>2. Locate day, week, moon and year loops in the core loop document. | [Row 2a](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L264) |
| 2b | Когда я смотрю на свой рост · Было: мог видеть дерево всего и не видеть своего пути · Стало: могу увидеть одну линию сдвигов, от «дар назван» до первого продукта, и своё место на ней | 1. Trace the Uniqueness line through the Excalibur gate.<br>2. Locate the visibility upgrade and shifts during and after the session. | [Row 2b](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L265) |
| 2c | Когда выбираю кнопку или модуль · Было: мог видеть, что это, но не видел цены и того, что нужно сделать раньше · Стало: могу видеть цену по лестнице Фибоначчи и что нужно пройти до неё. | 1. Check requirements and prices on all 214 rows.<br>2. Compare the generated chain map to the registry. | [Row 2c](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L266) |
| 3 | Когда спрашиваю, на чём игра стоит экономически · Было: мог называть цифры из разных старых файлов · Стало: могу открыть одну модель v0.1, где три десятых части названы по именам и цифры совпадают везде | 1. Locate the Dec 15 answers in model v0.1.<br>2. Reconcile Gift to the game, Collective share and Licence share at 10% each across documents. | [Row 3](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L267) |
| 4 | Когда прихожу в игру на первый лунный круг · Было: мог открывать страницы и выбирать из меню · Стало: могу получить зов на луну, взять один вызов на линии Уникальности, увидеть свой сдвиг на линии и дойти до закрытого зала Экскалибура. | 1. Walk the sword, initiation and moon call.<br>2. Follow the Uniqueness line to the closed hall.<br>3. Find the daily 15-minute practice. | [Row 4](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L268) |
| 4b | Когда открываю доску квестов · Было: мог видеть набор задач без пути · Стало: могу пройти один лунный круг по квестам, где каждый квест это один шаг на линии Уникальности со своим сдвигом. | 1. Count eight quests in the path draft.<br>2. Check each for a rule 11 shift. | [Row 4b](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L269) |
| 5 | Когда открываю доску квестов и не знаю, с чего начать · Было: мог выбирать из всего · Стало: могу взять одну вещь, которую игра подобрала по моему месту на линии, или сказать «Позже». | 1. Sign in and find one next action on the Quest Board.<br>2. Trace the selection to the rule and the Uniqueness line. | [Row 5](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L270) |
| 6 | Когда прочитал первое предложение и думаю, что дальше · Было: мог не понять, что даёт апгрейд за $37 · Стало: могу увидеть апгрейд как рост проявленности и решить, брать ли его. | 1. Open the revised upgrade presentation.<br>2. Verify the live $37 price and the visibility claim. | [Row 6](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L271) |
| 7 | Когда хочу написать в форум проекта · Было: мог увидеть пространство под старым названием и без работающего форума · Стало: могу открыть «Форум проекта» и оставить запись, которая остаётся после перезагрузки. | 1. Find «Форум проекта» at level 1.<br>2. Reload a test post and verify it persists. | [Row 7](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L272) |
| 8 | Когда хочу найти, что предлагают в игре · Было: мог увидеть предложения только вне игры, на отдельных страницах · Стало: могу зайти в магазин в Деревне и увидеть цену по лестнице Фибоначчи. | 1. Open the shop in one tap from the Village.<br>2. Compare the price dropdown with its spec. | [Row 8](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L273) |
| 8b | Когда ищу место в игре · Было: мог попасть в место, названное именем продукта (FMF), или в дверь без места · Стало: могу по названию понять, что это за место, и дойти до него по любой старой ссылке. | 1. Compare the bilingual inventory with the before/after list.<br>2. Check names against the naming rule.<br>3. Follow old routes and verify redirects preserve meaning. | [Row 8b](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L274) |
| 8c | Когда хочу попасть в одно из пяти главных мест · Было: мог искать его по карте и меню · Стало: могу нажать символ стихии и прийти в своё место одним касанием. | 1. Count five defined places and short routes.<br>2. Tap each symbol and confirm its destination. | [Row 8c](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L275) |
| 8d | Когда прихожу к водопаду в Деревне · Было: мог увидеть только камень · Стало: могу увидеть сундук с сокровищем *(Sasha, 2026-12-22 15:00 MST, row 29: одно предложение уникальности человека, кристалл; the earlier guess «урожай луны на этапе Celebrating» is dropped)* в лучах солнца сквозь брызги. | 1. Find the proposed location and contents in the pile.<br>2. Compare the scene with the photos.<br>3. Check gold backlight through spray and a shaded gorge. | [Row 8d](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L276) |
| 8e | Когда хочу создать свою деревню *(guess: игрок, коллектив или автор с магазином)* · Было: мог жить только в одной общей Деревне · Стало: могу создать свою из мест, карты, лунного циферблата и магазина существующей. | 1. Find the creator and creation process in the village definition.<br>2. Verify the recommendation is in the pile.<br>3. Check that the definition, 8b and 8c precede the build. | [Row 8e](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L277) |
| 9 | Когда открываю консоль · Было: мог видеть набор кнопок без общего облика · Стало: могу найти нужную кнопку по виду консоли и узнать её как одно целое. | 1. Trace synthesis through design to implementation.<br>2. Walk each built slice on phone and desktop. | [Row 9](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L278) |
| 10 | Когда 5 января Саша садится играть · Было: мог открыть сайт и не знать, куда идти · Стало: могу пройти один лунный круг по сценарию и увидеть до/после каждого изменения. | 1. Check every step for a tap, expected result and live link.<br>2. Match rows 4–8 to before/after screens.<br>3. Replay the full moon as a new player on both devices. | [Row 10](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L279) |
| 11 | Когда приходит январь и пора звать людей на групповые сессии Экскалибура · Было: мог не иметь списка и текстов · Стало: могу открыть список приглашённых в LinkedIn и черновики писем волны 1. | 1. Verify the invite list stays in the private ledger.<br>2. Check Wave 1 texts remain drafts awaiting approval.<br>3. Verify no sends or LinkedIn actions. | [Row 11](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L280) |
| 12 | Когда все ряды 0–11 готовы · Было: мог играть и натыкаться на поломки · Стало: могу пройти сайт от старта до Деревни без поломок и тупиков. | 1. Walk the guest and player routes.<br>2. Match findings to fixes and published retests.<br>3. Check the layer report against the stop rule. | [Row 12](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L281) |
| 13 | Когда пора искать людей волнами по двум линзам · Было: мог иметь карту волн без имён · Стало: могу открыть клетку карты и увидеть 5–7 реальных людей с их частью в одной фразе. | 1. Count 5–7 public entries per cell of both lenses.<br>2. Check each role and confirm letters remain unsent drafts. | [Row 13](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L282) |
| 14 | Когда делаю вывеску, процесс дизайна или лёгкий 3D-объект · Было: мог делать каждый раз заново, из памяти · Стало: могу открыть один эталон из роутера и делать по нему. | 1. Locate all three templates in the router.<br>2. Resolve both Door Sign references and compare quotations with the originals. | [Row 14](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L283) |
| 15 | Когда строитель говорит «готово» · Было: мог принять его слово, потому что он сам ставил «done» · Стало: могу прочитать короткий договор и вердикт отдельного судьи PASS или FAIL с причиной по каждому условию. | 1. Check each roadmap ID against this table.<br>2. Locate the independent judge rule and a recorded verdict. | [Row 15](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L284) |
| 16 | Когда ищу документ среди примерно 660 нераскатанных · Было: мог не знать, что он есть, где его дом и чем он дублируется · Стало: могу найти его в каталоге: что это, один дом, дубли, какому пространству и ряду служит. | 1. Check inventory batches of about 50 files.<br>2. Trace the spaces inventory to row 8b. | [Row 16](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L285) |
| 17 | Когда ищу, как в теории связаны её основные понятия · Было: мог найти понятия только россыпью по корпусу, без одного места и без пометки, чьи это слова · Стало: могу открыть один файл (веха v1): у каждого основного понятия определение, связи с другими и цитата-источник, а открытые вопросы стоят списком. | 1. Trace glossary entries to sources.<br>2. Verify open questions and draft attribution. | [Row 17](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L286) |
| 18 | Когда ищу понятие в графе знаний · Было: мог найти его только в корпусе, а граф не знал 495 понятий из [inventory](../core/synthesis/inventory-2026-12.md) · Стало: могу открыть узел понятия в графе: одно понятие, один узел, ссылка на его единственный дом в корпусе и связи с ToE v1 и пачками документов. | 1. Count 495 nodes and follow their home links.<br>2. Run the graph link check. | [Row 18](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L287) |
| 19 | Когда игрок смотрит на часы в Деревне, на /equilibrium или в продукте · Было: мог увидеть три разные версии, плашки под словами, полоску в центре, подсвеченное будущее недели и оставшееся в году · Стало: могу видеть одни и те же часы, как на эскизе Саши, где во всех трёх циклах (год, луна, неделя) подсвечено прожитое. | 1. Compare every placement against L-1 through L-18.<br>2. Walk at 390 and 1280 px.<br>3. Check the parity test for regressions. | [Row 19](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L288) |
| 20 | Когда Саша смотрит дорожную карту · Было: мог видеть 26+ строк без общей рамки · Стало: могу видеть у каждой строки одно из шести ядер Великого Великого Синтеза, и что ни одно ядро не пустое. | 1. Count one core tag per row.<br>2. Verify coverage of all six cores and proposals 23–25. | [Row 20](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L289) |
| 21 | Когда автор или игрок проходит курс · Было: мог пройти курс без вступления и без итога, не зная его цели и своего сдвига · Стало: могу получить Intro до курса и Outro после, оценить свой сдвиг от 1 до 10 и описать его своими словами, а сдвиг встаёт на дерево навыков. | 1. Check the Intro goal and shift against the Outro.<br>2. Submit a 1–10 rating and comments.<br>3. Verify both persist for the test player. | [Row 21](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L290) |
| 22 | Когда выбираю продукт в магазине или курс · Было: мог видеть название и цену, но не понимал, для кого это, как это устроено и что изменится · Стало: могу прочитать на карточке три короткие строки: для кого, как это устроено и какой сдвиг. | 1. Compare shop and course cards against both etalons.<br>2. Check rule 11 wording and the three-line limit. | [Row 22](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L291) |
| 23 | Когда я или судья хотим сверить сделанное с эталоном · Было: мог найти сдвиги только россыпью по строкам, модулям и курсам · Стало: могу открыть один реестр сдвигов и увидеть у каждого сдвига его формулу, строку, судью и вердикт. | 1. Match register entries to December IDs and verdicts.<br>2. Check each shift for all three rule 11 parts. | [Row 23](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L292) |
| 24 | Когда я или строитель модуля настраиваю моего ИИ · Было: мог настраивать его долго и заново на каждом шаге · Стало: могу получить настройку за несколько ответов и увидеть, что ИИ запомнил. | 1. Locate the definition for both audiences.<br>2. Check the smallest proposed slice for its shift. | [Row 24](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L293) |
| 25 | Когда игрок или учёный, работающий над Теорией Всего, впервые заходит в проект · Было: мог увидеть путь игрока и не видеть, где в нём учёный · Стало: могу пройти один и тот же стартовый путь и в конце выйти в своё: игрок на линию Уникальности, учёный в модули Теории Всего. | 1. Follow the player path link to the launch sequence.<br>2. Verify draft attribution and no Wave 1 sends. | [Row 25](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L294) |
| 26 | Когда открываю сайт или вижу ссылку на него · Было: мог видеть геометрический медальон и мутный значок на вкладке · Стало: могу узнать проект по нашему рисованному знаку в золоте: в шапке, на вкладке, на иконке приложения и в превью ссылки. | 1. Compare the live gold mark with the hand drawing.<br>2. Check favicon, app icon and share image.<br>3. Inspect transparency and legibility at 16 px. | [Row 26](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L295) |
| 27 | Когда я думаю, вступать ли в круг · Было: мог только поверить сайту или просить час у основателя · Стало: могу сам увидеть, спросить и решить, готов ли я. | 1. Check J8 for personal calendar links.<br>2. Complete step 8 without a meeting. | [Row 27](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L296) |
| 28 | Когда подхожу к камню Экскалибура на сайте · Было: мог видеть нарисованный, сказочный камень · Стало: могу видеть один настоящий камень, в котором соединены камень-пирамида и неоновый камень, а меч, трещины и кнопка работают как раньше. | 1. Compare the stone with the pyramid photo and neon reference on both devices.<br>2. Verify sword, three cracks and button remain usable. | [Row 28](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L297) |
| 29 | Когда моя уникальность найдена *(guess: top talent saved)* и я прихожу в Деревню · Было: мог прочитать её только в профиле · Стало: могу найти место ритуала на карте Деревни, открыть водопад крупным планом, открыть сундук и прочитать своё одно предложение, кристалл. | 1. Locate the waterfall in every light.<br>2. Open the close-up and check the gold-lit chest.<br>3. Compare its sentence with the test player’s Uniqueness. | [Row 29](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L298) |
| 30 | Когда я прошёл профиль и нажал «Я готов вытащить меч» · Было: мог только ответить на вопросы готовности · Стало: могу одной кнопкой собрать свои бизнес-артефакты (UBB), и Саша видит их рядом с моими ответами, сравнивает с другими фаундерами и выносит вердикт. | 1. Compare button visibility before and after profile completion.<br>2. Verify saved artifacts beside answers in email and admin.<br>3. Compare two founders and verify only Sasha gives the verdict. | [Row 30](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L299) |
| 31 | Когда я смотрю на Деревню утром или на закате · Было: мог видеть долину за деревней ясной и пустой · Стало: могу видеть лавандовую дымку низко в складках джунглей, гуще к ущелью водопада, и она не мешает ни одному месту на карте. | 1. Compare morning, golden, day and lunar haze levels.<br>2. Diff pixels outside the mask.<br>3. Test labels and pin taps on both devices. | [Row 31](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L300) |
| 32 | Когда я хочу увидеть, кого Деревня чтит, и кто здесь уже сдвинулся · Было: мог видеть на карте только торговые и рабочие места · Стало: могу найти на холме за главным комплексом Ратушу, открыть её и войти в главный зал, Зал славы. | 1. Find Town Hall on every Village map.<br>2. Open its pin and enter the Hall of Fame.<br>3. Check RU, EN and ES on both devices. | [Row 32](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L301) |
| 33 | Когда мой коллектив фаундеров сложился · Было: мог искать партнёров в Коворкинге, но у собравшегося коллектива не было своего дома · Стало: могу найти на отдельном пляже слева от деревни треугольную бамбуковую палапу, открыть комнату своего коллектива и увидеть участников, общий чат и то, что мы строим. | 1. Find the triangular palapa on the beach.<br>2. Open the collective room from its pin.<br>3. Verify co-working remains available for discovery. | [Row 33](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L302) |
| 34 | Когда я смотрю на карту и места игры · Было: мог видеть их застывшей картинкой · Стало: могу видеть тихое живое движение: прибой и брызги на скалах, плывущую дымку, падающий водопад с меняющимся золотым светом, мерцание огней пальм ночью, растущий свет сундука при открытии, и это не меняет дизайн. | 1. Observe each listed motion on phone and desktop.<br>2. Enable reduced motion and verify all motion stops.<br>3. Compare the still frame to the original. | [Row 34](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L303) |
| 35 | Когда я подхожу ко входному порталу перед сундуком · Было: мог получить красиво обставленный сундук, который оборачивался пшиком, если я не знал себя или ИИ не знал меня · Стало: могу ответить двумя касаниями, как я живу с ИИ и как я знаю себя, и получить дверь по моему состоянию: подготовку, тест Зоны Гения с путём ИИ, или открытый сундук. | 1. Save both seven-choice answers.<br>2. Test all three routes and chest access.<br>3. Check Quality of Life follows the base course and the chest returns after one moon. | [Row 35](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L304) |
| 36 | Когда человек впервые встречает Теорию Всего · Было: мог только читать длинную формальную запись · Стало: могу за минуту пролистать серию карточек и понять цепочку от точки до вещества, видя, где доказано, а где прочтение. | 1. Count cards for 154–167 and L0–L10.<br>2. Compare proof, interpretation and open claims with the record.<br>3. Inspect grayscale EN and RU cards in the Book on both devices. | [Row 36](https://github.com/alexanderkonst/evolver-grid-site/blob/e837e94b43d87a67a850085b457ed6850359657f/docs/02-strategy/roadmap.md#L305) |

---

## Row 1 · Unblock: stale PRs and the old QA failures
**Когда** на пути к игре стоят старые открытые PR и красные проверки · **Было:** мог вливать работу только через чужие конфликты и красные тесты · **Стало:** могу вливать работу, и каждая красная проверка либо чинится, либо названа.

**Acceptance checks**
- Every PR in the list (#711, #710, #713, #671, #669, #650, #636, #572, #672) is merged, or closed with one line why, or held with the reason written on it.
- Core-flow PRs #637 and #642 are untouched (held for Sasha's walk).
- QA runs in three shards; every red test is either fixed or listed as a known failure with its issue.
- #748 (title screen / Load Game, Jules) and #749 (page transitions, Codex) each have a PR, or went to @claude after 2026-12-20 05:50 MST.
- Docs-only row for the PR triage; Bar 6 not applicable except for the fixes in #748 and #749, which are walked live.

## Row 2c · Requirements and Fibonacci prices on all buttons and modules
**Когда** выбираю кнопку или модуль · **Было:** мог видеть, что это, но не видел цены и того, что нужно сделать раньше · **Стало:** могу видеть цену по лестнице Фибоначчи и что нужно пройти до неё.

**Acceptance checks**
- `Requires` and `Price` columns on all 214 technology rows; `requires` and `price` on all 206 registry modules.
- The chain map `docs/core/synthesis/button-chains-2026-12.md` is generated from the registry, not typed by hand.
- Rules and live prices in `docs/modules/prices-2026-12.md`; price dropdown spec in `docs/specs/shop/editor.md` §10.
- Every price is marked as Evolver's proposal until Sasha confirms (his check stays outside the judge).
- Judge PASS recorded; the row is «merged» today and waits on the judge (docs and registry deliverable, Bar 6 not applicable).

## Row 4 · Playable loop, build (4.1–4.5 and the 15-minute practice)
**Когда** прихожу в игру на первый лунный круг · **Было:** мог открывать страницы и выбирать из меню · **Стало:** могу получить зов на луну, взять один вызов на линии Уникальности, увидеть свой сдвиг на линии и дойти до закрытого зала Экскалибура.

**Acceptance checks** (one per mechanic, from «Step 4 in detail»)
- **4.1 Sword in the stone:** a test player logs signals A–D and sees three cracks, then the open stone and the booking; Sasha gets one notification on D. The readiness rite on a phone: five DNA phrases, two signals prefilled, one email to Sasha word for word, «Ожидайте ответа…» on screen; «Да, готов» opens the stone and the Built | PMF container; a second press in the same moon sends «обновил ответы» only.
- **4.2 Every level an initiation:** myth and mission each run Вход → Порог → Возвращение, and the «Теперь я могу…» sentence appears on the Uniqueness line.
- **4.3 The moon call:** with the clock moved through the 8 phases, the test player answers the beats of Intending, Planning (Беру · Позже · Не моё) and Celebrating (the sentence lands on the line); beats 3–7 are optional and never nag.
- **4.4 The Uniqueness line:** a player with reveal, myth and mission done sees those three lit, stands at «first offer» and reads its «Стало: могу…»; no XP, no comparison.
- **4.5 One closed hall:** a new player sees the closed Excalibur hall on day one; after signal D the door opens onto the booking.
- One 15-minute practice a day from the library buttons in Equilibrium opens from the game.
- Bar 3 (hidden initiation, unnamed) is checked on every screen above; the word «initiation» never appears in player-facing copy. Migrations (PR #756) wait for Sasha's «ok» (pile).

## Row 4b · Player path v1 and quests
**Когда** открываю доску квестов · **Было:** мог видеть набор задач без пути · **Стало:** могу пройти один лунный круг по квестам, где каждый квест это один шаг на линии Уникальности со своим сдвигом.

**Acceptance checks**
- `docs/02-strategy/player-path-v1-quests-2026-12.md` exists and is merged (PR #757).
- Every quest carries its shift in rule 11 (quoted from the Uniqueness line, not rewritten) and the hidden initiation, unnamed.
- The file is marked an Evolver draft; Sasha writes the final path himself after 2027-01-05.
- Docs only; Bar 6 not applicable.

## Row 5 · AI one-next-thing card (next part)
**Когда** открываю доску квестов и не знаю, с чего начать · **Было:** мог выбирать из всего · **Стало:** могу взять одну вещь, которую игра подобрала по моему месту на линии, или сказать «Позже».

**Acceptance checks**
- v1 live for signed-in players on `/game/journey` (#739).
- Next part: the card is fed from the Uniqueness line (4.4) and is the moon call (4.3).
- A rule in code picks the one thing; the model writes one sentence «why now» only.
- The card stays on the Quest Board until «Взять» or «Позже»; no new card while one hangs.
- Walked live as a signed-in new player, phone and desktop.

## Row 6 · $37 upgrade-shift
**Когда** прочитал первое предложение и думаю, что дальше · **Было:** мог не понять, что даёт апгрейд за $37 · **Стало:** могу увидеть апгрейд как рост проявленности и решить, брать ли его.

**Acceptance checks**
- Refreshed presentation (infographic template), placed after the first offer sentence (PR #762).
- The live price is untouched (checked in the diff).
- No promise of faster mastery; the shift reads as growth of visibility (Sasha 05:27).
- Walked live, phone and desktop; no payment flow touched (hold list: Stripe).

## Row 7 · Форум проекта and forum Phase B
**Когда** хочу написать в форум проекта · **Было:** мог увидеть пространство под старым названием и без работающего форума · **Стало:** могу открыть «Форум проекта» и оставить запись, которая остаётся после перезагрузки.

**Acceptance checks**
- The level-1 space is renamed «Форум проекта» in the panel, the page title and the locale files (EN/RU/ES); old routes redirect.
- Phase B (Cloudflare Worker + KV, PR #723) is live with a valid token; or the forum ships read-only as the pile recommends, and the row says so.
- A test post survives a reload.
- The row stays **blocked** (by the Cloudflare token) until it is valid; the judge does not PASS a blocked row.

## Row 8 · Shop opens in the Village
**Когда** хочу найти, что предлагают в игре · **Было:** мог увидеть предложения только вне игры, на отдельных страницах · **Стало:** могу зайти в магазин в Деревне и увидеть цену по лестнице Фибоначчи.

**Acceptance checks**
- The shop is a place on the Village map, built from the spec (#732) and the look of the [inspiration photos](../specs/shop/inspiration/).
- The price dropdown follows `docs/specs/shop/editor.md` §10 and the prices from row 2c.
- One tap from the map on phone; nothing paid is wired (hold list: Stripe).
- Design bar met (Bar 5): finished, not AI slop; walked live as tester and as a first-time player.

## Row 8b · Order in the spaces
**Когда** ищу место в игре · **Было:** мог попасть в место, названное именем продукта (FMF), или в дверь без места · **Стало:** могу по названию понять, что это за место, и дойти до него по любой старой ссылке.

**Acceptance checks** (from «Step 8b in detail»)
- One inventory table: key · name EN/RU · route · pane · element · what happens there · which product lives inside.
- One naming rule applied: a space is named for what it is as a place; one name across map, rail, panel, page title, locales and docs.
- Before/after table of every space; screenshots of the Village map and the level-1 panel.
- Every changed route redirects; every old link still lands.
- Anything that changes what a place *is* (merge or remove, including the FMF place) is a pile line, not decided alone.
- Core-flow copy and meaning untouched.

## Row 8c · Five elements, five addresses
**Когда** хочу попасть в одно из пяти главных мест · **Было:** мог искать его по карте и меню · **Стало:** могу нажать символ стихии и прийти в своё место одним касанием.

**Acceptance checks**
- Step one: the five places are defined from the 8b inventory; one recommendation (which element opens which place, by meaning) is in the pile.
- Each element has one short route (e.g. `/fire`) and one door from its symbol on the Village map and in the rail.
- Five symbols, each one tap to its place, the same on mobile; old redirects kept.

## Row 8d · Treasure at the waterfall
**Когда** прихожу к водопаду в Деревне · **Было:** мог увидеть только камень · **Стало:** могу увидеть сундук с сокровищем *(Sasha, 2026-12-22 15:00 MST, row 29: одно предложение уникальности человека, кристалл; the earlier guess «урожай луны на этапе Celebrating» is dropped)* в лучах солнца сквозь брызги.

**Acceptance checks**
- Step one: Evolver recommends the place in the Village and what the chest holds; the recommendation is in the pile.
- The scene is built from [the inspiration photos](../specs/village/treasure-waterfall/inspiration/README.md).
- The key effect is carried: sun through the spray lights the chest gold from behind, the gorge stays in shadow.
- Design bar met (Bar 5); walked live, phone and desktop.

## Row 8e · Creating villages
**Когда** хочу создать свою деревню *(guess: игрок, коллектив или автор с магазином)* · **Было:** мог жить только в одной общей Деревне · **Стало:** могу создать свою из мест, карты, лунного циферблата и магазина существующей.

**Acceptance checks**
- Step one: a written definition of what a village is, who creates one and how a new village is born from the existing Village; the recommendation is in the pile.
- The build starts only after that definition and after rows 8b and 8c.
- Contract wording above is a guess until Sasha reads the definition.

## Row 9 · Console visual design
**Когда** открываю консоль · **Было:** мог видеть набор кнопок без общего облика · **Стало:** могу найти нужную кнопку по виду консоли и узнать её как одно целое.

**Acceptance checks**
- Integral synthesis, then design, then build, in that order, each as a file or PR (`docs/specs/console/visual-design-v0.md` is the design doc).
- Each built slice (the first is the Console dial) is judged on its own.
- Design bar met (Bar 5); walked live, phone and desktop.

## Row 10 · Guided play script for Sasha's walk
**Когда** 5 января Саша садится играть · **Было:** мог открыть сайт и не знать, куда идти · **Стало:** могу пройти один лунный круг по сценарию и увидеть до/после каждого изменения.

**Acceptance checks**
- One script: step · where to tap · what should happen · the link to the live page.
- Before/after screens for every change from rows 4–8.
- A judge walks the script as a first-time player, phone and desktop; every step lands as written.
- Waits on rows 4–8 being done.

## Row 11 · January prep, no sending
**Когда** приходит январь и пора звать людей на групповые сессии Экскалибура · **Было:** мог не иметь списка и текстов · **Стало:** могу открыть список приглашённых в LinkedIn и черновики писем волны 1.

**Acceptance checks**
- The list is built from people Sasha invited on LinkedIn, kept where the lane allows (Hark's private ledger); no names, amounts or CRM data copied into this public repo.
- Wave-1 letters are drafts; each text waits for Sasha's yes.
- Nothing sent, no LinkedIn action (hold list).
- Docs only; Bar 6 not applicable.

## Row 12 · Polish layers
**Когда** все ряды 0–11 готовы · **Было:** мог играть и натыкаться на поломки · **Стало:** могу пройти сайт от старта до Деревни без поломок и тупиков.

**Acceptance checks** (per layer, from «Step 12 in detail»)
- A full run of the live site as a guest and as a signed-in player at the three widths of [qa-pass.md](../templates/qa-pass.md), with the click-through tool.
- One findings file `docs/02-strategy/research/qa/layer-N-YYYY-MM-DD.md`, each finding sorted: bug · design · navigation · optimisation.
- Fixes merged on green, published, touched screens re-run.
- A layer report with before/after and counts; `qa-pass.md` updated with what the layer taught.
- Stop rule: a layer with only minor findings closes the polish.

## Row 13 · AI and Uniqueness waves
**Когда** пора искать людей волнами по двум линзам · **Было:** мог иметь карту волн без имён · **Стало:** могу открыть клетку карты и увидеть 5–7 реальных людей с их частью в одной фразе.

**Acceptance checks**
- Every cell of the two lenses in [seven-wave-map](./modular_collaboration/seven-wave-map.md) holds 5–7 people from public sources, each with their part in one sentence and the source link.
- Letters stay drafts; nothing sent; no private data.
- Docs only; Bar 6 not applicable.

## Row 14 · Homes for three design etalons
**Когда** делаю вывеску, процесс дизайна или лёгкий 3D-объект · **Было:** мог делать каждый раз заново, из памяти · **Стало:** могу открыть один эталон из роутера и делать по нему.

**Acceptance checks**
- Three files in `docs/templates/`, created by [template-creation.md](../templates/template-creation.md): Door Sign, Design process (with `conceptual-architecture.md` as its step 2), Lightweight 3D objects (written from `ElementCrystal.tsx` and `AirOctahedron.tsx`).
- The router lists all three.
- The two references to the Door Sign (`docs/templates/cult-icon.md`, `docs/assets/infographics/etalon/hand-letters/DECISIONS.md`) point to its file.
- Sasha's words are quoted, not paraphrased. Docs only; Bar 6 not applicable.

## Row 15 · Honest judge
**Когда** строитель говорит «готово» · **Было:** мог принять его слово, потому что он сам ставил «done» · **Стало:** могу прочитать короткий договор и вердикт отдельного судьи PASS или FAIL с причиной по каждому условию.

**Acceptance checks**
- The judge step is written into `docs/templates/autopilot-button.md` (§1.2, step A7a, Check 12).
- Contracts exist on all open rows (this file; rows 17, 18, 19 added after the judge FAIL of 2026-12-19 17:15 MST; rows 21, 22, 23, 24, 26, 27, 28, 29, 30 added 2026-12-23 after the judge FAIL of 2026-12-19 19:28 MST, so every row of the December table now has a contract here, done rows included from 20 on).
- `AGENTS.md` exists at the repo root and points to the router, the Bar and the judge rule.
- First row judged: one real verdict is linked from a row. **Not yet met**, so the row stays in progress.

## Row 16 · Inventory of the remaining docs, catalogue only
**Когда** ищу документ среди примерно 660 нераскатанных · **Было:** мог не знать, что он есть, где его дом и чем он дублируется · **Стало:** могу найти его в каталоге: что это, один дом, дубли, какому пространству и ряду служит.

**Acceptance checks**
- Batches of about 50, one file per batch under `docs/core/synthesis/inventory-batches/`, by `inventory-2026-12.md` §7d.
- The knowledge graph, the 495-concept import and every ToE entry are untouched until Sasha's «записано»; the graph diff is empty.
- Feeds row 8b (inventory of spaces).
- Docs only; Bar 6 not applicable. Judge PASS.

## Row 17 · Theory of Everything formalised to a milestone
**Когда** ищу, как в теории связаны её основные понятия · **Было:** мог найти понятия только россыпью по корпусу, без одного места и без пометки, чьи это слова · **Стало:** могу открыть один файл (веха v1): у каждого основного понятия определение, связи с другими и цитата-источник, а открытые вопросы стоят списком.

**Acceptance checks**
- ToE v1 file(s) in the corpus: every core concept in one place with its definition, its links to the others and its source quote.
- Glossary of core concepts with sources; Sasha's words verbatim with time, his words and Evolver's guesses marked apart (rule 7 of the documentation etalon).
- Open questions listed, not guessed.
- Marked «draft, Evolver» until Sasha's «записано» on 2027-01-05 or later confirms or edits v1.
- Docs only; Bar 6 not applicable. Judge PASS.

## Row 18 · Knowledge graph: import the 495 concepts and groom
**Когда** ищу понятие в графе знаний · **Было:** мог найти его только в корпусе, а граф не знал 495 понятий из [inventory](../core/synthesis/inventory-2026-12.md) · **Стало:** могу открыть узел понятия в графе: одно понятие, один узел, ссылка на его единственный дом в корпусе и связи с ToE v1 и пачками документов.

**Acceptance checks**
- 495 nodes present in the graph (alexanderkonst/knowledgegraph), one node per concept, in its own folder or branch; existing notes and ToE nodes untouched (row 16 caution).
- **Merge decision (judge fix, 2026-12-20):** «duplicates merged» means **logically merged**: all 495 records stay, 47 duplicate rows carry `merged_into` (their canonical node) and a `duplicate_of` edge, giving 448 distinct concepts. 18 rows marked duplicate name no twin inside the 495 and stay unmerged, listed in the graph README. Both «495 nodes» and «448 distinct» are true under this reading; nothing is deleted.
- Each node points to its one home in the corpus; graph and corpus agree on names.
- Links come from ToE v1 (row 17) and the doc batches (row 16); no orphan nodes.
- A link check passes: `check_graph.py` on the files, then again on the graph's own export (`check_graph.py --export <dir>`).
- Depends on rows 17 and 16. Row 16's check «the graph diff is empty until Sasha's «записано»» and this row's import touch the same graph; the roadmap does not say which comes first *(open: Sasha)*.
- Bar 6: the graph is not a page a player sees, so «not applicable» unless the import changes a live page. Judge PASS.

## Row 19 · Equilibrium clock: Sasha's final etalon, all places
**Когда** игрок смотрит на часы в Деревне, на /equilibrium или в продукте · **Было:** мог увидеть три разные версии, плашки под словами, полоску в центре, подсвеченное будущее недели и оставшееся в году · **Стало:** могу видеть одни и те же часы, как на эскизе Саши, где во всех трёх циклах (год, луна, неделя) подсвечено прожитое.

**Acceptance checks**
- All 18 LOCKED items L-1..L-18 of [clock manual §0](../specs/equilibrium/clock/README.md#0-final-etalon-v20-2026-12-19-locked) match the picture in `docs/specs/equilibrium/clock/etalon/`, each checked on its own, side by side with the picture.
- Walked live at 390 and 1280 on every place (Village, /equilibrium, product).
- Parity test green; no LOCKED item reverted.
- Steps by §0.5: find the etalon commit (likely `64e31f0`) by rendering at 2026-12-05 17:27 Mazatlán; review, rebase and merge PR #669 against §0; five @claude issues (words, cycles, crown, backgrounds and texture, open icon and places); one surface per agent.
- Sasha's words stay [verbatim](../specs/equilibrium/clock/sasha-2026-12-19.md). Depends on row 1 (#669). Judge PASS.

## Row 20 · The six cores of the Great Great Synthesis as the roadmap's frame
**Когда** Саша смотрит дорожную карту · **Было:** мог видеть 26+ строк без общей рамки · **Стало:** могу видеть у каждой строки одно из шести ядер Великого Великого Синтеза, и что ни одно ядро не пустое.

**Acceptance checks**
- Every row of the December table carries one tag in the column «Core · side»: Мета / Форма, Уникальность / Эталон, Модели / Калибрация, Мой ИИ / Настройка, Теория всего / Путь or Игра / Рост, read from [great-synthesis-2026-12.md](../core/synthesis/great-synthesis-2026-12.md) §3. Tags are Evolver's reading *(guess)* until Sasha confirms.
- Each of the six cores has at least one row (counts in the PR).
- Three gap rows exist as Evolver's proposals, each with its contract on the row: 23 shifts register as the calibration surface (Модели / Калибрация), 24 ultra fast learning in Настройка (Мой ИИ / Настройка), 25 one launch sequence for players and ToE scientists (Теория всего / Путь).
- Wave 1 (910 people) stays a draft; nothing is sent before 2027-01-05 (hold list).
- No existing status cell is changed; the row is not marked done (the judge does that).
- Docs only; Bar 6 not applicable.

## Row 21 · Course packaging etalon: Intro and Outro for every course
**Когда** автор или игрок проходит курс · **Было:** мог пройти курс без вступления и без итога, не зная его цели и своего сдвига · **Стало:** могу получить Intro до курса и Outro после, оценить свой сдвиг от 1 до 10 и описать его своими словами, а сдвиг встаёт на дерево навыков.

**Acceptance checks**
- **Part 1, etalon (judged PASS 2026-12-19 19:28 MST, [verdict](./judge-verdicts.md#row-21)):** `docs/templates/course-packaging.md` exists, is listed in the template router and registry with its checks, and links back from course-as-app and course-update.
- **Part 2, packaging** starts only after the ten YouTube-training courses are built ([trainings-bundles.md](../specs/shop/trainings-bundles.md)), then all courses are packaged in one wave: first the courses already on the platform (Nature and the recent ones), then each new one.
- Every packaged course has an Intro and an Outro video, each ≤ 2 min (target 1.5–2).
- The Intro names the goal, the shift in rule 11 (Когда · Было: мог · Стало: могу), the named steps and why the modules go in this order.
- The Outro repeats them, asks the 1–10 shift rating and «how the shift happened, in your words».
- A test player's rating and words are saved (one record per person and course) and the course's shift shows on the skill tree.
- Bar 6 applies to part 2: one packaged course walked live, phone and desktop.
- **Judge:** a separate judge agent that did not build the packaging; part 2 is judged per wave, the row is «done» only when part 2 passes.

## Row 22 · Product card in three lines
**Когда** выбираю продукт в магазине или курс · **Было:** мог видеть название и цену, но не понимал, для кого это, как это устроено и что изменится · **Стало:** могу прочитать на карточке три короткие строки: для кого, как это устроено и какой сдвиг.

**Acceptance checks**
- Both etalons (shop and course-as-app) name the three lines (For whom · How it works · The shift) with their checks.
- Every live card in /shop and in the learning space (Academy landing, course list) shows all three lines in EN, RU and ES (Для кого / Как это устроено / Сдвиг; Para quién / Cómo funciona / El cambio).
- The shift line is in rule 11 form (EN «When … · Was: I could … · Now: I can …»).
- No card runs over three short lines; no raw keys, no English leaks in RU/ES on those cards.
- Not in scope (Sasha, 2026-12-19 18:57 MST): personal board of directors, paid channel, accelerator.
- Bar 6: walked live, phone and desktop, EN/RU/ES.
- **Judge:** a separate judge agent with an independent browser reviewer. *(Contract written 2026-12-23 after the row was judged PASS on 2026-12-20 18:10 MST, from the row's own text and its [verdicts](./judge-verdicts.md#row-22); it changes nothing in that verdict.)*

## Row 23 · Shifts register as the calibration surface
**Когда** я или судья хотим сверить сделанное с эталоном · **Было:** мог найти сдвиги только россыпью по строкам, модулям и курсам · **Стало:** могу открыть один реестр сдвигов и увидеть у каждого сдвига его формулу, строку, судью и вердикт.

**Acceptance checks**
- One register file ([shifts-register-2026-12.md](./shifts-register-2026-12.md)) named in the router.
- Every shift of the December rows is listed with its row and its verdict link, or «not judged».
- No shift without a rule 11 line.
- Gap row of row 20, Evolver's proposal *(guess)* until Sasha confirms. Docs only; Bar 6 not applicable.
- **Judge:** a separate judge agent. *(Contract copied 2026-12-23 from the row, where it was written when the row was added; row judged PASS 2026-12-22 03:58 MST.)*

## Row 24 · Ultra fast learning in Настройка
**Когда** я или строитель модуля настраиваю моего ИИ · **Было:** мог настраивать его долго и заново на каждом шаге · **Стало:** могу получить настройку за несколько ответов и увидеть, что ИИ запомнил.

**Acceptance checks**
- One definition file ([ultra-fast-learning-my-ai-2026-12.md](./ultra-fast-learning-my-ai-2026-12.md)) with Sasha's sheet words quoted and Evolver's reading marked *(guess)*.
- The second audience (module builders) is named.
- One smallest slice is proposed with its own acceptance check; no build before the definition.
- Docs only; Bar 6 not applicable.
- **Judge:** a separate judge agent. *(Contract copied 2026-12-23 from the row; row judged PASS 2026-12-22 03:58 MST.)*

## Row 25 · One launch sequence for players and Theory-of-Everything scientists
**Когда** игрок или учёный, работающий над Теорией Всего, впервые заходит в проект · **Было:** мог увидеть путь игрока и не видеть, где в нём учёный · **Стало:** могу пройти один и тот же стартовый путь и в конце выйти в своё: игрок на линию Уникальности, учёный в модули Теории Всего.

**Acceptance checks**
- One sequence file ([launch-sequence-players-and-scientists-2026-12.md](./launch-sequence-players-and-scientists-2026-12.md)) where each step says what is shared and where the two audiences (player, ToE scientist) split.
- Linked from the player path ([player-path-v1-quests-2026-12.md](./player-path-v1-quests-2026-12.md)) and from ToE v1 ([toe_v1.md](../01-vision/toe_v1.md)); the file's own «Linked from» line is true (roadmap row 25 and [great-synthesis-2026-12.md §3](../core/synthesis/great-synthesis-2026-12.md) also link it).
- Marked «draft, Evolver»; Sasha's words verbatim with time, Evolver's readings marked *(guess)*.
- Nothing sent (hold list): the Wave 1 invitation (910 people) stays a draft, the sequence is not published to anyone, nothing before 2027-01-05.
- `supabase/functions/mcp/index.ts` untouched; the roadmap status cell is written by the autopilot, not by the builder.
- Gap row of row 20, Evolver's proposal *(guess)* until Sasha confirms. Depends on rows 4b and 17 (and 18). Docs only; Bar 6 not applicable. Judge PASS.

## Row 26 · Site logo from our hand-drawn logos, in gold
**Когда** открываю сайт или вижу ссылку на него · **Было:** мог видеть геометрический медальон и мутный значок на вкладке · **Стало:** могу узнать проект по нашему рисованному знаку в золоте: в шапке, на вкладке, на иконке приложения и в превью ссылки.

**Acceptance checks**
- The gold hand-drawn mark is live in the header on EN, RU and ES and on mobile, and it is the only logo (no medallion beside it).
- Favicon, app icon and share image are updated; the share image is v7 (mark + name, no tagline; Sasha, 2026-12-20 13:11).
- Transparent background; crisp at 16 px and 512 px; no dark outline or plate around the mark in any language version.
- The hand-drawn shape is not flattened (originals kept, per RESTORATION.md and DECISIONS.md); which mark goes where is logged in DECISIONS.md as *(guess)*.
- Before/after kept; cult check; Bar 6 walked live, phone and desktop.
- **Judge:** a separate judge agent with an independent browser reviewer.

## Row 27 · J8 without a 1:1 with Sasha
**Когда** я думаю, вступать ли в круг · **Было:** мог только поверить сайту или просить час у основателя · **Стало:** могу сам увидеть, спросить и решить, готов ли я.

**Acceptance checks**
- No link to Sasha's personal calendar anywhere in the journey; Sasha 1:1 exists only as the paid session in the shop.
- Step 8 completes with no Sasha in the loop: short recorded video, questions to My AI, «ready for FMF?» (Да opens FMF, Пока нет retries next moon); the group call shows only if a host exists.
- RU/ES; the six Bar checks, walked live.
- **Judge:** a separate judge agent. *(Contract copied 2026-12-23 from the row; row judged PASS 2026-12-20 23:20 MST.)*

## Row 28 · One stone: pyramid stone + neon stone
**Когда** подхожу к камню Экскалибура на сайте · **Было:** мог видеть нарисованный, сказочный камень · **Стало:** могу видеть один настоящий камень, в котором соединены камень-пирамида и неоновый камень, а меч, трещины и кнопка работают как раньше.

**Acceptance checks**
- On phone and desktop the stone reads as one real, photographic stone with the pyramid in it, not a fantasy render (references: mossy stone in [excalibur-stone/inspiration](../specs/excalibur-stone/inspiration/README.md), pyramid and neon stone photos per [Sasha's note](../specs/village/treasure-waterfall/sasha-note-2026-12-22/README.md)).
- The sword, the three cracks and the button of 4.1 still work (signals A–D, open stone, booking).
- Before/after kept; the six Bar checks, walked live.
- Waits on the pyramid photo from Sasha.
- **Judge:** a separate judge agent with an independent browser reviewer.

## Row 29 · Treasure ritual at the waterfall: map place + close-up
**Когда** моя уникальность найдена *(guess: top talent saved)* и я прихожу в Деревню · **Было:** мог прочитать её только в профиле · **Стало:** могу найти место ритуала на карте Деревни, открыть водопад крупным планом, открыть сундук и прочитать своё одно предложение, кристалл.

**Acceptance checks**
- (a) The ritual place is marked on the shared Village map, at the place row 8d chose ([place.md](../specs/village/treasure-waterfall/place.md)), on every light of the map.
- (b) Opening it shows the waterfall close-up from [the photos](../specs/village/treasure-waterfall/inspiration/README.md), with a chest instead of the stone, lit gold from behind through the spray, the gorge in shadow (the 8d effect).
- (c) Inside the chest is the player's Uniqueness in one sentence (the crystal), the player's own sentence, not a stock one.
- A test player finds the place on the map, opens the close-up, opens the chest and reads their sentence; phone and desktop.
- The six Bar checks. Waits on 8d and the chest photo from Sasha.
- **Judge:** a separate judge agent with an independent browser reviewer.

## Row 30 · One-button UBB business artifacts beside the readiness answers
**Когда** я прошёл профиль и нажал «Я готов вытащить меч» · **Было:** мог только ответить на вопросы готовности · **Стало:** могу одной кнопкой собрать свои бизнес-артефакты (UBB), и Саша видит их рядом с моими ответами, сравнивает с другими фаундерами и выносит вердикт.

**Acceptance checks** (from issue [#877](https://github.com/alexanderkonst/evolver-grid-site/issues/877) and [the spec](../specs/business-dna-one-button/spec.md))
- Profile incomplete → no button; full profile → one button.
- Button → the artifacts are saved to the player's record and appear in the readiness email and admin list beside the answers.
- Admin compare view shows at least two founders side by side.
- Sasha's «Пока нет» with one chosen door (quiz · Uniqueness session · AI training · Excalibur session · build · their modules) → the player sees that door and his line.
- The model never gives a verdict; Sasha's verdict stays the check. RU/EN/ES copy.
- The model run stays off for real players until Sasha's model-key and money decision; until then it is checked on a test account, and the row says how a judge gets one.
- Evidence for a judge who cannot write profile data: an e2e run on a test account against the live site with screenshots (desktop and phone 390) on #877.
- **Judge:** a separate judge agent; the build is accepted by evidence on a test account, Sasha's verdict on real founders stays outside the judge.

## Row 31 · Violet haze: Ether's breath at threshold hours
**Когда** я смотрю на Деревню утром или на закате · **Было:** мог видеть долину за деревней ясной и пустой · **Стало:** могу видеть лавандовую дымку низко в складках джунглей, гуще к ущелью водопада, и она не мешает ни одному месту на карте.

**Acceptance checks** (from the row and its card [R31](../tasks/R31.md))
- (a) Morning and golden renders show the haze; day shows none; Lunar night shows it faint.
- (b) The haze is a layer over the existing renders only: zero pixel change outside each layer's mask; same camera, sun and sea ([continuity rail](../specs/village/violet-haze/README.md)).
- (c) Pins, labels and taps on the map work as before; phone and desktop.
- The six Bar checks, walked live. State of the row when written: morning and golden live, the Lunar night layer is not yet painted (check (a) stays open until it is).
- **Judge:** a separate judge agent with an independent browser reviewer.

## Row 32 · Town Hall with the Hall of Fame inside
**Когда** я хочу увидеть, кого Деревня чтит, и кто здесь уже сдвинулся · **Было:** мог видеть на карте только торговые и рабочие места · **Стало:** могу найти на холме за главным комплексом Ратушу, открыть её и войти в главный зал, Зал славы.

**Acceptance checks** (from the row and its card [R32](../tasks/R32.md))
- (a) The Town Hall is visible on every light of the map, restored (no soot), on the hill behind the main compound; nothing else on the map moved (zero pixel change outside the layer mask; same camera, sun and sea).
- (b) A pin opens the hall page; the inside hall scene is shown; the Hall of Fame is its main hall.
- (c) Who the hall honours is Evolver's guess in the card, marked *(guess)*; Sasha's call comes later and is not decided by the builder or the judge.
- RU/EN/ES; phone and desktop; the six Bar checks, walked live.
- Waits on 8b and 8e (spaces nest under buildings).
- **Judge:** a separate judge agent with an independent browser reviewer.

## Row 33 · Founder collectives house on the beach
**Когда** мой коллектив фаундеров сложился · **Было:** мог искать партнёров в Коворкинге, но у собравшегося коллектива не было своего дома · **Стало:** могу найти на отдельном пляже слева от деревни треугольную бамбуковую палапу, открыть комнату своего коллектива и увидеть участников, общий чат и то, что мы строим.

**Acceptance checks** (from the row and its card [R33](../tasks/R33.md))
- (a) The triangular palapa is visible on every light of the map, on its own beach left of the village and further along the coast; at night warm uplit palms and blue spheres; nothing else on the map moved (zero pixel change outside the layer mask; same camera, sun and sea).
- (b) A pin opens the collective room; a test collective sees its members, the shared chat and what it builds; RU/EN/ES.
- (c) Co-working stays the place to find partners; the house is only for a collective that has formed.
- Phone and desktop; the six Bar checks, walked live.
- Waits on 7 (forum, chat) and 8e.
- **Judge:** a separate judge agent with an independent browser reviewer.

## Row 34 · Subtle animation of game locations and maps
**Когда** я смотрю на карту и места игры · **Было:** мог видеть их застывшей картинкой · **Стало:** могу видеть тихое живое движение: прибой и брызги на скалах, плывущую дымку, падающий водопад с меняющимся золотым светом, мерцание огней пальм ночью, растущий свет сундука при открытии, и это не меняет дизайн.

**Acceptance checks** (from the row and its card [R34](../tasks/R34.md))
- (a) Each motion named in the row is visible, slow and quiet.
- (b) Reduced-motion setting turns every motion off.
- (c) Light on phones: no visible jank on a phone-size viewport.
- (d) The still frame is identical to the static render outside the moving masks (layers only, same camera, sun and sea).
- The six Bar checks, walked live, phone and desktop.
- Starts only after the rest of the table (rows 0–33); Sasha's wording: «На после выполнения остального в декабрьском роадмэпе».
- **Judge:** a separate judge agent with an independent browser reviewer.

## Row 35 · Two doors at the Entry Portal: AI and Uniqueness readiness before the chest
**Когда** я подхожу ко входному порталу перед сундуком · **Было:** мог получить красиво обставленный сундук, который оборачивался пшиком, если я не знал себя или ИИ не знал меня · **Стало:** могу ответить двумя касаниями, как я живу с ИИ и как я знаю себя, и получить дверь по моему состоянию: подготовку, тест Зоны Гения с путём ИИ, или открытый сундук.

**Acceptance checks** (from the row and its card [R35](../tasks/R35.md))
- (a) A new test account sees the two questions at the Entry Portal; each is one tap with seven phenomenological choices; answers are saved.
- (b) Routing: low self-knowledge → Preparation (base course; read MBTI, Enneagram, Human Design; Quality of Life test; come back in one moon); self-knowledge but an AI that does not know them → our Zone of Genius test + the AI path; both ready → the chest opens (row 29). Three test accounts land on the three doors; the chest stays closed with the right line for the first two.
- (c) The Preparation door: one moon later the chest re-offers.
- (d) Quality of Life test sits after the base course.
- (e) `/game/chest` loads on the live site (the earlier FAIL: it did not load while the migration was unapplied); RU/EN/ES; phone and desktop; reduced motion respected.
- The six Bar checks, walked live: signed out as a first-time player (does the person reach the doors from the front) and signed in as a tester.
- **Judge:** a separate judge agent with an independent browser reviewer.

## Row 36 · Infographics of the Theory of Everything, full series
**Когда** человек впервые встречает Теорию Всего · **Было:** мог только читать длинную формальную запись · **Стало:** могу за минуту пролистать серию карточек и понять цепочку от точки до вещества, видя, где доказано, а где прочтение.

**Acceptance checks** (from the row; the row's own Accept, in one list)
- (a) The four grey lunar cards of 2026-12-24 are in [book/one-act/](../assets/infographics/book/one-act/), listed in BOOK.md, and in book.yaml as the chapter «One Act (Theory of Everything)».
- (b) One card per formalization step 154–167 and one per layer L0–L10, each built from the plain layer ([universal_ontology_plain.md](../01-vision/universal_ontology_plain.md)): one everyday picture per step.
- (c) Each card says in words what is proved, what is our reading, what is open; every claim matches the record's registers.
- (d) Style: v4 lunar engine, grayscale only, changing nothing else; readable by a physicist, a mathematician and a smart schoolchild. EN first, RU next.
- Bar 6: the cards are looked at in the Book on phone and desktop, not only as files.
- Waits on 17 (judge PASS) and the plain layer.
- **Judge:** a separate judge agent; docs and images checked as a document, claims checked against the record.

---

**New rows.** A row added to the December table gets its contract (Когда · Было: мог · Стало: могу, plus acceptance checks) in this file when it is added, not after it is built. Its shift goes into the [shifts register](./shifts-register-2026-12.md) at the same time (roadmap row 23, Evolver proposal): the register lists every shift of the December rows with its row and its latest verdict.
