---
protocol: etalon/v1
id: conceptual-architecture
button: "📐 The structure and content of anything, before its look"
version: 1.0.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A stranger reads the architecture and can say who it is for, what changes in them, and what each section does"
calibration: "Does the whole fit in one sentence, with one person, one shift, and one job for every section?"
attunement: "Write the whole in one sentence, then the person and shift, then give every section one job"
input: "The brief (text, link, file or an existing page) naming what is being architected and what it is part of"
output: "An architecture file: the whole in one sentence, sources, person and shift, skeleton or layers, laws, content, decisions left for the owner"
examples: []
feeds: [interface-etalon]
shift: "candidate 115 Articulation Is the Mechanism of Growth"
summary: "The structure and content of anything before its look: Wizard W1–W7 (object → sources → one person, one shift → one sentence → structure → content → close) and the architecture file it fills; button 📐 in AI OS Design"
status: "v1 (2026-12-06; first application: default page design, D12)"
when:
  - task: "Structure and content of a page, product, module, document or system, before its look; any new public page (D12)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Conceptual Architecture (structure and content)

> Button (= the result): **📐 The structure and content of anything, before its look**. Console: AI OS, Design suite (`/ai-os/design`), first button. Source: Sasha, 2026-12-06 17:01 MST («создай концептуальную архитектуру (структуру и содержание) - кстати сделай эталон (визард плюс шаблон получившегося результата)»). Template: meta-template §9. Routed by [template-router.md](./template-router.md).

- **Status · applied in · last reviewed:** v1 · default page design (`docs/specs/default-design/architecture.md`), earlier by hand: prism landings (`docs/02-strategy/prism_landings.md`), My AI page (`docs/02-strategy/my_ai_page_architecture.md`) · 2026-12-06
- **Shift carried:** candidate 115 Articulation Is the Mechanism of Growth. Before: a thing is built from its look or its feature list, and slop fills the gaps. After: one sentence of the whole, one person, one shift, and every section has one job. Check: a stranger reads the architecture and can say who it is for, what changes in them, and what each section does.

### Awakened holon: four fields (§6a)
- **Input:** The brief (text, link, file or an existing page) naming what is being architected and what it is part of; sources are read from the repo, memory and the page itself, with at most two questions to the person, each with a default (Wizard W1, W2).
- **Output:** An architecture file: the whole in one sentence, sources, person and shift, skeleton or layers, laws, content, and the decisions left for the owner.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** Button 📐 «The structure and content of anything, before its look», first button of the AI OS Design suite (`/ai-os/design`); routed by [template-router.md](./template-router.md); W4 uses [holonic-prism.md](./holonic-prism.md); level and parent template: open (the header names none).

## 0. Wizard
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 | **Name the object and its level.** What is being architected (page, product, module, document, system) and what is it part of? | the brief: text, link, file, an existing page | object + level + parent | named in one line |
| W2 | **Read the sources.** Collect what already decides this: canon, specs, templates, the person's own words. Self-serve; ask only what no source holds (≤2 questions, each with a default) | repo, memory, the page itself | source table: source → what it gives | every load-bearing claim has a source |
| W3 | **One person, one shift.** Who exactly is it for, what do they already believe (their words), where are they stuck, what result do they get | W2 | audience + before / after | the result is named, not described |
| W4 | **The whole in one sentence** ([holonic-prism.md](./holonic-prism.md): essence, significance, consequences) | W3 | one sentence | a stranger gets it on first read |
| W5 | **Structure.** Pick the type (or the layers); fixed order of parts; one job per part; the one action | W3–W4, page types in `specs/default-design/architecture.md` §4 | section table: # · section · job · content · rule | 5–8 parts; no part without a job; one action |
| W6 | **Content.** Write each part's real content: facts, the person's lines verbatim, builder lines marked draft; empty slots for anything unearned | W5 | filled section table | nothing invented; drafts marked |
| W7 | **Close.** Roast once (what is missing, what is extra), cut, list decisions for the owner; write the trace line and «Template change: …» | W6 | the architecture file + decisions | owner's yes before a public build |

Short form for the button: `Structure and content = W1 → W2 → W3 → W4 → W5 → W6 → W7`.
Branches: small page or edit → W1, W3, W5, W6. A system or product with modules → W5 uses layers (top governs bottom) instead of sections.

## 1. Template (the etalon of the result)
An architecture file has these parts, in this order:

| # | Part | What it holds | Check |
|---|---|---|---|
| 0 | **Header** | who made it, when, on whose request (quote), status, which template | traceable |
| 1 | **The whole in one sentence** | W4 | a stranger gets it |
| 2 | **Sources** | table: source → what it gives | no orphan claims |
| 3 | **Person and shift** | audience, their words, stuck point, result | result named |
| 4 | **Layers or skeleton** | what governs what, or the section order with one job each | 5–8 parts, one action |
| 5 | **Laws** | the rules every part obeys (structure, copy, form) | each rule testable |
| 6 | **Content** | section by section, real lines; drafts marked; hidden slots for unearned proof | nothing invented |
| 7 | **Variants** (if any) | what changes per segment, what stays | fixed parts named |
| 8 | **Open for the owner** | real decisions only, each with a recommendation | ≤5 |

**Formats.** Section table columns: `# · Section · Job · Content · Rule`. Quotes of Sasha verbatim with date and time; English for the artifact.

## 2. Anti-patterns
- Starting from the look (colors, components) before the person and the shift.
- A feature list instead of a transformation.
- Long first page; depth belongs behind one link.
- Invented proof «to be replaced later».
- Asking the owner what the repo or memory already holds.

## 3. Worked examples
- Cold run on a live page: `/business` → architecture reproduced, two-button weakness found (`specs/default-design/architecture.md` §10, 2026-12-06).
- `docs/specs/default-design/architecture.md` (2026-12-06): one sentence, seven sources, five layers, laws, six page types, kit, flow, three open decisions.

## Children
- `interface-etalon.md`: the Interface ETALON (draft v0.2, 2026-12-09): from this architecture to screens; one tree of possibilities, the same grammar at every level.
  - `interface-etalon-example-education.md`: worked example, the education store as one tree (draft v0.2).

## Genealogy
| Source | Date | Who | What it gave |
|---|---|---|---|
| Prism landings architecture v0.1 | 2026-12-06 16:06 | Hark on Sasha's request | skeleton table, one subculture per page |
| My AI page architecture | 2026-12-06 16:23 | Sasha (three circles) + Hark | layers, variants by segment |
| Presentation standard | 2026-12-06 16:48 | Sasha | the etalon of ordering and aiming |
| This template | 2026-12-06 17:10 | Hark on Sasha's request | Wizard W1–W7 + Template |

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
