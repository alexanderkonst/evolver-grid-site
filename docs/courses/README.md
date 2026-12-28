# Five course shifts on the skill tree

The shifts below come from the Intro scripts. Each placement marked *(guess)* is a proposal for Sasha to confirm. T numbers refer to the [growth tree](../core/synthesis/growth-tree-draft-2026-12.md) trunk, U numbers to the [Uniqueness line](../core/synthesis/uniqueness-line-2026-12.md).

| Course and scripts | Element | Line and node | Shift |
| --- | --- | --- | --- |
| **Nature** · [Intro](./nature/intro-script.md) · [Outro](./nature/outro-script.md) | Body *(guess)* | Uniqueness · U5 «Бытие и действие вместе» / T6 «Свой ритм» *(guess)* | **Когда** день то идёт, то нет, и непонятно почему · **Было:** мог считать плохой день своим изъяном · **Стало:** могу за минуту прочесть свои четыре ритма (год, луну, неделю, день) и выбрать одно действие в такт с ними. |
| **Inspirited Leadership** · [Intro](./inspirited-leadership/intro-script.md) · [Outro](./inspirited-leadership/outro-script.md) | Genius *(guess)* | Uniqueness · U7 / T5 «Известно, для кого» (mission) *(guess)* | Когда я выбираю проект · Было: мог сказать, что меня вдохновляет · Стало: могу назвать свою роль в проекте, который отвечает моей миссии, и свой первый шаг. |
| **Activation of Inner Vision** · [Intro](./activation-of-inner-vision/intro-script.md) · [Outro](./activation-of-inner-vision/outro-script.md) | Emotions *(guess)* | Uniqueness · U3 (notice a block and take one step) *(guess)* | Когда я откладываю разговор · Было: мог описать ситуацию со своей точки зрения · Стало: могу заметить, что упускаю, и назвать один необратимый шаг, который сделаю сегодня. |
| **Consciousness Meets Science** · [Intro](./consciousness-meets-science/intro-script.md) · [Outro](./consciousness-meets-science/outro-script.md) | Mind *(guess)* | Learning · T3 → ②.2 «Тренинг до результата» *(guess)* | **Когда** со мной случился момент, который не объяснить · **Было:** мог только выбирать: голова или сердце · **Стало:** могу держать свой внутренний опыт и научное знание на одной карте и отличать факт от гипотезы. |
| **Activate Your Dormant Potential** · [Intro](./activate-your-dormant-potential/intro-script.md) · [Outro](./activate-your-dormant-potential/outro-script.md) | All five (Spirit, Mind, Emotions, Body, Genius) *(guess)* | Learning · T3 «Жизнь видна целиком» → ②.2, between Q1 (U2) and Q2 (U6) on the player path *(guess)* | **Когда** хочу расти осознанно · **Было:** мог расти только случайно · **Стало:** могу выбрать свой путь на одной карте из пяти путей (дух, ум, эмоции, тело, гений) и сделать на нём следующий шаг. |

## Where the Outro answers live

Saving both answers per person and per course is **not built yet**. The [course Outro](../../src/pages/CoursePage.tsx) offers a next step. [journey_victories](../../supabase/migrations/20261028050000_game_tables.sql) stores a 1–10 rating per person and step. [shift_tellings](../../supabase/migrations/20261218090000_shift_tellings.sql) stores a person’s words against a shift reference. Neither records both course answers together.

Smallest first slice *(guess)* — At the end of each course, ask for the [two Outro answers](../templates/course-packaging.md) and save them together in one private record keyed by person and course. Store the 1–10 shift rating and the answer to “How did the shift happen, in your words?” Show both to that person when they reopen the course.
