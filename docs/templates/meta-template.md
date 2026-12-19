---
protocol: etalon/v1
id: meta-template
button: "The template of templates"
version: 3.6.1
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A template is how a shift Sasha sees becomes repeatable without him: one cycle and one line, every part in the image of the whole"
calibration: "Every finished piece of work ends with one line, Template change: … (or none), and the growth check of §6b"
attunement: "Run the five-step cycle: transmission, router, apply, roast, edit the template with a new version"
input: "Sasha names a vision, a formula or a workflow in chat"
output: "A new or improved template, recorded close to his words, with a version and a Template change line"
examples: []
feeds: [linguistic-etalon, roasting]
when:
  - task: "Anything else / a new template"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# The Meta-Template: the template of templates

## Core v3 (one screen) · Version: v3.6 · 2026-12-15 (v3.6: prisms and contradictions, §9b; v3.5: the door and its rabbit hole, §9a; v3.4: the etalon grows by its own use, §6b; v3.1: Wizard + Template, §9; v3.2: Linguistic ETALON, step 2a; v3.3: awakened holon, four fields §6a)
*Approved by Sasha 2026-11-26 12:01 MST («ОЧЕНЬ КРУТО!!! делай»), after a roast of v2. Everything below the line «Appendix A» is Sasha's transmission of 2026-10-27, unchanged.*

> **Enrichment command, on every card by default** (Sasha, 2026-12-18 21:27 MST, approved: «Add this command to each button on the console, and to every etalon, including the most growth-hierarchy-wise top ones.»). Every new etalon's card carries `enrich:` with the command word for word ([etalon-protocol.md](../core/etalon-protocol.md) §2, §7). Copy it from this card. Changes: v3.6.1 (2026-12-18) added this line and the `enrich:` field.

> **One primitive** (Sasha, 2026-12-15): all etalons stand on one primitive: a whole that returns to its own etalon. See [etalon.md](../core/etalon.md).

> **Aim of the Etalon System** (Sasha, 2026-12-08 22:29 MST): «Я хочу чтобы эта система дала плоды благосостояния максимуму холонов на максимум глубины и ширины.» *EN (Hark's translation): that this system bear fruits of well-being for the maximum of holons, to the maximum depth and breadth.*

> **The living cycle of the Etalon System** (draft Hark, approved by Sasha 2026-12-08 23:32 MST: «да! ставь в документы»). The aim says *where to*; the cycle says *how the whole lives*. One simple movement, the same at every level, from one etalon to the whole system:
> 1. **Sees itself.** Every part of the corpus and every button carries its facet: Form, Growth or Path.
> 2. **Finds the empty place.** An audit by facets shows where the whole is missing something.
> 3. **Grows it.** The etalon of creating etalons writes what is missing, in the image of the whole.
> 4. **Gives.** What is new becomes a button, that is a product: a seed for another person.
> 5. **Receives back.** A person grows their own whole, and their experience returns to the corpus.
>
> **Measure** (Sasha, 2026-12-08 23:25 MST): each turn of the cycle is checked against one thing: did well-being grow, in depth and in breadth. Living wholes are born by themselves, as fruits; their count is never the measure.
>
> Linked from [template-creation.md](./template-creation.md) (Growth) and [holonavigation.md](./holonavigation.md) (Path). This block is the one source; they only link here.

**Essence.** A template is how a shift Sasha sees becomes repeatable without him. The Meta-Template is not a document to read; it is **one cycle and one line**.

### The cycle (5 steps, every piece of work)
1. **Transmission.** Sasha names a vision, a formula or a workflow in chat. That is the input; the agent records it close to his words.
2. **Router.** Check [template-router.md](./template-router.md): does a template already cover it? If yes, use it. If a near one exists, extend it. A new template only when none fits (check the router and [README.md](./README.md) for duplicates first).
2a. **Linguistic ETALON** (v3.2, Sasha 2026-11-28 15:38 MST: «это наши шаблоны в лингвистический функционально-эволюционный эталон (Визард визардов + шаблон шаблонов)»). The name of every template, wizard, product and canon term passes [linguistic-etalon.md](./linguistic-etalon.md): its function, traced through its forms, still lives in the chosen word in RU, EN and ES. The system's own word is ETALON, untranslated.
3. **Apply.** Do the work by the template.
4. **Roast the result.** After real use: what worked, what broke, what was missing ([roasting.md](./roasting.md)).
5. **Edit the template, new version.** Every finished piece of work ends with one line «Template change: …» (or «none»). If there is a change, the template gets it and its version goes up. **Growth check (v3.4, §6b):** before writing that line, ask three questions of the result: is it new, is it better than the etalon's examples, did it reveal a nuance the Wizard lacks? Each yes feeds the etalon back (§6b).

### The trace line (in every artifact made by a template)
`Template: <name> vN · Version: vX.Y · Shift check: yes / no / unknown`
- **Template vN** = which template and which version produced it.
- **Version vX.Y** = the artifact's own version (course, page, spec, infographic). Major = new form; minor = new part (e.g. a new episode); patch = a fix.
- **Shift check** = did the shift the template carries actually happen (observable sign, §2b)?
From these lines, measure (uses and shifts), version chains and archive candidates are collected by grep, with no manual counting.

### Every template = Wizard + Template (v3.1, Sasha 2026-11-27)
A template has two halves. The **Template** is the etalon of the result: what a finished output looks like, its sections and gates. The **Wizard** is the guided run that walks an agent or a person from the input to a filled Template, one step at a time. A template without a Wizard is a document to read; with one it is a button to press. Form: §9.

### Template lifecycle
- Each template's meta-description carries `Version: vN · last changed: date · change log` (one line per change).
- **Archive rule:** a template not applied in 60 days, or applied with Shift check «no» three times in a row, is proposed to Sasha for merge or archive. Archived templates leave the router.

### One source of truth
Templates live only here in `docs/templates/`. Hark specialties and other agents **link** to them and never keep a copy of their content.

### Sasha's door
Sasha never edits templates. He speaks (step 1) and roasts (step 4); agents do steps 2, 3 and 5.

---

## Appendix A: Sasha's transmission (2026-10-27), unchanged

*Transmission from Sasha, 2026-10-27 (chat, dictated; recorded close to his words). Status: canonical root of `docs/templates/`. Every other template is read as a part of this one.*

## 1. Name
**The Meta-Template**: the template of templates. One holonic, modular description of the whole that every concrete template is a part of.

## 2. Essence
- **The whole platform is one template.** It is one more way, one integral point of view, on the entire platform.
- **Emergence on the planet, taken as one, is one template.** Emergence is the essence of a template, the essence of the game, of awakening, of the evolution of systems, and so on. Each flavor of the evolutionary avant-garde (see `docs/02-strategy/evolutionary_avantgarde_taxonomy.md`) names the same thing in its own language.
- **One template, many lenses.** The same template can be seen as:
  - **the Blueprint**: the architectural lens (the game blueprint is the template seen as architecture);
  - **the Causal**: the causal lens;
  - **Ideal Forms**: the lens of ideal forms;
  - **the Unity of form, quality, colour, sound, taste and light**: the lens where all of them are one.

### 2a. The four lenses, written out
*Extension by Evolver, 2026-10-27 (T7). Sasha's words above stay as given; this only unfolds them. One template, four ways of seeing it; a concrete template usually leans on one or two.*

#### Blueprint (the architectural lens)
- **What it sees:** the whole as a structure of parts and places: what sits where, what contains what, how one moves between them, what is locked until what. It answers *what is the shape of the whole, and where does each part live?*
- **Example from the corpus:** the game blueprint, [`docs/02-strategy/game_of_being_you.md`](../02-strategy/game_of_being_you.md): the whole platform drawn as one village of places (§13.1), one canonical journey (§14.2), one lock rule (§14.3), one module form (§14.4), and the same plan landing in a real village (§16, San Pancho). Every product, page and funnel has its place in it.
- **Ask it:** where does this live in the whole, and what are its neighbours?

#### Causal (the causal lens)
- **What it sees:** the whole as a sequence of causes: what has to happen first for the next thing to emerge, which energy each step wants, where the loop closes and turns again. It answers *what produces what, in which order?*
- **Example from the corpus:** the Hexagon Cycle, Phase Shift Technology Library, Technology 161 ([`docs/01-vision/phase_shift_technology_library.md`](../01-vision/phase_shift_technology_library.md)): two interlocking triangles, DO and BE, six steps (deepening Uniqueness → fit → focus → strategy → action meeting reality → new life and new potential), then the cycle turns again from a deeper connection with Uniqueness. The same cycle shows as prism 4 (seasons) and prism 8 (Equilibrium's lunar phases). Most L2 templates are written in this lens: steps, loops, protocols (e.g. [improvement-loop.md](./improvement-loop.md)).
- **Ask it:** what is the next cause, and is this a DO step or a BE step?

#### Ideal Forms (the lens of ideal forms)
- **What it sees:** the canonical shape a thing wants to take, the archetype every instance approximates: the right proportion, the one form that fits. It answers *what is this, when it is fully itself?*
- **Example from the corpus:** the five Platonic solids and the dodecahedron crystal in the game blueprint (§1–2): Body = cube (earth), Emotions = icosahedron (water), Mind = octahedron (air), Spirit = tetrahedron (fire), Uniqueness = dodecahedron (aether) at the centre, the crystal that refracts the one white light into a person's own spectrum. In templates the same lens shows as canonical formats: one episode = one idea in 90–120 s ([course-from-source.md](./course-from-source.md)), the verbatim 4–20 s clip ([testimonial-clips.md](./testimonial-clips.md)), Intro → one button → result → Outro (game §14.4).
- **Ask it:** what is the one form this is reaching for, and what in it is extra?

#### Unity (form · quality · colour · sound · taste · light as one)
- **What it sees:** the whole as one felt coherence, where shape, quality, colour, sound, taste and light are not separate layers but one meaning showing through different senses. It answers *does every sense say the same thing?*
- **Example from the corpus:** colour as presence, never paint (working phrase for a rule that runs through the corpus): in the game, refraction is the only source of saturated colour and the player's own soul colours take over the world (§1, §3, §5), and in Lunar colour is "not a reward currency… it is **your** color arriving in the places you have actually lived through" (§14.11); in MDLS / Stage 8 design ([`docs/01-vision/new_ui_paradigm_vision.md`](../01-vision/new_ui_paradigm_vision.md)) light moves from "painted-on" to true refraction, "light as actor", and UI "stops being a layer painted on top"; in the infographics (Hark specialty `infographic-style-keeper`) one visual canon holds form, colour and light together across every sheet.
- **Ask it:** if this were felt with eyes closed, would it still be the same thing?

**How the lenses sit together.** Blueprint says where, Causal says how it unfolds, Ideal Forms says what it is when complete, Unity says whether it is one. Each template's meta-description names its lens(es) (§6); the README inventory uses them as a working reading per template.

### 2b. Technology and template: BE and DO of one cycle
*Sasha delegated the decision, 2026-10-27 20:41; written by Evolver.*
- **A technology** (the Phase Shift Technology Library, `docs/01-vision/phase_shift_technology_library.md`, 174 numbered technologies) is a **shift in seeing**: a before → after that, once seen, cannot be unseen. It is the BE side of the cycle (PST 161, the Hexagon Cycle).
- **A template** is the **repeatable path that carries a person through that shift without Sasha**. It is the DO side.
- **Knowledge multiplies itself** (Sasha approved, 2026-10-27). A technology is a shift of seeing (BE). A template is the path that carries a person through that shift without the author (DO). Living use of a template gives birth to new seeing, i.e. new technologies. Not two archives but the heart and hands of one organism. This is how the work scales without losing its soul.
- **Not a fifth lens, not a domain.** The library runs through all seven L1 domains and every lens; each template names the shift it carries in its meta-description (§6), or says "Craft" when it carries none (a skill, not a shift).
- **«Shift carried» is required** (Sasha approved, 2026-10-27). Every meta-description carries one line: which technology (library number + name), what was before, what is after, and how we check that the shift happened. The check is an observable sign, never a feeling of ours: the person's own words, a choice they made, or, in the game, a victory and its 1–10 rating. If a template carries no shift, it says so honestly: **Craft**.
- **A template is measured by the shift that happened, not by the file being finished.** A complete, beautiful template that moved nobody has not yet done its job; a rough one that moved one person has. Review a template by its checks (§7.4), not by its polish.

## 3. Significance
- **Repeatability.** Seeing it as a template makes it repeatable: we can re-run it in any domain, village or medium.
- **The template as an object.** We can see the template as an object and receive it as something arriving from the spheres (Sasha's words), not only something we make.
- **Transmission.** An important transmission comes through Sasha for each flavor of the evolutionary avant-garde. Templates are how that transmission is held and passed on without loss.

## 4. Consequences
1. **Work on templates is one of our focuses** (Sasha + Evolver), next to the game and the harvest.
2. **Top-down, holonically.** All template work starts from this Meta-Template and descends level by level: meta-template, then domains, then concrete templates, then their parts.
3. **Every template gets a meta-description:** how the Meta-Template sees that concrete template as a sub-part of itself (format in §6).
4. **Everything is structured** so that each template has one place, one owner, one parent and known siblings.
5. **AI can extend and evolve it.** The structure is explicit enough that an AI agent can add new templates, attach meta-descriptions and improve existing ones over time (protocol in §7). This is the kind of technology we bring into the world.

## 5. Holonic levels
| Level | What it is | Examples |
|---|---|---|
| **L0 Meta-Template** | the whole as one template; emergence | this document |
| **L1 Domains** | the great directions of development, already well worked | business development; development of consciousness; decentralization; collectives; (more as found: the game, the village and towns, content and transmission, ops and agents) |
| **L2 Concrete templates** | a reusable method that produces something | `course-from-source.md`, `testimonial-clips.md`, `improvement-loop.md`, the game blueprint, Mastermind hosting, session scripts |
| **L3 Parts** | steps, checklists and formats inside a template | episode format, consent gate, planning retro |

The L1 list is provisional; the corpus inventory (README, «Corpus inventory by module») fills and corrects it.

### 5a. Five bedrock primitives (Sasha-confirmed, 2026-10-30)
*Provenance: Hark synthesis in chat, 2026-10-30; Sasha: «Это мощно! Бедрок примитив, и очень понятный». The wording of the five is Hark's, confirmed by Sasha.*

Everything we build is assembled from five primitives. They are the central chain read as parts: **gift → step → trace → your AI reads the trace → the room sees the line.**

| Primitive | What it is |
|---|---|
| **Gift** | what only you can do |
| **Step** | the first act with it in the world |
| **Trace** | the record of what happened |
| **My AI** | the one who reads the trace and helps |
| **Room** | the people who watch the line |

- **Holonic.** The same five hold at every level. In the Holostrategy below, the L1 primitive (one person) is gift → step → trace → your AI; L2 (two people) and L3 (group, network) are the Room at a larger scale.
- **Where they already live:** gift: uniqueness holomap and Zone of Genius; step: the Product Map and the game's quests; trace: the player's corpus and Workshop artifacts; your AI: the Oracle / AI OS (`docs/ai/README.md` §0); room: Mastermind, Fire Circle, guilds, the Village (seven organs in `docs/02-strategy/evolutionary_avantgarde_taxonomy.md`).
- **Open (proposal, not decided):** whether each template's meta-description (§6) names which of the five it produces or strengthens.

## 6. Meta-description format (one per template, at its top)
```
## Meta-description
- Level / parent: L2 · <L1 domain> · <parent template>
- Lens(es): Blueprint | Causal | Ideal Forms | Unity (form·quality·colour·sound·taste·light)
- Shift carried: PST N <name> · before: <how it was> · after: <how it is now> · check: <an observable sign: the person's own words, a choice made, or victory + rating 1–10 in the game> · also: <other PSTs it touches> | Craft: <the skill it is> (when it carries no shift)
- Input: <what the etalon needs from the person: files, images, answers to specific questions> (v3.3)
- What emerges: <what the template brings into being>
- Examples: <two real results of completed wizards, anonymous by default> (v3.3)
- As a part of the whole: <one sentence: how the Meta-Template sees this template as a sub-part of itself>
- Siblings / repeats: <related templates, duplicates>
- Status · applied in · last reviewed
```


## 6a. The awakened holon: four fields (v3.3, 2026-12-11)
*Sasha, 2026-12-11 22:20 MST: «ОГРОМНОЕ ДА НА ВСЕ». Full idea: Technology 202 «The Awakened Holon».*

An etalon is an awakened holon: it knows itself and can show itself. Every etalon carries four fields in its meta-description:
1. **Input**: what it needs from the person (files, images, answers to specific questions). The Wizard asks for exactly this at the start.
2. **Output** (= «What emerges»): what it gives, the person's unique result.
3. **Examples**: two real results of completed wizards, shown at the start to orient the person. **Anonymous by default**; named examples only in a later phase, on Sasha's word.
4. **Place** (= «As a part of the whole»): whose part it is and what is part of it (console, bundle, path).

The same examples appear inside the etalon, on its landing, in the Top Talent reveal and in the Shift Shop. The output of one etalon can be the input of another: this is how chains and bundles form.

## 6b. The etalon grows by its own use (v3.4, 2026-12-12)
*Sasha, 2026-12-12 18:21 CST: «когда мы используем эталон у нас появляется шаблон по сути новый… следует добавить этот шаблон в библиотеку шаблонов данного эталона и обновить Wizard… эталон как холон растёт… механизм роста в том как эталон при своей жизни, при своём применении сам себя улучшает… это по сути архитектура самоулучшающегося программного обеспечения… вот в чём наш вклад».*

**The law.** Every use of an etalon produces a new filled template: a result. An etalon is a holon, and it grows from inside its own life: each use can feed it back. This is the architecture of self-improving software and self-improving AI, written as a working rule.

**Every etalon has a library of results.** Its **Examples** field (§6a) is the visible face of this library: the best real results made with it (anonymous by default). The library lives with the etalon: a section «Library of results» at the end of the file, or a folder next to it when it grows.

**The growth check, after every use** (cycle step 5; the last Wizard step runs it):

| Question | If yes | Where it goes |
|---|---|---|
| 1. **Novelty:** did this use meet a case, a context or a form the etalon has not seen? (growth in breadth) | add the result to the library as a new kind | Library of results |
| 2. **Best practice:** is this result better than the etalon's current examples? | add it to the library; if it is the best, it becomes one of the two Examples | Examples (§6a) |
| 3. **Nuance:** did the work reveal a step, a question, a gate or a pitfall the Wizard lacks? | update the Wizard (and the Template part if the form itself changed) | Wizard (§9), version up |

All three no: «Template change: none». Any yes: «Template change: …» names what entered, and the etalon's version goes up (minor for a library entry, minor or major for the Wizard).

**Rules.**
1. **A result enters the library only after it was checked** (roast, Shift check, or the person's own word), never on the agent's first impression.
2. **Anonymous by default**, as in §6a; a person's own words enter only with consent.
3. **A change of the Wizard of an L0 / L1 etalon goes to Sasha first** (§7.6); library entries and L2+ Wizard changes the agent makes alone (§7.4).
4. **Single source:** the nuance is written once, in the Wizard; the library holds results, not a second telling of the rules.
5. **The growth is visible:** the change log of the etalon (meta-description «Version») names which use grew it.

**Where this law lives.** Here (the law, single source); the cycle step 5 (Core v3); §9 Wizard rule 4 (the last step runs the check); [template-creation.md](./template-creation.md) §2 step 1 (where «Notice» comes from); [improvement-loop.md](./improvement-loop.md) retro and [roasting.md](./roasting.md) feed it. Candidate technology for the library: Sasha's call (§7.8).

## 7. Self-extension protocol (for AI agents)
1. Before creating a template, find its place in the levels; extend an existing one if it fits (never multiply docs).
2. Write the meta-description first, then the Wizard (§9), then the body; start with the «Shift carried» line (§2b): if you cannot name the shift and its check, you do not yet know what the template is for, or it is Craft.
3. Register it in `docs/templates/README.md` under its L1 domain.
4. After each use, add what was learned to the template (as in the improvement loop's retro), and note whether the shift check was seen: the check, not the finished file, says whether the template works.
5. When two templates turn out to be one, merge them and leave a pointer.
6. Anything that changes L0 or L1 goes to Sasha first: these levels carry his transmission.
7. **Duplicates are synthesized, never discarded** (Sasha, 2026-10-27: «не выкинуть все кроме одного… синтезировать все их в один шаблон, примерно в том стиле, как ты делаешь граф знаний»). Read every copy fully; the canonical template keeps the union of what is valuable, not only the newest; where copies conflict, the newer Sasha-confirmed one wins and the older claim stays as a dated note; the template ends with a Genealogy table (each source, its date, provenance, what it contributed). Sources stay where they are, with one pointer line at their top.
8. **Template → library.** A new law found in a template's debrief (retro, session notes, a planning review) is a candidate technology for the Phase Shift Technology Library; note it in the template and bring it to Sasha (the library carries his transmission).
9. **Library → template.** A technology that grows a repeatable protocol is a template candidate: register it in the README inventory and promote it by §7.1–7.3.

**Hypothesis (Sasha, 2026-11-26 11:59 MST; not yet confirmed by its check):** «чем лучше описан how-to, тем быстрее, проще и дешевле ИИ агенту выполнить его» (the better the how-to is written, the faster, simpler and cheaper it is for an AI agent to run it). A template can zoom in on three levels: **goal** (why, what: meta-description, why it exists) → **steps** (input → output → who acts → gate) → **runbook** (click-level actions, for stable UIs only). A template carries the runbook level wherever a step runs on a UI again and again; the runbook carries a "last verified" date and a fallback to the step above it. Check: time and tool calls per module before and after the runbook, logged in the template's worked example. First test: [course-update.md](./course-update.md) step 5 on the [NotebookLM runbook](../04-workflows/notebooklm_video_production.md#runbook-8-actions-per-module). **Runbooks drift (Sasha, 2026-11-26 12:02 MST):** «интерфейсы постоянно меняются, это должна быть часть изменения шаблонов, петля обратной связи обратно в шаблон, с изменением версии». A click-level step that no longer matches the UI is finished by the goal-level fallback, written as `Template change: runbook step N, old → new` (Core v3, cycle step 5) and fixed in the runbook in the same job, with a patch bump and a changelog row; worked form: course-update step 10.

## 8. Tasks (living list)
- [x] T1 Record the transmission as this Meta-Template (2026-10-27).
- [ ] T2 Corpus inventory of templates, structured by these levels and domains (in progress).
- [ ] T3 Confirm the L1 domain list with Sasha from the inventory.
- [ ] T4 Write a meta-description for each L1 domain: how the Meta-Template sees that domain.
- [x] T5 Add the meta-description block to every existing L2 template (course-from-source, testimonial-clips, improvement-loop first) (2026-10-27: all three + the game blueprint as the Blueprint lens; templates promoted later get theirs on arrival, §7.2).
- [ ] T6 Promote the strongest templates found in the corpus into `docs/templates/`, each with its meta-description; synthesize duplicates (§7.7) (in progress 2026-10-27: holonic-seeing, session-script, unique-business-canvas, spec-handoff, module-form, roasting; course production folded into course-from-source).
- [x] T7 Write the four lenses out (Blueprint, Causal, Ideal Forms, Unity) as short sections with an example each; link the game blueprint as the Blueprint lens (2026-10-27, §2a).
- [ ] T8 Link each L1 domain to the evolutionary avant-garde flavors it serves.
- [ ] T9 Import the Meta-Template and its tree into the knowledge graph.
- [ ] T10 Make the self-extension protocol runnable: an agent specialty that adds and evolves templates by §7.
- [ ] T11 Review rhythm: revisit this Meta-Template after each wave of template work, improving the structure itself.
- [ ] T12 «Shift carried» on every template (Sasha approved 2026-10-27). Line made required, principle added (§2b, §6). Pilot (2026-10-27): session-script ↔ PST 125, unique-business-canvas ↔ PST 158, course-from-source ↔ PST 57, written in plain words. Other templates keep their earlier technology, relabelled «Shift carried»; rewrite each in the same plain before / after / check form when next touched.
- [x] T: four fields added to all existing templates and console buttons (2026-12-11)

## 9. Wizard + Template (v3.1, 2026-11-27)
*Sasha, 2026-11-27 13:37 MST: «шаблон написания шаблонов (если там нет wizard + template, начни первым делом с его написания в шаблон шаблонов)».*

**Why two halves.** The Template says *what* good looks like (the etalon of the output); the Wizard says *how to get there from here*, so any agent can run it cold, and the Console can turn it into one button (Power). The Wizard is the zoom level «steps» of §7's hypothesis; a runbook is the click-level under one Wizard step.

**The Wizard (section 0 of every template, right after the meta-description)**
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 … | one action, phrased as a question to answer or a move to make | what it needs (text, file, screen, URL, a previous step) | what it leaves behind | what must be true before the next step |

Rules:
1. **3–7 steps.** More means two templates or a missing child template; link the child instead.
2. **Self-serve first.** A step asks the person only what no source holds (memory, repo, connected accounts, the page itself). At most two questions to the person in the whole run, each with a default they can accept in one word.
3. **Every step has a gate.** A gate is observable (a file exists, a test is green, the person said yes), never «looks fine».
4. **The first step names the object and its level; the last step runs the growth check (§6b) and writes the trace line** (Core v3) and «Template change: …».
5. **Branches are named, not nested:** «small change → W2, W6 only».
6. **Approval lines are steps.** Where a rule needs Sasha's yes (core flows, money, outbound), the Wizard has a step for it; it is never implied.
7. **Short form for a button:** one line under the table: `<result in his words> = W1 → … → Wn`.

**The Template (the rest of the file)**
- Essence in one sentence (the etalon of the result).
- The parts of a finished output, each with its own check.
- Formats the output must keep (finding format, record format).
- Anti-patterns, worked example, Genealogy.

**Check (does this template work?)** a fresh agent given only the file runs the Wizard to a filled Template without asking anything a source holds, and the Shift check reads yes.

**Rollout.** New templates are born with a Wizard. Existing ones get theirs when next touched (first: roasting v2, calibration v1, 2026-11-27).

**Etalon creation (2026-12-09, DRAFT v0.1):** the cycle of Core v3, §6, §7 and §9 are read as one movement in [template-creation.md](./template-creation.md), awaiting Sasha's yes. Nothing is moved from here; this file stays the source until he says yes.

## 9b. Prisms and contradictions (v3.6, 2026-12-15)
*Bearing instruction BI-01, Sasha 2026-12-15 16:07 MST; the one home is [bearing-instructions.md](../core/bearing-instructions.md#bi-01--prisms-and-contradictions-sasha-2026-12-15-1607-mst). Here only how an etalon uses it.*

Every etalon that merges sources, versions or views (a synthesis, an inventory, a graph ingest, the growth check of §6b) runs this check on each pair that disagrees:
1. Same object? (place both in the architecture)
2. Prism (both true, each a facet; label the prism) or contradiction?
3. Contradiction → the latest is current; add the earlier versions' important non-contradicting findings.
4. Switch: an earlier version clearly deeper, truer, more whole, more mature → it is the base, the others add.
5. Record the step that closed it, the dates, what was carried over.

**Wizard rule:** a Wizard that merges anything has this as a step with its gate (every disagreeing pair is labelled prism / timestamp / switch / open to the stewards, the team consciously developing the project, per BI-01).

## 9a. The door and its rabbit hole (v3.5, 2026-12-15)
*Sasha, 2026-12-15 15:31 MST: «на каждой входной двери будет анимированное изображение … Кроличья нора открывает … Это мы добавим в эталон приложений (=кнопок=продуктов=эталонов И так далее), чтобы прилагалось к любому модулю.»*

Every etalon that becomes a button, product or module also gets a **door**: the face a person meets first. The door is the Template's shape for presenting the result; the rabbit hole is its Wizard shown as pictures.

**The door (hero, one screen)**
| Part | Rule | Check |
|---|---|---|
| Image | animated, one image | moves; loads |
| Name | one word | one word |
| Function | what it does, one line | a stranger can say it back |
| Action button | one button, its words name the transformational shift | the shift, not «Start» or «Learn more» |
| Arrow | invites down into the rabbit hole | opens the first card level |

**The rabbit hole: «Hero's Journey to <the shift>»**
1. **Primary infographics** of how the shift's result comes about. Few; the number follows the case, not a rule (likely 2 to 7, maybe 2, 3, 5, 7). The geometry is chosen per case and recorded in the module's own etalon.
2. **Shown as a stack of cards hung on the screen.** All contents heavily blurred: only the layout reads (a picture in the middle, a title, faint lines). The top card carries «tap to open». Up to four cards show in the stack. Tap opens the top card only; the rest stay blurred, so the person sees there is more to click through. Each next tap opens the next card.
3. **Nesting = depth.** A card can open into its own stack. Depth is how far we go into detail and embodiment: level 1 the journey, level 2 how each step is done, level 3 doing it (the button, the wizard step). Depth is never a score or a level of the person (map 2.9).

**Check:** the door passes the table above; the hole opens one card at a time; every card at depth n links to its stack at depth n+1 or to the button that does it.
**Reference rendering:** [docs/specs/door-rabbit-hole/demo.html](../specs/door-rabbit-hole/demo.html) (card stack as Hark shows it).
**Approval:** changing a live entry door (`/`, `/etalon`, `/ai`, `/business` and the rest) is a core flow: Sasha's yes to that exact change (Wizard rule 6).

## Holostrategy — meta-template (v0, 2026-10-30)
*Transmission from Sasha, 2026-10-30 (voice, recorded close to his words), after the "invisible players" scan. Library entry: Phase Shift Technology Library, Technology 181 ([`docs/01-vision/phase_shift_technology_library.md`](../01-vision/phase_shift_technology_library.md)). Holomap background in the same library: §2 Navigating Systems as Living Wholes (Holomaps), §25 Navigation, Not Dashboard (Morphogenetic Holomap), Technology 78 The Planetary Holomap. Holonic levels of this file: §5.*

*Status: v0 **Sasha-confirmed 2026-10-30** (19:38 CST, «ОЧЕНЬ КРУТО! Документируй» on the v0 summary of 18:09 CST). The seven phases are seven notes of one octave: notes have a direction, each a step up, and after the seventh the next octave begins (Sasha's image, 2026-10-30).*

### Three layers, one move
- **Holomap**: understanding of a system: its modules, the stage of each, dependencies on past states, and its likely evolutionary future (presentology / futurology: no math modelling, no exact dates, rough horizons to refine).
- **Holostrategy**: how *this particular* system makes its next phase shift: which module, which shift, by which technology, roughly by when, and which concrete result proves the new phase.
- **Holomethodology of phase shifts**: the library of technologies that move any system from phase n to n+1 (lives in [`phase_shift_technology_library.md`](../01-vision/phase_shift_technology_library.md)). A phase shift is not just change or transformation: it is change with a concrete result that puts the system into its next phase. Seven phases, then an octave shift: the whole system becomes one module of a larger register.
- **Evolver** = a system for moving systems to their next evolutionary levels.
- **As one instrument (Technology 182, the holo-trinity, 2026-10-30):** holomap = **see** (head); holostrategy = **aim**: focus and point the magnet (heart); holomethodology / holo-roadmap = **act** through a concrete, grounded, step-by-step roadmap that produces results (gut). Together: the *Prime Radiant* (working name), morphological holonavigation.
- **Etalon (2026-12-09):** how this runs on any system (steps 0–10, Wizard, holomaps, scales) lives in [holonavigation.md](./holonavigation.md); this section links, it does not repeat.

### Principles
1. **Holonic.** One template for a person, a product, a venture, a village, a planet. The planetary case is a "particular case" on a galactic scale.
2. **Result defines the phase, not activity.** Each phase has a visible, checkable sign that it has arrived.
3. **Lower stages solid.** A module can't skip stages; the system's phase equals the phase of its weakest load-bearing module.
4. **One bottleneck at a time.** The strategy names the single module whose shift unlocks the rest.
5. **Trace beats fantasy.** Every step leaves a record; the next step is built on what happened.
6. **Rough horizons.** Time ranges, refined as facts arrive.
7. **Primitives in levels.** The shift is carried by small repeatable acts, composed L1 → L2 → L3.

### Mechanics (the template)
0. **Boundary.** Name the system: what it's made of, what it's a part of.
1. **Holomap.** Modules × stages; current stage of each; dependency chains from the past.
2. **Edge and bottleneck.** Leading module, lagging module, and the one that holds the phase back.
3. **Next phase.** What the system looks like one phase up, and the signal that says it's there.
4. **Technology.** Which phase-shift technology from the library does the move.
5. **Primitives.** L1: the act of one person. L2: the relationship between two. L3: the group / network / system.
6. **Paths.** For each type of participant: the sequence of steps from first contact to co-creation.
7. **Horizons.** Rough time ranges per step.
8. **Trace and review.** Record what happened, re-read the holomap, update the strategy.
9. **Octave.** After phase 7 (the seventh note) the system becomes a module of the next register; the template restarts there.

### The particular case: planetary avant-garde
*Taxonomy of the currents: [`docs/02-strategy/evolutionary_avantgarde_taxonomy.md`](../02-strategy/evolutionary_avantgarde_taxonomy.md).*
- **System:** people with a gift the world doesn't yet receive, across eight currents.
- **Bottleneck:** they're isolated and their gift isn't grounded in relationships that pay.
- **Next-phase signal:** recurring professional relationships between them (deals, partnerships, referrals), not just inspiration.
- **L1 primitive:** gift → first step → trace → your AI reads the trace.
- **L2 primitive:** precise reading → conversation → first joint experiment → professional relationship.
- **L3 primitive:** clan by current → village → guild / studio → economy of uniqueness.

#### Paths by type (funnel)
| Type | Where they are | Door | Next steps |
|---|---|---|---|
| Not yet awake | sense something, no words for it | course, quiz, game | name the gift → first step |
| Awake, not grounded | know the gift, no market | Nov 4 session, Mastermind, 1:1 | FMF → first offer → first payment |
| Leader with a project | already building, alone | reading-first contact (Sasha writes) | conversation → joint experiment → partner / guild |

Every path: seen → read → conversation → first joint step → recurring relationship → co-creation. Goal: unlimited professional relationships for Sasha, by template, not by hand.

#### Scaling note
Finding people is cheap (minutes). Contacting at scale is the constraint. LinkedIn premium tiers mostly add search and InMail, not more invitations, and several LinkedIn accounts break LinkedIn's terms. Reach should widen through channels where they already write (Substack, X, email) and through the Evolver public feed.

### Open
- Where primitives L1–L3 get their full spec (product side).
- Which phase-shift technologies map to which path step.

---

## Console buttons

Moved 2026-12-06 to its own template, v1 with Wizard: [console-button.md](./console-button.md) (formula, three categories, where a button goes, record shapes, DoD, register).
