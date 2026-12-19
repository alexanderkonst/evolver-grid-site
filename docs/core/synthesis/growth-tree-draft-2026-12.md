# The growth tree: the whole game as trunk and branches (draft v0.1)

`Template: integral-synthesis + holonavigation (map before nodes) + shift-offer §1b (rule 11 lines) · Version: v0.1 · Shift check: unknown`

> **Status:** Evolver's draft for Sasha, 2026-12-19, issue #736. Every line is Evolver's proposal until Sasha corrects it; readings are marked *(guess)* where nothing in the corpus says it. Serves roadmap D10 (skill tree × quest tree) and D2 (player path): [D10 card](../../tasks/D10.md). Docs only; nothing here touches `src/` or Supabase.
>
> **Supersedes** [hero-main-quest-draft-2026-12.md](./hero-main-quest-draft-2026-12.md) (seven steps to Excalibur). Sasha rejected that frame: the game is not about Excalibur, and «кто сказал что 7?». What carries over: its four-signal Excalibur test, now the milestone of one branch (④ below).
>
> **Task, Sasha, 2026-12-19 04:29 MST, verbatim:** «не погоди. кто сказал что 7? кто сказал что вся игра про экскалибур? про что вообще игра? про раскрытие себя, верно? Это все говорит, верно? там много всего - и обучение и все что хочешь. Это про раскрытие себя, про цельное развитие себя. Играешь в раскрытие себя, в цельное развитие себя. Тренажерка для развития. И нам нужно целое дерево, понимаешь? посмотри мы описывали навигацию в играх, модули все наши, теперь ты знаешь как сдвиг описывать неплохо (задокументируй в рекомендуемый тобой эталон), а также описывали скилл три и квест три как радикально схлопываются в один, помнишь? найди это все и сделай первый черновик меппинга модулей в ствол и ветви.»
>
> **Enrichment command:** Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`. ([etalon-protocol.md §7](../etalon-protocol.md))

**changes:**
- v0.1 (2026-12-19, issue #736) first version. Trunk of nine nodes derived by five rules (§1), nine branches, every one of the 206 registry nodes placed (§3), navigation without XP (§4), gaps (§5), open points (§6).

---

## 0. What the game is

The game is **self-revelation and whole development of oneself**: a trainer for growth. Sasha: «Играешь в раскрытие себя, в цельное развитие себя. Тренажерка для развития.» Learning, rites, the personal business, finding one's people, self-organization and leadership are all inside it, and none of them is the whole. Excalibur (the first sharp offer for the world) is one branch with one milestone. The number of steps on the trunk is not given: it is what the derivation below leaves (§1).

**The tree in one sentence** *(guess)*: **a trunk of shifts every player passes to become more whole, and branches of side quests that each player takes where they are drawn; every node is one shift (what the player can now do) that is also one threshold (a proof the player can show), so skill and quest are one thing seen from two sides.**

## 1. How the shape is derived (the number is a result, not a premise)

**The primitive under every node** ([skill-quest-primitive-2026-12.md](./skill-quest-primitive-2026-12.md), Sasha's reading in [the review](./skill-tree-x-quest-tree-review-2026-12.md)): *a threshold: a visible test that only someone who has changed in a certain way passes; passing is the proof of the change, and it opens the next thresholds.* Fold the thresholds onto their shifts and you get the **skill tree**; fold the shifts onto their thresholds and you get the **quest tree**. One graph, two projections. Here each node carries both: a **shift** in rule 11 form (Когда · Было: мог · Стало: могу, [shift-offer.md §1b](../../templates/shift-offer.md)) and a **proof** (what the player can show, in the world, that it happened).

**Five rules decide what sits on the trunk** *(guess; Evolver's)*:
1. **Key.** The node is a shift that unlocks at least two other nodes, or a later part of the tree cannot be walked without it.
2. **Threshold.** It has a proof outside the screen: a sentence, a person, an act. A node with no proof is a module's mood, not a node.
3. **No twins.** Two candidates that carry the same shift merge into one node; the second becomes a module on it, not a node.
4. **Everyone.** Any person doing whole development needs it, not only a founder. A shift that only matters to a business goes to a branch.
5. **Shortest.** If a node can be reached from two earlier ones, only the shorter link is drawn; the other stays in the *needs* column.

**Candidates fed in** (three sources that already exist):
- the 14 steps of the Journey J0–J13 ([game_of_being_you.md §14.2](../../02-strategy/game_of_being_you.md)), the path the code follows today;
- the 12 tests Sasha actually passed and the 6 ahead ([hero-path-tests-draft-2026-12.md](./hero-path-tests-draft-2026-12.md); Sasha, 2026-12-16: «Как еще мне писать путь героя так не по собственному опыту»);
- the seven fields of the hero's path ①–⑦ ([project-map.md §2.2](../project-map.md)).

**What the rules did to them.** Rule 4 sent every business-only step to a branch (uniqueness phrase J6 and tagline J7, naming a price J11, first sale J12, the canvas, the platform, a stranger's payment, a success-based deal, acceptance into programs). Rule 3 merged the gift test with «named my gift» and the two rites (myth, mission) kept separate because each has its own proof. Rule 1 kept the project-map fields ①–⑦ as **branches** (each field holds many side quests and unlocks from one trunk node) and not as steps. What was left is **nine nodes in four movements**: *Seeing* (T1–T3), *Direction* (T4–T5), *Living* (T6–T7), *Together* (T8–T9). If Sasha moves a boundary, the count moves; nothing else breaks (§6).

**A map is not a ladder.** The line below is a **recommended order**; the hard dependencies are in the *needs* column of §2.1, and several nodes are swappable (T2 and T3; T6 and T4–T5). The game shows the player one next node and keeps the graph under the hood (the Duolingo finding in the primitive's open point 5; the navigation synthesis, S3 and S9, [synthesis.md](../../02-strategy/research/navigation/synthesis.md)).

## 2. The tree

```mermaid
flowchart BT
  T1["T1 Дар назван"]
  T2["T2 Дар узнан людьми"]
  T3["T3 Жизнь видна целиком"]
  T4["T4 Известно, ради чего"]
  T5["T5 Известно, для кого"]
  T6["T6 Свой ритм"]
  T7["T7 Дар дошёл до человека"]
  T8["T8 Нашёл своих"]
  T9["T9 Мастерство упаковано"]
  T1 --> T2 --> T3 --> T4 --> T5 --> T6 --> T7 --> T8 --> T9
  T9 -. "то же дерево на следующем масштабе: пара, деревня" .-> T1
  b1(["① Самопознание"])
  b2(["② Обучение"])
  b3(["③ Обряды"])
  b4(["④ Личное дело: Excalibur"])
  b5(["⑤ Свои"])
  b6(["⑥ Самоорганизация"])
  b7(["⑦ Лидерство"])
  b8(["⑧ Автор мастерства"])
  b9(["⑨ Видеть целое"])
  T1 -.-> b1
  T3 -.-> b2
  T3 -.-> b9
  T4 -.-> b3
  T7 -.-> b4
  T8 -.-> b5
  T8 -.-> b6
  T9 -.-> b7
  T9 -.-> b8
```

*Reading it:* the trunk grows upward, one node at a time; each dotted branch is a field that opens from the trunk node it hangs on and can be walked in any order, before, beside or after the trunk. The dotted arrow from T9 back to T1 is the holonic return (Growth makes a new Form, [project-map.md §3.2](../project-map.md)): when a person has packed their mastery, the same trunk is walked again for a pair, then a village (scale ladder, project map §3.1). That return is *(guess)*; Sasha's call (§6).

### 2.1 The trunk: nine shifts, each a threshold

Shift lines are rule 11 and use only what the corpus says (the technology's own text for the Было). T2 is Sasha's own calibrated line for technology 56, verbatim. English twins are at the end of §2.1.

| # | Node | Когда | Было: мог | Стало: могу |
|---|---|---|---|---|
| T1 | **Дар назван** *(Gift named)* | не можешь сказать, в чём ты силён | описывать себя списком качеств и не узнавать себя в нём | назвать свой дар одним предложением и узнать себя в нём; с него начинается всё остальное |
| T2 | **Дар узнан людьми** *(Gift recognized)* | получил описание себя (например, результат теста таланта) | прочитать его и остаться в сомнении, правда ли это про меня | показать его людям, которые меня знают, и по их ответам понять, видят ли они во мне то же, а значит, можно ли на это опираться |
| T3 | **Жизнь видна целиком** *(Whole seen)* | хочешь расти и не знаешь, с чего начать | браться за то, что болит громче всего, и терять остальное из виду | увидеть свою жизнь по областям и свои ресурсы, назвать одну область и начать с неё |
| T4 | **Известно, ради чего** *(Myth)* | не знаешь, ради чего всё это | объяснять себя через биографию | сказать одной фразой, что я зажигаю в мире, и сверять по ней свои решения |
| T5 | **Известно, для кого** *(Mission)* | работа важна, а кому она нужнее всего, непонятно | помогать всем подряд | назвать человека в его ситуации, которому мой дар нужнее всего, и искать его там |
| T6 | **Свой ритм** *(Held shift)* | узнал о себе важное, а через неделю всё по-старому | вдохновиться и вернуться к прежнему | вести небольшую практику в своём ритме (день, луна, тело) и видеть по неделям, что в ней меняется |
| T7 | **Дар дошёл до человека** *(Gift given)* | дар назван и никому ещё не отдан | шлифовать описание и ждать готовности | предложить его одному живому человеку честно, с одной просьбой, и по его ответу увидеть, что это ему дало |
| T8 | **Нашёл своих** *(Own people)* | идёшь своим путём и один | знакомиться со многими и не находить тех, с кем по пути | найти человека, близкого по ценностям и сильного там, где я слаб, и начать с ним одну общую работу |
| T9 | **Мастерство упаковано** *(Mastery packed)* | твой способ помогать работает, пока ты рядом | помогать лично и каждый раз начинать заново | описать свой способ так, чтобы незнакомый человек получил результат без меня, и узнать об этом из его слов |

| # | Proof (the threshold: what the player can show) | Needs | Opens | Without it | Sources | Carried by | When |
|---|---|---|---|---|---|---|---|
| T1 | one sentence naming the gift, plus the player's own recognition line (familiar · in the body · «too simple», [shift-offer §2.4](../../templates/shift-offer.md)) | none | T2, T3, T4, ① | no later node has a self to build on | J1; test 2 | `unique-gift`, `onboarding` | live |
| T2 | replies of people who know the player, seen next to the sentence | T1 | ④.3, T8 | the gift stays a private claim | technology 56 (new against the Journey) | `unique-gift` (share flow: gap, §5) | Dec |
| T3 | the player names one area of life and one resource to start from | T1 | T6, ②, ⑨ | growth aims at the loudest pain, not at the whole | J4, J5 | `quality-of-life`, `resource-mapping`, `holomap` | live |
| T4 | one sentence of the myth, in the player's words | T1 | T5, ③ | decisions have no centre to be checked against | test 3; the UBB myth artifact | `unique-business` (myth step), `initiation` | live (as a step), Jan (as a rite) |
| T5 | a named person in a named situation | T4 | T7, ④ | the gift is offered to everyone and reaches no one | J2 | `mission-discovery`, `fmf-session` | live |
| T6 | the player's own record of a practice kept across a lunar cycle (no score) | T3 | T7, T9 | every insight evaporates in a week | J10 | `daily-loop`, `equilibrium-watch-v2`, `equilibrium-clock-v1` | live |
| T7 | one real person received the gift and said, in their words, what it gave | T1, T5 | T8, T9, ④ | nothing is ever tested against another person | technologies 46 and 170; tests 6, 7 (generalised beyond a sale) | `fmf-session`; the honest-story button: gap (§5) | Dec |
| T8 | one piece of shared work started with one person on the path | T7 | ⑤, ⑥, ⑦ | the path stays solitary | project map ⑤; J9; technology 130 | `matchmaking`, `connections` | live |
| T9 | one stranger got the result from the packed method without the author, and said so | T6, T7 | ⑦, ⑧, the next scale | the mastery dies with the person | tests 8, 12 and 13 (ahead) | `console-button`, `shift-offer` | Jan |

**English twins (Before · After).** T1 I could describe myself as a list of qualities and not recognize myself in it · I can name my gift in one sentence and recognize myself in it. T2 I could read a description of myself and stay unsure it was true · I can show it to people who know me and see from their answers whether they see the same. T3 I could take on whatever hurt loudest and lose the rest from view · I can see my life by areas and resources, name one area and start there. T4 I could explain myself through my biography · I can say in one sentence what I light in the world and check my decisions by it. T5 I could help everyone · I can name the person, in their situation, who needs my gift most. T6 I could be inspired and slide back within a week · I can keep a small practice in my own rhythm and see week by week what it changes. T7 I could polish the description and wait to be ready · I can offer my gift honestly to one living person, with one request, and see from their answer what it gave. T8 I could meet many people and not find the ones on my way · I can find a person close in values and strong where I am weak, and start one piece of work with them. T9 I could help in person and start over each time · I can describe my way so a stranger gets the result without me, and learn that from their words.

### 2.2 The branches: nine fields of side quests

Branches ①–⑦ are the seven fields of the hero's path in the project map (§2.2), kept as Sasha wrote them. **⑧ Автор мастерства and ⑨ Видеть целое are new *(guess)*:** the registry holds a large body of authoring etalons and seeing-instruments that fit none of ①–⑦ (§6, point 3). Each branch node is a shift and a threshold in the same form as the trunk. Node ids: `branch.number`.

| Node | Когда | Было: мог | Стало: могу | Proof | Carried by | When |
|---|---|---|---|---|---|---|
| **① Самопознание** (from T1) | | | | | | |
| ①.1 Картина из тестов | есть несколько результатов тестов и нет общей картины | хранить их по отдельности | собрать их в одну картину и увидеть, что в них повторяется | one page of what repeats | `personality-tests`, `quiz` | live, Jan |
| ①.2 Имя и его звучание | хочешь понять, что несёт твоё имя | принимать имя как набор букв | прочитать смысл имени по звуку и корню в древних языках и сказать, что из этого откликается | the name's one-line reading and the player's reaction | `name-vibration` | Jan |
| ①.3 Место на карте роста | не знаешь, на какой ступени роста стоишь | оценивать себя на глаз | найти своё место на карте роста и назвать то, что мешает следующему шагу | named step and named block | `professional-development-map`, `transition-holomap`, `uniqueness-holomap` | Jan |
| ①.4 Тень и цвета души | не понимаешь, что мешает, и что в тебе ещё не названо | замечать только то, что в тебе приятно | увидеть, что в моём даре остаётся в тени, и назвать это | the named shadow, in the player's words | Top Shadow reveal and Spectrum Reading: not in the registry (§5) | gap |
| **② Обучение** (from T3) | | | | | | |
| ②.1 Одна практика | хочешь вырасти в одном месте и не знаешь, какую практику взять | читать о практиках и не пробовать | взять одну практику из библиотеки, сделать её сегодня и записать, что заметил | one practice done and one line noticed | `library`, `growth-paths`, `phase-shift-technology-library` | live |
| ②.2 Тренинг до результата | хочешь пройти путь целиком | бросить курс на середине | пройти мини-тренинг до его одного результата и сказать, что теперь делаю иначе | the course's one result, in the player's words | Academy courses (not in the registry, §5), `interface-etalon-example-education` | Dec |
| ②.3 Источник в знание | читаешь много и ничего не накапливается | собирать закладки | превратить источник в заметки с авторством и ходами на неделю | credited notes and one next move | `source-integration` | Jan |
| **③ Обряды** (from T4) | | | | | | |
| ③.1 Переход, который держится | хочешь стать другим, а не знать больше | прочитать, согласиться и остаться прежним | пройти переход (отделение, порог, возвращение) и увидеть в жизни то, что держится после него | the change still there after the return | `initiation`, `digital-initiation` | Jan |
| ③.2 Один рабочий путь | ты в подвешенном состоянии и не видишь пути | кружить между вариантами | выйти с одним рабочим путём и первым шагом по нему | the one path and the first step | `destiny` | live |
| ③.3 Лунный обряд | хочешь отмечать цикл как переход | жить по календарю без смены состояний | войти в лунный цикл с одним намерением и выйти с одним итогом | intention and result per moon | none: moon rites are not a registry module (§5) | gap |
| **④ Личное дело: Excalibur** (from T7) | | | | | | |
| ④.1 Дело на полстраницы | идей много, целого дела не видно | держать дело в голове кусками | записать его на полстраницы и узнать в нём себя | the half page, with the body score | `unique-business-canvas`, `unique-business`, `product-map`, `business-incubator` | live, Dec |
| ④.2 Моё *(signal A)* | у тебя много идей и ни одного предложения | предлагать «всё, что умею» | сказать одним дыханием, кому, какой сдвиг и в какой форме, и почувствовать «это моё» | the one-breath offer, marked «моё» | `excalibur-technology`, `fmf-session`, `session-script`, `shift-offer` | live |
| ④.3 Узнали *(signal B)* | предложение готово и сомневаешься, твоё ли оно | доверять только своему ощущению | показать его знающим меня людям и увидеть, говорят ли они «да, это ты» | replies of people who know the player | `signal-everywhere`, `testimonial-clips`; share flow: gap | Dec |
| ④.4 Нужно *(signal C)* | предложение узнали, а просьб нет | ждать, что придут сами | рассказать честную историю с одной просьбой и получить первую просьбу о встрече или цене | the first request, logged | `product-builder`, `ecosystem-offer`, `application-loop` | live, Jan |
| ④.5 Обмен *(signal D)* | просят, а платить ещё никто не платил | давать бесплатно или продавать «не своё» | получить первый реальный обмен (деньги или договорённость) за свой сдвиг от человека, которому он нужен | the first exchange, logged | `pmf`, `evolution-portal`, `marketplace`, `founder-cockpit` | live |
| **⑤ Свои** (from T8) | | | | | | |
| ⑤.1 Живая группа | хочешь быть среди людей с близким путём | знакомиться по одному | прийти в живую группу и быть там узнанным по имени | showed up and was named | `events`, `mens-circle`, `community-webinar` | live |
| ⑤.2 Быть найденным | у тебя есть дело или работа, которой негде показаться | хранить её в папке | выставить её там, где ищут людей и работы по сути, и получить отклик | the entry and the first reply | `founders-showcase`, `the-originals`, `originals-index-v2`, `art` | live, Jan |
| **⑥ Самоорганизация** (from T8) | | | | | | |
| ⑥.1 Слово в общее | есть мысль, и ей некуда пойти в общем | обсуждать в личных чатах | написать в открытой комнате модуля, где всё видно по ссылке, и получить ответы по существу | one post, one reply | `forum` | Dec |
| ⑥.2 Групповая структура | надо собрать людей так, чтобы говорили все | вести группу по ощущению | запустить готовую малую структуру и назвать её автора | one group run, author named | `liberating-structures` | Jan |
| ⑥.3 Своё место | хочешь, чтобы у твоих людей было своё место | собираться по чужим площадкам | завести своё место (деревню, магазин) в мире игры | the place open to one visitor | shop spec ([#728](https://github.com/alexanderkonst/evolver-grid-site/issues/728)), villages (D6, D7): not yet modules | Dec |
| ⑥.4 Форма сотрудничества | хочешь работать вместе и не знаешь, в какой форме | договариваться на словах | выбрать форму сотрудничества по карте и записать условия | the written terms | `collaboration-gift-taxonomy-holomap`, `collaboration-spectrum-holomap`, `collabtech-layered-taxonomy-holomap` | Jan |
| **⑦ Лидерство** (from T9) | | | | | | |
| ⑦.1 Вести круг | у людей есть общий интерес, и никто не берёт ответственность | участвовать и ждать, что поведёт другой | собрать круг, вести его и передавать слово | a circle that met more than once | `collective-architecture-v0-1`; group containers (D4) | Dec |
| ⑦.2 Позвать автора | хочешь позвать человека в большое дело | писать просьбу о помощи | написать, что его работа открывает как часть большего целого, и увидеть, откликается ли он | the letter and the reply | `invitation-to-a-respected-author`, `invitation-strategy` | Jan |
| ⑦.3 Опека над модулем | хочешь развивать модуль целиком | пользоваться чужим | взять модуль под опеку и вести его комнату | the module's room with a steward | the Lead space: not yet a module (§5) | Jan |
| **⑧ Автор мастерства** (from T9) | | | | | | |
| ⑧.1 Инсайт в форму | инсайт есть, а показать нечего | рассказывать устно | уложить мысль на одну карту, по заголовку которой читатель пересказывает её; собрать из материала мини-тренинг | one card; one mini-training with one result | `infographic`, `technology`, `course-from-source`, `course-as-app`, `course-landing`, `course-update`, `transcriber` | Jan |
| ⑧.2 Метод как кнопка | метод работает только при тебе | объяснять устно | описать метод кнопкой, название которой и есть результат, и отдать её незнакомому | the button and one stranger's run | `meta-template`, `template-creation`, `console-buttons-four-fields`, `agent-skills`, `conceptual-architecture` | Jan |
| ⑧.3 Доказать сдвиг | хочешь показать, что твоя работа меняет людей | собирать отзывы | записать изменение в словах человека, с его оценкой, в записи, которой он владеет | the told change, rated, owned | `micro-phenomenology-petitmengin-vermersch`, `most-significant-change`, `outcome-rating-scale-fit`, `hypercerts`, `pine-gilmore-progression-of-economic-value`, `transformation-results` | Jan |
| ⑧.4 Улучшать по использованию | метод уже запущен и не меняется | оставлять его таким, каким написал | после каждого запуска сравнивать ожидание с тем, что произошло, и менять метод | one change logged per run | `deming-pdsa`, `shape-up`, `roasting`, `tools-for-thought-matuschak-nielsen` | Jan |
| **⑨ Видеть целое** (from T3) | | | | | | |
| ⑨.1 Со всех позиций | решение видится с одной точки | смотреть на вещь только со своей позиции | прочитать её со всех позиций и закончить одним конкретным действием | one reading, one act | `holonic-seeing`, `holonic-prism`, `integral-synthesis` | Jan |
| ⑨.2 Нота целого | нужно понять, где стоит целое и что мешает ему расти | оценивать целое по общему впечатлению | назвать, на какой ноте оно стоит, что мешает следующей и как это проверить | the note, the block, the proof signal | `seven-notes-wizard`, `holonavigation`, `holomap`, `morphogenetic-holomap` | live, Jan |
| ⑨.3 Теория целиком | хочешь понять устройство, а не только пользоваться | принимать устройство на веру | пройти теорию от первого шага до своей области и сказать, что в ней проверяемо *(guess)* | one claim traced to its evidence | `universal-ontology`, `universal-ontology-formalization`, `prime-radiant-spec` | live (docs) |

**Milestone of ④, the Excalibur test (kept from the rejected draft, built on the Test of Sharpness in [excalibur_technology.md](../../07-technology/excalibur_technology.md)).** Four signals, each a yes or no the player and the game can both see: **A Моё** (④.2) · **B Узнали** (④.3) · **C Нужно** (④.4) · **D Обмен** (④.5). A = sword in hand · A+B = recognized · A+B+C = it cuts · **A+B+C+D = Excalibur pulled** (Sasha is notified, decided 2026-12-06; one attempt per moon). A «no» is data about where the player stands, not a failure. Thresholds (how many recognitions, whether an agreed exchange counts as money) are open (§6).

```mermaid
flowchart LR
  T7["T7 Дар дошёл до человека"] --> A["④.2 Моё"]
  A --> B["④.3 Узнали"]
  B --> C["④.4 Нужно"]
  C --> D["④.5 Обмен"]
  D --> X(["Excalibur вытащен"])
  K["④.1 Дело на полстраницы"] -.-> A
```

## 3. Every module of the registry, placed

Source: [`docs/modules/registry/`](../../modules/registry/README.md) (206 files: 1 whole, 6 facets, 49 sub-facets, 150 modules) and [`public/modules.json`](../../../public/modules.json). **All 150 modules are in the tables below, by facet and sub-facet; the 56 structure nodes (whole, facets, sub-facets) are in §3.7.** A check at the end of this file counts them.

**Legend.**
- **Place** is a trunk node `T1`–`T9`, a branch node `①.1`–`⑨.3` (§2), `door` (leads into the trunk and has no proof of its own, rule 2), `NAV` (carries where-you-are, §4), or **«not a growth node»** with one line why: *infrastructure* (builds or runs the platform, serves no growth shift of a player), *doc* (a document the tree reads, or a reading quest at ⑨.3), *craft* (the card itself says it carries no shift, [shift-offer §8](../../templates/shift-offer.md)).
- **Shift** is rule 11 short (Когда · Было: мог · Стало: могу), Evolver's reading from the module's name, master result and card; **none is checked by Sasha** and the Было is not re-read from each module's source. Where the shift equals its node's line in §2, the cell says «= node».
- **When** is what a player has: **live** (a screen or a readable document exists now, per registry status), **Dec** (on the December roadmap), **Jan** (the etalon card becomes a console button or My AI walks it in January, *guess*), «—» (not applicable). Where the registry's own placement of a module differs from the place here, the registry is Evolver's guess too (its files say so); this table is the reading for the tree.

### 3.1 Facet 2 · I / the Game (31 modules)

| Module | Place | Shift (rule 11, short) | When |
|---|---|---|---|
| `onboarding` | door → T1 | — a door: the player enters and meets T1; no proof of change of its own | live |
| `tour` | door → T1 | — a door: first-time orientation inside onboarding | live |
| `dashboard` | NAV · T3 | Когда: открыл игру после перерыва и не помнишь, где ты. Было: мог искать нужное по меню. Стало: могу увидеть на одной странице, что уже пройдено и что ждёт дальше | live |
| `quality-of-life` | T3 | Когда: не знаешь, как у тебя на самом деле дела по областям жизни. Было: мог отвечать «нормально». Стало: могу оценить жизнь по восьми областям и увидеть, где просадка | live |
| `daily-loop` | T6 | Когда: узнал о себе важное, а через неделю всё по-старому. Было: мог вдохновиться и вернуться к прежнему. Стало: могу сделать сегодня один следующий шаг своей практики и записать, что заметил | live |
| `destiny` | ③.2 | = node (Sasha's page line: «You enter in limbo, you leave with one working path») | live |
| `initiation` | ③.1 | = node | Jan |
| `digital-initiation` | ③.1 | Когда: продукт должен менять человека, а не информировать. Было: мог показывать контент. Стало: могу провести человека через переход и показать ему его новый статус | Jan |
| `growth-paths` | ②.1 | Когда: хочешь расти по порядку, а не по случайным советам. Было: мог брать практики наугад. Стало: могу идти по пути из нескольких практик в нужном порядке | live |
| `library` | ②.1 | Когда: ищешь практику и не знаешь, где её искать. Было: мог искать по всему интернету. Стало: могу найти в библиотеке практику под свой запрос и сделать её | live |
| `professional-development-map` | ①.3 | = node (a document: the integral professional development map) | live (doc) |
| `transition-holomap` | ①.3 | Когда: одна жизненная посадка кончилась, другая ещё не началась. Было: мог ждать, пока прояснится само. Стало: могу увидеть промежуток между двумя посадками картой и назвать, что в нём делать | live (doc) |
| `events` | ⑤.1 | Когда: хочешь живой встречи с людьми по пути. Было: мог ждать приглашений. Стало: могу прийти на событие игры и познакомиться вживую | live |
| `art` | ⑤.2 | Когда: делаешь работы, и показать некому. Было: мог держать их у себя. Стало: могу показать их в галерее игры | live |
| `founders-showcase` | ⑤.2 | Когда: ты основатель, и тебя не видно. Было: мог рассказывать о деле лично. Стало: могу выставить своё дело в витрине основателей | live |
| `the-originals` | ⑤.2 | Когда: ищешь других основателей. Было: мог искать по знакомым. Стало: могу найти в списке основателей тех, кто мне по пути | live |
| `originals-index-v2` | ⑤.2 | Когда: список основателей не отвечает, кто чем уникален. Было: мог листать список. Стало: могу найти человека по его уникальности *(seed, no code)* | Jan |
| `forum` | ⑥.1 | = node | Dec |
| `business-incubator` | ④.1 | Когда: хочешь начать своё дело и не знаешь, с какой части. Было: мог откладывать. Стало: могу начать собирать дело по частям | live (prototype) |
| `game-of-being-you` | not a growth node (doc) | The game blueprint. Its Journey J0–J13 (§14.2) is the path the code follows today and the older, longer draft of the trunk (§1); the tree reads it | live (doc) |
| `game-design-almanac` | not a growth node (doc) | The game-design grammar the tree is built from | live (doc) |
| `game-spaces` | not a growth node (doc) | The spaces of the village, home of the where-you-are map (§4) | live (doc) |
| `hero-path-tests-draft-2026-12` | not a growth node (doc) | The tests Sasha passed: the evidence behind T1–T9 (§1) | live (doc) |
| `skill-tree-x-quest-tree-review-2026-12` | not a growth node (doc) | The review the tree stands on (§1) | live (doc) |
| `skill-trees` | not a growth node (retired) | Retired in taxonomy v3.3; this tree does its job | — |
| `forum-integral-synthesis-2026-12` | not a growth node (doc) | The synthesis behind `forum` | live (doc) |
| `cult-icon` | not a growth node (infrastructure) | Icon craft for the game's look | — |
| `spec-handoff` | not a growth node (infrastructure) | How agents receive build tasks | — |
| `privacy-policy` | not a growth node (infrastructure) | Legal page | live |
| `terms-of-service` | not a growth node (infrastructure) | Legal page | live |
| `your-data-plainly` | not a growth node (infrastructure) | Trust page: what happens to the player's data | live |

### 3.2 Facet 3 · Meta-Etalon (19 modules)

| Module | Place | Shift (rule 11, short) | When |
|---|---|---|---|
| `console-button` | T9 | = node (the minimum form of a packed method: one input, one result, a label that names it) | Jan |
| `shift-offer` | ④.2 | Когда: предложение описывает, что внутри, а не что изменится. Было: мог писать, из чего состоит курс. Стало: могу назвать точку А человека его словами, что он увидит и сделает в точке Б, и проверку, которую он проведёт сам | Jan |
| `marketplace` | ④.5 | Когда: есть что предложить, а выставить негде. Было: мог отправлять предложение в личных сообщениях. Стало: могу выставить его в общем магазине, где его может купить незнакомый человек | live |
| `holomap` | ⑨.2 · NAV | Когда: хочешь увидеть, где ты в большом целом. Было: мог видеть жизнь как набор дел. Стало: могу увидеть её картой с моим местом и следующей областью | live |
| `holonavigation` | ⑨.2 | Когда: дело, команда или ты сам не движетесь, и неясно почему. Было: мог чинить то, что бросается в глаза. Стало: могу найти самое несущее слабое место, выбрать один сдвиг и первый шаг на неделю | Jan |
| `morphogenetic-holomap` | ⑨.2 | Когда: нужно понять, на какой стадии зрелости стоит целое. Было: мог судить на глаз. Стало: могу отметить стадию из семи на карте и увидеть, куда оно идёт | live (doc) |
| `morphogenetic-navigation` | ⑨.2 | = the same reading, as the method behind the holomap | live (doc) |
| `agent-skills` | ⑧.2 | Когда: твой метод знает только ты. Было: мог пересказывать его каждому ИИ вручную. Стало: могу положить метод в папку с описанием, которую загрузит любой ИИ этого формата, с моим именем | Jan |
| `console-buttons-four-fields` | ⑧.2 | Когда: кнопка есть, а чужой не поймёт, что внутри. Было: мог назвать кнопку и не описать вход и выход. Стало: могу записать для каждой кнопки вход, выход, примеры и место | Jan |
| `meta-template` | ⑧.2 | Когда: видишь повторяемый сдвиг и держишь его в голове. Было: мог каждый раз делать заново. Стало: могу записать сдвиг шаблоном, который повторяют без меня | Jan |
| `template-creation` | ⑧.2 | Когда: замечаешь пробел среди своих методов. Было: мог рассуждать о нём. Стало: могу создать новый шаблон по образу целого: место, имя, шаги, проверка, версия | Jan |
| `conceptual-architecture` | ⑧.2 | Когда: строишь продукт, и никто не может объяснить, что он делает. Было: мог начинать с внешнего вида. Стало: могу сначала записать, для кого он, что в человеке меняет и что делает каждая часть | Jan |
| `shape-up` | ⑧.4 | Когда: хочешь сделать сдвиг и не знаешь, какой кусок взять. Было: мог планировать большое без границ. Стало: могу описать задачу, срок и границы одним питчем и выпустить за один цикл | Jan |
| `holonavigation-self-improvement-2026-12-15` | not a growth node (doc) | The log of one holonavigation run on the Etalon System | live (doc) |
| `module-registry` | not a growth node (doc) | The inventory this tree reads | live (doc) |
| `priroda-synthesis` | not a growth node (doc) | Scale-ladder synthesis; feeds the return of the trunk at pair and village scale (§2) | live (doc) |
| `resilient-ecosystems-etalon` | not a growth node (doc) | What keeps a living network alive; feeds ⑥ and the next scale | live (doc) |
| `self-organize-octave-2` | not a growth node (doc) | The second-octave concept of self-organization; feeds ⑥ and ⑦ at the next scale | live (doc) |
| `template-router` | not a growth node (infrastructure) | Agents map a task to its template | — |

<!-- MAPPING-REST: facets 1, 4, 5, 6 and structure nodes, next batch -->

<!-- NAVIGATION-GAPS-OPEN: replaced in the last batch -->
