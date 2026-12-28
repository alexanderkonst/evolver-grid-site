---
protocol: etalon/v1
id: course-packaging
button: "A course that opens with its promise and closes with your own shift (candidate label)"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: course-as-app
etalon: "Every finished course is packaged the same way: an Intro video before it, an Outro video after it, a 1–10 rating of the shift with the person's own words, and the shift placed on the skill tree"
calibration: "A first-time person who finishes a packaged course can say its goal, its shift and its steps in their own words, and their rating and words are saved for that person and that course"
attunement: "Read the course data, say its shift in rule 11, name its steps and their order, write the Intro and the Outro, and wire the rating, the words and the skill-tree node"
input: "A finished course (its data file in src/data/courses/, its registry entry) and its author's signed shift line, or a draft of it marked as a draft"
output: "An Intro script and an Outro script (each ≤ 2 min), the two videos in place before and after the course, a rating-and-words screen with saved answers per person and course, and the course's shift as a node on the skill tree"
examples: []
feeds: [testimonial-clips]
shift: "187 The Packaged Shift (also 185 The Visible Shift; candidates for Sasha to confirm)"
summary: "How a finished course is packaged: Intro video before it (goal, why, the shift in rule 11, the named steps, why they go in this order), Outro video after it (the same steps again, the 1–10 rating of the shift, the person's own words on how it happened), both ≤ 1.5–2 min; the rating and words saved per person and course; the shift placed on the skill tree; best practices cited"
status: "draft v0.1 (2026-12-20; etalon only, no course packaged yet; the videos wait for the ten YouTube-training courses; roadmap row 21)"
when:
  - task: "Package a finished course or mini-training: its Intro and Outro videos (≤ 2 min each), the 1–10 shift rating with the person's own words, and its shift on the skill tree"
    at: "(draft v0.1; the etalon is written, the videos wait for the ten YouTube courses; roadmap row 21)"
changes: "add-only 2026-12-28 (row 36a, course 2, no version bump): §9 row Uniqueness (scripts drafted with the course, before the build); §12 genealogy row fifth run; add-only 2026-12-28 (roadmap row 36a, no version bump): §9 Inspirited Leadership row updated (scripts aligned, 11 of 13 videos, #1075); §12 genealogy row for the fourth run"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Course packaging: an Intro before, an Outro after, the shift rated in the person's words

> **DRAFT v0.1.** Button (= the result), candidate, awaits Sasha and the [linguistic-etalon.md](./linguistic-etalon.md) check: **A course that opens with its promise and closes with your own shift.** Source: Sasha, 2026-12-19 18:05 MST, voice message, verbatim in [roadmap.md](../02-strategy/roadmap.md) «Step 21 in detail» (the working name «упаковка курсов» is his: «прописал эталон для упаковки курсов»); roadmap row 21 (Autopilot); issue #776. Built through [template-creation.md](./template-creation.md); routed by [template-router.md](./template-router.md).
>
> *Where a line is Sasha's, it is quoted. Where it is Evolver's reading, it says «AI reading» or *(guess)*. Wording of the questions, the data fields and the order at the end are proposals until Sasha signs them (§10).*

**Contract (rule 11, [shift-offer.md](./shift-offer.md) §1b; the contract of roadmap row 21, issue #776):**
**Когда** автор или игрок проходит курс на платформе · **Было:** мог пройти курс без вступления и итога · **Стало:** могу получить Intro до курса и Outro после, оценить сдвиг 1–10 и описать своими словами, как он случился.

## Meta-description
- **Level / parent:** L2 · Content & Transmission · parent: [course-as-app.md](./course-as-app.md) (the app with one result, whose loop this etalon wraps with its first and last minute); it sits in the learning space next to [course-update.md](./course-update.md) (the update loop) and [course-landing.md](./course-landing.md) (the doorway). No L0 / L1 file is changed (template-creation §6, rule 7.6).
- **Lens(es):** **Ideal Forms** (one packaging for every course: the same two videos, the same two questions) with **Causal** (goal → steps → shift → rating → own words → skill tree)
- **Shift carried:** **PST 187 The Packaged Shift** (nearest; candidate, for Sasha to confirm) and 185 The Visible Shift (the person sees their own shift in numbers and in words) · **before:** a course starts at episode one and stops at the last episode; the person has no stated goal at the start and no named result at the end, and the author never learns what the shift was for them · **after:** every course opens with a short Intro (goal, why, shift, steps, order) and closes with a short Outro (the steps again, the rating, the person's words); the course is a shift, a button, an app, and the shift sits on the skill tree · **check:** a first-time person who finishes a packaged course says the goal, the shift and the steps in their own words; their rating and words are saved for that person and that course; a judge who did not build the packaging finds all of it live (§8)
- **What emerges:** a shelf of courses that each state their promise in the first two minutes and measure it in the last two, with the person's own words as the record
- **As a part of the whole:** the Meta-Template sees a transmission with a clear door in and a clear door out. [course-as-app.md](./course-as-app.md) gives the course a result; this etalon makes the person *meet* the result at the start and *report* it at the end
- **Siblings / repeats:** [course-as-app.md](./course-as-app.md) (parent; steps 6–7: closing infographic, invitation into the game), [course-update.md](./course-update.md) (a new module changes the steps, so the Intro and Outro are re-checked, §7), [course-landing.md](./course-landing.md) (the promise line is the same line), [course-from-source.md](./course-from-source.md) (building the course; episode format), [testimonial-clips.md](./testimonial-clips.md) (the person's words can become a testimony, with their yes), [transformation-results.md](./transformation-results.md) (0–10 in the client's words, the private-client cousin), [honest-judge.md](./honest-judge.md) (the check, §8), [shift-offer.md](./shift-offer.md) §1b (rule 11), [infographic.md](./infographic.md), [../core/synthesis/growth-tree-draft-2026-12.md](../core/synthesis/growth-tree-draft-2026-12.md) (the skill tree)
- **Version · last changed · applied in:** draft v0.1 · 2026-12-20 · not yet applied (§9: the first run is Nature, after the ten YouTube courses). Change log: §12

### Awakened holon: four fields (§6a)
- **Input:** A finished course: its data file `src/data/courses/<course>.ts` and its registry entry in `src/data/modules.ts`; the author's signed shift line in rule 11 (or a draft marked as a draft).
- **Output:** An Intro script and an Outro script, each ≤ 2 min; the two videos placed before and after the course; the rating-and-words screen with answers saved per person and course; the course's shift as a node on the skill tree.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** L2 · Content & Transmission, parent [course-as-app.md](./course-as-app.md); siblings [course-update.md](./course-update.md), [course-landing.md](./course-landing.md), [course-from-source.md](./course-from-source.md); feeds [testimonial-clips.md](./testimonial-clips.md); checked by [honest-judge.md](./honest-judge.md).

**Why it exists.** Sasha, 2026-12-19: the courses built lately («как Nature … последние курсы которые мы на платформу поставили») lack two things, an Intro and an Outro. Without them a person enters without knowing the goal, leaves without naming what changed, and the course cannot say how far its shift reached. With them the course is what he calls it: «как кнопка, как сдвиг, как продукт», and the person has «чёткое понимание какое он сдвиг получил».

---

## 0. How to run it (copy one line)

Hark (or Sasha) opens one @claude issue per course with this line. The agent does the steps in §5 that are documents and data; the videos follow the author's gates.

```
Template: course-packaging. Run docs/templates/course-packaging.md for: <course slug>. Shift line (rule 11): <signed line, or "draft: Evolver's proposal">. Author on camera: <yes / no>.
```

Doubts go into the PR body as open questions. The agent never stops to ask.

**Order (Sasha, 2026-12-19 18:05 MST):** this etalon is written now. Packaging the courses starts **after the ten YouTube-training courses are built** ([trainings-bundles.md](../specs/shop/trainings-bundles.md)), so all courses are packaged in one wave: first the ones already on the platform (Nature first), then each new one.

---

## 1. What a packaged course is

| Part | What it is | Where it lives | Rule |
|---|---|---|---|
| **Intro video** | ≤ 1.5–2 min, before the first module | first thing on `/grow/<slug>` (§3) | goal, why, shift, steps, order (§3) |
| **The course** | the modules and episodes as they are | `src/data/courses/<course>.ts` → `modules` | untouched by packaging |
| **Outro video** | ≤ 1.5–2 min, after the last module | after the last episode (§4) | the same steps again, then the two questions |
| **Rating + words** | 1–10 and the person's own words | saved per person and per course (§5) | asked at the end of the Outro |
| **Skill-tree node** | the course's shift in rule 11 | the skill tree (§6) | the rating and words are the person's mark on it |

**Words, so nothing collides** *(AI reading of what the code already holds)*. «Intro» and «Outro» are Sasha's words for the two packaging videos. In the code they are already taken twice: `CourseConfig.outro` is the **door** shown after the last episode (a title, a body and a button leading to the next place, `src/data/courses/types.ts`), and the Nature course has two *content* modules named `intro` (N01 «Nothing Is Wrong With You») and `outro` (O01 «Read Your Now», `src/data/courses/nature.ts`). Neither is the packaging video. In this etalon they are called the **Intro video** and the **Outro video**. A new field, e.g. `CourseConfig.packaging: { intro, outro }`, is a proposal for the build issue and does not touch the door or the content modules (§10, Q4).

---

## 2. Best practices, researched and cited

What the sources say, what the etalon takes from each. Sources are institutional guides and published studies found on 2026-12-20; where I read only a summary or an abstract, it says so. Most intro-video guidance is practitioner advice, not experiment; the published research is on video length and style, on multimedia learning, and on self-report design.

| # | Practice | Source | What this etalon does with it |
|---|---|---|---|
| P1 | An intro states the course's **purpose and goals**, why it matters, how it is built and organised, and the measurable objectives; it does **not repeat the syllabus** | [Pitt Teaching Center, Creating introduction videos](https://teaching.pitt.edu/resources/creating-introduction-videos/) | the Intro holds goal, why, shift, steps and order (§3), and no module-by-module reading of the page |
| P2 | Learners should be **introduced to the purpose and structure of the course**, and it should be clear how to start | [Quality Matters rubric](https://www.qualitymatters.org/sites/default/files/PDFs/StandardsfromtheQMHigherEducationRubric.pdf), Standards 1.1 and 1.2 (the standard texts as quoted in search summaries; I did not open the full rubric, which is restricted, and the edition numbering varies, see the [IU copy of the 6th edition](https://teachingonline.iu.edu/doc/QM%20Rubric%206th%20Edition.pdf)); the rubric states objectives as **measurable outcomes** (2.1) and aligned with the rest | Intro beats 4–6 name the structure and the first move; the shift is stated as an ability one can check (rule 11) |
| P3 | An intro should **engage attention and focus thought on what will be covered**, and show the instructor's face | [Penn State, Instructional Video Guide: introduce and orient](https://instructionalvideoguide.psu.edu/introduceorient/course-lesson-module-or-unit) (the guide gives no length) | Intro beat 1 starts with the person's situation; the author is on camera, name and face (template-creation §3 line 7, Sasha 2026-12-16) |
| P4 | **Keep it short.** Shorter videos are much more engaging; informal talking-head video beats slides alone. Intro-video guides land between about 2 and 5 minutes | Guo, Kim and Rubin, *How Video Production Affects Student Engagement* (ACM Learning at Scale 2014, [DOI 10.1145/2556325.2566239](https://doi.org/10.1145/2556325.2566239); abstract read, the 6.9 M sessions study; I did not verify the per-length figures, so none is quoted here); [Ohio State course-intro guide](https://elearning.ehe.osu.edu/?p=5513) (about 2–4 min, highlight the objectives rather than read them); [Adler guidance](https://edi.sites.adler.edu/?p=3133) (under 3 min, citing Guo et al. and Mayer) | Sasha's cap of 1.5–2 min each is stricter than every guide above, and it is the rule (§3, §4) |
| P5 | **Name the main concepts before the lesson** (pre-training), **break it into learner-paced segments** (segmenting), **mark what matters** (signaling) | Mayer's principles of multimedia learning, summarised at [Buffalo CATT](https://www.buffalo.edu/catt/develop/theory/multimedia-learning.html) and in [Mayer's own list of research-based principles](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf) | the Intro names each step and what its video is about, before the person meets it; the course stays in its modules; each step name is shown on screen as it is said |
| P6 | **Avoid dates and terms** so the video outlives the term | Pitt (above); [Kent State](https://www.kent.edu/kso/create-course-introduction-video) | no date, no version number, no price in either video; one exception: the step list changes only through [course-update.md](./course-update.md) (§7) |
| P7 | Ask the person for their **own words** and a **specific comment**; a score alone says little, and **reaction data does not show that learning happened** | [Cathy Moore on the Kirkpatrick model](https://blog.cathy-moore.com/what-is-the-kirkpatrick-model/); [Valamis on Kirkpatrick](https://www.valamis.com/hub/kirkpatrick-model) | the rating is paired with the person's own account of how the shift happened (§4, §5); the rating is **self-report**, so the proof of the shift lives on the skill-tree node, not in the number (§6) |
| P8 | **Response-shift bias:** people re-read the scale between a before and an after score, so a plain pre/post self-rating can mislead; asking the *before* retrospectively, at the same moment as the *after*, uses one frame of reference. A 2011 randomized study found that adding then-test questions can change the post-test answers, so the cure has a cost | Howard (1980), [*Response-Shift Bias*, Evaluation Review](https://journals.sagepub.com/doi/abs/10.1177/0193841X8000400105); [Quality of Life Research, 2011](https://link.springer.com/doi/10.1007/s11136-011-9952-1) (abstract not read in full) | the default is Sasha's single 1–10 «how far did you get the shift»; the retrospective «before» rating is an **optional second question** (§10, Q2), his call |

**What I did not find:** a single study that fixes the best length of a course *intro* or *outro* video. The 1.5–2 min cap comes from Sasha, and the sources above only agree that shorter is better. No source here was found on outro videos as such; the Outro is built from P1 (the recap), P5 (the same named steps again) and P7–P8 (the rating and the words).

---

## 3. The Intro video (before the whole course, ≤ 1.5–2 min)

Sasha, 2026-12-19: the video must say «какая цель обучения, зачем человеку это, что он получит конкретно, как будет сдвиг», describe «через какие основные шаги человек получит этот сдвиг», and how it looks across the modules: «почему модули разделены, почему курс разделён именно в такую последовательность», naming «эти шаги, о чём каждое видео».

| Beat | What is said | Time (budget; total ≤ 120 s, aim for ~105 s) | Source |
|---|---|---|---|
| 1 | **Who speaks, and who it is for:** the author's name and face, and the person's situation in one line (the **Когда** of the shift) | 10 s | P3; Sasha |
| 2 | **The goal and why it matters to the person** | 15 s | Sasha; P1 |
| 3 | **What they get, concretely: the shift in rule 11** (Было: мог … → Стало: могу …) | 20 s | Sasha; shift-offer §1b |
| 4 | **The main steps** that lead to the shift, each **named with what its video is about** (one line per module) | 35 s | Sasha; P5 pre-training |
| 5 | **Why the course is split this way and goes in this order** (what each step makes possible for the next) | 15 s | Sasha |
| 6 | **How to walk it:** the first move now, the practice that comes with it, and that at the end the person will rate the shift and say in their own words how it happened | 10 s | P2; Sasha |

A rough guide *(AI reading)*: at a calm 130–150 words a minute, 105 s is about 230–260 spoken words. Measure the real cut; the cap is on the video, not on the words.

**Rules.**
1. **The steps come from course data.** One line per `CourseModule` in the order of `modules`, with its episodes' real titles. Never typed from memory. If the course has no explicit reason for its order, the author gives it in one sentence at the sign step (§5 step 3); the agent does not invent one.
2. **No claim beyond the course's own source** (course-landing §3 voice): no guaranteed outcome, no price, no date, no version.
3. **The shift is said in the same words** as the landing's promise line and the skill-tree node (one line, three places, §6).
4. **Plain words, gift first** ([course-landing.md](./course-landing.md) §3, [module-form.md](./module-form.md) §12.2): no pomp, no «transformational journey».
5. **The language of the course.** One cut per language the course ships in (`src/locales/{en,ru,es}`), the same beats.
6. **On screen:** each step's name appears as it is said (P5 signaling); the author's face for beat 1 and 6.

**Script skeleton** (fill each bracket from the course data; this is the form, not a course):

> [Name], [one line on who I am]. This is for you if [Когда]. The goal: [goal in one line], because [why it matters to them]. Today you [Было: мог …]. After this, [Стало: могу …]. You get there in [N] steps. Step one, [module title]: [what its videos are about]. Step two, … [one line each]. They go in this order because [why]. Start with [first move]. At the end I will ask you two things: how far you got, from one to ten, and how it happened for you, in your own words.

---

## 4. The Outro video (after the whole course, ≤ 1.5–2 min)

Sasha: «в Outro нужно это заново покрыть, то есть мы прошли такие-то шаги с целью какой-то, чтобы получить такой-то сдвиг», then «дать человеку оценку проставить, насколько он считает, что он этот сдвиг получил, от 1 до 10», and «попросить у него описать его опыт, как у него этот сдвиг произошёл для него самого, его словами».

| Beat | What is said | Time (budget; total ≤ 120 s) | Source |
|---|---|---|---|
| 1 | **The goal and the steps again:** «we went through these steps» with each step in one line, as in the Intro | 35 s | Sasha; P5 |
| 2 | **The shift again** in rule 11: Было → Стало | 15 s | Sasha |
| 3 | **The rating question:** how far did you get this shift, 1 to 10 | 15 s | Sasha; P8 |
| 4 | **The own-words question:** how did this shift happen for you, in your words | 15 s | Sasha; P7 |
| 5 | **What next:** the door at the end of the course (`CourseConfig.outro`) and the invitation into the game ([course-as-app.md](./course-as-app.md) step 7) | 15 s | course-as-app |

**The two questions** (proposed wording, Sasha signs it; shown as a screen under the video, in the course's language):
- **Rating.** «Насколько ты получил этот сдвиг — *[Стало: могу …]*? От 1 до 10.» Anchors: 1 = «пока нет», 10 = «да, это уже так». One tap, required to save.
- **Own words.** «Опиши своими словами, как этот сдвиг произошёл у тебя.» A free text box. Asked, never forced: an empty answer is allowed (§10, Q3).

**Order at the end** *(AI reading, a proposal)*: last episode → **Outro video + the two questions** → the course's closing infographic (course-as-app step 6) → the door (`CourseConfig.outro`) and **Enter the game** (course-as-app step 7, which needs Sasha's yes to its exact change before building). The Outro never replaces the closing infographic; it stands before it.

---

## 5. The steps (Wizard)

Each step: **input → output · who acts · Sasha's gate.** «Agent» is Claude Code or Codex from an @claude issue; Hark opens the issue and checks the PR.

1. **Find the course and its shift.**
   - **Input:** the slug. **Output:** the course's data file, its registry entry, its landing entry (if any), and its shift as one rule-11 line: taken from the registry or landing promise, or from its source doc; if none exists, a **draft** marked «Evolver's proposal». **Who:** agent. **Gate:** the shift line is the author's: the draft waits for Sasha's yes.
2. **Name the steps and why this order.**
   - **Input:** `CourseConfig.modules`. **Output:** a table: step number, module title, what its videos are about in one line, what it makes possible for the next step. **Who:** agent drafts from the data, and marks any «why this order» it cannot read in the data as an open question. **Gate:** the author gives or confirms the reasons.
3. **Write the two scripts** (§3, §4) with the time budgets.
   - **Input:** steps 1–2. **Output:** `docs/08-content/<course>_packaging.md` (one file per course: Intro script, Outro script, the two questions, the step table). Word count and an estimated duration are written under each script. **Who:** agent. **Gate:** **Sasha signs both scripts word by word before any video is made** (the rule of [course-update.md](./course-update.md): nothing unsigned).
4. **Make the two videos.**
   - **Input:** the signed scripts. **Output:** two videos, each ≤ 120 s, measured on the file (`ffprobe -v error -show_entries format=duration -of csv=p=0 <file>`), with step names on screen, in each language the course ships in. The author is on camera for beats 1 and 6 of the Intro (name and face). **Who:** author records, or the production route of [course-from-source.md](./course-from-source.md) §Production line (NotebookLM) for the step list; the face and voice are the author's. **Gate:** Sasha's yes to publish (unlisted by default, as in course-update step 5).
5. **Place them in the course (a build issue).**
   - **Input:** the two video ids and the signed question wording. **Output:** one PR through [spec-handoff.md](./spec-handoff.md): the Intro first on `/grow/<slug>`, the Outro after the last episode with the two questions under it; the answers saved (§5a). **Who:** Claude Code. **Gate:** the PR is reviewed; the field names are the build issue's, not this file's.
6. **Put the shift on the skill tree** (§6).
   - **Input:** the signed shift line, the course's registry id. **Output:** one node on the tree and its link to the course. **Who:** agent. **Gate:** the node's place is Sasha's call when the tree has no fitting place.
7. **Check with the judge** (§8). **Who:** a judge who did not build it. **Gate:** PASS, or the course returns to step 3, 4 or 5.
8. **Update this etalon** after each course: a dated line in §9 and, if a rule changed, in §12.

### 5a. What is saved

One record per **person and course** *(proposal; table and field names belong to the build issue)*:

| Field | Content |
|---|---|
| person | the signed-in player (a guest is asked to sign in to save; never saved anonymously under a made-up id) |
| course | the course slug **and its version at the time** (courses are living, [course-update.md](./course-update.md): a rating of v1.0 and one of v1.3 are not the same) |
| rating | an integer 1–10, required to save |
| words | the person's own text, may be empty |
| when | created and last changed (a person may change their answer; keeping the history is open, §10, Q5) |

**Who may read it.** The person and Sasha (the author). Nothing public, no average on a landing, and no quotation anywhere without the person's own yes (the rule of [testimonial-clips.md](./testimonial-clips.md); the words then feed that etalon as a candidate testimony). Counts and averages for the author's view are fine; showing them publicly is Sasha's decision.

---

## 6. The shift on the skill tree

Sasha: every course «расположен на skill tree», and the tree «в первую очередь повторяет фрактальное отражение пяти элементов, пяти путей человека основных и отражает области качества жизни», and «конечно он живой, будет развиваться».

*(AI reading, to confirm.)* The tree's own law is that a **node is one shift and one proof**: «Что я теперь могу» (the shift, rule 11) and «Что показать» (the proof) are two views of one node ([growth-tree-draft-2026-12.md](../core/synthesis/growth-tree-draft-2026-12.md) §0 and the skill=quest primitive, [skill-quest-primitive-2026-12.md](../core/synthesis/skill-quest-primitive-2026-12.md)). Progress is shown as **lines of shifts on one trajectory**, not as lit stars (Sasha, 2026-12-19 05:27 MST: «нет, не надо никакого загорающегося дерева»). So for a packaged course:
1. **Find its place.** Look up the course's registry module (`course-<slug>` in `src/data/modules.ts`, and its row in the growth-tree draft §3, where every registry module is placed with its rule-11 line). The place carries the path (element) and the area of life the tree already gives it. If the course has no placed node, that is a **gap row** for Sasha, not a guess.
2. **The node's shift is the course's shift**, word for word the line said in the Intro and the Outro (§3 rule 3).
3. **The person's mark on it is their own:** the rating and their words from the Outro are written to that node on their line of shifts. They are **self-report**, the weaker kind of evidence (P7); the stronger proof, an act shown to another person, is the tree's own «Что показать» and is not replaced by the number.
4. **The tree is alive:** a node added, moved or renamed on the tree changes nothing in this etalon except the place found in step 1.

---

## 7. How it meets the other course etalons

| Etalon | Link |
|---|---|
| [course-as-app.md](./course-as-app.md) | packaging wraps the app's loop: the Intro opens it, the Outro closes the course before the closing infographic (step 6) and the invitation into the game (step 7) |
| [course-update.md](./course-update.md) | **when an update adds, removes or reorders a module, the step list changes**, so its step 8 («every surface reads the new version») also checks the Intro and the Outro: if the step list or the shift line changed, the scripts are re-signed and the videos re-cut; if only an episode inside a module changed, they stay |
| [course-landing.md](./course-landing.md) | the landing's promise line is the shift line of the Intro; the three say it in the same words |
| [testimonial-clips.md](./testimonial-clips.md) | a person's own words from the Outro can be a testimony, only with their yes |
| [honest-judge.md](./honest-judge.md) | the check of §8 |

---

## 8. Definition of Done, and what the judge checks (per packaged course)

The judge is a separate agent that did not build the packaging, and the course is not «packaged» without its PASS ([honest-judge.md](./honest-judge.md), [autopilot-button.md](./autopilot-button.md) §1.2). It reads the contract, then walks it live as a tester and as a first-time person.

**Contract of a packaged course** (rule 11, filled per course): **Когда** [the person takes <course>] · **Было:** мог [the course's Было] · **Стало:** могу [the course's Стало], и вижу, как далеко я дошёл.

| # | Check | Evidence |
|---|---|---|
| 1 | The Intro exists, is first on `/grow/<slug>`, and is ≤ 120 s | the file's duration (`ffprobe`), a screenshot of the page |
| 2 | The Intro says: the goal, why it matters, the shift in rule 11, the steps by name with what each video is about, and why this order | the transcript against §3 beats 2–5 |
| 3 | The Outro exists, comes after the last episode, and is ≤ 120 s | duration, screenshot |
| 4 | The Outro repeats the steps and the shift, then asks the rating (1–10) and the own-words question | the transcript against §4 beats 1–4 |
| 5 | The steps named in both videos are the course's real modules in their real order | the videos against `modules` in the data file |
| 6 | A real or test person gives a rating and words, and **both are saved** for that person and that course; reloading shows them | the saved record, quoted |
| 7 | The shift is a node on the skill tree, with the same line as the Intro, linked to the course | a screenshot of the node and of the line |
| 8 | A first-time person who finished the course says the goal, the shift and the steps in their own words | the person's words, quoted (the Shift check of this etalon) |
| 9 | No date, version or price in either video; the signed scripts exist in the corpus | the transcripts; `docs/08-content/<course>_packaging.md` |
| 10 | The six Bar conditions of the roadmap hold (player path, shift on the tree in rule 11, the hidden initiation unnamed, cult check, design finished to the etalon bar, walked live on phone and desktop) | the judge's table |

Any FAIL returns the course to step 3, 4 or 5 of §5.

**Check of this etalon (the one a roast reads):** a fresh agent given only this file and one finished course produces the script file of step 3 and the step table without a question that a source here answers (the check of template-creation §4 line 5). *Not yet run.*

---

## 9. Where it applies

The queue, in Sasha's order. Nothing is packaged yet; this PR writes the etalon only.

| Course | Where | Status |
|---|---|---|
| Nature | `src/data/courses/nature.ts` (first, Sasha) | not packaged · scripts drafted and unsigned (issue #1017): [Intro](../courses/nature/intro-script.md), [Outro](../courses/nature/outro-script.md); no video · note: its content modules `intro` and `outro` stay as they are (§1, Words) |
| Activate Your Dormant Potential (now «Your Unfolding Potential») | `src/data/courses/activateYourDormantPotential.ts` (second, the first live course after Nature in this queue) | not packaged · scripts drafted and unsigned (issue #1029): [Intro](../courses/activate-your-dormant-potential/intro-script.md), [Outro](../courses/activate-your-dormant-potential/outro-script.md); no video · note: eight modules, so the Intro groups them in three parts (§10, «where it breaks», 1) |
| Consciousness Meets Science | `src/data/courses/consciousnessMeetsScience.ts` (third: live, all 15 videos up) | not packaged · scripts drafted and unsigned (issue #1038): [Intro](../courses/consciousness-meets-science/intro-script.md), [Outro](../courses/consciousness-meets-science/outro-script.md); no video · note: five modules, so no grouping is needed |
| Inspirited Leadership | [Course outline](../08-content/inspirited_leadership_course.md) | not packaged · scripts drafted and unsigned (issue #1049): [Intro](../courses/inspirited-leadership/intro-script.md), [Outro](../courses/inspirited-leadership/outro-script.md) · shift line aligned with the skill tree and the card, draft, Evolver (2026-12-28, row 36a, [audit](../courses/inspirited-leadership/audit-2026-12-28.md)) · 11 of 13 episode videos up · Intro block and Outro form live (row 21); video slots: issue #1075 |
| Activation of Inner Vision | [Course outline](../08-content/activation_of_inner_vision_course.md) | not packaged · scripts drafted and unsigned (issue #1052): [Intro](../courses/activation-of-inner-vision/intro-script.md), [Outro](../courses/activation-of-inner-vision/outro-script.md) · «Coming Soon», videos in production (9 of 9 `TBD`) |
| Uniqueness (ten trainings, course 2) | [Course outline](../courses/uniqueness/course.md) | not packaged · scripts drafted with the course, unsigned (row 36a, 2026-12-28): [Intro](../courses/uniqueness/intro-script.md), [Outro](../courses/uniqueness/outro-script.md) · shift line draft, Evolver, one line for tree, card (short form), Intro and Outro from the start · 0 of 13 videos · page not built |
| The ten YouTube-training courses | [trainings-bundles.md](../specs/shop/trainings-bundles.md) | not built yet; **packaging waits for them** (§0 Order) |

**First run (planned).** A dated line goes here after Nature: what the Intro and Outro were, the real durations, the first ratings and words (anonymous by default), and the Shift check (yes / no / unknown).

---

## 10. Where it breaks, and open questions for Sasha

**Where it breaks.** (1) The 1.5–2 min cap is tight for a course with many modules: the step list can eat the whole Intro. If a course has more than about seven steps, group them into the course's own units in the Intro (the data keeps all of them). (2) A self-rating is self-report: people may rate high to be kind, or low because they now see more (response shift, P8). The skill-tree proof is the answer, not the number. (3) `CourseConfig.outro` and the content modules named intro / outro already exist (§1): a careless build can overwrite the door. (4) A living course changes: the videos can drift from the steps until §7 catches it.

| # | Question | Default if no answer |
|---|---|---|
| Q1 | Level and parent: L2 · Content & Transmission, parent course-as-app, next to course-update? | yes, as written |
| Q2 | Add the retrospective «before» rating beside the «after» (P8)? | no: the single 1–10 as you said it; revisit after 20 ratings |
| Q3 | Is the own-words box optional (empty allowed) and the rating required? | yes |
| Q4 | Code names: `CourseConfig.packaging: { intro, outro }` so the door `outro` and the content modules keep their meaning? | yes, left to the build issue |
| Q5 | If a person changes their rating later, keep the history? | keep only the last, with its date |
| Q6 | The anchors of 1 and 10 and the two question wordings of §4, in RU, EN, ES: signed by you? | proposed as written until you edit them |
| Q7 | The order at the end: Outro video + questions, then the closing infographic, then the door and **Enter the game**? | yes (Enter the game still needs your yes to its exact change) |
| Q8 | The author on camera for the Intro (name and face), or the NotebookLM voice only? | the author on camera, per template-creation §3 line 7 |
| Q9 | The name: «Course packaging» (RU «Упаковка курса», ES «Empaquetado del curso») through the Linguistic ETALON? | name pending its card; «упаковка курсов» is your own word |
| Q10 | The three candidate shifts (187, 185, and whether a new technology is needed)? | 187 as nearest; the router column says «candidate» |

---

## 11. Template creation: the six lines and the trace

Following [template-creation.md](./template-creation.md) (W1–W5), run by the agent for issue #776.

| # | Line | This etalon |
|---|---|---|
| 1 | **Name** | Course packaging (working; Sasha's «упаковка курсов»); the Linguistic card is pending (Q9) |
| 2 | **Place** | L2 · Content & Transmission · parent [course-as-app.md](./course-as-app.md) · neighbours [course-update.md](./course-update.md), [course-landing.md](./course-landing.md), [course-from-source.md](./course-from-source.md). W2 checked: the router and README had no row for packaging; the nearest, course-as-app, covers the loop (teaser, course, closing infographic, entry) and has nothing on a first and a last minute, a rating or a skill-tree node, so a new etalon next to its parent, not a new version (a combo of course-as-app + course-update + transformation-results covers none of it) |
| 3 | **Shift** | the contract above, in rule 11 |
| 4 | **Steps** | §5 (eight steps with gates) |
| 5 | **Check** | §8, row 8 is the Shift check; the etalon's own check is the fresh-agent test (not yet run) |
| 6 | **Version and trace** | draft v0.1 · parent: course-as-app v0.1.0 · `Template: course-packaging draft v0.1 · Version: v0.1 · Shift check: unknown` |
| 7 | **Author: name and face** | Sasha (Aleksandr Konstantinov), who also appears on camera in the Intro (Q8) |

**Template: template-creation + course-as-app + course-update + honest-judge + shift-offer §1b (rule 11).** *Template change:* a new etalon `course-packaging` (router row and README row generated by `npm run etalons:emit`); pointer lines added in course-as-app and course-update.

---

## 12. Changelog and genealogy

| Date | Version | What changed | Found by |
|---|---|---|---|
| 2026-12-20 | draft v0.1 | first version: contract, best practices cited (P1–P8), Intro and Outro beats with time budgets, the steps, what is saved, the skill-tree placement, the judge's checks, open questions | Sasha's voice message 2026-12-19 18:05 MST; roadmap row 21; issue #776 |

| Source | Date | What it gave |
|---|---|---|
| Sasha, voice message (roadmap «Step 21 in detail») | 2026-12-19 18:05 MST | the whole idea: Intro and Outro, ≤ 1.5–2 min, goal / why / shift / steps / order, the 1–10 rating and the own words, the skill tree, the order of work |
| [course-as-app.md](./course-as-app.md), [course-update.md](./course-update.md), [course-landing.md](./course-landing.md) | 2026-11-25 – 2026-12-11 | the parent loop, the update rule, the promise line and voice |
| [shift-offer.md](./shift-offer.md) §1b | 2026-12-19 | rule 11 (Когда · Было · Стало) |
| [growth-tree-draft-2026-12.md](../core/synthesis/growth-tree-draft-2026-12.md) | 2026-12-19 | the tree: node = shift + proof, lines of shifts |
| [honest-judge.md](./honest-judge.md) | 2026-12-19 | the separate judge and the contract |
| Sources P1–P8 (§2) | read 2026-12-20 | the best practices |
| First run, Nature scripts (issue #1017, no version bump) | 2026-12-27 | the scripts can sit in `docs/courses/<course>/` as well as `docs/08-content/<course>_packaging.md` (§5 step 3), the issue's choice; the step table and the shift line fit in the Intro file, the Outro file points back; a course with no row on the growth tree needs a «gap» note in the placement (§6 step 1) |
| Second run, Activate Your Dormant Potential scripts (issue #1029, no version bump) | 2026-12-27 | a course with more than seven modules is grouped in the Intro and named whole in the Outro (§10 rule 1 works as written); the reason for the order of modules may be missing in every source, so the script says only what the data shows and the reason stays a question; a course with no `CourseConfig.outro` door has nothing for beat 5 to point to, so the beat names only what exists in the data (§4) |
| Third run, Consciousness Meets Science scripts (issue #1038, no version bump) | 2026-12-27 | when the §9 queue names several courses, pick the ones already live with every video up before the ones in production (§0 «first the ones already on the platform»); the course's own source can hold the reason for the order (its C01E01 states it), so the script quotes it; where a course has no door, beat 5 may name the course's last practice, and a hand-off to a live evening in the source is left out until a source says it is scheduled; the etalon's RU rating wording «ты получил» is a gendered verb form that `.agent/anti-ai-style.md` bans, so the scripts use «у тебя получился» (§4 wording stays Sasha's to sign, open question Q6) |
| Fourth run, Inspirited Leadership alignment (row 36a, no version bump) | 2026-12-28 | the scripts, the card and the skill tree said the shift three ways; the tree line is the one the page shows, so it became the source and the card took its short form within the card limits; the Outro form read the card line while the Intro read the tree line, so one line in both needs code (#1075); there is no field for the two videos yet (#1075) |
| Fifth run, Uniqueness scripts with the course (row 36a, no version bump) | 2026-12-28 | writing the shift line, the card short form and both scripts in the same run as the course outline means the three places agree from the first commit (the gap that the fourth run had to close); the step table can carry a «what it makes possible next» column taken from the author's own session plan |

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
