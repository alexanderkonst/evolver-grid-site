# Player path v1 and its quests: one lunar round on the Uniqueness line (Evolver draft v0.1)

`Template: game-level + game-action-chain + shift-offer §1b (rule 11) + initiation / digital-initiation (the seven components, carried, never named) · Version: v0.1 · Shift check: unknown`

> **Status: Evolver draft, not canon.** Written 2026-12-19 for [roadmap row 4b](./roadmap.md) (issue #754). **Sasha writes the final path himself after 2027-01-05** (decided 2026-12-19 02:55 MST); until then this is a proposal he can cut, reorder or throw away. Every reading is Evolver's; *(guess)* marks what no source says. Docs only: nothing here touches `src/` or `supabase/`.
>
> **Task, verbatim (roadmap row 4b):** «Player path v1 and quests: Evolver drafts the path (D2) through one lunar round and the quests on the Quest Board that walk it, each quest one step on the Uniqueness line with its shift and hidden initiation».
>
> **Bar** (roadmap, «Bar for every row», Sasha 2026-12-19 06:42 MST): the path serves the player path and the quests · every shift is in rule 11 form (Когда · Было · Стало) · every quest carries the hidden initiation without naming it · it passes the cult check (would a player come back and tell a friend; plain words, no pomp).
>
> **Stands on:** [the Uniqueness line](../core/synthesis/uniqueness-line-2026-12.md) (nodes U1–U12, E1–E8, B1–B9; every shift below is quoted from it, not rewritten) · [the core loop](../core/synthesis/game-core-loop-2026-12.md) (the four clocks, the three-screen shape, levels 3.1–3.3) · the roadmap «Step 4 in detail» (4.1 stone, 4.2 three beats, 4.3 the moon call, 4.4 the line, 4.5 the closed hall) · [game-level.md](../templates/game-level.md) · [initiation.md](../templates/initiation.md).
>
> **Relation to the older draft:** [player-path-v1-draft.md](./player-path-v1-draft.md) (Hark, 2026-11-24) folds three old ladders (Player One, Gift Path, Journey) into one spine. This file does something narrower and later: it takes the December canon (the Uniqueness line, the moon call, the closed hall) and writes **the first round a player plays**. Joining the two is Sasha's call when he writes the final path (§8, question 6).

**Linked from:** [roadmap row 4b](./roadmap.md) · [the Uniqueness line §6.1](../core/synthesis/uniqueness-line-2026-12.md) · [the core loop §5](../core/synthesis/game-core-loop-2026-12.md) · [the template router](../templates/template-router.md).

**Launch sequence (same path for ToE scientists):** [launch-sequence-players-and-scientists-2026-12.md](./launch-sequence-players-and-scientists-2026-12.md) (draft, Evolver, roadmap row 25) reads this path step by step and marks where a Theory-of-Everything scientist walks the same quest and where they split. It changes nothing in the eight quests above.

**changes:** v0.1 (2026-12-19, issue #754) first version: §1 the path on one screen, §2 the rules of the board, §3 the eight quests, §4 what stays in sight all round, §5 after the first round, §6 the cult check, §7 what the build needs, §8 open for Sasha, §9 limits.

---

## 1. The path on one screen

**One round = one moon = eight beats**, the eight Equilibrium phases in Sasha's cycle order (roadmap 4.3, phase names as in `src/lib/moonDial.ts`). A new player first gets **one arrival call**, then plays the beats. On beats 2 to 8 the Quest Board holds **one quest**: one step on the Uniqueness line, one act in the player's own life, one sentence at the end. Beat 1 is the round's frame (three words of focus), and Q1 is the arrival call. That makes eight quests, Q1 to Q8; the first round lights nine nodes on the line.

| Beat (phase) | Quest | Node on the line | The player's act, in a few words | Signal for the stone |
|---|---|---|---|---|
| Arrival (after the reveal, any day) | **Q1 · Показать себя одному человеку** | U2 Дар узнан людьми | send the result to one person who knows them, ask «узнаёшь?» | |
| 1 Intending | the round's frame, **not a quest**: three words of focus | opens U5 | name the focus of the moon, sealed | |
| 2 Planning | **Q2 · Ради чего** | U6 Известно, ради чего | one sentence of the myth, checked against one real decision | |
| 3 Clearing | **Q3 · Что держит** | U3 Камень назван | name what holds the next step, take one small step against it | |
| 4 Resourcing | **Q4 · Для кого** | U7 Известно, для кого | name one person in one situation who needs this most | |
| 5 Clarifying | **Q5 · Одним дыханием** | U8 Предложение одним дыханием | say the offer in one breath, mark it «моё» or not | **А Моё** (crack 1) |
| 6 Prepping | **Q6 · Старое правило на неделю** | U4 Старое правило заменено | swap one repeating reaction for another for a week | |
| 7 Harvesting | **Q7 · Показать предложение** | U9 Узнали | show the offer to people who know the player, listen | **Б Узнали** (crack 2) |
| 8 Celebrating | **Q8 · Урожай луны** | U5 Бытие и действие вместе | one sentence: what this moon let me do | |

**What the player ends the round with:** a line with up to nine of their own dated sentences on it (U1 from the reveal, U2–U9 from the quests, U5 from the moon), two cracks in the stone, the closed hall still closed, and the fork of three doors seen once (§4). Nothing is counted, ranked or sold on the way.

**Why this order *(guess)*.** It follows the meaning each phase already has in the manual, so the player does not learn a second calendar: Clearing is where something leaves (Q3, the cleansing); Resourcing asks which people come (Q4, for whom); Clarifying asks what will happen (Q5, the offer said aloud); Prepping asks what to ready (Q6, a week of one changed rule); Harvesting collects fruit (Q7, the replies); Celebrating asks «Что я теперь могу?» (Q8, Sasha's own words). The line says U3–U5 can swap ([line §1](../core/synthesis/uniqueness-line-2026-12.md)); here U3 comes at Clearing, U4 at Prepping, U5 at Celebrating.

---

## 2. The rules of the board

1. **One quest at a time.** The Quest Board shows one next quest (the AI one-next-thing, row 5, #739). It stays until **Беру · Позже · Не моё**; no new one while it hangs. «Не моё» is a complete answer.
2. **A quest opens with its beat and waits.** It never expires. A quest not taken passes without guilt; the next unpassed node of the line is offered at the next beat. Nothing is skipped silently and nothing is pushed.
3. **The player picks the size of the act: Мягко · Своё · Смело** (decision D2 of the core loop, not yet Sasha's yes). The system picks the door.
4. **The player's own sentence closes every quest.** One stem: **«Теперь я могу…»**, saved on the line with its date. The player's words are the proof, a reply from the world is evidence beside it (core loop D5).
5. **A «no» still returns a sentence** (core loop D4): «Теперь я знаю: …», marked as knowledge on the line, not as a shift.
6. **Beats 1, 2 and 8 ask for an answer** (roadmap 4.3); 3–7 are offered and never nag. A quest on beats 3–7 is an offer with the same rights.
7. **Nothing is sold on a return screen.** The $37 door and any booking come as their own call the next day (core loop D3, initiation ethics 5).
8. **A player who joins mid-moon** starts at the current beat; the first full round starts at the next Intending (core loop D6, *guess*). Before it, they get the arrival call (Q1) and the quest of the beat they are standing on. Sasha's own walk on 2027-01-05 falls about a week into the cycle that opens on 2026-12-30 11:59 MST, so it starts early in the round. Which beat that is comes from `PHASE_PLAN`; the guided walk (row 10) fixes it.

### The shape of every quest (so the cards below stay short)

Each quest is one level in the grammar of [game-level.md](../templates/game-level.md):

- **Вход:** a quiet screen, one door line «Откроется: могу …» (the Стало as the title), one question of up to 12 words, one field, a cost line, always «Не сейчас».
- **Порог:** the act in the player's life, in three sizes, doable alone. «Сделал» marks it with today's date.
- **The world's answer:** what came back: a reply, a result, what the player noticed. The app says almost nothing here.
- **Возвращение:** «Теперь я могу…», one field, beside it the Стало of the node as a frame to compare with. The sentence lands on the line. The next call is built from it: «Ты написал: «…». Следующий порог: …» (one line, once; core loop D8).

**Hidden initiation, and what it means here.** Every quest is built so that the seven components of [initiation.md](../templates/initiation.md) are all carried by the screens and the act: a transition (the node), a threshold (the quiet Вход), a gap (between «Сделал» and the answer), a cost (something real and small), a revelation (what the act shows), a recognition (thin by design: the player's own dated sentence; a real initiator only at the four full rites, core loop D7), a return (the next call re-reads the sentence). **The player never sees any of these words.** Not on a screen, not in a button, not in a notification, not in a help text.

**Words never shown to the player** (a lint list for copy review): инициация, посвящение, обряд, ритуал, порог *(as a label)*, уровень, level, XP, ранг, очки, серия дней. «Вход · Порог · Возвращение» are our names for screens, not labels on them. The place stays «Quest Board» and the thing the player takes stays «квест» or, better, the door line itself (core loop D1: the door is named by what the player will be able to do).

---

## 3. The eight quests

Shifts are quoted from [the Uniqueness line](../core/synthesis/uniqueness-line-2026-12.md) §2 (verbatim). Door lines, questions, sizes and failure returns are Evolver's draft for Sasha. Plain words, no gendered verb forms toward the reader. Where a quest repeats a level already written in full, it points there instead of copying.

### Q1 · Показать себя одному человеку: U2 Дар узнан людьми

**Where it sits.** Right after the reveal is saved, on the village home, as the first call. The reveal's meaning and copy stay untouched (02:55 rule). The full level is written in [game-core-loop §3.1](../core/synthesis/game-core-loop-2026-12.md); this card only fixes its place in the path.

| | |
|---|---|
| **Door line** | Откроется: могу показать это людям, которые меня знают, и понять, видят ли они то же. |
| **Shift (U2)** | **Когда** получил описание себя (например, результат теста таланта) · **Было:** мог прочитать его и остаться в сомнении, правда ли это про меня · **Стало:** могу показать его людям, которые меня знают, и по их ответам понять, видят ли они во мне то же, а значит, можно ли на это опираться |
| **Вход** | «Кто один человек, который знает тебя хорошо?» One field: a first name. «Это одно сообщение. Результат увидит только он.» |
| **Порог, three sizes** | Мягко: отправить результат и «Узнаёшь меня?» · Своё: отправить и спросить «Что здесь про меня правда, а что нет?» · Смело: прочитать вслух, по телефону или лично, и задать тот же вопрос. The game gives one thing: a ready text to copy. |
| **The world's answer** | the person's reply, in minutes or days |
| **Возвращение** | «Теперь я могу…». If nobody answered, or the answer was «не узнаю»: «Теперь я знаю: …», and the door offers «Спросить другого». |
| **Hidden initiation** | gap: «Ждём ответа» · cost: a little exposure to someone close · revelation: an answer the player did not write · recognition: own dated sentence, the first segment of the line · return: the next day's call |

### Q2 · Ради чего: U6 Известно, ради чего

**Where it sits.** Beat 2 (Planning: three strategies emerge). The roadmap applies the three-screen shape to myth first (4.2); this is that level. Myth is explained to the player as «убеждение вразрез общепринятому» (Sasha, 06:17 MST).

| | |
|---|---|
| **Door line** | Откроется: могу сказать одной фразой, что я зажигаю в мире. |
| **Shift (U6)** | **Когда** не знаешь, ради чего всё это · **Было:** объяснять себя через биографию · **Стало:** сказать одной фразой, что я зажигаю в мире, и сверять по ней свои решения |
| **Вход** | «Во что ты веришь вопреки общепринятому?» One field. «Одна фраза. Её видишь только ты.» |
| **Порог, three sizes** | Мягко: записать три убеждения и выбрать одно, на котором держится больше всего · Своё: взять одно решение этой недели и сверить его с фразой: оно по ней или против? · Смело: сказать фразу вслух одному человеку и спросить, что он слышит. |
| **The world's answer** | the decision fits the sentence or does not; or what the other person heard |
| **Возвращение** | «Теперь я могу…». If the sentence did not hold against the decision: «Теперь я знаю: моя фраза пока про другое», and the door offers a second try at the next beat. |
| **Hidden initiation** | cost: saying a belief against the common view, even to oneself · revelation: the check against a real decision shows whether the belief runs the life · recognition: own sentence on the line, a real person only if the player chose the Смело size · return: Q8 and the next Intending re-read it |

### Q3 · Что держит: U3 Камень назван

**Where it sits.** Beat 3 (Clearing: «Что уходит, чтобы освободить место для большей версии меня?»). This is the first of the two cleansing quests the playbook lacks ([line §0](../core/synthesis/uniqueness-line-2026-12.md)). The beat's own question stays Sasha's; the quest is offered beside it.

| | |
|---|---|
| **Door line** | Откроется: могу назвать, что держит меня, и сделать шаг вопреки этому. |
| **Shift (U3)** | **Когда** дар назван, а к следующему шагу не идёшь, и появляется чувство «я не готов» · **Было:** ждать, пока почувствую себя готовым · **Стало:** назвать вслух, что именно держит меня (чувство неготовности, старый страх, одно убеждение), и сделать один маленький шаг вопреки ему |
| **Вход** | «Что держит тебя перед следующим шагом?» One field, one line. «Название остаётся у тебя.» |
| **Порог, three sizes** | Мягко: сказать это вслух один раз, наедине с собой, и записать · Своё: сказать вслух и сделать один шаг на 10 минут, как будто это не держит · Смело: сказать человеку и сделать шаг в тот же день. |
| **The world's answer** | what the small step showed: did it hold, did it let go, what was behind it |
| **Возвращение** | «Теперь я могу…». If the step was not taken: «Теперь я знаю: держит именно это» (a knowledge line, still useful). |
| **Hidden initiation** | cost: naming a fear is the price, no money, no audience · revelation: the step shows the block is smaller or different than thought · gap: the days after naming, before the next beat · recognition: own sentence; the same shift is met again with Sasha at Excalibur (E2) · return: Q6 and Q8 meet it again |

### Q4 · Для кого: U7 Известно, для кого

**Where it sits.** Beat 4 (Resourcing: «Какие ресурсы приходят? Люди, деньги, предложения»). People are the resource this quest names.

| | |
|---|---|
| **Door line** | Откроется: могу назвать человека, которому мой дар нужнее всего, и знать, где его искать. |
| **Shift (U7)** | **Когда** работа важна, а кому она нужнее всего, непонятно · **Было:** помогать всем подряд · **Стало:** назвать человека в его ситуации, которому мой дар нужнее всего, и искать его там |
| **Вход** | «Кому из людей твой дар нужнее всего прямо сейчас?» One field: a situation, not a name list. «Один человек, одна ситуация.» |
| **Порог, three sizes** | Мягко: описать этого человека в двух строках: где он стоит и что его держит · Своё: добавить, где такие люди собираются и что они читают · Смело: найти одного такого человека рядом и спросить о его пороге, не о моём предложении. The ideal client sits a few steps behind the player, on a threshold of their own (cards `ideal-client-01`–`09`). |
| **The world's answer** | the description either matches a real person the player can name, or it does not |
| **Возвращение** | «Теперь я могу…». If no real person comes to mind: «Теперь я знаю: пока описываю не человека», and Q4 stays open as the one next. |
| **Hidden initiation** | cost: giving up «всем подряд» · revelation: a real person's face in place of a segment · recognition: own sentence; a real person when the Смело size is taken · return: this person is the one Q5's offer is said to |

### Q5 · Одним дыханием: U8 Предложение одним дыханием (signal А Моё)

**Where it sits.** Beat 5 (Clarifying: «Так что же произойдет в этом лунном цикле?»). This is the node after which the fork of three doors stands (§4). The quest also **logs signal А in the stone** (roadmap 4.1): the Возвращение sentence is the evidence.

| | |
|---|---|
| **Door line** | Откроется: могу сказать одним дыханием, кому, какой сдвиг и в какой форме. |
| **Shift (U8)** | **Когда** у тебя много идей и ни одного предложения · **Было:** предлагать «всё, что умею» · **Стало:** сказать одним дыханием, кому, какой сдвиг и в какой форме, и почувствовать «это моё» |
| **Вход** | «Скажи одним дыханием: кому, какой сдвиг, в какой форме.» One field, one line. «Можно переписать.» |
| **Порог, three sizes** | Мягко: сказать вслух один раз, одному, и отметить, звучит ли это как «моё» · Своё: сказать вслух трижды в разные дни и отметить каждый раз · Смело: сказать человеку из Q4 или близкому и отметить «моё» или «не моё». |
| **The world's answer** | the feeling of the phrase in the mouth, said aloud; and one listener's face if the size was Смело |
| **Возвращение** | «Теперь я могу…». The phrase is saved as the evidence of signal **А Моё**: the stone gets its first crack. If it never felt «моё»: «Теперь я знаю: это пока не моё», and the next call offers Q5 again, nothing on the stone. |
| **Hidden initiation** | gap: three days of saying it aloud, nobody checking · cost: committing to one sentence instead of all of the ideas · revelation: the phrase either is or is not the player's, and the mouth knows · recognition: own dated phrase; the first crack in a stone that was visible from day one · return: Q7 shows this phrase to the world |

### Q6 · Старое правило на неделю: U4 Старое правило заменено

**Where it sits.** Beat 6 (Prepping: «Что нужно приготовить чтобы успеть: инструменты, помощников, время?»). The second cleansing quest; it runs about a week and ends in Harvesting, where it is marked «Сделал». The ordering of U3 and U4 is Evolver's *(guess)*; §8, question 3.

| | |
|---|---|
| **Door line** | Откроется: могу заметить, по какому правилу я реагирую, и заменить его на неделю. |
| **Shift (U4)** | **Когда** одни и те же реакции повторяются, хотя ты знаешь, что они не помогают · **Было:** объяснять их обстоятельствами · **Стало:** заметить правило, по которому я реагирую, назвать, откуда оно, поставить на его место другое на одну неделю и записать, что изменилось |
| **Вход** | «Какая реакция повторяется, хотя не помогает?» One line. «Одна. Не список.» |
| **Порог, three sizes** | Мягко: три дня вместо недели, одно новое правило, каждый вечер одна строка · Своё: неделя, одно новое правило, каждый вечер одна строка · Смело: неделя, и сказать о ней человеку, который поймает, когда старое правило вернётся. |
| **The world's answer** | the evening lines: what changed, what did not |
| **Возвращение** | «Теперь я могу…». If the old rule won: «Теперь я знаю: оно сильнее, чем казалось», with the one line of when it won. |
| **Hidden initiation** | gap: the week itself, the dial is the only presence · cost: a week of effort against a reflex · revelation: the evening lines read together on the last day · recognition: own sentence plus the seven lines · return: each evening line is a small return, and the week ends right before Q8, which reads it |

### Q7 · Показать предложение: U9 Узнали (signal Б Узнали)

**Where it sits.** Beat 7 (Harvesting: «Как оптимально собрать плоды урожая этого цикла?»). The act is marked «Сделал» with its date, as roadmap 4.3 asks of Harvesting. The quest **logs signal Б in the stone**: the evidence is what the people said.

| | |
|---|---|
| **Door line** | Откроется: могу показать своё предложение людям, которые меня знают, и услышать, говорят ли они «да, это ты». |
| **Shift (U9)** | **Когда** предложение готово и сомневаешься, твоё ли оно · **Было:** доверять только своему ощущению · **Стало:** показать его знающим меня людям и увидеть, говорят ли они «да, это ты» |
| **Вход** | «Кому из знающих тебя людей показать своё предложение?» One field: first names, up to three. «Это одно сообщение каждому.» |
| **Порог, three sizes** | Мягко: одному человеку, одной фразой: «Это про меня?» · Своё: двоим и один вопрос: «Что здесь правда, а что нет?» · Смело: троим, и один из них слышит предложение вслух. |
| **The world's answer** | the replies, in the people's own words |
| **Возвращение** | «Теперь я могу…». The replies, or the player's summary of them in their own words, are saved as the evidence of signal **Б Узнали**: the second crack. If the answer was «не ты»: «Теперь я знаю: в этом меня видят иначе», and the door offers to go back to Q5 with what was heard (the stone keeps the first crack; a «no» is where the player stands). |
| **Hidden initiation** | cost: letting people say «не ты» · revelation: the replies, none of them the player's own · recognition: **the first real recognition from outside**, people who matter to the player, by their own words, while the app asks for no witness (witnesses are dropped, 05:37) · return: Q8 reads it as part of the harvest |

### Q8 · Урожай луны: U5 Бытие и действие вместе (the round's own return)

**Where it sits.** Beat 8 (Celebrating). This is the round read as one level: Intending is its Вход, Planning to Harvesting is its Порог, Celebrating is its Возвращение ([core loop §3.2](../core/synthesis/game-core-loop-2026-12.md)). It is not a task on top of the quests; it is what the daily 15 minutes of practice and the seven quests add up to.

| | |
|---|---|
| **Door line** | Откроется: могу вести практику в своём ритме и видеть, что в ней меняется. |
| **Shift (U5)** | **Когда** дело растёт, а покоя и сил становится меньше · **Было:** тянуть либо дело, либо покой · **Стало:** вести небольшую практику в своём ритме и конкретные дела дня одновременно, начинать и заканчивать вовремя и видеть по неделям, что в этом держится |
| **Вход (= beat 1)** | The dark screen, the real moon: **«Какой фокус формируется на эту луну?»** About three words, sealed on the dial. |
| **Порог (= beats 2–7)** | The daily call (row 5): **one 15-minute practice from the library**, chosen by the call, in the player's rhythm; in Harvesting the days read as one picture. Sizes *(guess)*: Мягко одна практика в неделю · Своё через день · Смело каждый день. |
| **The world's answer** | the daily «что заметил» lines, read at Harvesting |
| **Возвращение (= beat 8)** | **«Какой урожай принесла эта луна? Что я теперь могу?»** One sentence, saved on the line and as the cycle's celebration entry. One small moon lights on the moon row (no streak). The next Intending re-reads the sentence once. If the round was thin: «Теперь я могу: увидеть, что мой ритм не такой, и подогнать его». |
| **Hidden initiation** | gap: the days between Intending and Celebrating, the dial is the only presence · cost: time and a daily 15 minutes, honesty at Clearing · revelation: what the weeks showed · recognition: dated sentence + the lit moon, thin by design · return: the next Intending |

Beat copy for 1, 2, 3, 4, 5, 6, 7, 8 is Sasha's own (roadmap 4.3, 06:25 MST) and is quoted here, not rewritten.

---

## 4. What stays in sight all round

**The closed hall** (roadmap 4.5). One building on the Village map, visible from the first day, door shut. Tapping it shows one line, **«Открывается, когда меч вынут»**, the four signals and the player's own state. No lock icons elsewhere, no grey list. By the end of the first round the player sees two of four signals logged (А after Q5, Б after Q7) and the hall still shut. **Why this matters for the walk:** Sasha sees on 2027-01-05 that the one closed thing is a person, and that the way to it is a thing the player can read in advance.

**The stone** (roadmap 4.1). The sword in the mossy boulder, four marks. After Q5 one crack; after Q7 two. The button **«Я готов вытащить меч»** is always on the stone; pressing it before the round ends is allowed (the system never pushes, never blocks). Signals В Нужно and Г Обмен wait for round 2 (§5).

**The fork of three doors**, after Q5's Возвращение, as **its own call the day after**, not on the return screen (core loop D3; initiation ethics 5):

| Door | Its shift, one line (full text in [line §4.2](../core/synthesis/uniqueness-line-2026-12.md)) | Optional |
|---|---|---|
| **The $37 upgrade** | **Рост проявленности**: my gift shows more in how I speak and show up | yes |
| **A session on uniqueness** | the offer said in my words, with someone who reads it back | yes |
| **Excalibur** | the offer recognized, asked for and exchanged, with Sasha | gated at the session (§5) |

The player may open none of them and still pass Q6, Q7 and Q8. The price, the live placement after the reveal and the live copy stay as they are (roadmap row 6). The fork card never says «успей» or counts anything down.

**The day and the week under the quests.** The day carries the 15-minute practice and an optional training; the week is a frame and one waiting recommendation (core loop D9: a frame, not a loop of its own). Quests are the moon's layer; they never replace the practice.

---

## 5. After the first round (a sketch, not yet cards)

The path does not end at Celebrating. Round 2 continues the same line without a new mechanic; the cards are written when Sasha has set the shape of round 1.

| Stretch | Nodes | What the player does *(guess)* | Gate |
|---|---|---|---|
| **Round 2, structure and the first requests** | **U10 Нужно** (signal В), **U11 Обмен** (signal Г) | tell one honest story with one request to one person, log the first request; then the first real exchange | open |
| **The ready rite** | the stone's «Я готов вытащить меч» | five phrases (Уникальность · Миф · Племя · Сдвиг · Переход) prefilled from Q2, Q4, Q5; four signals as evidence; «Почему ты готов сейчас?». One readiness per moon. | opens on Sasha's reading |
| **Excalibur** | **U12**, shifts **E1–E8** | the session with Sasha, group or individual. Verdict: «Да, готов» or «Пока нет» (a «no» points at the weakest signal; one try per moon) | **gated**: the one closed hall |
| **Built \| PMF and on** | **B1–B9** | the container opens on «Да, готов» | gated at the door, open after |

Q2, Q4 and Q5 feed the five phrases of the ready rite directly: the player has most of the answers before the rite begins. Players Sasha invites by hand (the January group sessions) enter at the session, with his invitation as the key ([line §3](../core/synthesis/uniqueness-line-2026-12.md), open point 3).

---

## 6. The cult check

The roadmap's test: **would a player come back and tell a friend; plain words, no pomp.** Per quest, the line a player could say to a friend, with the plain-words check (no grand names, no «journey», «unlock», «transform», nothing a person would not say over tea):

| Quest | What a player could tell a friend *(guess; present tense, no gendered forms)* | Plain-words check |
|---|---|---|
| Q1 | «Я отправляю результат другу и спрашиваю: узнаёшь меня?» | pass |
| Q2 | «Мне нужно было сказать одной фразой, во что я верю вопреки всем» | pass |
| Q3 | «Я называю вслух то, что держит меня перед следующим шагом» | pass |
| Q4 | «Оказалось, мой дар нужен одному человеку в одной ситуации, не всем» | pass |
| Q5 | «Я говорю своё предложение одним дыханием три дня подряд, пока не станет моим» | pass |
| Q6 | «Одно и то же правило неделю заменяю другим и записываю вечером, что изменилось» | pass |
| Q7 | «Я показываю своё предложение троим, кто меня знает, и слушаю, что они скажут» | pass |
| Q8 | «В конце луны я пишу одну фразу: что я теперь могу» | pass |

**What makes a player come back** (from the core loop §4, the reasons that apply here): the next call is built from the player's own last sentence (solution 3); every «no» returns a sentence (6); the stone is seen long before the key (2); one hall is closed and it is a person (9); the day always has a fresh door (11). **What would break the check:** points, a streak, a rank, a daily reminder in a pious voice, any quest word from the list in §2, a confetti screen after Q7.

**Honest limits.** This check was run by reading the copy, not by a person on a phone. «Pass» in the table means «plain by Evolver's reading». The browser walk of the roadmap bar (qa-pass, scout-playtest-review, phone and desktop) is **not applicable to a docs file and not done**; it belongs to row 4 and row 10 once the quests are built.

---

## 7. What the build needs (for row 4 and row 10, not for this PR)

Only what already sits on the roadmap; nothing here changes the Quest Board's code today.

- **The Quest Board** (`QuestBoard.tsx`) already reads a Journey list (J1–J7 and «in the world» J8–J12) and the next quest from the save. This path replaces its order for a new player with **Q1–Q8 by beat**; mapping Journey rows onto Q-nodes is row 4's work, and the old rows stay until Sasha decides (§8, question 6). **No change to `src/` or to `supabase/functions/mcp/index.ts` in this PR.**
- **The three-screen shape** (roadmap 4.2) as one component with copy slots; **the dated «Сделал»**; **the sentence on the line** (4.4 first cut); **the moon call, beats 1, 2, 8 first** (4.3); **the stone, the signals and the ready rite** (4.1, A and Б first); **the closed hall** (4.5); **the one-next-thing card** feeding the Quest Board (row 5).
- **New copy to write** (one pass, in Sasha's voice, after his final path): eight door lines, eight questions, eight failure returns, the fork card. This file's Russian lines are the first draft of that copy and are meant to be rewritten.
- **For the guided walk (row 10):** screens before and after of Q1, Q5 and the stone are the three that carry the most; Q8 is the one Sasha will feel most.
- **Design is part of the work** (bar, point 5): each quest screen is built to the etalon bar and is not finished until the browser pass. Not done here, by the nature of the file.

---

## 8. Open for Sasha

Each with a ready option, so «да» is enough.

| # | Question | Ready option |
|---|---|---|
| 1 | **One quest per beat, or fewer?** Eight quests (the arrival call, six on the beats, and the moon's own return) are a full first moon. | Keep eight. If a player is slow, Q6 and Q3 are the first to move to round 2. |
| 2 | **Is the arrival call (Q1) part of the round or before it?** | Before it: it opens right after the reveal, on any day, and the round starts at the next Intending. |
| 3 | **Order of the cleansing quests.** U3 at Clearing and U4 at Prepping follows the manual's meaning of the phases. U3 and U4 could sit side by side at beats 3–4 instead, moving U7 later. | Keep: the map follows the phases. |
| 4 | **Does Q7 belong in round 1?** It lights signal Б before the player has been asked for anything (В Нужно). | Keep: showing the offer to people who know the player is the cheapest honest test, and it gives the walk its first outside voice. |
| 5 | **The fork the next day (core loop D3).** The $37 door appears as its own call, not on the Q5 return screen. | Keep. Move the offer to the same screen only if the next-day call proves too slow in the walk. |
| 6 | **The older draft** ([player-path-v1-draft.md](./player-path-v1-draft.md): Player One as spine, Gift Path as scale, Journey as the build map). Which stays when the final path is written? | This file replaces Player One's order for the first round; the Gift Path scale stays beside the line as a second reading of progress; Journey becomes the build map. Sasha writes the final. |
| 7 | **Sizes Мягко · Своё · Смело** on every quest (core loop D2, still not a yes). | Yes. |
| 8 | **The Russian lines** in this file are a first draft in plain words. Sasha rewrites them in his voice after 2027-01-05. | Yes; Evolver does not ship these lines to the live site before his pass. |

---

## 9. Sources and what was not done

- **Read:** the roadmap row 4b, the «Bar for every row» note and «Step 4 in detail» (4.1–4.5); [the Uniqueness line](../core/synthesis/uniqueness-line-2026-12.md) in full; [the core loop](../core/synthesis/game-core-loop-2026-12.md) in full; [initiation.md](../templates/initiation.md); the head of [game-level.md](../templates/game-level.md); the opening of [skill-quest-primitive-2026-12.md](../core/synthesis/skill-quest-primitive-2026-12.md); [player-path-v1-draft.md](./player-path-v1-draft.md); `src/components/game/QuestBoard.tsx` (the header and the first 90 lines, to see what the board is, not changed) and `src/lib/moonDial.ts`.
- **Not read:** the session cards and transcripts behind U3–U5 (the line already quotes them), the Russian locale, the `PHASE_PLAN` phase lengths.
- **Not run:** nothing was run in a browser; no copy was shown to a person. The cult check in §6 is a reading.
- **Not done, by the brief:** the final path (Sasha's, after 2027-01-05), the build, the screens, the copy for the live site, the cards for round 2 and the container, any change to `src/` or `supabase/functions/mcp/index.ts`.
- **Etalons touched:** game-level, game-action-chain, initiation and shift-offer were read and used; nothing enriched, because no result of this file is checked yet (the Library of results takes only checked results).
