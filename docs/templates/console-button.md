---
protocol: etalon/v1
id: console-button
button: "🔘 Any method, one press away"
version: 1.0.0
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
summary: "A template turned into one press: formula icon + result + input, Power / Combo / Superpower, where a button goes (AI OS suites, My AI console), record shapes, DoD, register; Wizard W1–W7"
status: "v1 (2026-12-06; replaces the meta-template addendum)"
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
| W4 | **Prompt.** Compress the Wizard into one prompt: steps in order, output format at the end, rules last; no internal words; works pasted into any frontier model | the template's Wizard and Template | prompt text | runs cold on a sample input to a filled Template |
| W5 | **Record.** Write the record in the console's data, never as hard-coded UI (§3) | W2–W4 | code change (one record) | type-checks; the suite shows it |
| W6 | **Links both ways.** Template header names its button and place; template-router row gets the Result column = label; this file's register (§5) gets a line | W5 | 3 doc edits | grep finds the label in all three |
| W7 | **Ship and trace.** Data-only record → commit to main (platform rule); prompt that calls a paid model or a new edge function → Sasha's yes first; core flows (reveal, entry, intro, themes) → his yes to the exact change. Report: what, where, how to press it | W5–W6 | commit + one-line report | live on the site after publish |

Short form: `Any method, one press away = W1 → W2 → W3 → W4 → W5 → W6 → W7`.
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
  content: `the prompt` , customFields?: [...] }
```
My AI console record (`specs/my-ai/console-v1.md`, Button format): `{id, label{en,es,ru}, result, prompt, card, tier: "free" | "paid", author, standard: "v0"}`.

## 4. Checks (Definition of done)
1. Label = result; a stranger names what they get (ask one person or one fresh agent).
2. Input named in the description.
3. Prompt run cold on one sample input gives a filled Template (paste the sample output in the commit message or the template's Worked example).
4. Template header ↔ router row ↔ register line all carry the same label.
5. No change to core flows, edge functions or migrations unless Sasha said yes to that exact change.
6. After publish, the button is visible in its suite at 390 px.

## 5. Register
| Button | Category | Icon | Result | Input | Console · suite | Template |
|---|---|---|---|---|---|---|
| Roasting | Power | a comedian roasting the audience (idea, Sasha) | «увидеть потенциал для роста!» (*see the potential for growth!*) | any artifact | open | [roasting.md](./roasting.md) |
| Integral synthesis | Power | open | **Wholeness** («Цельность») | a domain or a set of exemplars | open | [integral-synthesis.md](./integral-synthesis.md) |
| Roast + Integral synthesis | Combo | open | **Growth potential** («Потенциал роста») | your artifact | open | both |
| 🔺 The whole thing in one sentence | Power | 🔺 | one sentence a stranger gets | any product, module or prompt | AI OS · Clarify (`holonic-prism`) | [holonic-prism.md](./holonic-prism.md) |
| 📐 Structure and content | Power | 📐 | the structure and content of anything, before its look | a brief, a page, a product | AI OS · Design (`conceptual-architecture`), first; cold run on /business passed 2026-12-06 | [conceptual-architecture.md](./conceptual-architecture.md) |

First worked Combo: Roast + Integral synthesis on the app icons, 2026-11-26. Store list with levels (a Power inside a training, a training inside an app, an app inside the game): [course-as-app.md](./course-as-app.md) §The stores.

## Genealogy
| Source | Date | What it gave |
|---|---|---|
| Button law | 2026-11-19 | label = result |
| Console canon | 2026-11-24 | Console = apps = buttons = results; Phoenix chain |
| Formula, three categories | 2026-11-26 | icon + result + input; Power / Combo / Superpower |
| Technology 190 | 2026-12-06 | the site is the console |
| This file v1 | 2026-12-06 17:15 | Wizard W1–W7, where a button goes, record shapes, DoD, register |

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
