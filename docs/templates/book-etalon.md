---
protocol: etalon/v1
id: book-etalon
kind: etalon
button: "📖 The Book Etalon: meet the whole project in pictures, key first, then the six faces"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A newcomer opens one Book and meets the whole project: first the key (the uniqueness of the human), then the six faces of the deepest core in the cycle order (Calibration, Path, Attunement, Growth, Form, Etalon); each card lives in exactly one face, every face opens with its own card, and the Book reads whole in English, Russian and Spanish"
calibration: "Open book.yaml: the top level is Part 0 Key plus six parts named by the faces in the cycle order; every card sits in exactly one part; every part has an opening card; the counts per part in this file match book.yaml; the old five-part journey still exists as a view, not deleted; each language variant exists or is listed as missing"
attunement: "Ask of every card: which face does it turn, and for whose uniqueness? Put it there; if no face fits, the card or the face is not yet clear"
input: "The deepest core (docs/core/deepest-core.md), the Book manifest (docs/assets/infographics/book/book.yaml), the cards and their specs, the inventory, the reader spec"
output: "The architecture of the Book: its main cut (key + six faces), the place of every card, the entry order, the language plan, and how the Book's other etalons fit; then the manifest re-sequenced by book-change"
examples: []
feeds: [book-change, infographic]
summary: "The architecture of the whole Book (formerly the Book of Psychoactive Infographics, aka the Book of Life): the reader's way into the project, organised by the deepest core (key + six faces); mapping of all 149 Book cards and 36 built cards outside it; entry order; languages; one home for each part of the Book's system"
status: "draft v0.1 (2026-12-24, on Sasha's words 17:05 and 17:08 CST; mapping of cards is Evolver's guess until the re-sequence passes book-change and Sasha's walk)"
when:
  - task: "Decide where a card or a chapter belongs in the Book as a whole (which face of the core), how a newcomer enters the Book, or how the Book's etalons relate (card, change, release, inventory)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# The Book Etalon (Книга Эталон): architecture of the whole Book

> Button (= the result): **📖 The Book Etalon: meet the whole project in pictures, key first, then the six faces.**

Sasha, 2026-12-24 17:05 CST, verbatim: «И второе: книга Эталон (ранее книга психоактивной инфографики, ака книга жизни) - это то как человек будет знакомиться с проектом. Значит книга ТОЖЕ организована по тем же шести граням. Запиши это. Поищи есть ли эталон книги / инфографики. Разберись какие есть и как лучше устроить их архитектуру. Создай эту архитектуру, и задокументируй ее. Задокументируй задачи соответствующие вытекающие и поставь на январь. Эталоны нужные пиши сразу, нет нужды их ставить в роадмэп.»

Sasha, 2026-12-24 17:08 CST, verbatim (the core this Book follows): «И добавим когерентности проекту. У меня собралось понимание самого глубокого ядра. Разбирай, документируй.» Home: [deepest-core.md](../core/deepest-core.md).

**Kind and status.** Sasha's: the name «Book Etalon», that the Book is how a person meets the project, and that it is organised by the same six faces. Evolver's (guess until his walk): the part structure below, the place of each chapter and card, the entry order and the language table. Trace: Template: meta-template v3 via template-creation · Version: v0.1 · Shift check: unknown.

### Awakened holon: four fields (§6a)
- **Input:** the deepest core, the manifest `book.yaml`, the cards and their specs, the inventory, the reader spec.
- **Output:** the Book's architecture (this file), then the manifest re-sequenced through [book-change.md](./book-change.md).
- **Examples:** pending (the first re-sequence of `book.yaml` by the faces, January 2027).
- **Place:** parent [meta-template.md](./meta-template.md); feeds [book-change.md](./book-change.md) (how a move is made) and [infographic.md](./infographic.md) (how a missing card is made). Sub-facet 6.3 Infographics in the [module registry](../modules/registry/f6-3-infographics.md).

## 1. Names (one Book, three names over time)
| When | Name | Source |
|---|---|---|
| 2026-10-14 | «Evolutionary Book of Life (infographic book)» | roadmap, Captured 2026-10-14 |
| 2026-11 → 2026-12-24 | «The Book of Psychoactive Infographics» / «Книга психоактивной инфографики» | [BOOK.md](../assets/infographics/BOOK.md) title |
| from 2026-12-24 17:05 CST | **«The Book Etalon» / «Книга Эталон»** (ES: «El Libro Etalón», *guess, Evolver*) | Sasha, verbatim above |

The new name goes onto the site (reader title, `book.yaml` `title:`) as a January task, through book-change, so the reader, BOOK.md and the data file change together.

## 2. The Book's etalons: what exists and where each fact lives (one home each)
| Thing | Home | What it owns | Relation to this file |
|---|---|---|---|
| **The architecture of the whole Book** | this file | the main cut (key + six faces), the place of each chapter, the entry order, the language plan | new, 2026-12-24 |
| The deepest core | [deepest-core.md](../core/deepest-core.md) | the key and the six faces, their order, their modules | this Book follows it; never restates it |
| Order, chapters, status, claims | [book.yaml](../assets/infographics/book/book.yaml) | the manifest: the one place a card's position and status live | re-sequenced by the faces (January); this file says *where*, book.yaml says *exactly* |
| Contents and card lists (generated) | [BOOK.md](../assets/infographics/BOOK.md) | generated contents, idea flow, card lists, the principle «the title is the shift» | pointer to this file at its top |
| One card | [infographic.md](./infographic.md) | the card constructor: style, title = shift, modules M1–M7, languages M6 | unchanged; a missing face card is made with it |
| One change through the whole Book | [book-change.md](./book-change.md) | the change file, plan, apply, versions | every move of a card into its face is a change file |
| The reader, navigation, views | [release.md](../specs/infographics-book/release.md) | the reader at `/game/learn/book`, holonavigation N1–N8, the prism views | its §2.2 main cut (five parts, game journey) is superseded by §3 here; the five parts stay as a view «Game journey» |
| The snapshot of every card | [inventory.md](../specs/infographics-book/inventory.md) | 2026-12-19 snapshot: ids, languages, cards outside the Book | read, not edited; counts here are fresh from book.yaml on 2026-12-24 |
| Past audit | [etalon-audit-v1.md](../02-strategy/research/infographics/etalon-audit-v1.md) | every card against Style etalon v1.0 (2026-11-28) | history |
| Registry places | [f6-3-infographics](../modules/registry/f6-3-infographics.md), [infographic](../modules/registry/infographic.md), [book-change](../modules/registry/book-change.md), [book-etalon](../modules/registry/book-etalon.md) | where the Book sits in the holarchy | registry file added for this etalon |

**Before 2026-12-24 there was no etalon of the Book as a whole:** a card etalon, a change etalon and a reader spec, but nothing that said what the Book is *for* and by what frame it is cut. That gap is what this file fills.

## 3. The architecture: key first, then the six faces in the cycle order
**Main cut (the author's frame, 2026-12-24):** Part 0 is the key; Parts 1 to 6 are the faces of the deepest core in the order of its arrows. Each part opens with a face card (one insight that says the face; to make). Inside a part, the current chapters keep their own claims and order. *(Mapping: guess, Evolver.)*

| Part | Face (RU · EN · ES *guess*) | Module of the face (Sasha's sheet) | Chapters of today's Book that go here | Cards in the Book | Built cards outside the Book that fit here | Gap |
|---|---|---|---|---|---|---|
| **0** | **Ключ · Key · Clave** | Уникальность человека | 2.1 Uniqueness (3), 2.2 Mission (1), 2.3 Resources (1), 2.4 Quality of life (1) | **6** | none | the key card itself |
| **1** | Калибрация · Calibration · Calibración | Объединённая Теория Всего | 4.1 Consciousness Meets Science (5) | **5** | One Act toe-01…04 (4; roadmap row 36) | the full ToE series (row 36) |
| **2** | Путь · Path · Camino | Эталоны: библиотека технологий и рынок трансформационных продуктов | from 5 «Closing»: VII.01 «Each shift exists as a product, a game step and a software module» (1) | **1** | Library T186, T187, T189 (3); Four E series E01–E06 (6) | the library and the shop in pictures |
| **3** | Настройка · Attunement · Sintonía | Пульт, мой ПРО ИИ | none | **0** | Library T188, T190, T191 (3) | the Console and my AI |
| **4** | Рост · Growth · Crecimiento | Я, обучающая игра | 1 Activate Your Dormant Potential (10), 4.2 Next Grow courses (8), 4.3 Integration and balance (8) | **26** | Nature series D01, D02, M01–M04, N00, N01, O01, W01, W02, Y01, Y02 (13) | the game itself (its loop, its spaces) |
| **5** | Форма · Form · Forma | Мета-Мета-Эталон, живой симбиоз человека и ИИ | none | **0** | Library T192, T197 (2) | the whole as one being; human + AI |
| **6** | Эталон · Etalon · Etalón | Коллектив строителей личных бизнесов | 3.1–3.9 Unique Business (108); from 5 «Closing»: noosphere-1, -2, -3 (3) | **111** | Library T193, T196 (2) | the collective itself (one card today: collective-01 in 3.8) |
| | | | **Total** | **149** | **33 + 3 merged (A04, A09, A10 stay out)** | |

Counts read from `book.yaml` on 2026-12-24 (149 cards with a spec; the inventory of 2026-12-19 said 148, before `uniqueness-visibility`). Chapter 5 «Closing» is the one chapter split (card by card), because its cards answer two faces; every other chapter moves whole.

**What the counts say** *(Evolver, interpretation)*: the Book today is mostly the Etalon face (111 of 149, the Unique Business branch) and Growth (26). Path, Attunement and Form are almost empty. The ten library cards T186–T197 already speak exactly to those faces, so the fastest balance is to bring them in, then make one opening card per face.

### 3.1 Entry order for a newcomer *(guess, Evolver)*
1. **Key** (Part 0): «You're not lost. You're unnamed.» The reader meets themself first; this is why they came.
2. **Then the cycle, one face at a time**, each opened by its face card: Calibration (the whole you are checked against, short: 5 to 9 cards) → Path (the etalons and the shop) → Attunement (your AI) → Growth (the game) → Form (the whole as human and AI) → Etalon (the collective of builders; the longest part, where a reader who wants to build a business stays).
3. **Doors, not a corridor.** The reader may start at any face (holonavigation, [release.md §4](../specs/infographics-book/release.md)); the cycle is the default walk, prev/next walks every card once.
4. **A short first walk:** Key + one face card per face = 7 cards, the whole project in two minutes, before any chapter. *(guess)*

### 3.2 Views beside the main cut (transcend and include)
- **Game journey** (the old main cut, Sasha's contents v0.4 of 2026-11-17: 1 ADP → 2 See yourself → 3 Unique Business → 4 Grow → 5 Closing) stays as a view in the reader. Nothing is deleted.
- The numeric prism views of [release.md §3](../specs/infographics-book/release.md) stay; their semantic slots get re-read against the faces later.

### 3.3 Rules
1. A card lives in exactly one face in the main cut; views never move or copy it (release.md §2.3).
2. A move is a change file ([book-change.md](./book-change.md)); approved cards keep their wording; only their place changes.
3. A chapter keeps its claim; the Book's root claim becomes Sasha's to sign: draft *(guess)* «The Book is the whole project in pictures: your uniqueness first, then the six faces that turn around it.»
4. Each face card is made with [infographic.md](./infographic.md): its title is the face's shift in one complete thought.

## 4. Languages
- English is the card; Russian and Spanish are variants of the same card ([infographic.md M6](./infographic.md)). Today: 149 EN, 35 RU, 1 ES variants on Book cards (inventory §2).
- The whole Book in three languages is the January entry «2026-12-24 15:55 CST: translate the whole site into three languages, the Book included» in [roadmap.md](../02-strategy/roadmap.md) (one home; not repeated here). The face names in three languages are in §3's table (ES marked guess).

## 5. Steps to build it (January 2027)
The tasks live in one roadmap entry, «2026-12-24 17:05 CST» in [roadmap.md](../02-strategy/roadmap.md), each with an Accept line. Not in the December sequence.

## changes
- v0.1.0 · 2026-12-24 17:25 CST · first card: the Book Etalon as the architecture of the whole Book on the deepest core v1; inventory of the Book's etalons; mapping of 149 cards and 33 outside cards; entry order; views; languages. Evolver.
