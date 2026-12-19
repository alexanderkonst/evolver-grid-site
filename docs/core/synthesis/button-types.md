# Button types · the closed vocabulary of inputs and outputs · 2026-12-19 (v0.1)

`Template: integral-synthesis (inventory step) · Version: v0.1 · Shift check: unknown`

> **Status:** Evolver's reading, a **guess waiting on Sasha's check**. The set is derived from the «input → output» column of the 172 buttons in [technology-buttons-2026-12.md](./technology-buttons-2026-12.md) (issue #725, approved by Sasha 2026-12-19 01:37 MST). Names of types are plain words for the working set, not a new ontology; nothing here goes into the theory of everything without Sasha's yes. *Kind (documentation etalon rule 5): the idea of typing is Sasha's («прописать входы и выходы»); the set and every assignment are Evolver's guess.*

**changes:** v0.1 (2026-12-19) first set: 15 types. Derived from the 172 buttons; every button of the inventory takes exactly one In type and one Out type from this list.

---

## 1. Why types

A chain of buttons works only if the thing one button gives out is the thing the next button takes in. Free text cannot be checked. A type per port can: *the out type of step N must equal the in type of step N+1* (or the wildcard `whole`, §3). That check lives in [button-suites.md](./button-suites.md); the table of types lives in the inventory.

## 2. The 15 types

| Type | One-line definition | Examples (Technology numbers) |
|---|---|---|
| `person` | A human being as they are now: a founder, a player, a young person, a pair of people. | 5 (a person → a gift sentence), 9, 106, 129, 194 |
| `desire` | What the person wants, feels pulled by, or hurts from: a desire sentence, a pain, a stuck loop, a question they carry. | 9, 10, 11, 12, 152 |
| `strength` | What is already true of the person and hidden or unnamed: a gift, an essence, a unique fit, a signal. | 4, 5, 89, 92, 94 |
| `story` | Any words that stand for something: a sentence, a name, a message, a text, a self-description, a testimony. | 8, 46, 65, 82, 128, 155 |
| `offer` | Something one person gives and another can take: an offer, a product, a packaged shift, a price, a license. | 24, 27, 52, 110, 173, 187 |
| `venture` | A business, project, product or practice as a living whole with its own pattern. | 6, 7, 32, 64, 76, 197 |
| `client` | The other side of an exchange: a buyer, a prospect, a visitor, a counterparty, an audience. | 47, 53, 121, 138, 185 |
| `network` | More than one person held together: a group, a tribe, a field, a market, edges between sovereigns. | 48, 71, 91, 111, 116, 180 |
| `map` | A way the whole is laid out to be seen: a perspective grid, a stage, a shadow, a holomap, a diagnosis of where something stands. | 15, 17, 19, 25, 62, 84 |
| `decision` | A choice made or a test passed: a gate verdict, a derivation test, an agreement on terms, a chosen client. | 120, 140, 142, 194, 201 |
| `result` | What a shift or a venture produced, observable: a score, a report, a measured change, a proof. | 56, 185, 208, 210, 213 |
| `AI` | An AI model or agent: a reader, a clerk, a companion, a console. | 3, 43, 62, 119, 175, 212 |
| `method` | A repeatable way of working written down: a technology, a template, an etalon, a playbook, a catalog of them. | 40, 169, 186, 202, 204 |
| `whole` | Any system at all, taken as a whole. **Wildcard**: a button that works on anything takes `whole` and matches every other type. | 1, 2, 15, 19, 181, 182 |
| `lens` | Not a movement but a way of seeing, set before work begins. Appears only on lenses (42 of 214). | 2, 17, 25, 63, 172, 192 |

## 3. Rules for matching

1. **Exact match.** Out type of step N equals In type of step N+1: the step is *connected*.
2. **Wildcard.** `whole` as In type accepts any out type. `whole` as Out type is accepted only by a step whose In type is `whole`, or by a flag: *needs a narrowing step* (the suites mark these).
3. **The person is always at hand.** The run belongs to one person. A button whose In type is `person` takes that person even when the step before gave something else. It is a *soft* link: the order holds, but the previous card does not feed the next button by type. The suites mark these as «order, not carry».
4. **Lenses carry nothing.** A lens has In type `lens`, and its Out type is written `view of <type>`: the thing it makes visible, not a thing it outputs. A lens in a suite sets the view for the steps after it; it is not a step the chain passes data through.
5. **One in, one out.** Each button has one In type and one Out type. If an entry holds more than one (a button with a side output), the **main** one is typed and the other is named in the cell's note.
6. **A break is a finding, not a repair.** When the types do not match, the suites file says so and, where the library's own text fills the gap, names the missing in-between step by its Technology number. It does not invent a technology (Sasha's rule: names are his).

## 4. How the set was derived

Read the «Button (input → output)» column of all 172 buttons; every distinct noun on either side was grouped by what it *is for the person*, not by its shape: a gift and a unique fit are both `strength`; a pain card and a desire sentence are both `desire`; a DM, a sentence and a name are all `story`. Seven nouns that did not group were kept as one wildcard (`whole`) instead of seven rare types. Counts per type are in the inventory, [§2.1](./technology-buttons-2026-12.md).

## 5. Open questions *(Evolver; Sasha decides)*

- Is `whole` too wide? It is the type of 1, 2, 15, 19, 181, 182: the universal instruments. Splitting it would mean a type per instrument family.
- Does `person` need a pair type for 109, 134, 193 («two people»)? I kept it inside `person` and `network` by the case.
- Should a lens's out type be a type at all (rule 4)? I wrote `view of <type>` so that lenses stay countable by what they show.
