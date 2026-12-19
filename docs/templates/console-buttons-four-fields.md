---
protocol: etalon/v1
id: console-buttons-four-fields
button: "Four fields for every console button"
version: 0.2.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: console-button
etalon: "Every console button carries what a template carries: Input, Output, Examples and Place"
calibration: "Where the registry or the spec does not say, the field reads open, and Examples stay pending until the repo holds a real anonymized run"
attunement: "Read the registry and the chain spec, and write the four fields per button without changing src/"
input: "The registry CONSOLE_BUTTONS and INPUT_CARDS, the one-press decision in runStep.ts and the chain spec console-v1.md"
output: "A table of the five Phoenix chain buttons, each with Input, Output, Examples and Place"
examples: []
feeds: []
summary: "The four fields of the awakened holon (Input, Output, Examples, Place; meta-template §6a) for every button of the My AI console registry (the five Phoenix chain buttons): what each needs, what each gives, which button feeds which"
status: "v0.2 (2026-12-19; Requires and Price columns, issue #743); v1 (2026-12-12; issue #693)"
when:
  - task: "Fill or check the four fields (Input, Output, Examples, Place) of a console button"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Console buttons: four fields of the awakened holon

> Source: Meta-Template §6a ([meta-template.md](./meta-template.md)), Technology 202 «The Awakened Holon» (`docs/01-vision/phase_shift_technology_library.md`). Sasha's yes: 2026-12-11 22:48 MST. Issue #693. Button template: [console-button.md](./console-button.md).

Every button carries what a template carries: **Input** (what it needs from the person), **Output** (the person's unique result), **Examples** (two real anonymized results of completed runs), **Place** (whose part it is, what feeds it, what it feeds).

**How this file was made.** Read-only from the registry `CONSOLE_BUTTONS` and `INPUT_CARDS` in `src/lib/console/phoenixChain.ts`, the one-press decision in `src/lib/console/runStep.ts`, the card shapes in `phoenixChain.ts`, and the chain spec [`docs/specs/my-ai/console-v1.md`](../specs/my-ai/console-v1.md). Nothing in `src/` was changed. Where the registry or the spec does not say, the field reads `open`.

**Examples rule.** `pending` until the repo holds a real completed, anonymized result. The only sample cards in the repo are test fixtures (`src/lib/console/__tests__/fixtures.ts`) and the e2e test; they are not real runs and are not shown here. Results of a real lap live in the player's own browser session, so none can be linked from the repo.

## The Phoenix chain: five buttons, one loop

Console: **My AI console** (game, air face), code `src/lib/console/*`, edge function `your-ai-console`. All five are `tier: free`, `author: evolver`, `standard: v0`. Bundle (chain): `phoenixChain`.

| id | Name (label = result, EN) | Input | Output | Examples | Place | Requires (hard) | Price |
|---|---|---|---|---|---|---|---|
| 1 | Your goal, clear and grounded (prompt `GOAL_SYNTHESIS`) | The player's profile and the last conversation turns (the same context the My AI conversation already builds). The goal itself: typed in the Console goal input, or stated in the conversation, or kept from a saved card 1. If there is no goal, the button asks one question: «What do you want to make real in the next 90 days?». On a second lap: the survivor of button 5 and one-line folds of older laps | Card `goal`: one current goal, `why`: three reasons from the player's own profile, `notThis`: what the goal is not | pending (two real anonymized results of completed runs) | Starts the chain, always live. Part of the Phoenix chain in the My AI console. Receives button 5's survivor on the next lap. Its card is the input of buttons 2 and 3 | none (starts the chain; on a later lap it reads button 5's survivor, soft) | free |
| 2 | The case for your goal, with its risks (prompt `CASE_AND_RISKS`) | Card 1, plus the player's profile and conversation context | Card `case`: the strongest honest case, `risks`: three top risks, `mistakes`: three mistakes this player would likely make, each with a sign to watch | pending (two real anonymized results of completed runs) | Second in the chain; opens when card 1 exists. Reads button 1. Its card feeds button 3 | button 1 (card 1 exists) | free |
| 3 | Your goal, version 2 (prompt `NEXT_VERSION`) | Cards 1 and 2, plus the player's profile and conversation context | Card `goalV2`: the goal rewritten to answer every risk and mistake, `moves`: three moves, `whatChanged` | pending (two real anonymized results of completed runs) | Third in the chain; opens when card 2 exists. Reads buttons 1 and 2. Its card feeds buttons 4 and 5 | buttons 1 and 2 (cards 1 and 2 exist) | free |
| 4 | What is weak in your goal, and how to fix it (prompt `ROAST_AND_ANOTHER_ROUND`) | Card 3, plus the player's profile and conversation context | Card `weak`: what is weak in version 2, `fixes`: the fix for each, `thirteenth`: the one-line centre | pending (two real anonymized results of completed runs) | Fourth in the chain; opens when card 3 exists. Reads button 3. Reuses the roast prompts of the AI OS library (`/ai-os`), see [roasting.md](./roasting.md). Its card feeds button 5 | button 3 (card 3 exists) | free |
| 5 | What remains after the Phoenix burns (prompt `CRUCIBLE_POST_MORTEM`) | Cards 3 and 4, plus the player's profile and conversation context | Card `survived`, `burned`, `nextMove`: what survived, what burned, the next move in one sentence | pending (two real anonymized results of completed runs) | Last in the chain; opens when card 4 exists. Reads buttons 3 and 4. Reuses the crucible prompt `ITERATE_STRATEGY_CRUCIBLE_V2_PROMPT`. Hands its survivor to button 1, which starts the next lap | buttons 3 and 4 (cards 3 and 4 exist) | free |

### Chain at a glance

```
1 goal -> 2 case and risks -> 3 goal v2 -> 4 weak and fixes -> 5 survivor
^                                                                  |
+---------- survivor and next move: the next lap ------------------+
```


**Requires and Price** follow [console-button.md](./console-button.md) §6, the one home of both fields (this table carries only the values). Requires is read from the same rule as below: button N is live when card N-1 exists. Price: all five are `tier: free` in the registry, so `free`.

Feeds, from `INPUT_CARDS` (which earlier cards each button reads): 1 reads none; 2 reads 1; 3 reads 1 and 2; 4 reads 3; 5 reads 3 and 4. Button N is live when card N-1 exists. Re-running N clears the cards after N. The last 3 laps are kept in full, older laps fold to one line each.

## Buttons outside this registry

The AI OS library buttons live in `PROMPTS` in `src/modules/ai-os/AiOsPage.tsx`, not under `src/lib/console/`, so this table does not list them. The two that [console-button.md](./console-button.md) §5 registers carry their four fields in their templates:

| Button | Four fields live in | Requires · Price |
|---|---|---|
| 🔺 The whole thing in one sentence (AI OS, Clarify) | [holonic-prism.md](./holonic-prism.md) | none · open |
| 📐 Structure and content (AI OS, Design) | [conceptual-architecture.md](./conceptual-architecture.md) | none hard (🔺 first, soft) · open |

The other AI OS library buttons are `open` here: a later pass reads `AiOsPage.tsx` and adds them.

## Change log
| Date | Change |
|---|---|
| 2026-12-12 | First version: five Phoenix chain buttons; issue #693 |
| 2026-12-19 | v0.2.0: Requires and Price columns (values only; the field lives in console-button.md §6); issue #743 |
