# Activation of Inner Vision · Intro script (≤ 2 min spoken)

> **DRAFT, unsigned.** Written for roadmap row 21 slice 4 (issue #1044) by [course-packaging.md](../../templates/course-packaging.md) §3, step 3 of §5, after the finished [Nature](../nature/intro-script.md), [Activate Your Dormant Potential](../activate-your-dormant-potential/intro-script.md) and [Consciousness Meets Science](../consciousness-meets-science/intro-script.md) examples. Per that etalon, **Sasha signs the shift line and both scripts word by word before any video is made** (§5 step 3 gate). No video is produced here. Pair file: [outro-script.md](./outro-script.md).
>
> *Where a line is read straight from the course, the source is named. Where it is Evolver's proposal, it says so.*

**Course:** Activation of Inner Vision · `src/data/courses/activationOfInnerVision.ts` (`/grow/activation-of-inner-vision`), registry `course-activation-of-inner-vision` (`src/data/modules.ts`, line 477: `status: "Coming Soon"`, `level: "Advanced"` in the data file).
**Why this course (the pick):** Nature, Activate Your Dormant Potential and Consciousness Meets Science have scripts. Of what is left:
- **Activation of Inner Vision** is first in the queue of course-packaging §9 («Activation of Inner Vision, Inspirited Leadership»), and the Consciousness Meets Science pick note already named it as «next». It has a data file with real modules and a draft source doc ([activation_of_inner_vision_course.md](../../08-content/activation_of_inner_vision_course.md)).
- **Inspirited Leadership** (`inspiritedLeadership.ts`) is second in the queue, also «Coming Soon» (10 of its 13 `youtubeId` values are `TBD`), and it is «Training 2 of 5» of the ten YouTube trainings ([trainings-bundles.md](../../specs/shop/trainings-bundles.md) §2), for which the etalon says packaging waits (§0 «Order»).
- **Founder Academy** is in the registry (`course-founder-academy`, `status: "Live"`) but has no file in `src/data/courses/`: it is five recorded sessions, so the etalon's input (a course data file with modules) does not exist for it. It is part of the same ten-trainings wave and is not picked here.
- The ten YouTube trainings are still unbuilt slots (trainings-bundles §4), so none of them can be picked.

**Honest note on timing.** All nine episodes of this course are still `TBD` (videos in production, `courseSales.ts` shows «Videos in production»). The scripts read the course's data and source doc, which are stable, but the Intro and the Outro cannot be recorded or placed before the nine videos exist. **If Sasha wants Inspirited Leadership first,** this file stays as the fourth example.
**Author on camera:** Aleksandr Konstantinov (name and face for beat 1 and beat 6, etalon Q8).
**Placement:** first thing on `/grow/activation-of-inner-vision`, before the first episode of the first module (V01E01 «The Two Axes»). Until one video is uploaded the page shows the contents only (`src/pages/ActivationOfInnerVision.tsx`); the Intro goes with the course page.

---

## 1. The shift, rule 11 (one line, three languages)

*Draft: Evolver's proposal. Built from the course's own card in the live listing (`src/data/courseSales.ts`, `card.when / before / after`: «I face a real situation» · «see it from one side» · «see it whole from 27 positions») and from the course's own spine (source doc, «How to read this file»): the situation chosen in V01E01 is carried through all nine episodes, V02E03 names the ONE irreversible move, V03E03 asks to make it today. «Name the one concrete, irreversible move that lands it» is added by Evolver from that spine. It waits for Sasha's yes.*

- **RU:** **Когда** передо мной реальная ситуация · **Было:** мог смотреть на неё только с одной стороны · **Стало:** могу увидеть её целиком из 27 позиций и назвать одно конкретное необратимое действие, которое воплотит её в реальности.
- **EN:** **When** I face a real situation · **Before:** I could only see it from one side · **After:** I can see it whole from 27 positions and name the one concrete, irreversible move that lands it in reality.
- **ES:** **Cuando** tengo delante una situación real · **Antes:** solo podía verla desde un lado · **Ahora:** puedo verla entera desde 27 posiciones y nombrar el único paso concreto e irreversible que la aterriza en la realidad.

The same line is said in the Intro, the Outro and on the skill-tree node (etalon §3 rule 3).

---

## 2. The steps, from the course data

Read from `AIV_COURSE_MODULES` in `src/data/courses/activationOfInnerVision.ts`, in the order of `modules`. Step names stay English on screen in every language (the course keeps module and episode titles in English). Three modules, so no grouping is needed (etalon §10, «where it breaks», 1).

| Step | Module | Episodes (as in the data) | What its videos are about, one line | What it makes possible for the next |
|---|---|---|---|---|
| 1 | The Twelve | V01E01 The Two Axes · V01E02 The Twelve Dimensions of Seeing · V01E03 The Logos: the Thirteenth | complete seeing needs two axes, Structure (four quadrants) and Depth (essence, significance, consequences); crossed, they give twelve seeing-positions; held all at once, they give a thirteenth, the center that sees what no single position caught | a first complete reading of your situation, which can now itself be looked at |
| 2 | The Octave | V02E01 Seeing the Seer · V02E02 The Meta-Logos: Twenty-Six · V02E03 The Twenty-Seventh: Crystallization | turn the instrument on your own first seeing (what did it under-explore?), then on the critique itself (where did it project?); the twenty-seventh is not a perspective but the moment seeing becomes one irreversible act | the one move you name |
| 3 | The Landing | V03E01 One Substance, Nine Addresses · V03E02 The Instrument: Four Rounds and the Watchdog · V03E03 It Is Done, and It Begins Again | one substance at nine densities, so the move can be traced down to matter and shown where it stalls; the whole instrument in four rounds with a watchdog; make the move today | the move made, and a new octave |

The one-liners are read from the Essence, Body and Practice lines of the nine episodes (source doc, Part 1). The twenty-sixth's science label is left out of both scripts on purpose: the source marks bosonic string theory as a hypothesis (V02E02), and the Intro says only «twenty-sixth», so no hypothesis can be heard as a fact.

**Why this order.** The course does not state one sentence of its own for «why three modules», so none is invented here. What the source holds is the order of the work: «every episode ends in a practice on the viewer's own real situation; the situation chosen in V01E01 is carried through all nine; V02E03 names the ONE irreversible move, V03E03 asks to make it today» (source doc, «How to read this file»), and each episode's hand-off points to the next («Next: the moment the center exists, it can be seen»; «Next: the step that is not a perspective at all»). V02E03 says why the last step must come: «Without the shock, the twenty-six-perspective seeing stays theory forever.» The scripts say only this: first see, then see how you see, then land it. **Open for Sasha:** confirm this is the reason he wants said, or give his own.

---

## 3. The Intro script

Beats and budget as in etalon §3: total ≤ 120 s, aim ~105 s. On screen, each step name appears as it is said (etalon P5, signaling). The word counts below are measured on the text; the real duration is measured on the recorded cut.

### RU

> Я Александр Константинов. Этот продвинутый мини-курс для тебя, если перед тобой реальная ситуация, и ты видишь её только с одной стороны.
>
> Цель: увидеть её целиком, из двадцати семи позиций, и дойти до одного действия. Зачем: один угол легко принять за целое.
>
> Сейчас ты смотришь на ситуацию из одной точки. После курса сможешь увидеть её целиком и назвать одно конкретное необратимое действие, которое воплотит её в реальности.
>
> Шага три. Первый, The Twelve: две оси, четыре квадранта и три глубины, двенадцать позиций, и тринадцатая, центр, который держит все двенадцать сразу. Второй, The Octave: увидеть собственный взгляд со стороны, проверить его на проекции и дойти до двадцать седьмой позиции, где видение становится действием. Третий, The Landing: как это действие опускается в материю, весь инструмент в четырёх раундах и твой шаг сегодня.
>
> Порядок такой же, как у самой работы: сначала увидеть, потом увидеть, как ты видишь, потом воплотить. Одна и та же ситуация проходит через все девять видео.
>
> Начни с выбора: возьми реальную ситуацию, в которой ты сейчас находишься. После каждого видео короткая практика на ней. В конце я попрошу о двух вещах: оценить от одного до десяти, насколько у тебя получился этот сдвиг, и сказать своими словами, как он произошёл.

**Count:** 197 words · at 130–150 words a minute, about 79–91 s.

### EN

> I'm Aleksandr Konstantinov. This advanced mini-course is for you if you have a real situation in front of you, and you only see it from one side.
>
> The goal: see it whole, from twenty-seven positions, and arrive at one action. Why it matters: one angle is easy to mistake for the whole.
>
> Right now you look at the situation from a single point. After the course you can see it whole and name the one concrete, irreversible move that lands it in reality.
>
> There are three steps. One, The Twelve: two axes, four quadrants and three depths, twelve positions, and a thirteenth, the center that holds all twelve at once. Two, The Octave: look at your own seeing from outside, check it for projection, and arrive at the twenty-seventh position, where seeing becomes an act. Three, The Landing: how that act comes down into matter, the whole instrument in four rounds, and your move today.
>
> They go in the order the work itself goes: first see, then see how you see, then land it. The same situation travels through all nine videos.
>
> Start by choosing: take a real situation you are in now. A short practice on it follows each video. At the end I'll ask two things: how far you got this shift, from one to ten, and how it happened for you, in your own words.

**Count:** 228 words · at 130–160 words a minute, about 86–105 s.

### ES

> Soy Aleksandr Konstantinov. Este mini-curso avanzado es para ti si tienes delante una situación real y solo la ves desde un lado.
>
> El objetivo: verla entera, desde veintisiete posiciones, y llegar a una acción. Para qué: un solo ángulo se confunde fácilmente con el todo.
>
> Ahora miras la situación desde un único punto. Después del curso podrás verla entera y nombrar el único paso concreto e irreversible que la aterriza en la realidad.
>
> Son tres pasos. Uno, The Twelve: dos ejes, cuatro cuadrantes y tres profundidades, doce posiciones, y una decimotercera, el centro que sostiene las doce a la vez. Dos, The Octave: mirar tu propio ver desde fuera, revisarlo en busca de proyección y llegar a la posición veintisiete, donde ver se vuelve acto. Tres, The Landing: cómo ese acto baja a la materia, el instrumento completo en cuatro rondas y tu paso de hoy.
>
> Van en el orden del propio trabajo: primero ver, luego ver cómo ves, luego aterrizar. La misma situación recorre los nueve videos.
>
> Empieza eligiendo: toma una situación real en la que estés ahora. Después de cada video hay una práctica corta sobre ella. Al final te pediré dos cosas: cuánto conseguiste este cambio, del uno al diez, y cómo ocurrió en ti, con tus propias palabras.

**Count:** 212 words · at 140–170 words a minute, about 75–91 s.

*Room left in the cap:* each cut is under 120 s, so one line on the watchdog (the check that asks «does this feel right?») or on the AI skill fits without cutting anything. *Check still to run (etalon §5 step 4, §8 row 1): the real duration of the recorded cut, with `ffprobe`. The cap is on the video, not on the words.*

---

## 4. The rating and the question (shown under the Outro video; the Intro announces them)

Wording is the etalon's proposal (§4, open question Q6), the same as in the other three script pairs, with the RU verb form of the Consciousness Meets Science pair (see §6, row 7): Sasha signs it. The rating is required to save; the words are asked, never forced.

**Rating, 1–10**
- **RU:** Насколько у тебя получился этот сдвиг: «могу увидеть ситуацию целиком из 27 позиций и назвать одно конкретное необратимое действие, которое воплотит её в реальности»? От 1 до 10. **1** — пока нет. **10** — да, это уже так.
- **EN:** How far did you get this shift: «I can see a situation whole from 27 positions and name the one concrete, irreversible move that lands it in reality»? From 1 to 10. **1** = not yet. **10** = yes, it is already so.
- **ES:** ¿Hasta dónde conseguiste este cambio: «puedo ver una situación entera desde 27 posiciones y nombrar el único paso concreto e irreversible que la aterriza en la realidad»? Del 1 al 10. **1** = todavía no. **10** = sí, ya es así.

**Question, in your own words**
- **RU:** Опиши своими словами, как этот сдвиг произошёл у тебя.
- **EN:** Describe in your own words how this shift happened for you.
- **ES:** Cuenta con tus propias palabras cómo ocurrió este cambio en ti.

---

## 5. The shift on the skill tree

**Line:** the nearest place is branch **⑨.1 «Со всех позиций»** (hanging from trunk node **T3**). It is not a placed node for this course.

**Why this place** *(Evolver's reading, for Sasha to confirm)*:
- [growth-tree-draft-2026-12.md](../../core/synthesis/growth-tree-draft-2026-12.md) §2, row **⑨.1** (line 162): Когда «решение видится с одной точки», Было «смотреть на вещь только со своей позиции», Стало «прочитать её со всех позиций и закончить одним конкретным действием»; proof «one reading, one act»; carried by `holonic-seeing`, `holonic-prism`, `integral-synthesis`. This is the course's shift at the scale of one course: its Intro and Outro say the same thing (all positions, one concrete act), and its source, the 27-Perspective paper, is the paper behind the holonic-seeing instrument (V03E03 hands the learner that skill). The Outro's rating and own words are exactly «the one reading, the one act», said by the player.
- Branch **⑨** is Evolver's own addition to the tree, still open in §6 point 3 of that file (line 512: «Keep, fold into ⑦ and ②, or drop?»). If Sasha folds it, the place moves with it (etalon §6 step 4).
- The course's other possible place is **②.2** «Тренинг до результата» (line 132), where the other mini-trainings sit. It says «finish a mini-training to its one result», which every course shares; ⑨.1 says what this course's result is, so ⑨.1 is the proposal and ②.2 the fallback.

**What the node carries.** The shift line of §1, word for word. The player's rating and own words from the Outro are written to that node on their line of shifts as **self-report**, the weaker kind of evidence (etalon P7, §6 step 3). The stronger proof, an act shown to another person, stays the node's own «Что показать» (here: the one move the person named and made) and is not replaced by the number.

**Gap, said plainly.** Checked 2026-12-28: a search for «inner vision», «Activation of Inner» and `course-activation` in the growth-tree draft, the player-path file ([player-path-v1-quests-2026-12.md](../../02-strategy/player-path-v1-quests-2026-12.md)) and the Uniqueness line ([uniqueness-line-2026-12.md](../../core/synthesis/uniqueness-line-2026-12.md)) finds no mention of this course or its registry module `course-activation-of-inner-vision`. So the placement above is Evolver's proposal, not a placed node. **For Sasha:** confirm ⑨.1 as the place, or name another.

---

## 6. Open for Sasha

| # | Question | Default if no answer |
|---|---|---|
| 1 | Is the shift line of §1 the one you want, in rule 11, in all three languages? In particular the «one concrete, irreversible move» half, which Evolver added from the course's spine. | the draft stands as «Evolver's proposal» and the videos are not cut |
| 2 | Is the reason for the order (§2), taken from the course's spine and hand-offs, the one you want said, in your words? | «first see, then see how you see, then land it», as written |
| 3 | ⑨.1 as the place on the tree, ②.2 as the fallback, or another (§5)? | yes, ⑨.1; the gap row stays open |
| 4 | The rating and question wording of §4 (etalon Q6)? | as written |
| 5 | The pick: this course (first in the §9 queue, videos in production) before Inspirited Leadership, with the Intro and Outro recorded only once the nine videos are up? | this course, as written |
| 6 | The Intro says «продвинутый мини-курс» (the data file's `level: "Advanced"`) and does not speak the course title, as in the other Intros (etalon P6: terms that outlive a change). It does **not** say «after Integral Mystery School», no price and no unlock: the source calls that gating «a label only for now». Keep it so? | no title, no gating, no price spoken |
| 7 | The RU rating question reads «Насколько у тебя получился этот сдвиг», as in the Consciousness Meets Science pair, and not the etalon's gendered «Насколько ты получил этот сдвиг» (`.agent/anti-ai-style.md`). The Nature and Activate Your Dormant Potential pairs still carry the etalon's form. One change for all four and the etalon? | this file only |
| 8 | The Outro (and the Intro, beat 6) leave out three things the source holds: the hand-off of the holonic-seeing skill to the learner's AI (V03E03), the Kabbalah and string-theory numerology of the twenty-sixth (string theory is a hypothesis in V02E02), and any live format (the source asks, «should V03E03 hand off to a live format?»). Say which, if any, belong in beat 5. | left out |
| 9 | The scripts say «positions» («двадцати семи позиций», «twenty-seven positions»), while the source says «27 perspectives» and the card says «27 positions». Keep «positions»? | yes, as the card says |

---

*Template: course-packaging draft v0.1 (§3, §4, §5 steps 1–3 and 6) + shift-offer §1b (rule 11) · Version: v0.1 · Shift check: unknown (no video, no person has run it yet).*
