---
protocol: etalon/v1
id: console-button
button: "🔘 Any method, one press away"
version: 1.2.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "Anyone presses one button with one input and gets the result; a stranger reads only the label and says what they will get"
calibration: "Does the label name the result? Does the prompt run cold on a sample input to a filled Template?"
attunement: "Write one console button as a data record, linked both ways (template header, router row, register)"
input: "A template file with Wizard + Template, and the button's input as a thing"
output: "One console button record: label = the result, icon, input line, category, prompt"
examples: []
feeds: [console-buttons-four-fields]
shift: "188 Holonic App Store"
summary: "A template turned into one press: formula icon + result + input, Power / Combo / Superpower, where a button goes (AI OS suites, My AI console), record shapes, DoD, register; Wizard W1–W7; Requirements (which buttons or shifts must be done or bought first) and Price (Fibonacci ladder) on every button"
status: "v1.2 (2026-12-19; register prices filled as Evolver's proposal, issue #744); v1.1 (2026-12-19; Requirements and Price fields, issue #743); v1 (2026-12-06; replaces the meta-template addendum)"
when:
  - task: "Turn a template into a console button (AI OS or My AI console)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Console button (a template turned into one press)

> Button (= the result): **🔘 Any method, one press away**. Source: PST 188 Holonic App Store of the Golden Age; Sasha 2026-11-19 (button law: the label IS the result), 2026-11-24 21:48 (Console = apps = buttons = results), 2026-11-26 18:10 and 19:04 MST (formula, three categories), 2026-12-06 16:23 (Technology 190: the site is the console), 2026-12-06 17:01 («сделай эталон … того, как создать кнопку в консоль … обнови и обогати его»). Template: meta-template §9. v1 replaces the «Console buttons» addendum of meta-template (2026-11-26), which now links here.

- **Status · applied in · last reviewed:** v1 · AI OS library buttons (`🔺 The whole thing in one sentence`, `📐 Structure and content`), Phoenix chain spec (`specs/my-ai/console-v1.md`) · 2026-12-06
- **Shift carried:** 188 Holonic App Store. Before: a method lives in a document and needs its author. After: anyone presses one button with one input and gets the result. Check: a stranger reads only the label and says what they will get.

### Awakened holon: four fields (§6a)
- **Input:** A template file that already has a Wizard + Template, and the input of the button as a thing (artifact, link, file, image, or another button's result) (Wizard W1, W2).
- **Output:** One console button written as a data record (label = the result, icon, input line, category, prompt), with the template header, the router row and the register line all carrying the same label.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** Parent [meta-template.md](./meta-template.md) §9 (replaces its «Console buttons» addendum); buttons live in two consoles (the AI OS library at `/ai-os`, the My AI console in `src/lib/console/`); register in §5 below; four-fields table for the console buttons: [console-buttons-four-fields.md](./console-buttons-four-fields.md).

## 0. Wizard
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 | **Name the template and its result.** Which template becomes the button; what result does one press give? | a template file with Wizard + Template | result in 1–4 words, the reader's language | template has a Wizard (else write it first, meta-template §9) |
| W2 | **Label, icon, input.** Label = the result (never the method's name alone); one icon; the input as a thing (artifact, link, file, image, another button's result) | W1 | label EN (+ ES, RU when the surface is localized), icon, input line | a stranger reads the label and names the result |
| W3 | **Category and place.** Power, Combo or Superpower; which console and which suite (§2) | W1–W2 | category + suite + position | the place follows §2, not taste |
| W3b | **Requirements and price.** Which buttons or shifts must be done (or bought) before this one can be used; the price step on the Fibonacci ladder (§6) | W1–W3 | `requires` (list, may be empty) + `price` (a Fibonacci step, `free`, or `open`) | every requirement names a real button or a shift by its label; the price is a step of the ladder, never a free number |
| W4 | **Prompt.** Compress the Wizard into one prompt: steps in order, output format at the end, rules last; no internal words; works pasted into any frontier model | the template's Wizard and Template | prompt text | runs cold on a sample input to a filled Template |
| W5 | **Record.** Write the record in the console's data, never as hard-coded UI (§3) | W2–W4 | code change (one record) | type-checks; the suite shows it |
| W6 | **Links both ways.** Template header names its button and place; template-router row gets the Result column = label; this file's register (§5) gets a line | W5 | 3 doc edits | grep finds the label in all three |
| W7 | **Ship and trace.** Data-only record → commit to main (platform rule); prompt that calls a paid model or a new edge function → Sasha's yes first; core flows (reveal, entry, intro, themes) → his yes to the exact change. Report: what, where, how to press it | W5–W6 | commit + one-line report | live on the site after publish |

Short form: `Any method, one press away = W1 → W2 → W3 (+ W3b) → W4 → W5 → W6 → W7`.
Branch: a Combo (two existing Powers) → W1 names both, W4 chains their prompts with the first one's output as the second one's input, W5.

## 1. Formula and categories
**Button = icon + result (1–2 words) + input.** The prompt lives in the button. Sasha: «ИИ надо давать что-то на вход … Не только текст … зачем если есть суперпромпт в виде КНОПКИ!» (*translated:* "AI must be given something as input … not only text … why, if there is a superprompt in the form of a BUTTON!").

| Category | What it is |
|---|---|
| **Power** | One button = one template. |
| **Combo** | Two Powers in sequence. A Combo that worked is saved as a new Power with its own icon. |
| **Superpower** | A rare combo of three or more Powers. |
Sasha: «так и сделаем. Три категории кнопок» (*translated:* "so we will do it. Three categories of buttons").

## 2. Where a button goes
The site is the console (Technology 190): every page can carry buttons. Today there are two consoles in code:

| Console | Where in code | Use for |
|---|---|---|
| **AI OS library** (`/ai-os`, suites `/ai-os/clarity`, `/iteration`, `/vibe-code`, `/design`) | `PROMPTS` array in `src/modules/ai-os/AiOsPage.tsx`, one record per button | copy-and-run Powers any person can paste into their own AI |
| **My AI console** (game, air face) | `src/lib/console/*`, prompts in `src/prompts/user/consolePhoenixPrompts.ts`, edge function `your-ai-console` | buttons that run inside the game on the player's profile (calls a model: spend rules apply) |

Suite choice in AI OS: **Clarify** = see and say (understanding, one sentence, translation); **Iterate** = make the next version (roasts, crucibles); **Vibe Code** = ship code with agents; **Design** = shape what a person meets (structure, content, look). **Foundational** = only the AI OS core itself. Order inside a suite: the step that comes first in a real workflow goes first (structure before look).

## 3. Record shapes
AI OS record (`interface Prompt`):
```ts
{ id: "kebab-id", label: "ICON LABEL = RESULT", description: "One sentence: what you get and from what input.",
  category: "clarity" | "iteration" | "deployment" | "design", contextLabel?: "🧭 Any page or product",
  requires?: string[] /* ids of buttons that must be done or bought first */, price?: number | "free" /* a Fibonacci step, §6 */,
  content: `the prompt` , customFields?: [...] }
```
My AI console record (`specs/my-ai/console-v1.md`, Button format): `{id, label{en,es,ru}, result, prompt, card, tier: "free" | "paid", author, standard: "v0"}` (+ `requires`, `price` as above). The two new fields are documentation first: they live in the register (§5) and in the template header today; a code record gets them when Sasha says yes to that exact change (core flows and `src/` are not touched by this file).

## 4. Checks (Definition of done)
1. Label = result; a stranger names what they get (ask one person or one fresh agent).
2. Input named in the description.
3. Prompt run cold on one sample input gives a filled Template (paste the sample output in the commit message or the template's Worked example).
4. Template header ↔ router row ↔ register line all carry the same label.
5. No change to core flows, edge functions or migrations unless Sasha said yes to that exact change.
6. After publish, the button is visible in its suite at 390 px.
7. Requirements and Price are filled (§6): `requires` lists real buttons or shifts (or says `none`), `price` is a ladder step, `free` or `open`; the register row carries both.

## 5. Register
| Button | Category | Icon | Result | Input | Console · suite | Template | Requires (§6) | Price (§6) |
|---|---|---|---|---|---|---|---|---|
| Roasting | Power | a comedian roasting the audience (idea, Sasha) | «увидеть потенциал для роста!» (*see the potential for growth!*) | any artifact | open | [roasting.md](./roasting.md) | none | 0 free *(guess)* |
| Integral synthesis | Power | open | **Wholeness** («Цельность») | a domain or a set of exemplars | open | [integral-synthesis.md](./integral-synthesis.md) | none | 0 free *(guess)* |
| Roast + Integral synthesis | Combo | open | **Growth potential** («Потенциал роста») | your artifact | open | both | Roasting + Integral synthesis (both Powers, in this order) | 0 free *(guess; both Powers are free)* |
| 🔺 The whole thing in one sentence | Power | 🔺 | one sentence a stranger gets | any product, module or prompt | AI OS · Clarify (`holonic-prism`) | [holonic-prism.md](./holonic-prism.md) | none | 0 free *(guess)* |
| 📐 Structure and content | Power | 📐 | the structure and content of anything, before its look | a brief, a page, a product | AI OS · Design (`conceptual-architecture`), first; cold run on /business passed 2026-12-06 | [conceptual-architecture.md](./conceptual-architecture.md) | none hard; 🔺 The whole thing in one sentence first is the usual way (it feeds this one) | 0 free *(guess)* |
| 🛫 Autopilot: the roadmap, followed by itself | Superpower | 🛫 | the roadmap, followed by itself, with the latest status in every item touched | the roadmap + repo access + agents + driver tasks + approval rules | open | [autopilot-button.md](./autopilot-button.md) | hard: the five Requirements R1–R7 of that card; soft: [template-router](./template-router.md), [spec-handoff](./spec-handoff.md), [qa-pass](./qa-pass.md) | 13 *(guess; a Superpower, three or more Powers)* |

First worked Combo: Roast + Integral synthesis on the app icons, 2026-11-26. Store list with levels (a Power inside a training, a training inside an app, an app inside the game): [course-as-app.md](./course-as-app.md) §The stores.

## 6. Requirements and Price (fields of every button; the one home)
Sasha, 2026-12-19 05:05 MST, verbatim: «Добавь в эталон верный чтобы были requirements для использования кнопок. И проведи это со всем кнопками которые у нас есть. … Тогда у нас появится карта того, как разные кнопки сдвига складываются в цепочки, какие нужно купить для анлока, и проставь цены на все модули (большая важная задача!), помни что мы цифры ставим золотым сечением, то есть дроп даун с интеджер цифрами в порядке fibonacci sequence.»

This section is the one home of both fields. Other button files (the four-fields table, the Autopilot card, any template header) link here and carry only the value.

**Requirements** = which buttons or shifts must be done (or bought) before this one can be used.
- Write it as a list of button labels (or ids) and shifts (by their label in the Phase Shift Technology library). `none` is a real answer: an entry button.
- Say which kind each is: **hard** (the button cannot run without its result: the Phoenix chain's «button N is live when card N-1 exists») or **soft** (the usual way in; it works without).
- A requirement may be a purchase: «bought: <button>» means the person must have unlocked it (see Price).
- The map of chains is read from this column: each row is an edge «requires → this button». Together with the `feeds` of the template cards it gives the map of how shift buttons stack into chains and which ones must be bought to unlock the next. Building that map as a page is a task of its own.

**Price** = what one unlock costs, once (one-time; nothing recurring except the tokens of My AI, [monetization_strategies.md](../02-strategy/monetization_strategies.md) §8–9).
- The price is a step of the **Fibonacci ladder** (the golden-section law, Sasha 2026-12-19 05:05 MST: integer numbers dropping down in the order of the Fibonacci sequence): **1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233…**
- The step is set by the depth of the shift the button gives ([monetization_strategies.md](../02-strategy/monetization_strategies.md) §9). Not by the length of the prompt, not by taste.
- A price is one of: a ladder step, `free`, or `open` (Sasha has not set it). **Only Sasha sets a ladder step.** An agent may propose one, marked *(guess)*, and never writes it as final. The register above carries Evolver's proposals (issue #744); the 213 technology buttons and the 206 modules carry theirs in their own homes: [technology-buttons-2026-12.md](../core/synthesis/technology-buttons-2026-12.md) §0.6 and [modules/registry](../modules/registry/README.md); the rules and the live prices off the ladder: [prices-2026-12.md](../modules/prices-2026-12.md); the chain map: [button-chains-2026-12.md](../core/synthesis/button-chains-2026-12.md).
- Currency/unit: **USD, one-time** *(Evolver's proposal, issue #744; the brief's live prices are in dollars)*; waits on Sasha's yes. The ladder reaches 6,765 and beyond (…, 987, 1,597, 2,584, 4,181, 6,765); in the module editor it is a dropdown with no free typing ([specs/shop/editor.md](../specs/shop/editor.md) §10).
- A free-tier button (free tier whole, roadmap D11) never hard-requires a paid one.

| Field | Values | Who sets it |
|---|---|---|
| Requires | `none`, or a list of buttons / shifts, each hard or soft | the author of the button (W3b); checked by the DoD (§4.7) |
| Price | a ladder step · `free` · `open` | Sasha |

## Genealogy
| Source | Date | What it gave |
|---|---|---|
| Button law | 2026-11-19 | label = result |
| Console canon | 2026-11-24 | Console = apps = buttons = results; Phoenix chain |
| Formula, three categories | 2026-11-26 | icon + result + input; Power / Combo / Superpower |
| Technology 190 | 2026-12-06 | the site is the console |
| This file v1 | 2026-12-06 17:15 | Wizard W1–W7, where a button goes, record shapes, DoD, register |
| Requirements and Price | 2026-12-19 05:05 MST | W3b, §6, DoD 7, two columns in the register (issue #743) |
| Prices on every button and module | 2026-12-19 05:05 MST | register prices, unit, free-tier rule (issue #744) |

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |

## Changes
| Date | Version | Change |
|---|---|---|
| 2026-12-19 | 1.1.0 | Requirements and Price fields: W3b, §6 (one home), DoD 7, two register columns, Autopilot added to the register (issue #743). Added only; no field renamed or removed |
| 2026-12-19 | 1.2.0 | Register Price column filled with Evolver's proposals; unit USD; free-tier rule; links to the three homes of the 213 technologies, the 206 modules and the chain map (issue #744). Added only; no field renamed or removed |
