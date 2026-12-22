# Ultra fast learning in Настройка: what it means for My AI (draft, Evolver)

`Template: harness-etalon (My AI setup) + conceptual-architecture (definition before build) + shift-offer §1b (rule 11) + spec-handoff (the slice and its check) + calibration (the return loop), combo per router Rule 1a · Version: v0.1 · Shift check: unknown`

> **Status: «draft, Evolver».** Written 2026-12-22 for [roadmap row 24](./roadmap.md) (issue #845), a gap row of row 20, **Evolver's proposal**. Not canon. Sasha's words are quoted and marked as his; every reading, name and number that is Evolver's is marked *(guess)* until he confirms. **Definition and recommendation first, build after:** this file builds nothing, changes no code, no table, no prompt. **Nothing is sent to anyone;** the builders named below are not contacted (hold list, [autopilot-button.md §2](../templates/autopilot-button.md); invitations to builders are Sasha's, [roadmap, January capture](./roadmap.md)).

**Linked from:** [roadmap row 24](./roadmap.md) · [the Great Great Synthesis §3](../core/synthesis/great-synthesis-2026-12.md) · [My AI hub](../specs/my-ai/README.md).

**changes:** v0.1 (2026-12-22, issue #845) first version: §1 Sasha's words and the contract, §2 what the corpus already holds, §3 the definition, §4 the two audiences, §5 the smallest first slice and its check, §6 the Bar, §7 open for Sasha, §8 what was not done.

---

## 1. Sasha's words, and the contract

**The sheet** (Sasha's hand drawing «Great Great Synthesis», received 2026-12-19 18:40 CST, transcribed in [great-synthesis-2026-12.md §1](../core/synthesis/great-synthesis-2026-12.md); core «Мой ИИ · My AI · Mi IA», outer side НАСТРОЙКА), verbatim:

> «НАСТРОЙКА: "ultra fast learning". "Люди, которые строят модули такого ИИ".»

That is all the sheet says. Two phrases, and they are Sasha's. Everything else in this file is Evolver's reading.

**The contract** (roadmap row 24, rule 11 form):

**Когда** я или строитель модуля настраиваю моего ИИ · **Было:** мог настраивать его долго и заново на каждом шаге · **Стало:** могу получить настройку за несколько ответов и увидеть, что ИИ запомнил.

*Before · After:* when I, or a module builder, tune my AI · I could tune it for a long time and again at every step · I can get it tuned in a few answers and see what it remembered.

---

## 2. What the corpus already holds (and what it does not)

Read from the files, not guessed. Each line says where.

| Piece | What it gives to «learning fast» | What it lacks |
|---|---|---|
| **The console** ([chain-runner.md](../specs/console/chain-runner.md), [button-types.md](../core/synthesis/button-types.md)) | Buttons that say *you come with → you leave with*; the output of one is **carried** as a card the person may **edit before it moves on** («the edited card is what travels»); the person is always at hand (rule 3). | No button whose output is *the AI's own setting*. |
| **Lenses** (the button type `lens`, [button-types.md §2–3](../core/synthesis/button-types.md): «a way of seeing, set before work begins»; 42 of 214 buttons; «lenses carry nothing», they set the view for the steps after) | The right shape for a tuning: a small thing set **before** work, which changes how every later step looks. *(guess: a tuning is a personal lens on the AI. Another reading of «lenses» in the synthesis table is row 13's two lenses on the seven waves; I did not use that one.)* | A lens is a method written by an author; a person's own lens on their own AI is not yet a kind of thing. |
| **Row 5, rule plus one sentence** ([one-next-thing.md §4, §8](../specs/my-ai/one-next-thing.md): «Deterministic. No model chooses anything.» A rule in code picks; the model writes **one** sentence, and with the model off the card still shows) | The pattern for asking little: **code** decides which question is next, from what is already known; the **model** only phrases one line. Same input, same pick, testable. | It picks *a next thing to do*, not *a next thing to ask*. |
| **The calibration loop** ([your-ai-architecture.md §10](../specs/my-ai/your-ai-architecture.md), Sasha «Да.» 2026-12-19 19:08 CST; theory home [ai_self_improvement_holomap.md](../holomaps/ai_self_improvement_holomap.md)) | *Noticed → named → fixed → lesson into the etalon; the owner accepts the lesson, nothing is written silently.* Rejected measure, Sasha 2026-12-16 20:06 MST: counting how often the owner corrected the AI («это бред»). | Written as a hypothesis, «not yet tested on a live player». The «Return» step is explicitly not on the roadmap. |
| **What the AI knows today** ([buildFamiliarPrompt.ts](../../src/modules/familiar/buildFamiliarPrompt.ts), [familiarState.ts](../../src/modules/familiar/familiarState.ts)) | One pure, tested function assembles `# About me` (top talent, mission) + `# My work` (Collective artifacts, 2000 characters each) + the AI OS. Three gifts show on a chip: «Knows you · Activated · Knows your work». | Nothing in it is about **how the person wants to work with the AI** (length, tone, what never to do). The player sees *that* it knows the talent, not *what it kept*. |
| **The first ritual** ([ritual-v0.md](../specs/my-ai/ritual-v0.md), v0 draft: three buttons, «What my AI knows about me» list with Remove) | The right promise: a visible list, Remove deletes, nothing shared unless pressed; the AI answers with a reflection ending in **one question that checks it understood right**. | Spec only. A search of `src/` and `supabase/` on 2026-12-22 for `your_ai_knowledge`, `FamiliarLearnedLine` and «What my AI knows» finds nothing: the list, the table and the «My AI just learned» line are not built. |
| **Memory import and the write-back trace** ([ai-familiar_tracker.md §20, §22](../specs/my-ai/ai-familiar_tracker.md): «The trace is the next turn's memory») | The idea that every answer leaves a trace that is the next turn's memory. | Not built; import from other AIs is «нет». |

**What is not in the corpus:** a number. No file counts how many rounds it takes today to get My AI to work the way a person wants. The contract says «долго и заново на каждом шаге» and that is Sasha's felt report, which is a fine start, but the build must **measure the baseline first** (§5, check 1). I do not invent one.

---

## 3. The definition *(guess, Evolver's reading)*

> **Ultra fast learning (for My AI)** *(guess)*: the AI reaches a **working fit to a person's way** in a handful of answers (target: **three**, no more than **five**), **shows back exactly what it kept**, lets the person fix any line in one tap, and **applies those lines from the next use on**, in every session, without being told again.

Four parts. Remove any one and it is not ultra fast.

1. **Few rounds.** A *round* is one answer the person has to give for the AI to be tuned. The unit is counted, so «far fewer than now» is a number, not a feeling. *(guess: three is the aim; Sasha's word is «несколько».)*
2. **Ask by gap, not by form.** The AI asks only what it does not already know from the saved results (talent, mission, artifacts). Each question comes **with its own guess already filled in**, so the answer is *yes* or *change this*, which is the cheapest answer a person can give. *(This is the row 5 pattern turned toward asking: code picks the question, the model writes one sentence, with the model off it still works.)*
3. **Show what was kept.** After the last answer the AI says back, as a short card, the lines it will work by, each in the person's own words, each with **Change** and **Remove**. The card is the memory: what the person sees is what the AI uses, nothing hidden underneath. This is the contract's «увидеть, что ИИ запомнил».
4. **Carry it.** The kept lines travel into the next session and the next button (the console's *carry*), and the first reply that uses one **names it** («short, as you asked»). A line the person corrects becomes a corrected line, never a silent rewrite (the calibration loop: owner accepts the lesson).

**What it is not** *(guess)*: not a longer onboarding quiz; not the AI quietly profiling the person; not a score of how well it learned (the rejected measure above stands: no counting of corrections as a grade); not «the AI gets smarter» in general, only **fitted to this person**.

**One sentence (holonic prism):** *The AI asks little, says back what it heard, and the person's yes makes it theirs.*

---

## 4. The two audiences

### 4.1 The player *(the first audience)*

Tunes **how My AI works with me**: how long it answers, how directly it challenges, what it must never do, what to call things. The person is the source and the judge. The kept lines are **private to the person** and never leave their Console.

### 4.2 The module builder *(the second audience, named; Sasha's «Люди, которые строят модули такого ИИ»)*

**Who they are, from the corpus** *(guess: reading A)*: the people with a unique business or craft who **add their own buttons, modules and shops** to the shared world, and whom Sasha will invite and curate in January (his words, captured in the roadmap section «2026-12-15 — January: Sasha invites and curates», [«Two invitations»](./roadmap.md): «людей с уникальными бизнесами … добавить кнопки, модули, магазины свои, подключиться. И я могу их курировать!»). On the tree they stand at **⑧ Автор мастерства**, node **⑧.2 «Метод как кнопка»** («метод работает только при тебе» → «описать метод кнопкой, название которой и есть результат, и отдать её незнакомому», [growth-tree-draft §2.2](../core/synthesis/growth-tree-draft-2026-12.md)); in the console plan they are C4 «Builder console» («turn one's mastery into a clean module … the builder stays a player with their own Console»); in the AI ladder they are rung 4 «Your Harness» (three own buttons by the standard). In the Four E they are at the step **Essence → Etalon**: «catch the living core of what the master really does and bring it to simple words» ([mastery_digitization_cycle.md](../core/mastery_digitization_cycle.md)).

**Reading B, named and parked** *(guess)*: «такого ИИ» could also mean the people who build **the AI itself** (the code and prompt builders of Planetary OS). The roadmap already says «builders enter the shared world through the Meta-Etalon page». I took reading A because the row's text says «a module builder's way»; **Sasha, which is it?** (§7, question 1).

**What changes for them.** A player tunes the AI to **themselves**. A builder tunes the AI to **their craft**: how they do the thing, in which order, what a beginner always gets wrong. Same loop (ask little by gap, say back, they correct), a different question set, and one extra output: the kept lines are split in two columns, **private** (stays with the builder) and **craft** (candidate for the module, becomes a first draft of the method's button). The shared layer takes only etalons, never personal data (console plan, C5 «Trust rule»; a hypothesis until a lawyer has read it). *For the builder the first fit is not for their comfort; it is the first draft of the thing others will use.* That is the reason this audience is worth naming now: the faster the AI learns a builder's way, the faster a method leaves the builder's head and becomes a button (⑧.2, T9).

---

## 5. The smallest first slice, and its check *(proposal)*

**The slice, in one line:** *Three answers and a «What my AI kept» card, for the player, in My AI, built in the part that already exists.*

**What is in it:**
1. **Three tuning questions**, one at a time, each with a guess already filled in from the saved results (talent, mission) and two other options; one tap or one edit answers. The three *(guess, Sasha's call)*: **how long** it answers (short · medium · deep), **how directly** it speaks to me (gentle · plain · sharp), **what it must never do** (one line, free text, may stay empty). Which question is asked and in what order is picked **in code**, from what is already known; the model may write the one sentence of the question and nothing else.
2. **The «What my AI kept» card**: at most three lines, in the person's own words, each with **Change** and **Remove**, and the date. It is shown at once after the third answer and stays reachable from the My AI chip («Knows you · Activated · Knows your work»).
3. **The card IS the memory.** The card text is added to the assembled prompt as one more section, `# How I want you to work`, beside `# About me` and `# My work` in the same pure function. No second store of «what it really knows».
4. **The first reply names the line it used** («short, as you asked»), once.

**What is out (stays for later slices, each its own row):** saving across devices (needs the table from [ritual-v0.md §4](../specs/my-ai/ritual-v0.md): a migration, **credits, Sasha's yes**; first version keeps the lines where the familiar already keeps its version stamp, in the browser, and says so on the card); the builder's version (slice 2: same card, craft question set, two columns); memory import from other AIs; the «Return» step of the calibration loop. **No new Supabase table, no edge function, no change to `supabase/functions/mcp/index.ts`, no model call needed for the slice to work.**

**Why this one is the smallest.** It is one pure function plus one card on a screen that exists. It touches the three words the contract names: *a few answers* (three), *get it tuned* (the prompt section), *see what it remembered* (the card). Everything else in the definition (builders, cross-device, return loop) builds on this card, so the card goes first.

### Acceptance check for the slice

Written so a judge who did not build it can run it. «Few» is a number.

| # | Check | Evidence |
|---|---|---|
| 1 | **Baseline first.** Three people tune today's My AI by hand (copy the prompt, tell the chat their way) and the rounds to «now it works for me» are counted. The slice must reach the same «works for me» in **at most half the median**, and in **no more than three answers**. | the three counts and the slice's count, in the PR |
| 2 | A first-time player on a phone (390 px) and on a desktop (1280 px) reaches the card in **three answers, each one tap or one edit**, with no typing required (the third answer may stay empty). | live walk, both widths, screenshots |
| 3 | **The card equals the memory.** The card text matches the `# How I want you to work` section of the assembled prompt, line for line. | a unit test next to `buildFamiliarPrompt.test.ts` |
| 4 | **Same answers, same card.** Deterministic; the model switched off, the card still shows. | unit test, model off |
| 5 | **Remove removes.** A removed or changed line disappears or changes in the prompt on the next assembly; a line is never re-added by the AI by itself. | unit test, then the live walk |
| 6 | **It is applied.** In five test turns after tuning, a judge who did not build it reads the replies and finds each kept line respected (rubric: one yes/no per line per turn). | the five turns and the rubric, in the PR |
| 7 | **Felt report as proof** (technology 213, as in [chain-runner.md §7](../specs/console/chain-runner.md)): a person who has never seen it, a day later, is asked «what did your AI remember about you?» and lists the three lines without opening the card. | one-sentence note per person |
| 8 | No guest gets the card (the AI has no one to keep it for), the same rule as the Quest Board; no word of the lint list below on any screen. | the live walk |

---

## 6. The Bar *(roadmap, «Bar for every row»; acceptance of this issue: the contract and Bar 1, 2, 3, 6)*

**Bar 1: it serves the player path and the quests.** Tuning is the first thing My AI does with a player once the gift is named: it sits **right after T1** (*Дар назван*, the AI now has a self to learn), and before the player reaches the Quest Board's one-next-thing card ([row 5](../specs/my-ai/one-next-thing.md)), which reads the same saved results, so a tuned AI recommends in the person's way. For the builder it sits **before ⑧.2** (writing the method as a button). It is not a quest of its own and adds none to the lunar round of [player-path-v1-quests](./player-path-v1-quests-2026-12.md) *(guess)*; Sasha decides whether it deserves one.

**Bar 2: the shift is on the skill tree, in rule 11 form.** The shift is the contract of §1 (Когда · Было: мог · Стало: могу). Placement *(guess)*: for the player, carried under **T1** (the AI learns the named gift), no new node; for the builder, under **⑧.2 Метод как кнопка**. I added no node and renamed none; whether a «My AI is tuned» node is needed on the tree is Sasha's call (§7, question 3).

**Bar 3: the hidden initiation, carried and never named.** All seven components are in the slice, in the screens and the act:

| Component | Where it is in the slice |
|---|---|
| transition | from «an AI I explain myself to every time» to «my AI» |
| threshold | the three quiet questions, one per screen, always with **Не сейчас** (skipping is allowed, the AI works untuned) |
| gap | the short pause between the last answer and the card: the AI **says back** what it heard |
| cost | a small true exposure: saying a real preference («never do this») |
| revelation | the card may show the person something they had not said so plainly; or something the AI got wrong, and that is shown too |
| recognition | their own words, dated, on a card they can correct («Так и есть» / «Change») |
| return | the next reply names the line it used; the next session opens with the card, not a new quiz |

**Words never shown to the player** (the lint list of the player path §Hidden initiation, applied here): инициация, посвящение, обряд, ритуал, порог *(as a label)*, уровень, level, XP, ранг, очки, серия дней; and, for this slice, **no score, no streak, no «your AI is 72% tuned»**.

**Bar 6: the live browser walk.** *Stated plainly:* this deliverable is a document; it has no screen, so there is nothing in it to walk in a browser, and I did not pretend to. What the Bar asks is carried **forward as the walk the build must pass**, written so it cannot be skipped: *tester* (qa-pass at 390, 768 and 1280 px; reduced motion; keyboard reach of Change and Remove; touch targets at least 44 px) and *first-time player* (a person who has never seen My AI, phone first, then desktop, think-aloud, per scout-playtest-review), each judged by an agent that did not build it. It is acceptance check 2, 5, 7 and 8 above. If the judge reads Bar 6 as «must be walked now on something existing», the nearest live surface is the My AI chip on the familiar outro; that is a question for the judge, not something I can settle by walking a file.

*Bars 4 (cult check) and 5 (finished design) are not claimed for this file.* The slice's screens go through the design pass of [row 9](./roadmap.md) when they are built.

---

## 7. Open for Sasha

1. **Who are «Люди, которые строят модули такого ИИ»?** Reading A: the founders and craftspeople who add their modules and buttons (§4.2). Reading B: the people who build the AI itself. I used A.
2. **The three tuning questions** (length, directness, what never): yours to cut, swap or reorder. They are my guess at the three things a person feels at once.
3. **Does «My AI is tuned» deserve its own node on the tree**, or does it stay a part of T1 for players and ⑧.2 for builders?
4. **Where the lines live in the first version:** in the browser (no migration, no credits) or straight in the table of ritual-v0 §4 (works across devices, needs your yes and credits)? I proposed the browser first.
5. **«Few» is three** (aim) and five (ceiling): the number is mine. Yours to change.
6. **The builder's slice** (§4.2, slice 2): when, and whether before the January invitations, since the first builders will meet My AI as their first tool.

---

## 8. What was not done

- Nothing built: no code, no table, no prompt, no screen. The row says «definition and recommendation first, build after».
- No change to `roadmap.md` (the autopilot writes the status), nor to `supabase/functions/mcp/index.ts`.
- No builder contacted, no letter drafted for them (hold list; invitations are Sasha's).
- No number invented for today's rounds; check 1 of §5 measures it.
- Bars 4 and 5 not claimed; Bar 6 explained in §6, not performed, because there is no screen.
- No new name or codename coined: «What my AI kept» is a working label for a card, not a product name; the linguistic check and Sasha's yes come before any name goes on a screen.

**Template: harness-etalon + conceptual-architecture + shift-offer §1b + spec-handoff + calibration. Template change: none.**
