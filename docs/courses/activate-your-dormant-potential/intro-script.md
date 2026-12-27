# Your Unfolding Potential (Activate Your Dormant Potential) · Intro script (≤ 2 min spoken)

> **DRAFT, unsigned.** Written for roadmap row 21 slice 2 (issue #1029) by [course-packaging.md](../../templates/course-packaging.md) §3, step 3 of §5, after the finished [Nature example](../nature/intro-script.md). Per that etalon, **Sasha signs the shift line and both scripts word by word before any video is made** (§5 step 3 gate). No video is produced here. Pair file: [outro-script.md](./outro-script.md).
>
> *Where a line is read straight from the course, the source is named. Where it is Evolver's proposal, it says so.*

**Course:** Your Unfolding Potential · `src/data/courses/activateYourDormantPotential.ts` (`/grow/activate-your-dormant-potential`), registry `course-activate-your-dormant-potential`. The title was changed from «Activate Your Dormant Potential» on 2026-11-24; the slug and the path stayed (`COURSE_TITLE` in the data file). The registry calls it a free mini-training (the UI word is «mini-training»).
**Why this course (the pick):** Nature is packaged first. The queue in course-packaging §9 lists next «Activate Your Dormant Potential, Activation of Inner Vision, Consciousness Meets Science, Inspirited Leadership». Of those, Activate Your Dormant Potential is first in that queue, first in the registry (`src/data/modules.ts`, `status: "Live"`), a free course whose video episodes are up (two Body episodes are text-only, no video yet), and has no scripts yet. [trainings-bundles.md](../../specs/shop/trainings-bundles.md) has no live course of its own: its ten trainings are still slots, and the one built training, Inspirited Leadership, is «Coming Soon» (videos in production), and the etalon says packaging waits for the ten.
**Author on camera:** Aleksandr Konstantinov (name and face for beat 1 and beat 6, etalon Q8).
**Placement:** first thing on `/grow/activate-your-dormant-potential`, before the module «Welcome» (episode 00).

---

## 1. The shift, rule 11 (one line, three languages)

*Draft: Evolver's proposal. Built from the course's own card in the registry and the live listing (`src/data/courseSales.ts`, `card.when / before / after`: «I want to grow on purpose» · «only grow by accident» · «pick my path on one map»), and from the course's first episodes (F01E01 «you have to grow first, and then the results follow»; F01E04 «five fundamental paths»: body, mind, emotions, spirit, genius). «Take my next step on it» is added by Evolver. It waits for Sasha's yes.*

- **RU:** **Когда** хочу расти осознанно · **Было:** мог расти только случайно · **Стало:** могу выбрать свой путь на одной карте из пяти путей (дух, ум, эмоции, тело, гений) и сделать на нём следующий шаг.
- **EN:** **When** I want to grow on purpose · **Before:** I could only grow by accident · **After:** I can pick my path on one map of five paths (spirit, mind, emotions, body, genius) and take my next step on it.
- **ES:** **Cuando** quiero crecer a propósito · **Antes:** solo podía crecer por casualidad · **Ahora:** puedo elegir mi camino en un solo mapa de cinco caminos (espíritu, mente, emociones, cuerpo, genio) y dar mi siguiente paso en él.

The same line is said in the Intro, the Outro and on the skill-tree node (etalon §3 rule 3).

---

## 2. The steps, from the course data

Read from `COURSE_MODULES` in `src/data/courses/activateYourDormantPotential.ts`, in the order of `modules`. Step names stay English on screen in every language (the course keeps module and episode titles in English). **Eight modules is more than the etalon's seven** (§10, «where it breaks», 1), so the Intro groups them in three parts and names every module inside its part; the data keeps all eight.

| Step | Module | Episodes (as in the data) | What its videos are about, one line | What it makes possible for the next |
|---|---|---|---|---|
| 1 | Welcome | 00 Welcome | opens the course *(title only: the transcripts file does not hold this video)* | the person is in |
| 2 | Foundations | F00 Introduction · F01E01 The Obvious Secrets of Growth · F01E02 Dormant Potential · F01E03 Growth Acceleration Cycle · F01E04 The Five Paths of Growth · F01E05 The Body Path: Vitality · F01E06 The Path to Emotional Mastery · F01E07 Mind Path: Guide to Clarity · F01E08 The Genius Path · F01E09 Architecture of Spirit · F01E10 Balanced Growth | you grow first and the results follow; potential wakes when you see what is possible; learn, experience, implement, repeat; five paths (body, mind, emotions, spirit, genius) that feed each other; grow all of them together | one map to place the five modules on |
| 3 | Spirit | S00 · S01E01–S01E10 (The Meta-Abilities of Spirit … Your Inner Map) | awareness, sensitivity and character as the three meta-abilities; presence, the master practice, the heart, inner wisdom, an inner map | the base the other paths stand on *(Evolver's reading; the order is open, below)* |
| 4 | Mind | M00 · M01E01–M01E05 (What is Mind? … Our Brain's Glitches) | the mind as a lens; lenses of perception; recognizing your stage; intentional growth; the brain's glitches | see clearly what you are working with |
| 5 | Emotions | E00 · E01E01–E01E04 (The Emotional Slider … Mastering the Storm) | one slider for all feelings; your patterns; processing; staying centred in a storm | feeling without being run by it |
| 6 | Body | B00 · B01E01–B01E03 · B02E01 Excitement as a body signal · B02E02 Energy is received | the body as vessel; vitality; listening to the body; excitement as a signal; energy received, not burned | the vessel that carries the rest |
| 7 | Genius | G00 · G01E01–G01E06 (The Architecture of Genius … The Blueprint of Genius) | the masks, your zone of genius, the genius offer, living it, the six markers | your own gift, on top of the four paths |
| 8 | Closing | Z01 Continue? Yes or No · Z02 How to Integrate This Knowledge | *(titles only: not in the transcripts file)* | the person carries it on |

The one-liners are read from the transcripts (`docs/08-content/activate_your_dormant_potential_transcripts.md`) and the episode titles. Two modules, Welcome and Closing, are known by title only.

**Why this order.** Part of it is the course's own: Foundations opens with the map (F01E04 names the five paths, F01E10 says to grow all of them together), and the five modules after it are those paths. **Not found in any source I read:** why the five paths go Spirit → Mind → Emotions → Body → Genius, when Foundations lists them Body → Emotions → Mind → Genius → Spirit (F01E05–E09). So the script says only «first the map, then each path, then how to carry it on», which the data shows, and no reason for the order of the five. **Open for Sasha:** give that reason in one sentence and it goes into beat 5.

---

## 3. The Intro script

Beats and budget as in etalon §3: total ≤ 120 s, aim ~105 s. On screen, each step name appears as it is said (etalon P5, signaling). The word counts below are measured on the text; the real duration is measured on the recorded cut.

### RU

> Я Александр Константинов. Этот мини-тренинг для тебя, если ты хочешь расти осознанно, а не как получится.
>
> Цель: увидеть свой рост на одной карте. Зачем: сначала растёшь ты, и только потом приходят результаты, а не наоборот.
>
> Сейчас ты, возможно, растёшь случайно. После курса сможешь выбрать свой путь на одной карте из пяти путей и сделать на нём следующий шаг.
>
> Модулей восемь, тремя частями. Первая часть, карта: Welcome и Foundations. Откуда берётся рост, как он ускоряется и какие есть пять путей. Вторая часть, сами пути, по модулю на каждый: Spirit, Mind, Emotions, Body и Genius. Третья часть, Closing: продолжать или нет, и как встроить всё это в жизнь.
>
> Порядок такой: сначала карта, потом каждый путь, потом то, как нести это дальше.
>
> Начни с Welcome. В конце я попрошу о двух вещах: оценить от одного до десяти, насколько ты получил этот сдвиг, и сказать своими словами, как он произошёл.

**Count:** 146 words · at 130–150 words a minute, about 58–67 s.

### EN

> I'm Aleksandr Konstantinov. This mini-training is for you if you want to grow on purpose, not by accident.
>
> The goal: see your growth on one map. Why it matters: you grow first, and only then do the results follow, not the other way round.
>
> Right now you may be growing by accident. After the course you can pick your path on one map of five paths and take your next step on it.
>
> There are eight modules, in three parts. Part one, the map: Welcome and Foundations. Where growth comes from, how it speeds up, and what the five paths are. Part two, the paths themselves, one module each: Spirit, Mind, Emotions, Body and Genius. Part three, Closing: whether to continue, and how to build all this into your life.
>
> They go in this order: first the map, then each path, then how to carry it on.
>
> Start with Welcome. At the end I'll ask two things: how far you got this shift, from one to ten, and how it happened for you, in your own words.

**Count:** 177 words · at 130–160 words a minute, about 66–82 s.

### ES

> Soy Aleksandr Konstantinov. Este mini-entrenamiento es para ti si quieres crecer a propósito, no por casualidad.
>
> El objetivo: ver tu crecimiento en un solo mapa. Para qué: primero creces tú, y solo después llegan los resultados, no al revés.
>
> Ahora quizá estés creciendo por casualidad. Después del curso podrás elegir tu camino en un solo mapa de cinco caminos y dar tu siguiente paso en él.
>
> Son ocho módulos, en tres partes. Primera parte, el mapa: Welcome y Foundations. De dónde viene el crecimiento, cómo se acelera y cuáles son los cinco caminos. Segunda parte, los caminos mismos, un módulo para cada uno: Spirit, Mind, Emotions, Body y Genius. Tercera parte, Closing: si continuar o no, y cómo integrar todo esto en tu vida.
>
> Van en este orden: primero el mapa, luego cada camino, luego cómo llevarlo adelante.
>
> Empieza por Welcome. Al final te pediré dos cosas: cuánto conseguiste este cambio, del uno al diez, y cómo ocurrió en ti, con tus propias palabras.

**Count:** 164 words · at 140–170 words a minute, about 58–70 s.

*Room left in the cap:* each cut is well under 120 s, so a one-sentence reason for the order of the five paths (once Sasha gives it) fits without cutting anything. *Check still to run (etalon §5 step 4, §8 row 1): the real duration of the recorded cut, with `ffprobe`. The cap is on the video, not on the words.*

---

## 4. The rating and the question (shown under the Outro video; the Intro announces them)

Wording is the etalon's proposal (§4, open question Q6), the same as in the Nature scripts: Sasha signs it. The rating is required to save; the words are asked, never forced.

**Rating, 1–10**
- **RU:** Насколько ты получил этот сдвиг: «могу выбрать свой путь на одной карте из пяти путей и сделать на нём следующий шаг»? От 1 до 10. **1** — пока нет. **10** — да, это уже так.
- **EN:** How far did you get this shift: «I can pick my path on one map of five paths and take my next step on it»? From 1 to 10. **1** = not yet. **10** = yes, it is already so.
- **ES:** ¿Hasta dónde conseguiste este cambio: «puedo elegir mi camino en un solo mapa de cinco caminos y dar mi siguiente paso en él»? Del 1 al 10. **1** = todavía no. **10** = sí, ya es así.

**Question, in your own words**
- **RU:** Опиши своими словами, как этот сдвиг произошёл у тебя.
- **EN:** Describe in your own words how this shift happened for you.
- **ES:** Cuenta con tus propias palabras cómo ocurrió este cambio en ti.

---

## 5. The shift on the skill tree

**Line:** the shift sits on the **trunk of the growth tree at T3 «Жизнь видна целиком»** (Whole seen), on branch **②.2 «Тренинг до результата»**, and on the player path it falls **between Q1 (U2) and Q2 (U6)**, as the step that has no node of its own on the Uniqueness line.

**Why this place** *(Evolver's reading, for Sasha to confirm)*:
- [player-path-v1-quests-2026-12.md](../../02-strategy/player-path-v1-quests-2026-12.md) §1 (the table, lines 27–37) walks one lunar round on the Uniqueness line: the arrival call **Q1 · U2 «Дар узнан людьми»** (lines 75–87), then, at beat 2, **Q2 · U6 «Известно, ради чего»** (lines 89–101), whose shift is «сказать одной фразой, что я зажигаю в мире, и сверять по ней свои решения». The Uniqueness line itself names U6 as the same node as T4 ([uniqueness-line-2026-12.md](../../core/synthesis/uniqueness-line-2026-12.md), line 92).
- On the growth tree the trunk runs T1 → T2 → T3 → T4 ([growth-tree-draft-2026-12.md](../../core/synthesis/growth-tree-draft-2026-12.md), line 65): T2 is U2, T4 is U6, and **T3 sits between them**. Its shift is «увидеть свою жизнь по областям и свои ресурсы, назвать одну область и начать с неё» (line 97), with the Когда «хочешь расти и не знаешь, с чего начать». The Unfolding Potential shift is the same move at the scale of the five paths: see growth on one map and start somewhere on it.
- The tree puts mini-trainings on branch **②.2** (line 132: «пройти мини-тренинг до его одного результата и сказать, что теперь делаю иначе»), which hangs from T3, and Q1 to Q2 is the stretch where a player has the sentence about the gift (U1, U2) and is about to ask «ради чего» (U6). A map of growth fits there.
- **So the course is the step between Q1 and Q2:** see the whole map of growth (this course), then say what you light in the world (Q2).

**What the node carries.** The shift line of §1, word for word. The player's rating and own words from the Outro are written to that node on their line of shifts as **self-report**, the weaker kind of evidence (etalon P7, §6 step 3). The stronger proof, an act shown to another person, stays the node's own «Что показать» and is not replaced by the number.

**Gap, said plainly.** Checked 2026-12-27: the player-path file does not mention this course (a search for «Dormant», «Unfolding» and «Academy» finds nothing in it), the eight quests Q1–Q8 hold no «life seen whole» node, and the Uniqueness line has no U-node equal to T3 (its equivalents are T1, T2, T4, T5 and T6 in part, lines 75, 76, 86, 92, 93; not T3). The growth-tree draft predates the registry entry: it says Academy courses are «not in the registry» (row ②.2, line 132), while `course-activate-your-dormant-potential` now is (`src/data/modules.ts`, line 418). So the placement above is Evolver's proposal, not a placed node. **For Sasha:** confirm T3 / ②.2 as the place, and say whether the player path gets a node between Q1 and Q2 or the course stays a branch the player may walk beside it. If the tree later moves or renames the node, only this section changes (etalon §6 step 4).

---

## 6. Open for Sasha

| # | Question | Default if no answer |
|---|---|---|
| 1 | Is the shift line of §1 the one you want, in rule 11, in all three languages? | the draft stands as «Evolver's proposal» and the videos are not cut |
| 2 | The reason for the order Spirit → Mind → Emotions → Body → Genius (§2): yours, in one sentence | none is said; the Intro says only «first the map, then each path, then how to carry it on» |
| 3 | T3 / ②.2 as the place on the tree, and a node between Q1 and Q2 or a side branch (§5)? | yes, T3 / ②.2 as the nearest; the gap row stays open |
| 4 | The rating and question wording of §4 (etalon Q6)? | as written |
| 5 | Eight modules in three parts (§2): fine, or name each module in its own beat? | three parts, every module named inside its part |
| 6 | The course title in the speech: the Intro says «мини-тренинг» and not the title, because the title changed once (2026-11-24) and etalon P6 asks for terms that outlive a change. | no title spoken |

---

*Template: course-packaging draft v0.1 (§3, §4, §5 steps 1–3 and 6) + shift-offer §1b (rule 11) · Version: v0.1 · Shift check: unknown (no video, no person has run it yet).*
