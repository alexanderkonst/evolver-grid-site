# The core loop of the game: both etalons applied to our game (draft v0.1)

`Template: integral-synthesis → game-level + game-action-chain (the two new etalons) + shift-offer §1b rule 11 + initiation · Version: v0.1 · Shift check: unknown`

> **Status:** Evolver's draft for Sasha, 2026-12-19, issue #742. Every line is Evolver's proposal until Sasha corrects it; *guess* marks what no source says. Docs only; nothing here touches `src/` or Supabase.
>
> **The tree is the map; this is the game played on it.** Map: [growth-tree-draft-2026-12.md](./growth-tree-draft-2026-12.md) (nine trunk shifts, nine branches). Etalons used: [game-level.md](../../templates/game-level.md) (one door, one crossing, one return) and [game-action-chain.md](../../templates/game-action-chain.md) (six loops, one sentence rises). Source numbers E1–E21 are in [game-level.md §14](../../templates/game-level.md).
>
> **Task, Sasha, 2026-12-19 04:55–04:57 MST, verbatim:** «что-то не складывается у нас. Чего-то нет. Я не понимаю чего. давай смотреть через призму ИГРЫ. Вот что человек играет? В чем игра? как она происходит? почему весело и не слишком просто не слишком легко? мы знаем все модули. Давай мыслить как гейм-дизайнеры. И работать с тем, что уже есть на игровой платформе, и что будет к январю.»
> **Canon that governs this file:** 05:27 «нет, не надо никакого загорающегося дерева. прогресс должен быть виден в скилл три - линии сдвигов по одной траектории» · the gate: everything is open except the Excalibur session with Sasha · 05:37 witnesses and the chronicle are dropped · the five mechanics of [the roadmap, Step 4 in detail](../../02-strategy/roadmap.md) · no XP, no comparing people.

**changes:** v0.1 (2026-12-19, issue #742) first version: §1 the game on one screen, §2 the loops on our platform, §3 three worked levels, §4 what makes it cult-worthy, §5 the January build, §6 questions for Sasha.

---

## 1. What the person plays, and why it is fun: one screen *(guess, Evolver's reading)*

**What you play.** You play *becoming more fully yourself, in your real life*. The real world is the dungeon; the village is the town where you rest, get a call and see your line. Your piece is not a character: it is you. The unit of play is **a door**: a thing you want to be able to do, written as «Откроется: могу …».

**How a round goes (the core loop).**
> **a call** (one door, chosen from your place) → **one act in your life**, sized by you (Мягко · Своё · Смело) → **an answer from the world** (a reply, a result, what you noticed) → **one sentence in your own words**, «Теперь я могу…» → **it lands on your line of shifts** and the next call is built from your own sentence.

**Four clocks wrap it** (Sasha 05:05; the real clocks are Equilibrium's): a **day** is 15 minutes of one transformational practice from the library, plus an optional 15–30 min training; a **week** is a frame and one waiting recommendation; a **moon** is one round, a level in eight beats on the real sky; a **year** is the line itself, with a few full rites on it (reveal, myth, mission, first offer, **Excalibur**). Only Excalibur, a session with Sasha, is closed; everything else is open to play.

**Why it is fun** (each answers a need from the etalons; the grade is the weakest link):
1. **Self-discoveries are the loot.** Every round ends with a true sentence about you that you did not have before. Koster: fun is the brain being rewarded for learning a pattern (E8); MDA names it Discovery and Expression (E12). *C.*
2. **The stakes are real and one live person is on the other end.** The act is in your life, with a real reply; Miyazaki keeps a cost so that an accomplishment means something (E6); Suits: a chosen obstacle (E11). *C.*
3. **Being read, not ranked.** A call built from your own last sentence, and at Excalibur Sasha reads five phrases and says yes or not yet. (The 04:56 sketch said «being seen»; witnesses are dropped, so seeing now lives in these two places only.) *guess.*
4. **A rhythm that does not punish.** The world waits and tells you what changed (Animal Crossing, Stardew, E16, E17); streaks are out (E19). *C.*

**Why it is neither too easy nor too hard.** The system picks the **door** from your place on the line (the primitive's Needs and Opens); **you pick the size** of the act (Chen: players choose better than the system can infer, E5; SDT autonomy and competence, E14; flow, E10). The smallest size always fits the real clock (5 minutes for a day). An act that did not work still returns a sentence (Hades, E18; Miyazaki's «justified» failure, E6). **And why it is not boring:** each moon has one new door; the library is 213 small doors (Cook: new atoms prevent burnout, E13).

**What shows progress.** One thing: **your line of shifts**, your own sentences in order, one trajectory (the Uniqueness line, roadmap 4.4). No XP, no glowing tree, no streak, no percent, no comparing people. The growth tree stays the *map* of what exists; the line is *your walk*.

**What is not here (and why).** XP, leagues, streaks (E19, canon); witnesses and the chronicle (Sasha 05:37); a second progress surface.

---

## 2. The loops on our platform: what is there now, what lands by January

Using only what exists or is already on the roadmap. Etalon: [game-action-chain.md §6](../../templates/game-action-chain.md).

| Loop | Runs today (code or content) | Lands by January (roadmap) | What it feeds |
|---|---|---|---|
| **Action** | 213 library buttons with a rule-11 line ([shift-offer §1b](../../templates/shift-offer.md)); Equilibrium's one-insight prompts | the three-screen shape on myth and mission (4.2) | the day |
| **Session** | the village map with its places, Quest Board (`QuestBoard.tsx`), «Your next move» card (`myNextMoveLogic.ts`) | **AI one-next-thing** (#739, merged): one call that waits until Беру or Позже | the day, the moon |
| **Day** | the Daily Loop page (T6), the library, mini-trainings, Equilibrium watch | one 15-min practice picked by the call; a training slot with its shift (waits on Sasha: which shift each training gives) | the moon (the day's «что заметил») |
| **Week** | Equilibrium weekday frame (spec §5); `send-weekly-matches-digest` | one AI recommendation a week (a waiting infographic from the Book) | Planning and Clearing in the moon |
| **Moon** | the moon dial on the village map (`moonDial.ts`), Equilibrium phases, Cycle Journal, Moon Focus | **the moon call: 8 beats** (4.3), one readiness per moon (4.1) | the line (Celebrating) |
| **Year** | the reveal, myth, mission, FMF (Founder Market Fit), Your House, the Excalibur page (`ExcaliburView.tsx`), the personal-year phases in Equilibrium | the Uniqueness line (4.4), the stone and the readiness rite (4.1), **Built \| PMF** after Excalibur (Sasha's guess: starts 2027-01-29) | the line |

**Places as settings of acts (what already exists).** The act of a level needs a person at times: the **Café** (opens after the profile is described, GoBY §13.3) and **Co-working** (talent, mission and assets saved, §14.13) are where a real exchange can happen; **Matchmaking** and the **Mastermind** are where partners come from; the **Library** is the stock of small doors; **Your House** is where the line lives; the **forum «Форум проекта»** and the **shop** arrive by January (roadmap steps 7, 8) and add: a room to talk about a door, and a way for any teacher to publish one.

---

## 3. Three worked levels (full, in the grammar of the level etalon)

Each follows [game-level.md §0](../../templates/game-level.md): shift → door → first contact → three sizes → proof → return. Copy is Evolver's draft in the player's language (RU); each rule-11 line is Sasha's where marked, otherwise a draft for his calibration. Each also passes the seven-component check and the five-point ethics check.

### 3.1 Level in the first session: «Показать описание себя одному человеку» (trunk T2 «Дар узнан людьми»)

**Shift (rule 11; Sasha's calibrated line for technology 56, verbatim as the T2 line of the growth tree):**
*Когда:* получил описание себя (например, результат теста таланта). *Было:* мог прочитать его и остаться в сомнении, правда ли это про меня. *Стало:* могу показать его людям, которые меня знают, и по их ответам понять, видят ли они во мне то же, а значит, можно ли на это опираться.

**Where it sits.** It opens right after the reveal is saved. The reveal's meaning and copy stay untouched (02:55 rule); this level starts *after* it, on the village home as the first call.

**Вход (the door).** Quiet screen, no menu. Top line: «Откроется: могу показать это людям, которые меня знают, и понять, видят ли они то же.» Question (≤ 12 words): **«Кто один человек, который знает тебя хорошо?»** One field: a first name. Cost line: «Это одно сообщение. Результат увидит только он.» Always there: «Не сейчас».

**Порог (the crossing), three sizes:**
- **Мягко:** отправь ему результат и одну фразу: «Узнаёшь меня?»
- **Своё:** отправь и спроси: «Что здесь про меня правда, а что нет?»
- **Смело:** прочитай ему результат вслух, по телефону или лично, и задай тот же вопрос.
Each is doable alone, inside this session (about 5–10 minutes). The game makes one thing for the smallest route: a ready text to copy, which the player sends in their own messenger (**smallest first**; a share flow in the game is the growth tree's marked gap, T2, and is *not* needed for v1). «Сделал» marks it with today's date.

**The world's answer.** His reply, in minutes or days. The session ends here with the door left open: the player leaves with a dated mark and one line, «Ждём ответа».

**Возвращение (the return).** It opens when the player comes back, usually the next day, on the daily call (the clock link). A quiet screen; the line above; the stem **«Теперь я могу…»** (one field, the player's words); beside it, Sasha's Стало, as the frame to compare with. Saved on the line as its first segment. The dip is named in one line. The next call is built from the player's own sentence: «Ты написал: «…». Следующий порог: …»
**Failure return.** If nobody answers, or the answer was «не узнаю»: «Теперь я могу: услышать, что меня видят иначе, и спросить второго» (a shift of knowledge); the door offers «Спросить другого».

**Initiation check (seven components).**
| Component | In this level |
|---|---|
| 1 Transition | from «читал и сомневался» to «проверяю у тех, кто меня знает» |
| 2 Threshold | the quiet Вход screen with the promise |
| 3 Gap | between «Сделал» and the reply; the app says almost nothing |
| 4 Cost | showing yourself to someone close; a little exposure, never money |
| 5 Revelation | his answer, which the player did not write |
| 6 Recognition | *thin by design:* the player's own dated sentence and the first segment on the line (no witness is required: Sasha 05:37). The reply is evidence in the player's words, **not** the condition (see decision D5) |
| 7 Return | the next day's call; the line has its first segment |
**Ethics (five yes/no):** consent line at the door (yes); «Не сейчас» is complete (yes); the cost is truth, not humiliation (yes); recognition does not depend on paying (yes); nothing is sold on the return screen (yes).
**Fun, in one line:** the first loot is a true sentence about me, and a real person's answer.
**Needs built:** the three-screen shape (4.2), a dated «Сделал», the sentence on the line (4.4 first cut), a ready text to copy. **No new surface.**

### 3.2 Level in the first moon: «Свой ритм» (trunk T6), one moon = one level

**Shift (rule 11; Evolver's line from the growth tree T6, a draft for Sasha):**
*Когда:* узнал о себе важное, а через неделю всё по-старому. *Было:* мог вдохновиться и вернуться к прежнему. *Стало:* могу вести небольшую практику в своём ритме (день, луна, тело) и видеть по неделям, что в ней меняется.

**Where it sits.** This is the roadmap's moon call (4.3) read as one level: **Intending is the Вход, Planning to Harvesting is the Порог, Celebrating is the Возвращение.** The beat copy is Sasha's own (roadmap 4.3, 06:25 MST) and is quoted, not rewritten; here it is only mapped. The cycle starts at Intending (the next one: 2026-12-30 11:59 MST, 2027-01-29 03:55, 2027-02-27 22:16).

**Вход = Intending.** The dark screen, the real moon, no menu. Door line: «Откроется: могу вести практику в своём ритме и видеть, что в ней меняется.» One question, Sasha's: **«Какой фокус формируется на эту луну?»** About three words, sealed on the dial for the whole cycle. Cost line: «Три слова. Закроются до конца луны.»

**Порог = Planning, Clearing, Resourcing, Clarifying, Prepping, Harvesting.** The player names up to three strategies; the call card offers candidates each with its rule-11 shift, answered **Беру · Позже · Не моё**. The act in life is the practice itself: **one 15-minute button from the library, in the player's own rhythm.** Three sizes *(guess; frequency is Evolver's proposal)*: **Мягко** one practice a week; **Своё** every other day; **Смело** every day, 15 minutes, the whole moon. In Harvesting, what was done is marked **«Сделал»** with its date (4.2's Порог). Beats 3–7 are offered and never nag.

**The world's answer.** What the days showed: the daily «что заметил» lines of the day loop, read by the player at Harvesting (the carry link).

**Возвращение = Celebrating.** Sasha's: **«Какой урожай принесла эта луна? Что я теперь могу?»** One sentence, saved on the Uniqueness line (4.4) and as the cycle's celebration entry. One small moon lights on the moon row (no streak). The next Intending opens with the player's own last sentence on one line, once.
**Failure return.** A moon where little happened still ends with a sentence: «Теперь я могу: увидеть, что мой ритм не такой, и подогнать его». A missed beat passes without guilt (4.3).

**Initiation check.**
| Component | In this level |
|---|---|
| 1 Transition | from «вдохновился и забыл» to «веду свой ритм» |
| 2 Threshold | the new moon and the dark screen |
| 3 Gap | the days between Intending and Celebrating; the dial is the only presence |
| 4 Cost | time and a daily 15 minutes; honesty at Clearing («Что уходит…») |
| 5 Revelation | what the weeks showed |
| 6 Recognition | the dated sentence on the line + the lit moon. *Thin by design.* |
| 7 Return | the next Intending re-reads the sentence once (the return plan; initiation W6) |
**Ethics:** the three words and the sentence are private to the player and Sasha by default (privacy rule); the exit is clean; nothing is sold at Celebrating (see D3).
**Fun:** a ritual of the real sky: three words at the dark, a harvest sentence at the end.
**Needs built:** moon call beats 1, 2, 8 first (4.3); the three-screen shape; the call card from #739. **A player who joins mid-moon** starts at the current phase and gets their first full moon at the next Intending *(guess; decision D6)*.

### 3.3 Level of Excalibur: «Вытащить меч» (branch ④, the Excalibur milestone)

**Shift (rule 11; Evolver's draft, for Sasha to calibrate):**
*Когда:* у тебя есть своё предложение, и ты не знаешь, готово ли оно выйти к людям. *Было:* мог шлифовать его и ждать уверенности. *Стало:* могу собрать пять фраз о себе и четыре следа из жизни и услышать от Саши, готов ли я, а по его ответу понять, какой сигнал ещё слабый.

**Where it sits.** The only closed hall (4.5): a session with Sasha, group or individual. The stone is **visible from the first session** with four unlit marks (the lock seen before the key; navigation I2 and the skill-quest primitive's «порог виден раньше»).

**Вход (the door).** The Excalibur page: a sword in a stone (the mossy boulder of the inspiration photo), four marks: **А Моё · Б Узнали · В Нужно · Г Обмен** (roadmap 4.1). Each logged signal, with its evidence in the player's words, opens one crack. The stone always carries one button: **«Я готов вытащить меч»**. The door line: «Откроется: могу услышать от Саши, готов ли я, и увидеть, какой сигнал ещё слабый.»

**Порог (the crossing).**
- *In life, over weeks:* the four signals themselves: the one-breath offer marked «это моё»; the replies of people who know the player; the first request («хочу»); **the first real exchange** (the cost with a live person).
- *At the stone:* pressing the button opens the **readiness rite** (roadmap 4.1, final spec): a quiet full-screen rite, phone first, one question per screen: **five phrases, one per Business DNA artifact** (Уникальность · Миф · Племя · Сдвиг · Переход), then the four signals as optional evidence, then «Почему ты готов сейчас?». Empty answers allowed. One readiness per moon.
- *Sizes:* here the player sizes by *when* and *how much to bring*: they press when they choose, with as many signals as they have. The system never pushes the press.

**The gap.** After sending: **«Ожидайте ответа. Мы пришлём уведомление на почту.»** (Sasha, 06:09). No deadline and no away flag. This is the liminal waiting of the primitive, built in.

**The world's answer = the revelation.** Sasha reads the five phrases first («когерентная пятёрка и есть готовность») and answers **«Да, готов»** or **«Пока нет»**, with one optional line of his. He is the **initiator**: the full-rite exception to «recognition is thin».

**Возвращение (the return).**
- **Да:** the sword comes out and the stone opens; the **Built | PMF container opens** for the player; on the Uniqueness line Excalibur is marked passed and Built | PMF becomes the current step with its shifts (4.1 5b). The Excalibur session with Sasha, the closed hall, can be booked. The player writes the stem: **«Теперь я могу…»**.
- **Пока нет:** the stone stays, Sasha's line is shown, **the signal he points to is highlighted**, and the next moon call aims at it; one try per moon. The player still writes a sentence («Теперь я знаю, что у меня слабее…»): every «no» is a readable, justified one (Miyazaki, E6) and carries knowledge (Hades, E18).

**Initiation check.**
| Component | In this level |
|---|---|
| 1 Transition | from «предложение у меня» to «предложение готово выйти к людям» |
| 2 Threshold | the stone and the button |
| 3 Gap | «Ожидайте ответа» |
| 4 Cost | five true phrases, and a first real exchange |
| 5 Revelation | Sasha's reading and its one line |
| 6 Recognition | **a real initiator** (Sasha), the verdict, the sword out |
| 7 Return | Built \| PMF opens; the line has Excalibur passed; the dip is named; the next moon re-meets it |
**Ethics:** consent at the stone (what is sent, to whom); «не сейчас» is free; cost is truth and an exchange, never humiliation; recognition does not depend on paying (the verdict is Sasha's reading of the five phrases; **whether the session itself is paid is outside this file**); **nothing is sold on the verdict screen**: the booking stays a quiet door on the stone, not a pitch (decision D3).
**Fun:** the moment the five phrases are true; the sword.
**Needs built:** the whole of 4.1 (one agent, one surface); this level is the heaviest and comes last.

---

## 4. What makes it cult-worthy and true to the author *(Sasha, 12:28: «что делает дизайн уровней и следующий шаг культовым и верным природе автора; дай креативные решения»)*

**What «true to the author's nature» asks (read from his own words in the corpus; Judgment).** (1) *Plain, strong, elegant*, never pomp or fantasy (the roadmap: «красиво, сильно и элегантно приземлить»). (2) *A real person and a real rite*: Excalibur, Arthur, Eleusis are not skins, they are the form. (3) *Uniqueness as the unit*: «The unit is uniqueness» ([game_design_almanac.md](../../02-strategy/game_design_almanac.md)). (4) *The game sends you back to your life* («I built a game that sends the player back to their life through ether, their uniqueness»). (5) *Everything is a game, and the rules can be forked.* (6) *Devotion and speed.* **The cult check (roadmap bar):** would a player come back and tell a friend; plain words; designed to the smallest detail, never AI slop.

**Creative solutions** (each a guess for Sasha's pick; sorted by cult per cost; grade is the weakest link):
| # | Solution | Why it is cult-worthy | True to the author because | Evidence | Cost |
|---|---|---|---|---|---|
| 1 | **A door is named by what you will be able to do** (the Стало as the title, never a module name) | the player chooses by desire, not by menu; it is the «call instead of a menu» | rule 11 is his own calibrated instrument | S11 B | very low |
| 2 | **The stone is in the village from the first session** with four dark marks | the lock is seen long before the key: desire runs ahead of skill (the primitive's I4; Metroid-style) | Excalibur is his own initiation image | via skill-quest primitive; C | low |
| 3 | **Your own last sentence comes back**: at Intending, one line, once: «Ты написал: «…»» | the world remembers you; the next door is phrased with your words | it is the initiation's return plan, not a chronicle (one line, not a page) | initiation W6; C | low; see D8 |
| 4 | **The real sky asks**: Equilibrium opens the moon call at the right hour on the dark screen with the real moon | a ritual players tell friends about; no timer, no nagging | Equilibrium is his instrument; the calendar is the player's own | our spec; C (the lunar scale is a hypothesis) | low |
| 5 | **Three sizes as three hands: Мягко · Своё · Смело** | the player writes their own difficulty | autonomy, «no artificial limits» | Chen C; SDT A- | low |
| 6 | **Every «no» counts**: a failed act returns a sentence of knowledge | failure is safe and teaches (Hades) | «Здесь вы стоите», not a fail | E18, E6; C | low |
| 7 | **Silence after the reveal**: no confetti; one quiet line; the mark comes after the pause | the restraint is the luxury | the primitive: celebration belongs to the mark | interface-primitive §3; C | very low |
| 8 | **The line is drawn by hand**: one line, the player's sentences as handwriting, a small art object | the progress view has a face you screenshot | the cult-icon etalon is his craft rule | [cult-icon.md](../../templates/cult-icon.md) | medium (design) |
| 9 | **One hall closed, and it is a person**: Excalibur is Sasha reading five phrases | scarcity that is not a paywall: it is a human attention | exactly his role; his 05:27 decision | roadmap 4.5 | already decided |
| 10 | **Anyone can publish a door**: levels are written in one grammar, so the shop can carry a teacher's level (a door with a Стало) | the game becomes a platform of authored doors: stage 6 to 9 of his own almanac | «players write the rules; a fork for every community» | shop concept #728; guess | later |
| 11 | **The 213 buttons are 213 small doors**: each library button is an action-scale level with its Стало | the day always has a fresh door | already built (#735) | S11 B | already built |

**What makes the next step cult-worthy, as a formula.** *«Ты написал: «<твоя фраза>». Следующий порог: <Стало>. Беру · Позже · Не моё.»* One sentence, one door, a free no, built from the player's own words and place on the line.

**Rejected as not true to the author or against canon:** points and ranks; witness-based shifts; a per-moon chronicle; the glowing tree; a daily streak; Journey-style silent co-presence of strangers (Chen, E5: it works by removing tasks and power; it would fight our act-in-life and risk a comparison).

---

## 5. What to build for January, smallest first

Each row lands on a roadmap step; none is a new surface. (S = a day or less, M = a few days, L = a week or more; all guesses of size.)
| # | Build | Size | Depends on | Roadmap |
|---|---|---|---|---|
| 1 | **Door lines:** pick ~10 doors (the nine trunk nodes + the first library buttons) and write each as «Откроется: могу …» from rule 11 | S | none | feeds 4.2 |
| 2 | **The three-screen shape** as one component with copy slots (Вход · Порог · Возвращение), applied to myth and mission | S–M | 1 | 4.2 |
| 3 | **The dated «Сделал»** and the **three sizes** on the Порог screen | S | 2 | 4.2 |
| 4 | **The sentence on the line**: first cut, a list of dated sentences on `/path` | S | 2 | 4.4 |
| 5 | **Level 3.1**: after the reveal, the call «Показать описание себя одному человеку» with a ready text to copy | S | 2–4 | 4.2 |
| 6 | **The daily call**: Equilibrium's morning question plus one 15-min practice from #739 (Беру · Позже · Не моё) | M | #739 (merged) | step 5 |
| 7 | **Moon call beats 1, 2, 8** on the dial, then 3–7 offered | M | 2, 4 | 4.3 |
| 8 | **Level 3.2**: the moon as one level, with the carry line at the next Intending | S | 7 | 4.3 |
| 9 | **The stone, the four signals, the readiness rite, delivery and Sasha's verdict** | L | 2, 4 | 4.1 |
| 10 | **Trainings with their shifts** (the 15–30 min slot) | M | Sasha says which shift each training gives | 05:27 «Trainings» |
| 11 | **The weekly recommendation** (the hypothesis loop) | S | 6; drop it if it does not earn a place | step 5 |
| 12 | **The hand-drawn line** (design first: the cult-icon etalon, then the build) | M | 4 | 4.4, step 9 |
| 13 | **Publishing a door in the shop** | later | the shop (step 8) | after January |
The first round written out as quests (the moon call, the line and the closed hall played from the arrival call to the celebration): [player-path-v1-quests-2026-12.md](../../02-strategy/player-path-v1-quests-2026-12.md) (Evolver draft, roadmap row 4b).
Not here (other roadmap rows): prices of modules, the console's visual design (step 9, its own deep synthesis first), the licence.

**Acceptance for the whole file (Sasha can see it in his January walk):** a stranger on a phone opens the game, is given one door, answers one question, does one act in their life, comes back the next day, writes «Теперь я могу…», sees the sentence on their line, and is given one call built from it, without a number, a rank or a sale on any screen.

---

## 6. Open questions for Sasha

| # | Question | Options | Recommendation |
|---|---|---|---|
| D1 | What does the player *see* as the word for a level? | none (the door is named by its Стало); «шаг»; «порог»; «эпизод» | **none**; §19.6 already warns about the word «level» |
| D2 | The three sizes Мягко · Своё · Смело on every Порог (your 04:56 sketch of mine, not yet your yes) | yes; two sizes; one | **yes** |
| D3 | **Nothing sold in the afterglow.** The $37 upgrade is offered after the first offer sentence (05:27), and the booking opens at «Да, готов». Move offers to a separate call on the *next* day, and keep the booking a quiet door? | yes; offer at once | **yes** (initiation ethics 5); medium confidence |
| D4 | Does a failed act return a shift of knowledge on the line? | yes; no | **yes**, marked as «знаю», not «могу» *(guess)* |
| D5 | T2 «Дар узнан людьми» says the shift is seen in others' replies, and you dropped witnesses. Does the shift count when the player's own sentence is written, with the reply as evidence only? | yes; the reply is required | **yes**; the reply stays evidence |
| D6 | A player who joins mid-moon: the beats from the current phase, then the first full moon at the next Intending? | yes; wait for the next new moon | **yes** *(guess)* |
| D7 | Which levels are full rites with an initiator? | reveal, mission, first offer, Excalibur; fewer; more | **those four** (path-lens rule 2) |
| D8 | Re-reading the last sentence at Intending: one line, once. Is that too close to the chronicle you dropped? | keep; cut | **keep, one line only**; cut if you feel the chronicle in it |
| D9 | Is the week a loop with its own ask, or only a frame plus one waiting recommendation? | loop; frame | **frame** (no evidence for a weekly loop) |
| D10 | Which shift does each of your trainings carry? (the daily 15–30 min slot waits on it) | you say; Evolver drafts from each training's text | **Evolver drafts, you check** |

---

## 7. Evidence, limits, what was not done

- **Evidence is mostly grade C** (designer testimony): see [game-level.md §14](../../templates/game-level.md) for the grades and what could not be opened. The only controlled evidence is E14 (SDT, A-). The week and moon loops have **no outside evidence**; they are hypotheses to test, and the file says so where they are used.
- **Quotes** were returned by a fetch tool that summarizes pages; three were spot-checked by the keeper (E2, E6, E13). Check the others before reprinting.
- **Guesses of mine**, in short: the sizes of the moon practice; the copy of the dip line; the first-session level's shape; the Excalibur rule-11 line; the build sizes; the list of full rites.
- **Not done:** no browser walk (docs only; nothing was built); the Uniqueness line document (#746) did not exist yet when this was written, so the line is described from the roadmap (4.4), not linked.
- **Etalons enriched:** [integral-synthesis.md](../../templates/integral-synthesis.md) gets two lines in its Library of results; [growth-tree-draft-2026-12.md](./growth-tree-draft-2026-12.md) gets the link and the progress-view correction.
