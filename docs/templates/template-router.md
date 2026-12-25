---
protocol: etalon/v1
id: template-router
button: "The right template, every time, without asking"
version: 1.8.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "Any agent maps the task to its template before the first word and builds with Sasha's forms by default"
calibration: "Each report, PR or issue names the template it followed in one line (Template: …), and Sasha never has to ask"
attunement: "Map the task to its template before the first word of work and name it in the report"
input: "A task, as the agent or Sasha states it, before the first word of work"
output: "The right template opened from main and named in one line in the report, PR or issue, with the button label as its Result"
examples: []
feeds: []
summary: "Task → template map every agent (Hark, Claude Code, Codex) runs before producing anything; the load-bearing `//` between Sasha's method and the agents"
status: "v1 (2026-11-19)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Template Router: task → template, for every agent

> Button (= the result): **The right template, every time, without asking.** Source: Sasha, 2026-11-03 («чтобы ты шаблоны ловко использовал, без того чтобы я говорил каждый раз»); named a load-bearing module 2026-11-19. Template: meta-template.

## Meta-description
- **Level / parent:** L1 · Ops & Agents · parent: [meta-template.md](./meta-template.md)
- **Lens:** Ideal Forms (one canonical form per kind of work) with Causal (task → form → result)
- **Shift carried:** **before:** every agent (Hark, Claude Code, Codex) re-invents the form of each artifact, and Sasha repeats "use the template" by hand · **after:** any agent maps the task to its template before the first word and names it in the report · **check:** each report, PR or issue names the template it followed (one line "Template: …"); Sasha never has to ask for it
- **What emerges:** artifacts of one shape across all agents; every lesson lands in one template and reaches every future use
- **As a part of the whole:** the load-bearing joint of the architecture. Templates are the MODULE layer (methodology); the router is the `//` that connects any task to its module, so the methodology reaches the PROMPT layer (agents) without Sasha in the loop
- **Siblings:** [README.md](./README.md) (full inventory, source of truth for what exists), [holonic-prism.md](./holonic-prism.md) (the prism every template stands on), `CLAUDE.md` §Templates first, Hark specialty `templates-first` (points to this file)
- **Status · last reviewed:** v1.8 · 2026-12-19 (honest-judge row, Sasha 17:49 CST; before: v1.7 · 2026-12-11: Rule 1a router and combo first, imperative; rows: new Phase Shift Technology, community mechanic; before: v1.6 · 2026-12-09: template-creation row, draft v0.1; brand-element-change row, DRAFT; before: v1.5 · 2026-11-26: course-landing and course-update rows; site-routing-change and qa-pass rows 2026-11-25; Result + Phase Shift Technology columns since v1.2, 2026-11-19)

### Awakened holon: four fields (§6a)
- **Input:** A task, as the agent or Sasha states it, before the first word of work (Rule 1).
- **Output:** The right template for the task, opened from `main` and named in the report, PR or issue in one line («Template: …»), with the button label as its Result (Rules 1, 2 and 5).
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** L1 Ops & Agents, part of [meta-template.md](./meta-template.md): the `//` that connects any task to its module. Related: [README.md](./README.md) (the full inventory), [holonic-prism.md](./holonic-prism.md), `CLAUDE.md` §Templates first, Hark specialty `templates-first`. Every live template has a row here (Rule 4).

## Through the prism
- **Essence:** a switch between "what is asked" and "the form that already knows how to do it".
- **Significance:** Sasha's method stops living in his head and in chat; it lives in forms any agent picks up by itself.
- **Consequences:** agents produce at his level without supervision; every improvement to one template upgrades every future artifact of that kind.
- **One sentence:** The router makes every agent build with Sasha's forms by default, so his method scales without him repeating it.

## Rule
1. Before producing anything, find the task in the table below and open that template from `main`. Do not ask Sasha which one.
1a. **Router and combo first, for every task (imperative; Sasha, 2026-12-11 23:00 MST: «а ты смотришь в роутер эталонов чтобы посмотреть нет ли подходящего или комбо подходящих эталонов? кажется для системы Эталон это императив»; «да» to putting it here 23:10).** Every task, including theory work (a new library technology, a synthesis, a name, a roadmap entry), starts here. Look for a **combo** of etalons, not only one row: e.g. integral-synthesis + subtraction-loop + holonic-prism + linguistic-etalon. If you skipped the router, say so in the report.
2. Follow it. In the report, PR or issue, name the template **or combo** in one line ("Template: shift-offer" or "Template: integral-synthesis + subtraction-loop + holonic-prism").
3. No row fits: do the work; if the shape repeats, propose a new template (extend an existing one first, never multiply docs) via [meta-template.md](./meta-template.md).
4. A new template is not live until it has a row here (with its Result) and in [README.md](./README.md).
5. The Result column follows the button law: a button's label IS the transformational result it delivers. The same line is that template's button on the Controller (AI OS).
6. The Phase Shift Technology column names the shift each template (and its Controller button) makes in a person, by number in `docs/01-vision/phase_shift_technology_library.md`. Source of truth is each template's own **Shift carried** line; "candidate" = proposed here, moves into the template when Sasha confirms. "Craft" = no shift in a person, the craft that lets other templates work.

## Table
> Generated from the cards (Etalon Protocol v1.2, `docs/core/etalon-protocol.md`). To add or change a route, edit the `when:` of the etalon's card and run `npm run etalons:emit`. Never edit the generated rows by hand.
<!-- etalons:begin (generated from the cards by `npm run etalons:emit`; edit the card, not this table) -->
| Task | Template | Result (= Controller button) | Phase Shift Technology |
|---|---|---|---|
| Everything after a client session: gather (Fathom, Telegram/WhatsApp, Mac photos) → mirror, Book cards, canvas, client package, testimony → one «да» → sent (combo conductor) | [after-session.md](./after-session.md) draft v0.1 (session-reflection + infographic Session series + unique-business-canvas + testimonial-clips) | The session becomes its products by itself | Craft (nearest 125) |
| Grant / fellowship / accelerator application | [application-loop.md](./application-loop.md) | An application in your true voice | 93 Vision ↔ Viability Balancing |
| Кнопка «Автопилот»: follow the roadmap on its own, build the next items by the etalons, document, and write the latest status into each item touched. Requirements: a roadmap file, repo access, agents (builder and checker), driver tasks (one issue per item), approval rules (the hold list: no outbound letters, warm contacts, LinkedIn, Stripe, money beyond Lovable credits, private data) | [autopilot-button.md](./autopilot-button.md) | 🛫 Autopilot: the roadmap, followed by itself |  |
| Run or design an autopilot of autopilots: a parent autopilot over several sub-autopilots (one per part of the project, e.g. the Theory of Everything), with allocation of builders and a roll-up of statuses | [autopilot-of-autopilots.md](./autopilot-of-autopilots.md) | 🛫🛫 Autopilot of autopilots: every part of the project follows its own road, and the whole rolls up by itself | 214 Autopilot of Autopilots |
| A change to the Book that reaches several cards, languages or surfaces: a wording, a term, a claim, a card moved to another section (plan, apply, versions, history in `book/changes/`) | [book-change.md](./book-change.md) v1.0 (engine `docs/assets/infographics/kit/book_change.py`) | One change, the whole Book recomputed, in a version | Craft (nearest 115) |
| Decide where a card or a chapter belongs in the Book as a whole (which face of the core), how a newcomer enters the Book, or how the Book's etalons relate (card, change, release, inventory) | [book-etalon.md](./book-etalon.md) | 📖 The Book Etalon: meet the whole project in pictures, key first, then the six faces |  |
| Change one modular brand element across the whole site (a tagline, the game title, a name, a lockup, a share image): audit every place incl. images → scope → DoD → rebuild images from their sources → verify → publish. **DRAFT, awaiting Sasha's approval** | [brand-element-change.md](./brand-element-change.md) (DRAFT v0.1; first runs: game title #675 → PR #676, tagline #678) | One element changed, everywhere it lives, nothing left behind (candidate label) | Craft (nearest 115) |
| Testing and QA of anything (a PR, a feature, a release, a template): check it against its etalon chain, measure with machines, outsiders and people, close every deviation into a correction | [calibration.md](./calibration.md) (children: qa-pass, roasting) | «Сверить с эталоном» | Craft (nearest 115) |
| Structure and content of a page, product, module, document or system, before its look; any new public page (D12) | [conceptual-architecture.md](./conceptual-architecture.md) | 📐 The structure and content of anything, before its look | candidate 115 Articulation Is the Mechanism of Growth |
| Turn a template into a console button (AI OS or My AI console) | [console-button.md](./console-button.md) | 🔘 Any method, one press away | 188 Holonic App Store |
| Fill or check the four fields (Input, Output, Examples, Place) of a console button | [console-buttons-four-fields.md](./console-buttons-four-fields.md) | Four fields for every console button |  |
| Turn a mini-training into an app with one result, with a teaser and closing infographic and an entry into the game | [course-as-app.md](./course-as-app.md) | Every mini-training becomes an app with one result | 187 The Packaged Shift |
| Mini-course from a body of work | [course-from-source.md](./course-from-source.md) | A mini-course from your body of work | 57 Campfire Networking |
| Landing page of a course / mini-training (`/academy/<slug>`): its sections, voice, links to and from it | [course-landing.md](./course-landing.md) | A course page that names the promise and opens the course in one click | 173 Sell the Shift, Not the Content (candidate) |
| Package a finished course or mini-training: its Intro and Outro videos (≤ 2 min each), the 1–10 shift rating with the person's own words, and its shift on the skill tree | [course-packaging.md](./course-packaging.md) (draft v0.1; the etalon is written, the videos wait for the ten YouTube courses; roadmap row 21) | A course that opens with its promise and closes with your own shift (candidate label) | 187 The Packaged Shift (also 185 The Visible Shift; candidates for Sasha to confirm) |
| Update a living mini-training with a new source: insights signed by Sasha → infographic → micro-module → code → version bump | [course-update.md](./course-update.md) | A mini-training that grows with every source, nothing unsigned | 40 The Recursive Proof (proposed) · also 117, 187, 154 |
| Design an icon for the game, a course or a product at iconic level, starting from the thing's code | [cult-icon.md](./cult-icon.md) | An icon that is a small art object |  |
| Design or redesign a page, product, module, brand piece or interface from an input to a built result (the order of the steps; each step's own etalon is in its row) | [design-process.md](./design-process.md) | Redesign anything in seven steps, with your hand on the key moment | Craft (nearest 115) |
| Initiation Design Wizard: make a digital product an initiation (Power, training, app, game): the seven components as screens, buttons, icons, marks and returns | [digital-initiation.md](./digital-initiation.md) | A product that changes who you are, and shows it | candidate (not yet in the library) |
| Make the sign for an entrance door of the site (the main word over a door, one per language) or a variation of it for a further door or language | [door-sign.md](./door-sign.md) | A sign for the door: one word, read from the code of its language | Craft (nearest 115) |
| Proposal to an existing ecosystem | [ecosystem-offer.md](./ecosystem-offer.md) | A proposal that fits their mission | 122 Two Wholes, One Shared Core (candidate) |
| Build or extend the module rooms / Leadership Circle forum (sub-facets 2.14 Messenger and 2.15 Bulletin board): what a room, a thread and a post are, what v1 and v2 contain | [forum.md](./forum.md) | A room beside each module | The room belongs to the thing (candidate, awaits Sasha) |
| Design or change how votes are cast, counted and sorted in the forum (Top, New, Hot, Best) and how vote abuse is guarded | [forum.md](./forum.md) | A room beside each module | The room belongs to the thing (candidate, awaits Sasha) |
| Decide who may read, post, flag or steward in a module room, and how a thread settles back into its module | [forum.md](./forum.md) | A room beside each module | The room belongs to the thing (candidate, awaits Sasha) |
| Design or review a chain of player actions or one loop of the game (day, week, moon, year): what the player does, in what order, on which trigger, with what answer and what shift | [game-action-chain.md](./game-action-chain.md) | One sentence rises through every loop | Когда проектируешь, что игрок делает день за днём. Было: мог собрать набор разных экранов и напоминаний. Стало: могу построить цепочку, где каждое действие даёт ответ, каждая петля собирает следы нижней в один сдвиг, а следующий ход всегда один (candidate, awaits Sasha) |
| Decide what Equilibrium asks, when, and what the answer feeds (moon call, daily practice, weekly one-next-thing, yearly line) | [game-action-chain.md](./game-action-chain.md) | One sentence rises through every loop | Когда проектируешь, что игрок делает день за днём. Было: мог собрать набор разных экранов и напоминаний. Стало: могу построить цепочку, где каждое действие даёт ответ, каждая петля собирает следы нижней в один сдвиг, а следующий ход всегда один (candidate, awaits Sasha) |
| Design or review one level / episode / step of the game (a myth step, a mission step, a moon, the Excalibur rite): what it must contain, in what order, in what words, so that it is a game level and an initiation at once | [game-level.md](./game-level.md) | One door, one crossing, one return: a level that changes the player | Когда проектируешь шаг игры. Было: мог сделать экран с контентом и кнопкой «дальше». Стало: могу построить шаг как порог (дверь, переход, возвращение), после которого игрок называет, что теперь может (candidate, awaits Sasha) |
| Write the Вход · Порог · Возвращение screens of a module (shape and copy rules for roadmap step 4.2) | [game-level.md](./game-level.md) | One door, one crossing, one return: a level that changes the player | Когда проектируешь шаг игры. Было: мог сделать экран с контентом и кнопкой «дальше». Стало: могу построить шаг как порог (дверь, переход, возвращение), после которого игрок называет, что теперь может (candidate, awaits Sasha) |
| Set up or heal a person's AI harness (accounts, machine, rules, corpus), one step at a time | [harness-etalon.md](./harness-etalon.md) | Your AI, wired and alive |  |
| See any system whole (person, venture, platform, partnership, planet; platform work and business work on one map), find its weakest load-bearing module, choose the one shift and its first step, trace, See again; build or read a holomap | [holonavigation.md](./holonavigation.md) | A system seen whole, with its one next shift (candidate label) | 182 The Holo-Trinity: See · Focus · Act · 181 Holomethodology of Phase Shifts |
| See anything at depth and say it in one sentence; any product / module / prompt | [holonic-prism.md](./holonic-prism.md) | The whole thing in one sentence | 115 Articulation Is the Mechanism of Growth · 8 One Acorn, Every Magnification (candidate) |
| One unified reading from all positions | [holonic-seeing.md](./holonic-seeing.md) | One reading from every position | 15 Complete Seeing Guaranteed · 66 The 27th Perspective |
| Deciding whether anything built is done: a roadmap row, a PR, a feature, a release, a document, an etalon, a button, a course. Any time a builder would say «готово» | [honest-judge.md](./honest-judge.md) | ⚖️ Honest judge: done only when someone who did not build it says so |  |
| Long build: plan → ship → report → retro | [improvement-loop.md](./improvement-loop.md) | Shipped, reported, learned from | 161 The Hexagon Cycle |
| One insight as one card of the Book of Psychoactive Infographics (a Book card, a course teaser or closing card, a language variant); changing a module of the card constructor | [infographic.md](./infographic.md) v2.5 (modules M1–M7; code in `docs/assets/infographics/kit/`) | One insight, one card, in the Book | Craft (nearest 115) |
| A client session → cards in the Book + a private session PDF for the client (moments, reuse or new card, one Book section, PDF, one lesson back) | [infographic.md](./infographic.md#session-series-client-work--the-book--v25-2026-12-07) S1–S6, registered etalon | One insight, one card, in the Book | Craft (nearest 115) |
| Design or examine any initiation (a rite, a passage, a change of status): the seven components, three roles, ethics, return | [initiation.md](./initiation.md) | A passage that changes who you are, and holds | candidate (not yet in the library) |
| Synthesize one domain across many exemplars (navigation, onboarding, progression…): take it apart, find the task invariants by common denominator, keep the proven solutions, reassemble one whole without overload | [integral-synthesis.md](./integral-synthesis.md) | Wholeness («Цельность») | 98 Prime Invariant Branding · 82 Linguistic Synthesis (candidate) |
| Turn a product's conceptual architecture into one tree a person can touch | [interface-etalon.md](./interface-etalon.md) | Any product as one tree you can touch | 188 Holonic App Store |
| Run a campaign of invitations to authors of adopted modules (Etalon Protocol §5a step 4 «Invite») | [invitation-operations.md](./invitation-operations.md) | Every invitation, from listed to live | Recognition before recruitment, handled so no one waits (Etalon Protocol §5a; candidate, awaits Sasha) |
| Triage a reply from an invited author, or decide the next move on any invitation | [invitation-operations.md](./invitation-operations.md) | Every invitation, from listed to live | Recognition before recruitment, handled so no one waits (Etalon Protocol §5a; candidate, awaits Sasha) |
| Choose the three calibration waves (or any next wave) of authors to invite to confirm their adopted modules (Etalon Protocol §5a step 4 «Invite») | [invitation-strategy.md](./invitation-strategy.md) | Whom to invite first, and in what order | Recognition before recruitment, wave by wave (Etalon Protocol §5a; candidate, awaits Sasha) |
| Re-rank who comes next after a reply arrives | [invitation-strategy.md](./invitation-strategy.md) | Whom to invite first, and in what order | Recognition before recruitment, wave by wave (Etalon Protocol §5a; candidate, awaits Sasha) |
| Invite the author of a body of work in the module map to see, confirm, correct or steward their adopted module (Etalon Protocol §5a step 4 «Invite») | [invitation-to-a-respected-author.md](./invitation-to-a-respected-author.md) | Your work, seen as a part of the whole | Recognition before recruitment (Etalon Protocol §5a; candidate, awaits Sasha) |
| Write any first letter to a respected person (researcher, author, founder) whose work we place inside a larger whole | [invitation-to-a-respected-author.md](./invitation-to-a-respected-author.md) | Your work, seen as a part of the whole | Recognition before recruitment (Etalon Protocol §5a; candidate, awaits Sasha) |
| Add or change a light-weight 3D object on the site (a rotating solid, a crystal, an element body, a carried object) without a 3D library | [lightweight-3d-objects.md](./lightweight-3d-objects.md) | A 3D object that costs one small canvas | Craft (nearest 115) |
| Choose or check a name, a term, a tagline; find the living code of a word in RU / EN / ES | [linguistic-etalon.md](./linguistic-etalon.md) | The word whose function still lives | Craft (nearest 115) |
| Any photo, screenshot, audio, video or file Sasha sends: sort it, name it, catalog it | [media-etalon.md](./media-etalon.md) | Every object in its place, one name, one catalog row |  |
| Meta-study for the theory: one open question of the universal ontology (a hole or seam) answered across many thinkers and schools (science, mathematics, mystical traditions, plus foils); facets, best-of, primitive core, and candidate rules with failure conditions for pre-registration | [meta-study.md](./meta-study.md) (draft v0.1) | Everyone who answered, one answer of ours (candidate label) | Craft (nearest 98 Prime Invariant Branding: find the invariant, everything else is a derivation) |
| Anything else / a new template | [meta-template.md](./meta-template.md) | The template of templates |  |
| Game module, place, room, any screen; landing / intro copy; final / reveal headline | [module-form.md](./module-form.md) (§12 Landing and Final copy law) | A module a player gets in one screen | 81 The Specificity Loop |
| Audit of modules against the form | [module-form.md](./module-form.md) §9 + §12.6 | A module a player gets in one screen | 81 The Specificity Loop |
| Meaning of a name or surname | [name-vibration.md](./name-vibration.md) | The original energy of your name | New, not yet in the library (candidate) |
| Map the people (living and historical) whose work is closest to a thesis of ours, to know prior art, find referees and possible peers, and sharpen what is ours | [people-proximity-map.md](./people-proximity-map.md) | Who stands closest to our thesis, scored, sourced and ranked |  |
| Whole business map of shifts × paths | [product-map.md](./product-map.md) | Your whole business on one map | 174 The Product Map: Shifts × Paths |
| QA of a screen or module against its spec / DoD: viewports, a11y, reduced motion, overlaps, regressions; what code asserts vs what an agent judges | [qa-pass.md](./qa-pass.md) (code in `e2e/`) | A screen checked at three widths, row by row | Craft (nearest 115) |
| Critique / next version of anything | [roasting.md](./roasting.md) | «увидеть потенциал для роста!» (see the potential for growth) | 93 Vision ↔ Viability Balancing |
| Reflection after a client session | [session-reflection.md](./session-reflection.md) | What the session really showed | Craft (candidate shift in template) |
| Direction call / $555 session / recognition ritual | [session-script.md](./session-script.md) | A session that ends in clear direction | 125 The Social Physics of the Mirror |
| Place any whole (business, craft, team, corpus, AI) on its seven notes: which note, what blocks, how the next is proven | [seven-notes-wizard.md](./seven-notes-wizard.md) (W1–W7, quality filters F1–F4) | Where your whole stands on its growth path | self-improvement etalon on itself |
| Offer for a module / product / template | [shift-offer.md](./shift-offer.md) | An offer that names the shift and its price | 173 Sell the Shift, Not the Content |
| Carry a founder's signal from the canvas to every profile and surface | [signal-everywhere.md](./signal-everywhere.md) | One signal, every profile |  |
| Rename, move or add a village place, a room or a site route (Workshop → Collective, new building, moved page) | [site-routing-change.md](./site-routing-change.md) | A place renamed or moved in one pass, nothing left pointing at the old one | Craft (nearest 115) |
| Integrate a source on the stream (link, essay, paper, book, course, conversation): graph with authorship, use decided | [source-integration.md](./source-integration.md) | Any source woven into what you know | 117 The Learning Ledger and the Meta-Game (candidate) |
| @claude issue, agent spec, bug-fix PR or PR comment | [spec-handoff.md](./spec-handoff.md) | A spec any agent builds right the first time | Craft (nearest 115) |
| Simplify a screen or interface by testing and cutting until it gets out of the way | [subtraction-loop.md](./subtraction-loop.md) | An interface a first-timer gets in seconds | 115 Articulation Is the Mechanism of Growth (candidate) |
| Write or revise a Phase Shift Technology from Sasha's insight (Facet, Essence in his words, formula, why strong, in one line, cross-references) | [technology.md](./technology.md) | An insight, named and kept | 115 Articulation Is the Mechanism of Growth |
| How a new etalon is born and grows: notice what came out better, find its place (does one exist? new version or new etalon next to its parent), check the name, write it in the image of the whole, live it, roast, release a version with parent and trace; rules for an agent adding one alone (L0 / L1 to Sasha first) | [template-creation.md](./template-creation.md) (**DRAFT v0.1**, awaiting Sasha; the same rules still live in meta-template.md) | A new part, born in the image of the whole (candidate label) | Craft (nearest 115) |
| Testimonial clips from calls | [testimonial-clips.md](./testimonial-clips.md) | Clients saying it in their own words | 155 Testimony Frequency |
| Formalize a piece of the universal ontology (a recognition of Sasha's, a question he asks, a re-formalization pass) into mathematics and physics, step by step, in the public formalization record | [theory-formalization.md](./theory-formalization.md) | One more step of the theory, written, checked and plain |  |
| Measuring a client's transformation | [transformation-results.md](./transformation-results.md) | Your change, measured in your own words | 185 The Visible Shift |
| Founder's business on half a page | [unique-business-canvas.md](./unique-business-canvas.md) | Your business on half a page | 158 It Descends into the Body |
| A person's canvas written out clean: current versions only, state table first, one section per artifact, md + PDF (the working canvas stays the source) | [unique-business-canvas.md](./unique-business-canvas.md#10-clean-edition-the-canvas-written-out-чистовик--etalon-v10-2026-12-09) , registered etalon | Your business on half a page | 158 It Descends into the Body |
| A person's unique business as a showable deck: «this is what you get» (14 cards, cover → one sentence → at a glance → one card per artifact → reality check, PDF + sheet) | [unique-business-canvas.md](./unique-business-canvas.md#11-showcase-edition-the-unique-business-in-pictures--etalon-v01-2026-12-10-candidate) , candidate etalon (D14) | Your business on half a page | 158 It Descends into the Body |
| After a session, bring a person's working canvas up to date: one current state on the six artifacts, new versions with scores and transcript timestamps, previous states kept below | [unique-business-canvas.md](./unique-business-canvas.md#12-canvas-update-after-sessions-the-working-canvas-catches-up--etalon-v10-2026-12-18) , registered etalon | Your business on half a page | 158 It Descends into the Body |
<!-- etalons:end -->

**Routes that are not one etalon** (a combo, a playbook, another repository). Kept by hand; a combo becomes a `kind: console` card once it is used twice.

| Task | Template | Result (= Controller button) | Phase Shift Technology |
|---|---|---|---|
| Building a whole product from a proven session (product → architecture → UI → code) | `docs/03-playbooks/integrated_product_building_workflow.md` (IPB) | A proven session turned into a product | 83 The Integrated Founder Stack (candidate) |
| Any change of a client's amount (offered / agreed / superseded / received / rolled back): every place it lives, in order, then one grep | private ledger: `docs/templates/money-change-checklist.md` (evolver-private-ledger; client names and money stay private) | One amount, the same everywhere | Craft (nearest 115) |
| Draft the player path through one lunar round and the quests on the Quest Board that walk the Uniqueness line (each quest: door, shift in rule 11 form, hidden initiation) | combo: [game-level.md](./game-level.md) + [game-action-chain.md](./game-action-chain.md) + [shift-offer.md](./shift-offer.md) §1b + [initiation.md](./initiation.md); first run: [player-path-v1-quests-2026-12.md](../02-strategy/player-path-v1-quests-2026-12.md) (Evolver draft, roadmap row 4b) | One lunar round, eight quests, each a step on the line | Craft (nearest 115) |
| Design a community or platform mechanic (voting, ranking, reputation, invitations, sharing) | combo: [integral-synthesis.md](./integral-synthesis.md) (compact mode) → [subtraction-loop.md](./subtraction-loop.md) (on paper) → [holonic-prism.md](./holonic-prism.md) → [conceptual-architecture.md](./conceptual-architecture.md) before any UI | A mechanic the field runs by itself | candidate 203 The Vote After the Path |
| Check what was built against the etalon by its shifts: which shifts exist (rule 11), which row claims each, which were judged; add a row's shift when its contract is written | [shifts-register-2026-12.md](../02-strategy/shifts-register-2026-12.md) (Evolver proposal, roadmap row 23; read with [row-contracts](../02-strategy/row-contracts-2026-12.md) and [judge-verdicts](../02-strategy/judge-verdicts.md)) | One register of shifts: each with its formula, row, judge and verdict | Craft (nearest 115) |

**Trace line (Meta-Template v3, 2026-11-26):** every artifact made by a template carries `Template: <name> vN · Version: vX.Y · Shift check: yes / no / unknown`, and every finished work ends with «Template change: …» or «none» ([meta-template.md](./meta-template.md) Core v3).

Every report to Sasha shows the result with one clickable link, never only "done" ([improvement-loop.md](./improvement-loop.md) §3).

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
