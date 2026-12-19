---
protocol: etalon/v1
id: game-action-chain
button: "One sentence rises through every loop"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A chain of player actions in which every action is a verb with an answer, challenge is sized to the player's edge, each loop (action, session, day, week, moon, year) gathers the traces of the loop below into one shift, and the next move is always one call, never a menu"
calibration: "At any moment the player has exactly one next move on top; every loop's output is the next loop's input; two weeks away costs nothing and the world shows what changed; each scale shows one visible shift in rule 11 (Когда · Было · Стало); no streak, no points, no ranking"
attunement: "Size the loop to the clock it lives on; ask the right question at the right moment; let the sentence rise"
input: "The levels (doors) available on the line of shifts, the player's place on the line, the player's own clocks (day, week, moon, birthday year), and the practices and trainings the library holds"
output: "A chain spec: per loop its trigger (the Equilibrium question), verb, answer, trace, rule-11 shift, size at the edge and what carries up; the link types between actions; the ethics and calibration checks"
examples: []
feeds: []
shift: "Когда проектируешь, что игрок делает день за днём. Было: мог собрать набор разных экранов и напоминаний. Стало: могу построить цепочку, где каждое действие даёт ответ, каждая петля собирает следы нижней в один сдвиг, а следующий ход всегда один (candidate, awaits Sasha)"
summary: "The game action chain etalon by deep integral synthesis: 8 invariants (one next move, verb and answer, a moving edge, knowledge carries, rhythm at scales with own triggers, absence is free, a visible shift per scale, rare big and many small), one principle (one sentence rises), six loops (action, session, day, week, moon, year) with Equilibrium as the trigger, link types, ethics, a Wizard"
status: "draft v0.1 (2026-12-19; issue #742; compact synthesis; first application: docs/core/synthesis/game-core-loop-2026-12.md; week and moon scales rest on our own specs and hypotheses, no opened outside evidence)"
changes: "0.1.0 (2026-12-19, issue #742, Evolver): first version, with Sasha's add-on of 05:05 MST (four loops daily, weekly, lunar, yearly; Equilibrium as the trigger; 15–30 min trainings and 15 min practices from the library) and the corrections of 05:27 and 05:37"
when:
  - task: "Design or review a chain of player actions or one loop of the game (day, week, moon, year): what the player does, in what order, on which trigger, with what answer and what shift"
  - task: "Decide what Equilibrium asks, when, and what the answer feeds (moon call, daily practice, weekly one-next-thing, yearly line)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Game action chain: one sentence rises through every loop

> Button (= the result): **One sentence rises through every loop.** Template: [integral-synthesis.md](./integral-synthesis.md) (compact mode), chained with [game-level.md](./game-level.md) (the unit of the chain), [shift-offer.md](./shift-offer.md) §1b rule 11 (the shift each loop shows) and [initiation.md](./initiation.md) (the return plan). Applied in [game-core-loop-2026-12.md](../core/synthesis/game-core-loop-2026-12.md). Issue #742. Source numbers E1–E21 are in [game-level.md §14](./game-level.md); they are not repeated here.
>
> **Sasha, 2026-12-19 04:57 MST, verbatim:** «Наверное мы пришли к … эталону слаженный цепочки игровых действий. Так? Примени эталон глубинного интегрального синтеза к обоим!»
> **Sasha, 05:05 MST, verbatim (the add-on):** «а вот это хорошо! Циклы! ДАААА!!! Ежедневный, недельный, лунный, годовой. Для работы у нас есть эквилибриум. Он может задавать вопрос в нужный момент - какой у вас фокус формируется на луну (в нужный момент). Давай соберем все полезные лупы - например 15-30 минут тренингов в день. 15 мин трансформационных практик в день (у нас есть библиотека с кнопками прикольная!)»
> *Translation:* "Cycles! YES! Daily, weekly, lunar, yearly. For the work we have Equilibrium. It can ask the question at the right moment: what focus is forming for the moon (at the right moment). Let us collect all the useful loops: for example 15–30 minutes of trainings a day, 15 minutes of transformational practice a day (we have a library with those fun buttons!)."
> **Corrections applied:** 05:27 «нет, не надо никакого загорающегося дерева. прогресс должен быть виден в скилл три - линии сдвигов по одной траектории» · 05:37 witnesses and the chronicle dropped.
>
> **Status:** Evolver's draft for Sasha; *Judgment* and *guess* are marked.

### Awakened holon: four fields (§6a)
- **Input:** the doors on the line, the player's place, their clocks, the library's practices and trainings.
- **Output:** a chain spec per loop with trigger, verb, answer, trace, shift and size, plus the link types and the checks.
- **Examples:** pending; the first application is [game-core-loop-2026-12.md](../core/synthesis/game-core-loop-2026-12.md) §2.
- **Place:** parent [meta-template.md](./meta-template.md); unit: [game-level.md](./game-level.md); trigger: Equilibrium (`docs/specs/equilibrium/`).

## Through the prism
- **Essence:** a chain is the order in which small answers become one change.
- **Significance:** the player is never asked «what do you want to do?»; they are asked one right question by their own clock, and what they answer is carried upward, not lost.
- **Consequences:** a person can live in the game 15 minutes a day or three hours on a Sunday and the line of their shifts grows the same way; nobody is behind.
- **One sentence:** Every action leaves one small trace, each loop gathers the traces of the loop below into one shift the player can name, and the next move is always the single one the last shift points to.

## 0. Wizard (how to design one chain or one loop)
| Step | Ask / do | Output | Gate |
|---|---|---|---|
| W1 | Name the loop's clock: action, session, day, week, moon or year | the scale and its real length | the clock is the player's own, not ours |
| W2 | Write the trigger: the one question Equilibrium (or the home) asks at the right moment | the question, ≤ 12 words, and when | it can be skipped; asked once |
| W3 | Write the verb and its answer (one atom: action → world → feedback → what the player now believes) | the atom | the answer arrives in the same breath as the action, or the next calendar beat |
| W4 | Size it at the edge: three sizes, the player picks (as in the level) | Мягко · Своё · Смело for this loop | the smallest fits the loop's real time |
| W5 | Write the trace: what is saved, in the player's words, in one line | the trace | no number |
| W6 | Write the gather: how the traces of this loop become one sentence for the loop above | the gather step | the sentence is a rule-11 shift or a candidate for one |
| W7 | Write the absence rule: what the world shows after a skipped beat | one line | no guilt copy, no loss |
| W8 | Link it: which loop's output feeds it, which it feeds | link types (§8) | no loop stands alone |
| W9 | Walk the calibration (§11) | pass or the list of walls | the acceptance walk |

## 1. Frame (phase 1)
- **Domain, as a function:** how one action of a player leads to the next, across seconds, a sitting, a day, a week, a moon and a year, so that at every moment they have one next move at their edge, an answer to what they did, and a visible shift, without being pushed.
- **Target whole:** the game and its village; the chain sits above the level ([game-level.md](./game-level.md)) and below the life of the player. Serves the line of shifts; carried by Equilibrium (clock, moon dial), the library, the quest board, the AI one-next-thing (#739).
- **Canon, binding:** as in [game-level.md §2](./game-level.md): lines of shifts, no glowing tree, no witnesses, no chronicle, the five mechanics, the gate, no XP, no comparing people. Plus Equilibrium's own manual: beats 3–7 of the moon are offered and never nag; a missed beat passes without guilt (roadmap 4.3).
- **Four loops are Sasha's (05:05):** daily, weekly, lunar, yearly. The action and session loops are the inside of the day, added by the synthesis.
- **Acceptance walk:** *a stranger opens the game on a Tuesday and is given one thing to do for 15 minutes; does it; sees one line saved; leaves. Two weeks later they come back: the door is where it was, one sentence tells what changed, one call is waiting. On a new moon the game asks one short question and at the next full cycle shows them what they can now do.* A wall = a menu of everything, a counter, a «you missed», a loop that needs a second loop to make sense.
- **Out of scope:** the content of a practice; prices and unlocks (the shop); the visual design of the console (roadmap step 9, its own synthesis).

## 2. Corpus (phase 2, compact)
Same compact run as the level etalon; E-numbers from [game-level.md §14](./game-level.md).

| Cluster | Exemplars | Role |
|---|---|---|
| Chains of skills | Cook skill atoms and chains (E13) · Meier's series of interesting decisions (E4) · Wright's possibility space (E3) | core |
| Edge over time | flow reviews (E10) · SDT (E14) · Koster (E8) · McGonigal (E15) · Miyazaki's feedback loop (E6) | core |
| Loops on a real clock | Animal Crossing (E16) · Stardew Valley (E17) | closest to target |
| Return and carry | Hades (E18) · Dark Souls bonfire (E20) | closest to target |
| Negatives | Duolingo streaks (E19) · time-gating burnout (E16: Wikipedia, Michigan Daily, Nintendo Life) | negative |
| Controls outside games | initiation: the dip after the peak, rare rites bind and frequent ones become routine ([initiation.md §3, §5](./initiation.md)) · a real lunar month as a feasible loop length (E21, a hobby mod, C) | control |
| Our own clocks | Equilibrium: the day-of-week frame, the 8 lunar phases, the five birthday-year phases (`docs/specs/equilibrium/equilibrium_v2_spec.md` §4–§6) · the navigation synthesis: I5 «what changed since I was last here» *(via)* | closest, binding where Sasha decided |

**Honest limit:** the week and moon scales have **no opened outside evidence** (the research found none for the week; for the moon only a Minecraft mod). They stand on our own Equilibrium specs and on Sasha's decisions, and are labeled *hypothesis to test* wherever they are used.

## 3. Invariants (phase 4)
| ID | The player's need | Question | Common denominator | Forms seen | Absence hurts (T3) | Verdict |
|---|---|---|---|---|---|---|
| C1 | **One next move, never a menu** | «Что мне сейчас сделать?» | one pull, with a free no | the navigation synthesis I3 *(via)*; Meier: decisions with trade-offs, each acknowledged (E4); our rule «one next move, never overwhelm» ([game_design_principles §10](../05-specs/game_design_principles.md)) | navigation synthesis: «30 flags», no log; choice anxiety | core |
| C2 | **Every action is a verb with an answer** | «Я сделал, что произошло?» | action → world → feedback → belief updated | skill atom (E13); flow's immediate feedback (E10); McGonigal: real-time feedback is the promise the goal is achievable (E15) | the atom does not close; Cook: no feedback, no loop | core, holonic (action to year) |
| C3 | **The edge moves** | «Не слишком просто, не слишком трудно, и дальше?» | challenge re-sized after every cycle; something new arrives before the old is mastered | flow (E10); Cook: the player feels mastery of an atom only once, and a game that teaches nothing new burns out (E13); Koster (E8); SDT competence (E14) | boredom, burnout (E13) | core |
| C4 | **What I learned carries forward** | «Пропало ли то, что я сделал?» | knowledge or a shift survives the end of the loop | Hades: «every run counts», knowledge carries, death is no reset (E18); Cook: skill feeds the next atom (E13) | the dip; the peak that fades ([initiation.md §5](./initiation.md)) | core |
| C5 | **Rhythm at several scales, each with its own trigger** | «Когда меня спросят, и о чём?» | each loop lives on one real clock and is asked at its natural moment | Animal Crossing: the real-time clock, seasons, short daily sessions (E16); Stardew: day, 28-day season, year (E17); Equilibrium's weekday, lunar and birthday-year frames (ours) | day and year: evidenced (C). **Week and moon: no opened evidence: hypothesis** | core (the week and moon scales flagged) |
| C6 | **Absence costs nothing; the world waits and tells what changed** | «А если я пропал?» | no penalty; a visible, gentle change when you return | Animal Crossing: weeds and a changed town (E16); Stardew: no end, nobody rushed (E17); Duolingo critique: streaks run on a fear the research does not support (E19) | burnout, FOMO, «what the hell» (E16, E19) | core |
| C7 | **A visible shift at each scale** | «Что изменилось во мне?» | each loop ends in one named change | the skill-quest primitive's «сдвиг» *(via)*; rule 11 (S11 in game-level); Celebrating's «Что я теперь могу?» (roadmap 4.3) | the loop is busywork | core |
| C8 | **Big beats are rare, small beats are many** | «Это событие или рутина?» | proportion: many small loops, few full rites | initiation: rare intense rites bind, frequent ones become routine ([initiation.md §3](./initiation.md), Whitehouse in the dossier); Stardew: «a game can have too much content» (E17); Cook: new atoms to avoid burnout (E13) | a rite on every step devalues all | core |

**Open question used:** the seed was my own reading of Sasha's four loops. What the exemplars added: **C6** (neither of Sasha's words said it, but both loop games and the Duolingo critique make it the deciding rule), **C4** (the carry; Hades), and **C8** (the proportion; our own initiation research).

**Rejected as invariants:** streaks and daily obligations (fail T3, fashion; E19); a fixed daily quota; XP bars as the carry (our canon: the carry is a sentence, not a number).

## 4. Best solutions and matrix (phases 5–6)
| Solution | Source (grade) | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
|---|---|---|---|---|---|---|---|---|---|
| A1 Skill atom with a four-step loop, chained so the skill feeds the next (E13, C) | Cook | | ● | ● | ● | | | | ○ |
| A2 A series of interesting decisions, each acknowledged (E4, C) | Meier | ● | ● | ○ | | | | | |
| A3 Failure that advances the story and keeps knowledge (E18, C) | Hades | | ○ | ○ | ● | | ● | ○ | |
| A4 A world that keeps living while you are away (E16, C) | Animal Crossing | | | | ○ | ● | ● | | |
| A5 Closed day, open-ended year, no rush (E17, C) | Stardew | | | | | ● | ● | | ● |
| A6 Streak freeze, a lowered daily bar (E19: company B, secondary critique C) | Duolingo, Mobbin | | | ○ | | ○ | ● | | |
| A7 Flow triad re-tuned each cycle (E10, B) | Csikszentmihalyi | ● | ● | ● | | | | | |
| A8 Competence + autonomy + relatedness (E14, A-) | SDT | ○ | | ● | | | ○ | | |
| A9 Equilibrium's own clocks as triggers (our specs; the Moon call beats, Sasha's copy) | ours | ● | | | | ● | ● | ● | ○ |
| A10 The Стало line as the shift at each scale (rule 11, B) | ours | | | | | | | ● | |

**Readings.** (1) **Multi-answer:** A9 (Equilibrium as trigger) answers five invariants: it is the synergy candidate and the reason Sasha's «Эквилибриум задаёт вопрос в нужный момент» is the right axis. (2) **Gaps:** C5 at the week and moon scales (hypothesis); C8 has no direct game evidence for the size of the proportion (our own rule from initiation research; a number would be invented, so none is given). (3) **Redundancy:** C6 has four answers (A3–A6); one survives: **the world waits and tells what changed** (A4), with Hades' carry (A3) as its other half. (4) **Conflicts:** Meier's «constant progress» against Duolingo-style daily pressure: the way out is that progress is visible as a sentence, never as an obligation. Hades' smooth restart against initiation's gap: the gap lives inside a level, not between loops. (5) **Level spread:** C2, C6, C7 hold at all six scales (holonic); C5 and C8 are per-scale.

## 5. The organizing principle and the primitive core (phase 7)
**Principle: one sentence rises.** *Every action leaves one trace; each loop gathers the traces of the loop below into one shift in the player's words; the shift is what points to the next move.* It rules out: loops that each keep their own score, a pile of reminders, a menu of everything, a loop whose output nobody reads.

**Derivation test:** C1 follows (the last shift points to one next move); C2 is the atom; C3 follows because the shift moves the edge; C4 is the carry itself; C5 lets each gather happen on its own clock; C6 follows (a skipped gather simply waits); C7 is the gather; C8 follows from proportion (many traces, few gathers that are rites). Out-of-domain test: a master's apprenticeship works the same (daily work, weekly review, a seasonal piece, an annual exam: Lave and Wenger *(via skill-quest primitive)*). Conflict test: it settles «constant progress vs no pressure»: progress is a rising sentence, never a debt.

**Primitive core (core question c): six moves.**
| # | Primitive | Covers | Best-of |
|---|---|---|---|
| Q1 | **Atom:** trigger → verb → answer → trace (the smallest closed loop) | C2, C3 | A1, A2, A7 |
| Q2 | **Call:** one next move chosen from the player's place, with Беру · Позже · Не моё | C1, C3 | A2, A8, A9 |
| Q3 | **Right question:** the loop's trigger from the player's own clock, asked once, skippable | C5, C6 | A9, A4, A5 |
| Q4 | **Gather:** the loop's traces become one rule-11 sentence for the loop above | C4, C7 | A1, A3, A10 |
| Q5 | **The world waits:** a skipped beat is only a door that stays and a line about what changed | C6 | A4, A5, A6 |
| Q6 | **Proportion:** many small atoms, few levels, fewer full rites | C8 | A5, initiation |

Check (core questions a–c): every invariant C1–C8 is covered; every best-of A1–A10 is rebuilt from the core or cut in §9 (A8 SDT is a test used in §11).

## 6. The six loops (phase 8: holonic reassembly)
Same grammar at each scale: **trigger → verb → answer → trace → gather**. Lengths are real clocks. Trigger copy is Evolver's draft except where marked Sasha's.

| Loop | Real length | Trigger (the right question, asked once, skippable) | Verb (the player's act) | Answer (what comes back) | Trace | Gather into | Rule-11 shift shown |
|---|---|---|---|---|---|---|---|
| **Action** | seconds to minutes | the screen's one button | one verb: write a line, press a practice, send a message | the world's answer on the same screen, or at once in life | none or a word | the session's line | the button's own Стало (213 lines, rule 11) |
| **Session** | 5–30 min | opening the game: «что изменилось», then one call (navigation I5, I3) | do one thing from the call | the village shows what changed | one line saved on the day | the day | the call's Стало |
| **Day** *(Sasha's)* | 1 day | Equilibrium, morning, with the weekday's mode: «Сегодня 15 минут практики. Вот одна.» *(guess)* | one **15-minute transformational practice** from the library button the AI picks (#739), and one **15–30 min training** slot (a micro-module of Sasha's trainings) | the practice's own answer (what the person notices), the training's next micro-module | one line «что заметил» | the week | the button's Стало; the training's Стало (open: which shift each training gives is Sasha's to say) |
| **Week** *(Sasha's)* | 7 days | the weekday's mode (Sun illumination … Sat structure, Equilibrium §5) + one AI recommendation a week (roadmap 04:21: one infographic a week) *(hypothesis)* | honor each mode a little; take or leave the one recommendation | the recommendation waits in place until taken | the weekday notes | the moon (as inputs to Planning and Clearing) | the recommendation's Стало |
| **Moon** *(Sasha's)* | 29.5 days, 8 phases, one beat each | Equilibrium: «Какой фокус формируется на эту луну?» (Intending; Sasha's copy, roadmap 4.3) and seven more | the focus; up to three strategies (Беру · Позже · Не моё); the acts; «Сделал» in Harvesting | the moon dial and the sealed three words; what the acts brought | one line per beat answered (beats 1, 2, 8 ask; 3–7 are offered) | the year (one sentence per moon on the line) | Celebrating: «Какой урожай принесла эта луна? Что я теперь могу?» |
| **Year** *(Sasha's)* | birthday to birthday (Equilibrium §4: Fresh start, Big push, Steady stretch, Harvest time, Wind down) + the line's full rites | the personal-year phase, and a door on the line that has become next | the full rites: reveal, myth, mission, first offer, **Excalibur**, Built \| PMF | recognition at the full rites (an initiator at the big ones) | the dated sentences on the line | the player's whole trajectory | the trunk line of the node (growth tree T1–T9) |

**Reading the table (Judgment).** The **moon is the natural container of one level** (Sasha's own 04:56 sketch: «moon = one round»): Intending is a Вход, Planning–Harvesting is a Порог, Celebrating is a Возвращение (the worked example in [game-core-loop §3](../core/synthesis/game-core-loop-2026-12.md)). The **day is where the edge is sized** (a 15-minute practice is the smallest honest crossing). The **week is the lightest loop** and the least evidenced: it may be only Equilibrium's weekday frame plus one waiting recommendation; the first test is to drop it if it does not earn a place.

### 6.1 Collecting every useful loop (Sasha: «давай соберем все полезные лупы»)
Loops the corpus and the platform already hold, placed on the six scales. A loop that cannot be placed is cut.

| Loop | Where it lives today | Scale | Kept? |
|---|---|---|---|
| Daily practice (`daily-loop`, the Daily Loop page, T6 «свой ритм») | `src/pages/DailyLoopV2.tsx`, growth tree T6 | day | **kept**, the core of the day |
| Library practice, one press (213 buttons, rule 11) | Library; [technology-buttons-2026-12.md](../core/synthesis/technology-buttons-2026-12.md) | action, day | **kept** |
| Mini-trainings and courses with micro-modules | the Academy and mini-trainings | day (15–30 min) | **kept** |
| The AI one-next-thing card (Беру · Позже, waits in place) | roadmap 4.3/5 (#739), `suggest-next-quest`, `library-advisor` | session, week | **kept** |
| Quest board: one challenge at the edge | `QuestBoard.tsx` | session, moon | **kept** (the call lands here) |
| Equilibrium weekday frame | equilibrium_v2_spec §5 | week | **kept as hypothesis** |
| Moon call: 8 beats on the real sky | roadmap 4.3; `moonDial.ts` | moon | **kept** |
| Cycle Journal, Moon Focus | Equilibrium | moon | **kept** inside the moon beats (no second journal) |
| Weekly matches digest (`send-weekly-matches-digest`) | existing function | week | **kept if it carries a person**, not a number *(guess)* |
| Excalibur readiness, once per moon | roadmap 4.1 | moon | **kept** |
| Personal year phases | equilibrium_v2_spec §4 | year | **kept** (a quiet backdrop, not a counter) |
| The line of shifts (Uniqueness line) | roadmap 4.4 | year | **kept** |
| The «five loops = five spaces» (Profile, Transformation, Marketplace…) | [game_design_principles.md](../05-specs/game_design_principles.md) | none (spaces, not clocks) | **not a loop in this sense**: a map of places |
| Streaks, daily bonus, leagues | other apps | day | **cut** (§9) |

### 6.2 Buttons chained: how practices form a chain
A chain of buttons is a chain of skill atoms (Cook, E13): the Out of one is the In of the next ([button-types.md](../core/synthesis/button-types.md) §3 type rule; the five suites in [button-suites.md](../core/synthesis/button-suites.md)). A day's practice is one atom; a moon's practices form a short chain whose last shift is the moon's sentence. *(Judgment: the prices and the unlocks that follow from the chains are roadmap step «price all modules»; they are not decided here.)*

## 7. Link types between actions (what makes it «слаженная»)
| Link | Meaning | Example | Rule |
|---|---|---|---|
| **Skill link** | shift A is needed for door B | T1 «Дар назван» opens T2 | the line's Needs/Opens columns |
| **Clock link** | the trigger comes from the player's clock | the Intending question on the new moon | asked once, skippable |
| **Carry link** | the sentence of this loop is an input to the loop above | the day's «что заметил» into Planning | no number, no copy of a corpus |
| **Call link** | the last shift builds the next call | «Ты написал: «…». Следующий порог: …» | one sentence, one door |

## 8. Equilibrium as the loop's trigger
Equilibrium asks; it never tells. The rules (from its manual and Sasha's 05:05):
1. **One question per beat**, in plain words, in the loop's own clock; **beats offered, never nagged** (roadmap 4.3: only 1, 2, 8 ask for an answer).
2. **The right moment** is the phase, the weekday or the birthday-year phase, not a timer after silence.
3. **A missed beat passes without guilt.** The beat is shown on the dial as passed, never as lost.
4. **The answer is always one line** and always feeds a loop above (the carry link).
5. **Equilibrium holds no points.** The moon row (lit moons for answered cycles, 4.3) is the only mark; it has no streak counter and no penalty.

## 9. Subtraction (phase 9)
| Cut | Reason | Fate |
|---|---|---|
| Streaks, daily quotas, «freeze» tokens | E19; our canon; absence is free (C6) | cut |
| XP bars as the carry | canon | cut |
| A second journal beside the Cycle Journal | one answer per invariant | cut |
| Weekly obligations | no evidence; Equilibrium §5 itself says «honor each at least a little» | the week stays a frame, not a duty |
| Notifications that count what you missed | C6 | cut |
| A separate loop for every module | feature soup | cut: every module is a door in the one chain |
| The chronicle, witnesses, the glowing tree | Sasha | cut |

## 10. Ethics and the dip (from [initiation.md §4](./initiation.md))
1. Consent: each loop says what it asks of the day, in one line.
2. «Не сейчас» is complete and free at every beat.
3. The cost is effort or truth, never humiliation, never money as the price of being seen.
4. Recognition does not depend on paying or recruiting.
5. Nothing is sold at the end of a loop (the afterglow): offers come as a separate call on another day.
**The dip is named in advance** at the end of a level and again at the moon (the carry link re-meets the sentence: initiation W6). Not a chronicle: the sentences of the cycle are read once at Celebrating.

## 11. Calibration (the acceptance test for a chain)
A chain passes when:
1. At any moment the home shows one next move and one line of what changed.
2. Every action closes (trigger, verb, answer, trace) and nothing in the chain asks for a second screen to be understood.
3. Each loop's trace appears as an input of the loop above, and nowhere else.
4. A returner after two weeks sees no «you missed» and one call.
5. Each scale shows its rule-11 shift in one line; no scale shows a number.
6. The smallest size of every loop fits the loop's real clock (15 minutes for a day).
7. Every full rite has an initiator or a reason why not; every other beat is a mini-arc.
8. No product is sold at the end of a loop.
**Persona crash-tests:** first-timer on a phone, 15 minutes (day loop); returner after two weeks (C6); a player who only opens on Sundays (the week and the moon still work); a heavy user who wants more (the library is open: they can do more atoms; the chain does not push).
**Roast notes:** risks seen: (1) six loops may feel like six chores: mitigation, only the day and the moon ask; the week and the year stay frames; (2) the day loop's 15 + 15–30 minutes may exceed what a busy person has: the smallest size is a 5-minute button, the training slot is optional; (3) the week has no evidence: test it by dropping it; (4) AI bias: structure over felt joy; the human test is §11 feel check in [game-level.md](./game-level.md).

## 12. Decisions for Sasha
| # | Decision | Options | Recommendation | Why | Confidence |
|---|---|---|---|---|---|
| 1 | Is the week a loop or a frame? | a loop with its own ask; a frame (weekday mode) + one waiting recommendation | **a frame** | no outside evidence; Equilibrium §5 is a frame | medium |
| 2 | One daily practice from the library: picked by the AI, or by the player? | AI picks one with Беру · Позже · Не моё; the player browses | **AI picks one**, browsing always open | C1; the AI card exists in plan (#739) | medium |
| 3 | Which shift does each of Sasha's trainings carry? | Sasha says; Evolver drafts for his check | **Evolver drafts** from each training's text | roadmap 05:27: «open, still Sasha's to say» | high on the need |
| 4 | Does the daily slot count a 5-minute button as a full day? | yes; no | **yes** | C8, C6, no quota | medium |
| 5 | The yearly loop: the personal year (birthday) or the calendar year | birthday arc; calendar | **birthday arc** (Equilibrium §4 is already built that way) | our own spec | medium |

## 13. Evidence and gaps
- **Resting on C only:** C1–C8 each (designer testimony, essays, consensus). Flow (E10) is B as reviewed antecedents; SDT (E14) A-; Duolingo's retention figures are company-reported B.
- **No outside evidence at all:** the week scale; the moon scale (E21 is a mod); the proportion of small to big beats (C8); the idea that a daily 15-minute practice from a button changes a person (that is our own claim to test).
- **Our own, not outside:** Equilibrium frames; the moon call copy (Sasha's); rule 11.
- **Quote caution:** as in [game-level.md §14](./game-level.md).

## 14. Anti-patterns
| Anti-pattern | Looks like | Caught by |
|---|---|---|
| Menu of everything | the home lists every module | C1, Q2 |
| Orphan loop | a loop whose output nobody reads | §5 principle, calibration 3 |
| Streak anxiety | a counter, «don't lose your streak» | C6, E19 |
| Reminder pile | many pings about different things | Q3, §8 rule 1 |
| Rite per step | every loop framed as a ceremony | C8, Q6 |
| Chronicle by the back door | a page per moon of what was said | Sasha 05:37 |
| Calendar tyrant | the game dictates the hour | the right moment is the player's clock |
| Sale at the end of a loop | an offer on the Celebrating screen | §10 rule 5 |

## Genealogy
| Source | Date | What it contributed |
|---|---|---|
| Sasha's request and add-on | 2026-12-19 04:57, 05:05 | the task; four loops; Equilibrium as trigger; daily 15–30 and 15 minutes; collect all useful loops |
| Sasha's corrections 05:27, 05:37, and Step 4 in detail | 2026-12-19 | canon: lines of shifts, five mechanics, the gate |
| [integral-synthesis.md](./integral-synthesis.md) | 2026-11-24 → | the method |
| [game-level.md](./game-level.md) | 2026-12-19 | the unit, E1–E21 |
| Equilibrium specs | 2026-05 → | weekday, lunar and birthday-year frames |
| [initiation.md](./initiation.md), [path-lens-v0.md](../02-strategy/research/initiation/path-lens-v0.md) | 2026-11-28 | rare rites and mini-arcs; the lunar cycle as the rhythm of the Proving |

## Library of results
*Meta-Template §6b (v3.4): the etalon grows by its own use.*

| Date | Result (link) | Why it entered | What it changed |
|---|---|---|---|
| (none yet; first application: [game-core-loop-2026-12.md](../core/synthesis/game-core-loop-2026-12.md)) | | | |
