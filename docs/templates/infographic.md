---
protocol: etalon/v1
id: infographic
button: "One insight, one card, in the Book"
version: 2.7.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "One card of the Book where the title is the shift and a reader of the title alone says the insight back"
calibration: "A reader of the title alone says the insight back, and the card's lint line reads PASS"
attunement: "Build the card from modules and run lint until it reads PASS"
input: "One insight in Sasha's words, the Book contents and idea flow, and the choice of modules (skin, figure, prism, language)"
output: "One card of the Book: spec, rendered PNG, reader data and BOOK.md blocks, with lint PASS and the trace line"
examples: []
feeds: [course-as-app, course-landing]
shift: "Craft (nearest 115)"
summary: "One insight as one card of the Book of Psychoactive Infographics, built from seven modules (Style, Title, Visual harmony, Invariants, Numeric prism, Languages, Lint and DoD), each with its own version, code and lint rules (`docs/assets/infographics/kit/modules.yaml`); Wizard W1–W6; the first principle Title = the shift"
status: "v2.0 (2026-11-28; issue #580 L0)"
when:
  - task: "One insight as one card of the Book of Psychoactive Infographics (a Book card, a course teaser or closing card, a language variant); changing a module of the card constructor"
    at: "v2.5 (modules M1–M7; code in `docs/assets/infographics/kit/`)"
  - task: "A client session → cards in the Book + a private session PDF for the client (moments, reuse or new card, one Book section, PDF, one lesson back)"
    at: "#session-series-client-work--the-book--v25-2026-12-07 S1–S6, registered etalon"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
changes: "2.7.0 · 2026-12-28 11:00 CST: add-only pointer line in M3 to the sign canon, iconography.md; its proposed changes to this file wait for Sasha after the pilot (no rule, module or card changed)"
---
# Template · Infographic card · v2.7 (2026-12-14)

How every card of *The Book of Psychoactive Infographics* (RU «Книга психоактивной инфографики») is made, as **one constructor built from modules**. The book's contents live in one place only: [docs/assets/infographics/BOOK.md](../assets/infographics/BOOK.md). Look and type: [docs/assets/infographics/README.md](../assets/infographics/README.md). Code, spec fields and commands: [kit/README.md](../assets/infographics/kit/README.md). Changing something that already exists in the Book (a claim, a title, a module): `book-change.md` *(planned, issue #580 W2; until it lands, the steps under "Changing a module" below are the runbook for module changes)*.

Source of v2.0: Sasha, 2026-11-28 11:12 CST, first signal, verbatim: «Мы можем ОДИН шаблон инфографики собрать как модульный конструктор? 1. Стиль - цвета, элементы, лэйаут, реализация их всех кодом 2. Инструкции по созданию заголовка 3. Инструкции по гармоничному визуалу 4. Элементы которые не меняются в инфографике (сайт, лого, и так далее) 6. Тип Числовой призмы для инфографики (если релевантно) 7. И так далее…» (issue #580, L0). His list is open: a new signal becomes a new module or a change to one.

## Meta-description
- **Level / parent:** L2 · Content & Transmission · parent: [meta-template.md](./meta-template.md)
- **Lens:** Ideal Forms (one canonical card) with Unity (form, colour, light and word say one thing)
- **Shift carried:** Craft: the form that lets one insight reach a reader as one picture. Inside it lives the first principle of the Book, Title = the shift (below). **check:** a reader of the title alone says the insight back; a card's lint line reads PASS.
- **What emerges:** a Book whose cards look like one hand made them, and whose rules can change in one place and reach every card.
- **As a part of the whole:** the module layer of the Book; cards are its instances, the kit is its code, [BOOK.md](../assets/infographics/BOOK.md) is its contents.
- **Siblings:** [course-update.md](./course-update.md) (step 4 makes a card here), [course-as-app.md](./course-as-app.md) (the series and teaser), [holonic-prism.md](./holonic-prism.md) (the prism behind M5), [spec-handoff.md](./spec-handoff.md) (the issue that asks for a card), [book-change.md](./book-change.md) (a change to existing cards, claims, terms or places: plan, apply, versions, history; a change to a *module* stays here)
- **Status · last reviewed:** v2.0 · 2026-11-28

### Awakened holon: four fields (§6a)
- **Input:** one insight in Sasha's words; [BOOK.md](../assets/infographics/BOOK.md) contents and idea flow; the choice of modules (skin, figure, prism if relevant, language), default v4, photo, no prism, en. At most two questions, each with a default (which section; photo or geometry).
- **Output:** one card of the Book: spec, rendered PNG, reader data and BOOK.md blocks, with lint PASS, and the trace line.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** L2 · Content & Transmission, parent [meta-template.md](./meta-template.md); the module layer of the Book (cards are its instances, the kit is its code). Siblings: [course-update.md](./course-update.md) (step 4 makes a card here), [course-as-app.md](./course-as-app.md), [holonic-prism.md](./holonic-prism.md) (M5), [spec-handoff.md](./spec-handoff.md), [book-change.md](./book-change.md) (changes to existing cards).

## 0 · Wizard (make a card)
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 | Place it: which chapter and section of the Book does the insight belong to, and what is its place in the idea flow? | the insight in Sasha's words; BOOK.md contents and idea flow | an entry in [book.yaml](../assets/infographics/book/book.yaml) (`status: draft`), a `### <ID>` entry in BOOK.md where the card is a law | `python3 kit/book_build.py --list` shows it in place |
| W2 | Choose the modules: skin (M1), figure (M3), prism if relevant (M5), language (M6). Default: v4, photo, no prism, en | the insight; the module table below | the spec skeleton (`skin`, `text.photo`, `lang`, the BOOK.md `Prism:` line) | `python3 kit/modules.py --affected M3 --choice photo` lists it, if it is a photo card |
| W3 | Write the title as the shift (M2): one complete thought, the state after the shift; topic to the eyebrow; caption says how or why | the insight | `title`, `caption`, `text.eyebrow` in the spec, equal to the Book entry | the self-check of point 6 passes; lint rule `title-caption` PASS |
| W4 | Draw it on the standard card (M1, M4 come with `K.card(spec)`); the figure per M3 | the spec | `<card>.py`, the photo in `photos/` | `python3 kit/render.py <card>.card.yaml` writes the PNG |
| W5 | Run the checks (M7), then compare with the style etalon side by side | the card files; the [style etalon](#style-etalon-v10) | the card in the Book: PNG, reader data, BOOK.md blocks, sheet | `python3 kit/book_build.py` and then `--check`: lint PASS, cards in sync; quote the output; the etalon check below passes on every line |
| W6 | Ask Sasha's yes before `approved` or `published`; then write the trace line and «Template change: …» | the contact sheet | the status word, the trace line | his yes is in the issue or the chat; never implied |

Two questions at most, each with a default: "which section?" (default: the section whose claim the title extends) and "photo or geometry?" (default: photo, rule 9). Short form: **one insight, one card, in the Book = W1 → W2 → W3 → W4 → W5 → W6.**

## The modules
A card spec = the modules it chooses + its content. The registry is [kit/modules.yaml](../assets/infographics/kit/modules.yaml): per module its version, the code that implements it, the lint rules that check it. This table is generated from it (`python3 kit/modules.py --write`); `book_build.py --check` fails when it is stale, when a module's code changed under an unchanged version, when a lint rule belongs to no module, or when a module has no section below.

<!-- modules:begin (generated by kit/modules.py --write from kit/modules.yaml; edit the registry, not this block) -->
| Module | Version | Implemented by | Lint rules |
|---|---|---|---|
| **M1** Style | 1.1 | `kit/skins.py`, `kit/vocab.py`, `engine-v4/moon.py::S,W,H,MOON,BRIGHT,DEEP,GLOW,BG_TOP,BG_BOT,font,Card._background`, `engine-v4/primitives2.py::NEON,NEON_HI,NEON_LO,IRI`, `engine-v4/fonts/` | `palette`, `accent`, `margins`, `min-font`, `fit` |
| **M2** Title | 1.1 | `engine-v4/primitives2.py::NCard._header`, `kit/vocab.py::card` | `words`, `title-caption` |
| **M3** Visual harmony | 1.1 | `book/adp/photo_figure.py` | `figure-photo` |
| **M4** Invariants | 2.0 | `engine-v4/moon.py::MOON_PHOTO,MOON_CENTER,MOON_R,MOON_BBOX,HEADER_CY,FOOTER_CY,y_for_cap_center,_moon_sprite,Card._moon_photo`, `engine-v4/v4lib.py::V4.credit,V4.footer,V4.star`, `engine-v4/moon-full.jpg`, `engine-v4/fyt-mark-gold.png` | `footer`, `numbering`, `attribution`, `assets` |
| **M5** Numeric prism | 1.0 | `engine-v4/v4lib.py::hexpts,V4.prism,V4.tri_split` | `prism` |
| **M6** Languages | 1.0 | `book/adp/localize.py`, `book/adp/fonts/` | `language` |
| **M7** Lint and DoD | 1.1 | `kit/lint.py`, `kit/asis.py`, `kit/book_sync.py` | `spec-fields`, `source-file`, `registry` |
<!-- modules:end -->

**How a card chooses.** The choice is read from the spec's own fields, nothing else to fill in: `skin` (M1), `text.photo` (M3), the card number `number` / `of` (M4), the `- Prism: <number> · <form>` line of its BOOK.md entry (M5), `lang` (M6). A spec may also pin the module versions it was drawn with, `modules: {M1: "1.0", M3: "1.0"}` (optional; draws nothing; not part of the render fingerprint). `python3 kit/modules.py --affected M3` lists the cards that use a module and marks a pin that is behind.

**Versions.** Each module has `major.minor`. Major: existing cards re-render (their pixels or the rule they must pass changed). Minor: something added that moves no existing card. Every change adds one line to the module's `log` in the registry (newest last). The registry's lock (`kit/modules.lock.json`) holds a hash of each module's code at its version, so code changed with the same version is a lint FAIL.

### M1 · Style
Colours, type, sizes, margins, the layout grid, and the code that draws them. One skin renders: **v4** (engine-v4, lunar: night ground, moonlit ink, one neon accent in the title, Cormorant Garamond + Space Grotesk, 1080×1350, 80 px margin, 16 px minimum type, at most 25 words). `grayscale` and `moonworld` are token sets only. The vocabulary (`K.card`, `K.tag`, `K.name`, `K.note`, orbs, lines, arcs) is the only way to draw: lint reads what was drawn through it.
- **Law:** rule 8 below, format is fixed. A card that seems to need another format is not drawn that way; the format changes for all cards first, on Sasha's yes.
- **Owner themes:** cards for one person outside the Book take that person's theme, see [theme-layer.md](../05-reference/theme-layer.md); Book cards keep v4 (rule 8).
- **Where it lives:** [kit/README.md → Skins](../assets/infographics/kit/README.md#skins). Tokens in `kit/skins.py`.
- **Lint:** `palette`, `accent`, `margins`, `min-font`, `fit`.
- **Done when:** a card renders on `v4` and passes those five rules without a waiver, or the waiver names why (ported legacy cards only).

### M2 · Title
The title is the shift (points 1–6 below): the whole insight as one complete thought in the largest type; the topic, source or series in the eyebrow; one insight per card; the caption says how or why and never the title again; the prose stays within 25 words.
- **Law:** [Title = the shift](#title--the-shift-first-principle-sasha-2026-11-27-1625-mst), points 1–6. Not restated here.
- **Where it lives:** the spec's `title`, `caption`, `text.eyebrow`; the same words in BOOK.md and the reader data (`book_sync`).
- **Lint:** `words`, `title-caption` (the caption does not repeat the title; the title is not the eyebrow's topic). The verb test of the proposed `title-claim` stays the author's self-check (point 6).
- **Done when:** someone who reads only the title gets the shift.

### M3 · Visual harmony
The figure: what is drawn and how the idea's structure maps onto it. Figure types: **photo** (a full-colour photoreal natural form, the current law for new and edited cards) and **geometry** (the drawn vocabulary, for cards not yet edited). The structure of the idea is placed on the form: five steps at the five ribs of a five-ribbed flower, a cycle as a circle, a flow as a path, "You" at the centre, a polarity as two sides. The photo is never recoloured; a soft fade of its edges into the card is fine.
- **Law:** rules 8 and 9 below; [kit/README.md → Figures](../assets/infographics/kit/README.md#figures-full-colour-photos-from-2026-11-27).
- **Where it lives:** `text.photo` in the spec, the file in `photos/` beside the card; `book/adp/photo_figure.py` puts it on the card.
- **Lint:** `figure-photo` (the named photo exists in `photos/`). What the photo shows, and whether the structure sits on the right form, stays the author's eye and Sasha's yes: lint does not see raw image calls (open item: a `K.photo` call that logs the image).
- **Done when:** the figure is the one picture of the idea and nothing else on the card moved.
- **Sign canon:** [iconography.md](./iconography.md) (2026-12-28). Rule 9 stands; its proposed changes to M3 (and new M8, M9) are a PROPOSAL in iconography.md §6, waiting for Sasha after the pilot.

### M4 · Invariants
What never changes from card to card, in the same place: the site `findyourtoptalent.com` and the star logo in the footer, the full Moon top right (NASA/GSFC/Arizona State University, issue #582), the `NN / TT` numbering, and the attribution line where a card quotes someone ("After Michio Kushi").
- **Law:** never restyled per card. Positions and credit: [kit/README.md → Invariants](../assets/infographics/kit/README.md#invariants).
- **Vertical-centre invariants (M4 2.0, Sasha 2026-11-28 14:35 MST):** (1) **Header:** the eyebrow line (number, dot, eyebrow text) and the Moon share one vertical centre line: the Moon's centre y is the eyebrow's capital-height centre (`HEADER_CY`); Moon size and right margin are kept. (2) **Footer:** the logo, the site, the credit and `NN / TT` share one exact vertical centre line (`FOOTER_CY`): the logo's own centre, and the capital-height centre of each text. A card never nudges either line.
- **No orphan (Sasha, 2026-11-28 22:39 CST):** no single-word last line; `Card.wrap` pulls the last word of the line above down with it (`engine-v4/moon.py`, test `WrapNoOrphan` in `kit/test_kit.py`).
- **Where it lives:** drawn by the skin's footer and moon (`engine-v4`), not by the card script. The card supplies only `number`, `of` and `text.attribution`; the footer draws the credit.
- **Lint:** `footer`, `numbering` (integers, 1 ≤ number ≤ of), `attribution` (not empty when present), `assets` (logo and Moon files exist; the Moon credit is written in the kit README).
- **Done when:** the footer line reads PASS, the numbering matches the card's place in its series, and the `CentreLines` test (`kit/test_kit.py`) passes: it measures the Moon against the eyebrow and the four footer items on the rendered pixels.

### M5 · Numeric prism
Used when the idea has a number-shaped structure: 1 point, 2 poles, 3 triad, 4 quadrants, 5, 6, 7, 12 … The prism is named in the card's BOOK.md entry (`- Prism: 3 · three parallel scales, multiplied`) and decides how the idea maps to the layout: the number of nodes, rays or ribs. [holonic-prism.md](./holonic-prism.md) is the prism of seeing; this one is the prism of a picture.
- **Law:** the contents → content format below (Prism line). A card with no number-shaped structure has no prism line.
- **Where it lives:** BOOK.md entry; drawn through `V4.prism`, `V4.tri_split`, `hexpts`.
- **Lint:** `prism` (the line reads `<number> · <form>`, the number is one the module offers: 1–12; a number beyond 12 is added on Sasha's yes).
- **Done when:** the number of figure elements equals the prism number, and BOOK.md says it.

### M6 · Languages
A card can have language variants: `B01.es`, `B01.ru`. A variant is the same card: same chapter, number, of, skin, layout and photo; only its strings differ; its script runs the English card's script on the variant's spec (`lang` field). Fonts per script: Latin (Spanish accents included) uses the skin's fonts; Cyrillic swaps the whole sans face for Manrope (the skin's Space Grotesk has no Cyrillic).
- **Where it lives:** `lang` in the variant spec; `book/adp/localize.py` and `book/adp/fonts/`. Variants are not listed in book.yaml; the course serves them.
- **Lint:** `language` (a registered `lang`; the variant's id is `<base>.<lang>` of an existing card with the same chapter, number, of and skin; Cyrillic needs `lang: ru`).
- **Done when:** the variant renders with the same lint PASS as its English card. A change to the English card marks its variants stale and translation is a named step, never silent (change engine, issue #580 L4).

### M7 · Lint and DoD
The checks and the Definition of Done of a card. Every rule of the kit belongs to one module; the registry itself is linted (`registry`: versions, code, locks, this page's sections and table). `spec-fields` (the spec's required fields) and, for an as-is card, `source-file`.
- **Where it lives:** `kit/lint.py`, `kit/asis.py`, `kit/book_sync.py`, `kit/modules.py`; commands in [kit/README.md](../assets/infographics/kit/README.md#lint).
- **Done when (every card, every module change):** `python3 kit/book_build.py --check` prints «in sync, lint PASS»; `python3 -m unittest discover -s docs/assets/infographics/kit -p "test_*.py"` is green; the PNGs differ only for the cards a module change requires, and the PR says which.

### Changing a module
1. Say which module and why, close to Sasha's words. Edit the module's code or its section here.
2. Bump its version in [kit/modules.yaml](../assets/infographics/kit/modules.yaml) and add a `log` line (newest last). Major when existing cards re-render, minor when nothing existing moves.
3. `python3 kit/modules.py --affected M#` lists the cards that use it; put the list in the PR.
4. `python3 kit/modules.py --lock` records the new code hash (it refuses while the code changed under the old version); `python3 kit/modules.py --write` refreshes the table above.
5. `python3 kit/book_build.py`, then `--check`. Today the render fingerprint is global (a change to the kit's vocabulary, skins or engine-v4 marks every card stale), so the build re-renders all of them. The change engine ([book-change.md](./book-change.md), `kit/book_change.py`) does not take module changes: it re-renders only the cards whose own spec changed. A change that moves no existing card must leave every PNG byte-identical: say so with the build's `same …` lines.
6. Write «Template change: infographic v2.0 → v2.x: M# …» and bump this page's version if the rules changed.

## Style etalon v1.0
The newest reference cards (Sasha, 2026-11-28 14:05 MST: «Используй новейший эталон инфографики… Сохрани их как примеры стиля, дай этому эталону версию, и место в корпусе»). Every new or edited card is compared with them before it goes to Sasha. Place in the chain of etalons ([docs/core/etalon.md](../core/etalon.md)): E2, the etalon of a piece of work (an infographic card).

**Frozen copies** (the cards in the Book may change; the etalon does not, except by a new version on Sasha's yes): [docs/assets/infographics/etalon/infographic-v1.0/](../assets/infographics/etalon/infographic-v1.0/)
| File | Card | What it shows |
|---|---|---|
| `B01.png`, `B01.es.png`, `B01.ru.png` | «Excitement is the compass of your professional path» (one example in three languages, M6) | five steps at the five ribs of a moonlit flower, cycle 5 → 1, attribution in the footer, green footer logo |
All three are Sasha's own final files (`final3_B01.png`, `final3_B01.es.png`, sent 2026-11-28 15:11 MST; `final3_B01.ru.png`, 15:17 MST; caption «…and enjoy the ride.» without a smiley). B02 and B03 follow the same style but are not part of the etalon.

**Etalon check** (each line yes, or the card is not ready):
1. The title alone gives the shift: a claim with a verb, in Sasha's words (M2).
2. The eyebrow names the topic and the source («UNIQUENESS · BASHAR FORMULA»), not a generic series word.
3. The figure is one full-colour natural form, and the idea's structure is countable on it (five ribs = five steps; rocks = blocks) (M3).
4. Labels on the figure are few, short and placed on the form; a label is an action or a name, never a sentence of explanation.
5. The caption says how or why and ends the thought; it never repeats the title.
6. The reader is in the picture (a centre, a person, a path they walk), so the card is felt, not only read.
7. The source is credited on the card when the idea is someone's (After …).
8. Invariants unchanged: night ground, Moon photo, green footer logo, site, NN / TT (M4).
9. Side by side with the etalon sheet, it looks made by the same hand.

**Changing the etalon:** a new version (v1.1 for a small change, v2.0 for a new look) only on Sasha's yes; freeze the new copies in a new folder, keep the old one, add a changelog line here.

## Session series (client work → the Book) · v2.5, 2026-12-07
Source: Sasha, 2026-12-07 19:06 MST: «Наша задача — через работу с клиентами пополнять и обновлять Книгу Психоактивной Инфографики». Worked on Karime's sessions of 2026-12-04 (section 3.5, X01–X12) and 2026-12-07 (section 3.7, D01–D09).

Registered as an etalon in [docs/core/etalon.md](../core/etalon.md#registered-etalons-e2). **Shift carried:** a client session leaves two things: a private PDF for the client and a stronger public Book. **check:** after each session the Book has a new or reused card for every key moment, and this section has at least one new lesson line or says "no new lesson".

| Step | Do | Output | Gate |
|---|---|---|---|
| S1 | Read the transcript; list the key moments in session order, in Sasha's words | a numbered list of moments | every moment has a timestamp from the transcript |
| S2 | For each moment, grep the BOOK.md claims; where a card already says it, reuse that card | a reuse map (moment → card id or "new") | no new card repeats a Book claim |
| S3 | Make each new card by W1–W6 in generic words: no client name, no client data; book-ready from the first draft, one idea per card, in logical order (rule 10) | `book/<series>/<ID>.card.yaml`, `.py`, `photos/` | lint PASS; a stranger reading the card cannot tell who the client is |
| S4 | Place the series as one new section of chapter 3 after the newest one, so no existing numbering moves; `git pull` first, another chat may have added a section | book.yaml entries, `status: draft` | `book_build.py --check` PASS; `approved` only on Sasha's yes (W6) |
| S5 | Session PDF for the client, **in the client's own theme** (her palette, fonts, photos; not the Book's moon world): a cover + one page per key moment in session order, her and Sasha's exact words as quotes, artifact scores on the pages that moved them; private, never in the repo. Sent by Sasha, or by Hark when Sasha asks (e.g. WhatsApp), the file only | `<Client>_Session_<date>_in_Pictures.pdf` | every page opened and looked at; sent only on Sasha's ask |
| S6 | Feed back: write what this batch taught into the lessons below (or into the module it changes, M1–M7), dated; bump this section's version and add a changelog line | a dated lesson line, or "no new lesson" in the trace | the next batch starts from the updated text |

Short form: **one session → moments → client PDF in her theme → reuse or new card in Sasha's style → Book (draft) → one lesson back into this etalon.** Order as practised since 2026-12-10: the client PDF comes first (it holds every moment, private ones too); the Book gets only the moments that are universal and not yet a Book claim. Source of S6: Sasha, 2026-12-07 19:06 MST: «Используй (и обновляй) эталон соответствующий».

**Lessons from the two batches:**
- The 25-word limit counts eyebrow + title + caption together: budget about 3 + 9 + 12. Every label line, a tag's sub-line too, is a label: at most 3 words.
- A title over about 9 words breaks the margin rule: shorten the title, never the margin.
- Keep labels above the footer zone (the bottom ~170 px): the photo's fade there swallows text.
- Photo prompt that matches the Book: photoreal natural form, night, full-moon light from upper right, iridescent teal-violet highlights, edges fading to black, no text; pass an existing Book photo as the style reference. The reference can leak an object (a geode, a stone) into the new photo, so look at every photo before placing labels.
- Shared photo-card helper: `book/excalibur/xfig.py` (one photo + leader-line labels, points in photo px); copy it into the new series folder.
- 2026-12-10 (section 3.9, Requests and closes): generated photos come back with the reference's full moon in the upper right; the card already has its own Moon (M4), so paint the photo's moon out before placing labels. And S2 is a real filter: of about fourteen key moments, ten were already Book claims (X09, VI.01–03, primitives-17, their-language, 3.8, I01, I02, ideal-client-07) and became reuse lines in BOOK.md; only four new cards. A near-repeat ("profiles don't fail, vague words do" next to 3.8's real-estate card) stays a reuse, not a card.
- 2026-12-10 (four cards from the session's pictures, Sasha 20:44 MST): of fifteen picture cards, eleven were already Book cards (3.8, 3.9, X09, VI.01, VI.03, primitives-17, their-language, I01, clients-laser); four ideas were new. A single card that extends an existing section's claim goes into that section (W1 default: 2.1, 3.6, 3.9), renumbering that section; S4's new section is for a whole series. The style reference leaked its water ripples into two photos: for a dry subject, generate without the reference and describe the moonlight instead. A title starting with "W" overhangs the 80 px margin in Cormorant (lint `margins`): reword the opening.

- 2026-12-12 (Sasha 2026-12-14 19:24 MST: «Create the infographics for it for Karime, in her style… send via WhatsApp… if any is worthy of The Book, change it to my style»): an artifacts session gives mostly client-only pages (uniqueness, shadow, myth, ideal client with scores); of ~13 moments one idea was new to the Book (categories: «a shelf they already know», 3.8 clients-shelf); the rest were reuse (filter → D06, focus and grace → clients-antenna, Excalibur → X02, method → R06). S5 now names the client's theme and lets Hark send on Sasha's ask.

- 2026-12-18 (mentorship session 2026-12-17, after-session run 1): of ~12 moments, 6 were Book claims (X09 sell the shift, their-words, D03 value ladder, X10 living landing page, I02 flow and structure, I04 only the next step); 3 new cards extend 3.6 (P09–P11, W1). In the client PDF, quote-only pages read empty: give each moment one visual (a theme asset, the new card's Book photo in a soft circle, or a tiny diagram) plus a one-line essence under it. A private life example (a client's own «boss») stays in the client PDF only, unnamed.

- 2026-12-19 (the $37 upgrade-shift card, issue #759): a shift in the form When / Was / Became fits one card without breaking the 25-word budget: the When goes to the eyebrow («Visibility · When your gift barely shows»), the Became is the title (the state after), the caption says how, and the Was and Became sit as the two figure labels (one word + at most three). The figure carries the before and after in one object (a fern curled at the stem, opening at the tip). Placing a label by `K.tag` needs the leader line to end at the label's near edge (left-aligned: its left edge; right-aligned: its right edge), or the line cuts through the sub-line. A photo placed by `photo_figure.place` is not always square: take label points from the rendered card (screen px minus `x0`,`y0`, divided by the scale), not from the photo as viewed. For a card shown on a web page, an element screenshot of a fading-in block shows the empty backdrop: wait for the fade, then take a viewport screenshot.
- 2026-12-20 (judge pass on the $37 card, issue #759; supersedes «the When goes to the eyebrow» above for a card shown on a phone): the kit's eyebrow is a fixed 17 px (the invariant), which is about 5 px on a 360 px phone, so it cannot carry a sentence: keep it to one word and draw the When as its own line under the caption (serif 58). Figure labels at 68 / 46 px and `caption_size: 38` read on a phone (about 10 px or more for the small line); check the card at the width the page shows it (about 280 px on the AI reveal page, about 210 px inside the nested option on the assessment page) before calling it finished. A card is a picture with its own words: a page in another language needs a language variant (`<id>.ru.card.yaml`, `<id>.es.card.yaml`, `lang:`, script that runs the base script, `L.card(spec)`; see `book/adp/B01.ru.*`), or the card stays wordless. Variants are not listed in `book.yaml`, and `book_build.py` removes them from `public/infographics/book/` (it holds listed cards only): serve them from their own folder. With `_center` switched off the positions are the same in every language; a longer caption in a language (ES wraps to two lines at 38) must leave room for the next line.

## Rule
A card gets its place in BOOK.md first, then it is drawn. One card = one entry. Nothing is kept elsewhere; other places link here.

### Title = the shift (first principle, Sasha, 2026-11-27 16:25 MST)
> «мне кажется лучше название, собственно весь инсайт в одной мысли, это же лучший исход от инфографики. Результат сдвига назван самыми крупными буквами!!!»

The best outcome of an infographic is the whole insight in one thought, and the result of the shift named in the biggest letters. This is the one source (points 1–10, including format, figure and series below); the kit README, BOOK.md and course-update link here and do not restate it.

1. **The title is the whole insight as one complete thought** (a claim with a verb), the state AFTER the shift. "Life energy is received, not only generated", "You are a river, not a battery", "Excitement is your body's compass". Not a topic or a name ("The Bashar Formula", "Energy").
2. **The title is the largest type on the card.** Nothing else competes with it.
3. **The topic, source or series name moves to the eyebrow** ("BODY · THE BASHAR FORMULA").
4. **One insight per card.** When a card carries two insights, split it into two cards («not a battery: надо этот инсайт в отдельную инфографику»).
5. **Caption = how / why in one or two lines;** it never repeats the title.
6. **Self-check before render:** someone who reads only the title gets the shift. If not, rewrite the title.
7. **Icons (iconography): the same rule in picture form.** The "after" side is the shift; the icon's spec names that shift in one phrase (`shift:` field, [kit README → App icons](../assets/infographics/kit/README.md#app-icons)).
8. **Format is fixed** (Sasha, 2026-11-27 16:37 MST: «не отходим от него НИ В ЧЕМ»). Every card uses the kit's standard format: the engine-v4 skin, `K.card(spec)`, with its eyebrow, neon title, caption, footer, fonts, sizes and margins. No deviation in anything. A card that seems to need another format is not drawn that way; the format is changed for all cards first, on Sasha's yes.
9. **Figures are full-colour images** (Sasha, 2026-11-27 16:37 MST: «используем теперь внутри цветное изображение впредь»), not plain geometric shapes. Photoreal nature forms; the structure of the idea maps onto the form: five steps at the five rays of a five-ribbed flower, a cycle as a circle, "You" at the centre. Lighting may carry mood (moonlight on ADP Body). The photo is not recoloured or tinted; a soft fade of its edges into the card background is fine. Photos live next to the cards in a `photos/` folder (ADP: `docs/assets/infographics/book/adp/photos/`). Rule 8 still holds: the photo fills the figure area of the standard card and nothing else on the card changes.
10. **A series is book-ready from the first draft, one idea per card, in logical order** (Sasha, 2026-12-10 16:02 CST: «Сделай инфографику сразу коммерческого уровня (готовые для книги)… Столько карточек сколько нужно будет чтобы передать по одной идее за раз, в логичной последовательности»). When a topic needs several cards, no rough version comes first: every card passes W1–W6 and the etalon check before Sasha sees it. The number of cards follows the ideas, not a target: map → each part → where to start. The order is the reader's path (the whole first, then each part, then the first step), and every card's `number / of` matches it. Worked example: section 3.8 Antenna and Laser (clients-two-ways … clients-sequence, 7 cards).

Worked example, ADP Body (2026-11-27): B01 "Excitement is your body's compass" (moonlit five-ribbed flower, the five steps at the five ribs, "You" at the centre); B02 "Life energy is received, not only generated"; B03 "You are a river, not a battery" (split out of B02 on Sasha's word). Re-rendered with photo figures in #569.

Existing cards keep their titles and drawn figures until they are edited; a card that is edited, or newly made, follows the rule (as in the kit's "Migrating a card").

## Taxonomy (nested, in reading order)
1. **Fund** (архивный фонд): a part of the book, along the path a reader lives through. Roman numeral.
2. **Scheme** (схема): one card. Number inside its fund.
3. **Subscheme** (подсхема), only when needed: a card that unfolds one key of its scheme. Letter.

ID: `<Fund>.<Scheme>[.<subscheme>]`, e.g. `VI.02`, `VI.02.a`. Order in BOOK.md = order of reading.

## Contents → content
BOOK.md opens with the contents (every ID and title, in order), then one entry per card:

```
### <ID> · <Title>
- Subtitle: one line, what the picture does to the reader
- Prism: <number> · <form>   (the numeric prism: 1 point, 2 poles, 3 triad, 4 quadrants, 6, 7, 12 …)
- Scheme: what is drawn, in words, with its keys
  - key 1: label, meaning
  - key 2: label, meaning
- Notes: sources (doc, Phase Shift Technology #), caveats, open questions
- Tags: audience (client · guide · builder · public) · face (game · product · module) · privacy (public · private)
- Status: idea · draft vN · approved · published
- File: path to the PNG / script
```

## Privacy
Client books (e.g. a client's own crossing) never enter the public BOOK.md; they keep the same entry format in evolver-private-ledger, and BOOK.md only names that they exist.

## Versioning
Holonic: BOOK.md has its own version; a card's version lives in its Status line; each module has its own version (kit/modules.yaml); this template has its own version. Change log at the end of each file.

## Changelog
- v2.7 (2026-12-28, no rule or module changed): M3 points to the sign canon [iconography.md](./iconography.md); its proposed delta waits for Sasha after the pilot.
- v2.7 (2026-12-19, no rule or module changed): one lesson line added (a When / Was / Became shift on one card; label leader lines; photo points; web screenshots), from issue #759; 2026-12-20: a second lesson line (phone sizes, eyebrow limit, language variants), from the judge pass on #759.
- v2.7 (2026-12-14): S5 = client PDF in the client's own theme, Hark may send it on Sasha's ask; short form reordered to the practised order; lesson from the 2026-12-12 session.
- v2.6 (2026-12-10): rule 10, a series is book-ready from the first draft, one idea per card, in logical order; S3 points to it (Sasha 16:02 CST). No module or card changed.
- v2.5 (2026-12-07): Session series registered as an etalon; shift + check, gate column, S6 feed-back step, privacy of the PDF (Sasha 19:36 MST: «сделай как рекомендуешь и улучши»).
- v2.4 (2026-12-07): Session series S1–S5 and lessons from two client-session batches (Sasha 19:06 MST).
- v2.3 (2026-11-29): link to [book-change.md](./book-change.md) v1.0 (the change engine, issue #580 W2) in the meta-description and in "Changing a module" step 5. No rule, module or card changed.
- v2.2 (2026-11-28): M4 Invariants 2.0: the header and footer vertical-centre invariants (Moon on the eyebrow's capital-height centre; logo, site, credit and `NN / TT` on one footer centre line). Source: Sasha, 2026-11-28 14:35 MST; issue #595. Every v4 card re-rendered; ADP B01 caption lost its ":)" (EN, ES, RU).
- v2.1 (2026-11-28): Style etalon v1.0 (ADP B01 in EN/ES/RU, Sasha's final files, frozen in `etalon/infographic-v1.0/`), its nine-line etalon check, and the etalon comparison in W5. Source: Sasha, 2026-11-28 14:05 MST. No card changed.
- v2.0 (2026-11-28): one constructor from seven modules (M1 Style, M2 Title, M3 Visual harmony, M4 Invariants, M5 Numeric prism, M6 Languages, M7 Lint and DoD), each with its own version, its code and its lint rules, in [kit/modules.yaml](../assets/infographics/kit/modules.yaml); the module table is generated from it; Wizard (W1–W6) and meta-description added (Meta-Template v3.1 §9); "Changing a module" runbook; the rules, the taxonomy and the contents → content format of v1.1 kept word for word. Source: Sasha, 2026-11-28 11:12 CST; issue #580, L0 (W0). No card changed.
- v1.1 (2026-11-27): first principle added under Rule, "Title = the shift" (title is the whole insight as a claim with a verb, largest type; topic to the eyebrow; one insight per card; caption never repeats the title; self-check; icons carry a `shift:` phrase), plus rule 8 (format is fixed: the kit's standard card, no deviation) and rule 9 (figures are full-colour photoreal images kept in `photos/`, not geometric shapes). Source: Sasha, 2026-11-27 16:25 and 16:37 MST; issues #568, #569; worked example ADP Body B01–B03.
- v1.0 (2026-11-17): first version, from Sasha's request (fund → scheme → subscheme; contents → content: title, subtitle, numeric prism, scheme with keys, notes).


---
Template: infographic v2.3 · Version: docs v2.3 · Shift check: the title names the shift
Template change: infographic v2.2 → v2.3: link to book-change v1.0 (change engine, issue #580 W2); "Changing a module" step 5 says the engine re-renders by card spec, not by module
Earlier: infographic v2.1 → v2.2: M4 header/footer vertical-centre invariant (Sasha, 2026-11-28 14:35 MST)
Earlier: infographic v2.0 → v2.1: style etalon v1.0 + etalon check in W5 (Sasha, 2026-11-28 14:05 MST)
Earlier: infographic v1.1 → v2.0: modular constructor (M1–M7 with versions, code and lint rules in kit/modules.yaml), Wizard W1–W6, "Changing a module" runbook, router and README rows (issue #580, L0)

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
