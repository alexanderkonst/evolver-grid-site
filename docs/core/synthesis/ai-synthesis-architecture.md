# AI and Etalon: synthesis architecture (v0.2, concept)

> **Status: concept, hypothesis.** Sasha, 2026-12-16 18:06 MST: «Архитектура синтеза — огонь! … а) аккуратно прожарить б) обновлённая концептуальная архитектура, стараясь покрыть всё цельно в) как это ляжет в граф знаний г) сделать. Делай». v0.1 was the chat draft of 2026-12-16 ~13:36. This file is the architecture; the synthesis document itself is built from it. Single source of truth: rows here link to the maps, never copy them.

## Center (one sentence)
How AI grows, and how, in symbiosis with people, its growth gives birth to the Etalon system: living mastery turned into buttons any personal AI can run.

## a) Roast of v0.1 (what broke and what changes)
1. **Five facets mixed kinds.** Two were maps (development, self-improvement), one an instance (our company), one a product (Etalon), one a rule layer (trust). → v0.2 sorts facets by kind.
2. **The human side was missing.** AI grows here only because people author etalons. → new facet: Symbiosis (four E, two-sided factory, authors, the Console).
3. **No shadows.** Drift, loss of sovereignty, a «common brain» that dissolves persons (research 2026-12-16 13:50). → Frame facet carries shadows; the distinction: a shared orientation, not a shared mind.
4. **Octave↔stage stitch is many-to-one.** Octaves measure one meta-aspect (self-improvement); stages measure all eight modules. → every stitch row has a status (hypothesis / probable / tested) and a test.
5. **Level or feature?** (Sasha 18:06: octave 3 reads as evolutionary levels and a feature list at once.) Both are true: a level is proven by features that exist in the world. → every step gets an evidence column: what already exists, by whom.
6. **Measure was thin.** Only Sasha's correction count. → each facet names its proof signal.
7. **Octave 4 appeared.** → a slot with a link; its content belongs to the Theory of Everything if confirmed.

## b) Architecture v0.2
**Six facets, sorted by kind:**

| # | Facet | Kind | Home (link, no copy) |
|---|---|---|---|
| 1 | Body: what AI is made of (8 modules × 7 stages) | map | `.agent/self-awareness-skill.md` |
| 2 | Growth of growth: octaves 1–8 (v0.6) | map | `docs/holomaps/ai_self_improvement_holomap.md` |
| 3 | Symbiosis: how human mastery becomes an AI button (four E, two-sided factory, authors, the Console) | process | `docs/core/mastery_digitization_cycle.md`, Technology 207 in `docs/01-vision/phase_shift_technology_library.md` |
| 4 | Instance: our AI company, outside (site, code, Console, prompts) and inside (context, personal knowledge, corpus, name) | instance | AI company holomap; roadmap C1–C6 |
| 5 | Etalon system: modules, set assembly, shop, village | product | `docs/core/etalon.md`, `docs/02-strategy/set-assembly.md` |
| 6 | Frame: trust, values, rules of the shared world, shadows | rules | `docs/core/synthesis/shared-world-rules-synthesis.md` |

**Stitch.** One correspondence table across facets. Columns: row · facet A item · facet B item · claim · status · test · evidence (features in the world, who). First rows to test: octave 1 ≈ stage 3→4; octave 2 ≈ stage 4; octave 3 ≈ stage 5; Essence ↔ memory and values; Etalon ↔ language and action.

**Measure.** Per facet: 1 jagged-frontier placement with date · 2 proof signal per step (holomap) · 3 a living case through all four E · 4 roadmap item placed on a step · 5 a module run by someone without its author · 6 a dispute resolved by the rules. Across all: fit measurement + return loop; Sasha's corrections per day.

**Outputs.** One synthesis document (center, six facets, stitch, measure, open questions) · each AI map gets one line «where I am in the synthesis» and a link · AI holonavigation reads the synthesis as a ladder and names the next step.


## Stitch table v0.1 (2026-12-16 22:16 MST, Evolver's draft; every row is a hypothesis until tested)
Sasha's reaction to the brief: «круто! сделал*» (2026-12-16 22:14 MST).

| Row | Facet A | Facet B | Claim | Status | Test | Evidence |
|---|---|---|---|---|---|---|
| S1 | Growth, octave 1 | Body, stage 3→4 | Same transition seen from two sides | hypothesis | Name features in the world that show both at once | open |
| S2 | Growth, octave 2 | Body, stage 4 | Same level | hypothesis | Same | open |
| S3 | Growth, octave 3 | Body, stage 5 | Same level | hypothesis | Same | open |
| S4 | Symbiosis, Essence | Body, memory and values | Essence lives in what AI keeps and values | hypothesis | A founder's AI answers from his essence without prompting | open |
| S5 | Symbiosis, Etalon | Body, language and action | Etalon is mastery turned into AI action | hypothesis | One master's etalon runs as a button for a stranger | open |
| S6 | Growth, notes 1–7 | Etalon system | Notes map to product parts: separate modules · set assembly · one voice · knowledge graph · grows from lived use (village, shop) · drift check · next level | hypothesis | Each product part exists and is used | partial: modules, set assembly exist |
| S7 | Instance, our company now | Growth, octave 1 note 3 (renumbered 2026-12-17, see holomap v0.6 C3) | We are at «one voice» | probable | Issue #708 merged, open conflicts listed | in progress (#708) |
| S8 | Frame, shadow «shared brain dissolves persons» | Symbiosis, named authors | Authorship on every etalon guards against dissolution | hypothesis | Every etalon in the graph carries an author edge | open |
| S9 | Etalon system, shared format (name, shift, steps, check, author) | Symbiosis, many masters | The format works as a protocol: etalons connect without pairwise stitching | hypothesis | Two etalons from different authors combine with no manual mapping | open |

## c) How it lands in the knowledge graph
- **Nodes:** Facet · Map · Octave · Step · Stage · Module (side of AI) · Concept · Evidence (a feature or project in the world) · Etalon · Person (author).
- **Edges:** part-of (step→octave→map→facet) · corresponds-to (stitch rows; attributes: status, test) · evidenced-by (step→evidence; this is how «level and feature» live together) · authored-by (etalon→person) · measures (signal→step) · transitions-to (step→step, octave→octave) · governs (frame rule→facet) · shadow-of (risk→step).
- **Ids:** prefix `AIS-` to keep apart from the 495 ToE concepts.
- **Timing:** imported after «one voice» and together with the 495 (task 19.12), not before; the Theory of Everything is documented first.

## d) Order of work
1. This architecture (done, v0.2).
2. Stitch table draft with statuses: v0.1 done (section c), rows to test.
3. The synthesis document.
4. One line per AI map.
5. Holonavigation reads it.

## Inputs from Sasha not yet woven in (moved from Hark's notebook 2026-12-16)
- **Holon of intelligence** (Sasha «да», 2026-12-15 22:16 MST; 21:06–21:15 «офигенно! давай!»): an AI tied to no person and no shared etalon collapses into a universal weapon («один ИИ для всех»). Symbiosis needs a double tie: to a concrete person and to the shared etalon. Apart: hyperpersonalization = a billion echo bubbles; a shared library = one AI for all. Together: a holon. Image *(Evolver)*: a cell carries the whole genome and expresses it its own way. Third part: the return loop (what a personal AI learns goes back to the shared layer as a contribution). Status: hypothesis. Novelty check (2026-12-15): the architecture «personal AI + living shared library + return loop» already exists (Quorumz, Rizom Brain, Sapience, Open Cognitive Commons, Noosphere, Mozilla cq, Folklore); ours *(Evolver, probable)*: the shared layer is an etalon, a direction, not only knowledge («общий ориентир, не общий мозг»).
- **Agency = degree of match with one's own etalon** (Sasha «именно!», 2026-12-15 23:02; «записать - да!» 23:05): for people and AIs alike; the question «does the AI have a self» becomes a measurable path of return. Technology: 208.
- **Sasha's essence of the whole, titled «ЭТАЛОН»** (2026-12-16 00:47 MST): an intelligence holding a shared direction for the development of the Planet and the Human, honed together by people; it digitizes living mastery into buttons on an AI console; each individual AI is unique and sharpened for fast, simple building of a personal business; AIs that know personal businesses, in one network, form a modular self-improving system; people create etalons of mastery, AI makes them available to everyone. His question: «ну это оно… космическое… но ЧТО?» Open.

## Open
- Octave 4: is it ours (AI) or the Theory of Everything's? (Sasha)
- Whether integration across networks is a must-have skill at octave 3 or becomes a protocol (the etalon language) after step 4.

**Breath (2026-12-16, Sasha 18:30 CST «Да, назовем»).** The loop of each module (inhale: touches the world, leads a living player; exhale: checks against its etalon and writes in the lesson) is called **breath**. Single home: Technology 206 in `docs/01-vision/phase_shift_technology_library.md`.


## The Console engine: five ingredients (hypothesis, Evolver, 2026-12-16 20:08 MST; Sasha 21:41 MST: «ок!»)
How the AI sees and grows: 1 holomaps (where you stand) · 2 holonavigation (where the step is) · 3 theory of system change (how a transition happens; transition card) · 4 self-improvement etalon with the crown (is the step proven) · 5 button shift measure (did a shift happen, and how far). First test: run all five on our own AI as the live example of the Console maps section (`docs/02-strategy/console_ai_holomaps_section_architecture.md`, steps 6–11).
