# Console visual design v0: one grammar for every Console surface

Status: draft v0, 2026-12-19 (slice 1, merged) and 2026-12-20 (slice 2), by Evolver (Claude Code) for roadmap row 9 (issue #761). **Every choice below is Evolver's proposal until Sasha confirms it.** The row is not marked done: the judge step (row 15) and Sasha's walk come first.
Templates followed (router Rule 1a, a combo): [integral-synthesis](../../templates/integral-synthesis.md) (take the surfaces apart, keep what is proven, put them back as one) · [interface-etalon](../../templates/interface-etalon.md) (node card, one grammar at every level) · [spec-handoff](../../templates/spec-handoff.md) (slices and a Definition of Done) · [qa-pass](../../templates/qa-pass.md) (the browser walk). Etalon from the open feed: the Console skill (`.claude/skills/holonic-console/SKILL.md`) found no etalon for «visual design of one product»; the combo above is the closest, said once.
Task card: row 9 has no `docs/tasks/` card. The nearest, [D9](../../tasks/D9.md) («Design the AI console and My AI», status draft), is older and design-only; this file stands on the explicit instruction in issue #761 and does not close D9.
Out of bounds by instruction: the AI holomaps section of `/ai` (PR #713, `public/ai/*`) is read-only here; `supabase/functions/mcp/index.ts` is untouched.

## 0. Contract (rule 11 form)

**Когда:** игрок открывает Консоль, чтобы понять, где он и что дальше. · **Было: мог** — Консоль без единого визуального языка. · **Стало: могу** — увидеть Консоль в одном культовом дизайне, где всё на своём месте.

Acceptance (issue #761): (1) this doc is merge-ready in the PR; (2) typecheck and tests pass; (3) phone and desktop screenshots in the PR (§9).

## 1. The Console as it is today: four surfaces, three looks

| # | Surface | Where | Look today | Job |
|---|---|---|---|---|
| S1 | **Landing** | `/ai`: static `public/ai/index.html` (Hark prism CSS, Geist) and the React `AiPage.tsx` (Moonlight, `EtalonPage.css`, Cormorant); the holomaps section is PR #713's | two looks for one page | say what the Console is, to a stranger |
| S2 | **The instrument** | `YourAiInstrument.tsx`: the air crystal opens a panel with tabs Conversation and Console | near-black `#0b0e13`, ice blue `#bcd7e6`, Cormorant for titles | where the player carries the AI |
| S3 | **The chain** | `components/game/console/ConsolePanel.tsx`: five Phoenix buttons, each result a card | same tokens as S2 (`consoleTheme.ts`) | do the work |
| S4 | **The registry** | `/etalon`, `/etalons.json`, console-button cards (`docs/templates/console-button.md`) | Moonlight register (`--et-*`) | where buttons come from and who made them |

What is already strong: S2 and S3 share one small palette and one serif, and the five-button chain obeys the button law (the label is the result) with a fog-of-war lock line («Opens when… Inside…»). What is missing: **nothing on S3 shows where the player stands in the loop.** Five equal rows, one of them open. A player who has done three of five must read each row to learn that. That is the Было of the contract.

## 2. Exemplars chosen (the most successful, not random)

Chosen for evidence of success in the repo or in the corpus, in this order of trust:

| # | Exemplar | Why it is on the list (evidence) | What we take | Source |
|---|---|---|---|---|
| E1 | **The shipped Console palette** (`consoleTheme.ts`: `ACCENT`, `INK`, `MUTED`, `PANEL`, `RAISED`, `HAIRLINE`, `SERIF`) | already live, already contrast-tested (AA) in `ConsolePolish.test.tsx`; no player has asked for another | every colour and the serif; **no new token** | `src/components/game/console/consoleTheme.ts` |
| E2 | **The lit-quarters grammar of the air glyph** | already canon: lit means done, in the object itself, no points | «lit = in hand» for the stations | `cult-synthesis-v0.md` §2 (L0, L4) |
| E3 | **The fog-of-war lock** of Library pane 2 (Day 54) and the Console's own «Opens when… Inside…» | one consistent language for «what you are earning toward»; already in code twice | closed stays visible and says why | roadmap Day 54 entry; `module-form.md` §6 |
| E4 | **The alethiometer as a dial** (fiction), with Duolingo's one bouncing next node (**B**) and Journey's single signal (**C**) | the cult synthesis scored the dial form C; its mechanism, shown effort and one lit thing, rests on A-grade studies (Buell and Norton 2011; Vohs 2013) | a ring of stations and a needle; **one** thing lit | `cult-synthesis-v0.md` §C (S4), §4 (Δ5); `interface-etalon.md` P3 |
| E5 | **The Moonlight register** of `/etalon` and `/ai` (React) | the page Sasha's copy already lives in; one serif, one mono for labels, wide negative space | the tone for S1 and S4 (§8) | `src/pages/EtalonPage.css`, `AiPage.css` |
| E6 | **Plata / Jobs / Telegram / Wikipedia simplicity** | Sasha's own calibration (2026-12-18 22:16 MST) | one obvious next move per screen; no wait without a promise | `plata-cx-spirit-2026-12.md` §4 |

Left out on purpose: the static `/ai` Hark prism look (Geist, `--fill-primary-on`) as the base. It is a second system for the same product; folding it into one is slice 3, after #713 merges (§7).

## 3. Invariants: what every Console surface must answer

The seven invariants of the cult synthesis (I1 alive, I2 reach and return, I3 a set-apart moment, I4 it is working, I5 one being, I6 growth I caused, I7 a short answer) stand as written. This doc adds the four that belong to the **Console** (the chain), each tested by the common denominator across E1–E6:

| ID | The player's question | Answered by | Seen in |
|---|---|---|---|
| C1 | Where am I in the loop? | one position, shown once | E2, E4 |
| C2 | What is the one next move? | exactly one lit thing | E4, E6, interface-etalon P3 |
| C3 | What do I already hold? | filled stations and the cards below | E2, E4 |
| C4 | What is closed, and when does it open? | a dashed station and the lock line | E3 |

Verdict: all four pass «a player would miss it if it were gone». C1 and C2 had **no answer** on S3 before this PR; C3 and C4 had one (the cards, the lock line).

## 4. The whole in one sentence

**The Console is one instrument read at four distances: a door that says what it is (S1), a ring that says where you stand (dial), a button that gives one result (station), a card that keeps it.** One grammar: **filled = in hand, ringed with the needle = your next move, dashed = closed.**

## 5. Visual law (what is fixed for every Console surface)

| Primitive | Law | Source |
|---|---|---|
| Colour | only the E1 tokens; ice blue is the single accent and marks the one lit thing; no gradients, no glow, no halo | canon §5; default-design §3.2 |
| Type | Cormorant for what the player reads as a title (the lit station, card titles); the body sans for the rest; small caps with `SUBHEAD` for labels | `consoleTheme.ts` |
| Shape | one shape per state, so colour is never the only signal (WCAG 1.4.1) | qa-pass §5 |
| Motion | the needle turns 600 ms to the next move; nothing loops; `prefers-reduced-motion` stops it | Bloom B.1; cult synthesis Δ5 |
| Touch | every control ≥ 44 px; the dial adds no control | existing `PILL` |
| Words | plain, the player's voice, no pomp: «Your next move», «The lap is whole» | module-form §12; Bar 4 |
| Anti-slop (fails review on sight) | emoji in headings; feature grids with icons; invented stats; decorative gradients and glows; a second competing action; stock imagery | default-design §3.2 |

## 6. Slice 1 (built, merged in #763): the Console dial

**Where:** top of the Console tab, between the one-line intro and the list of five buttons (S3).
**What:** a 128 px ring (104 px on phones) with five stations clockwise from the top, a needle on the one lit next move, and a caption: `LAP 1 · 2 OF 5`, the label of the next button in Cormorant, «Your next move». When all five cards exist the needle rests on 5 and the caption reads «The lap is whole. What survived goes back to the start.» The ring is `aria-hidden`: the caption is live text (`aria-live="polite"`), and the five real buttons are unchanged below it.
**Why this slice first:** it answers the contract's own sentence («где он и что дальше») and C1 and C2, which had no answer; it is the smallest change to the surface the player already uses; it touches nothing #713 owns; it needs no new token and no model call.
**Removed:** the grey «Lap N» badge, folded into the caption (subtraction: nothing was added to the budget of visible items beyond the dial itself).

Files: `src/lib/console/dial.ts` (the state of the dial as pure data) · `src/components/game/console/ConsoleDial.tsx` · `ConsolePanel.tsx` (one component added, one badge removed) · `yourAiConsole.dial.*` in `en`, `es`, `ru` · tests `src/lib/console/__tests__/dial.test.ts` and four cases in `ConsolePanel.test.tsx` (written first, seen failing).

Station states (one shape each):

| State | Shape | Meaning |
|---|---|---|
| done | filled ice-blue dot | a card is in hand |
| current | ringed dot with a centre point, the needle on it | the next move; the first button without a card |
| closed | dashed hairline circle | opens when the card before it exists |

### Node card (interface-etalon §2)
```
Node: dial · Level: part of the Console tab (S3) · Parent: Console panel · Children: none (no control)
Input: the chain state the panel already holds (cards in hand, lap)
Promise: where you are in the loop and the one next move
Lit next move: the ringed station (the button below is the one that does it)
Proof: the station fills when the card exists; the lap count grows when the loop closes
Gate: none; closed stations stay visible, dashed
Etalon underneath: this file · Shift: rule 11 contract in §0
```

## 6a. Slice 2 (built in this PR): the oracle surface

**Where:** the whole open My AI panel (the air face), both tabs. Three deltas from the cult synthesis: say less, then say it plainly, then let the world show through.
**What changed:**
- **Δ7 · header subtraction.** The header keeps back, the crystal, the name («My AI»; the title until the AI is named) and close. The «Powered by…» line, the free-turns line and the tour replay moved into one small footer at the bottom of the panel, visible on both tabs. Back stays: every face has it and it is the way out to the other four bodies.
- **Δ2 · answers on the surface.** The raised box around the log and every bubble are gone. The AI's text is unboxed, at most 60 characters wide; the player's lines are right-aligned under a small «You» label (en «You», es «Tú», ru «Вы»). Only the latest exchange (the last player line and what follows) is at full ink; older lines step down to the muted ink, a colour already contrast-tested. A new answer arrives with opacity 0→1 and a 6 px rise over 240 ms; reduced motion shows it at once. Not built from Δ2: «starting from under the crystal» (the crystal stays in the header; Δ1 is another slice).
- **Δ8 · glass over dark.** Panel `rgba(11,14,19,0.86)` over the world the scrim already blurs, one 1 px hairline, one engraved arc at the top (decoration, `aria-hidden`), no shadow. In the worst case (a white world behind the glass) INK and MUTED stay above 4.5:1; a test computes it.
**Why this slice second:** it is the cult synthesis' own order (P2 right after the dial); every delta is subtraction or a restyle of what exists; no model call, no new colour except the one glass value; nothing under #713 or `supabase/` is touched.
**Removed:** the log's raised box, the AI's bordered bubble, the player's tinted bubble, the panel's drop shadow, the header's two text lines and the replay button (moved to the footer, not lost).

Files: `src/components/game/YourAiInstrument.tsx` (the air face) · `yourAiInstrument.you` in `en`, `es`, `ru` · tests `src/components/game/__tests__/airFaceSurface.test.tsx` (9 cases, written first; 8 seen failing, the ninth is the contrast arithmetic, which holds before and after).

Node card (interface-etalon §2):
```
Node: oracle surface · Level: the open air face (S2, S3) · Parent: the instrument · Children: conversation lines, footer
Input: the saved conversation and the free-turn count the face already holds
Promise: the AI's answer is the thing on the screen; everything else is quieter
Lit next move: the latest answer, at full ink
Proof: older lines dim when a new player line is sent; the footer still shows the turns left
Gate: none
Etalon underneath: this file · Shift: rule 11 contract in §0
```

Screenshots (this PR): `screenshots/slice2-phone-{conversation,console}.png` (390×844, 2×) and `screenshots/slice2-desktop-{conversation,console}.png` (1440×900), guest view with a seeded four-line conversation; the model is never called.

## 7. Slices after slice 1 (slice 2 is built in §6a; 3 to 6 are not, each its own issue)

| # | Slice | What | Depends on | Owner's yes? |
|---|---|---|---|---|
| 2 | **Oracle surface** (cult synthesis Δ2, Δ7, Δ8) | **built, see §6a.** The name under the crystal is not built: there is no naming yet, the title stays | slice 1 live and seen | no (platform-fix grant) |
| 3 | **One landing** | `/ai` in one register (E5): retire the second look, keep the copy and the holomaps section as #713 ships it. **Starts only after #713 merges; rebase on it, no edit to its section** | #713 merged | yes, to the look |
| 4 | **Stations as doors** | tap a ring station to scroll to its button; keyboard order follows the list | slice 1, QA | no |
| 5 | **The rite** (Δ6, Δ9) | iris open and close out of the crystal | slice 2 | tone: yes (D1) |
| 6 | **Authorship and My set** (roadmap C2, C3) | a step from a shared etalon shows its author; the player's own set as a list | row 4 loop, Sasha | yes |

Order rule inherited from the cult synthesis' meta-roast: the pretty parts (rite, tone) never come before the parts that carry the shift (position, one next move, the answer surface).

## 8. Cut list (what this design removes or refuses)

- The grey lap badge (replaced by the caption).
- A second, separate Console app or page: the site is the console (Technology 190; D9 no-go).
- A progress bar, percent or points on the ring: the world fills with what the player did, there is no score (interface-etalon P8).
- Station labels printed on the ring: at 104 px they would be below 12 px. The caption carries the one label that matters.
- New colours, glow, particles, sound: none in slice 1.

## 9. Bar for every row: the six conditions, checked honestly

| # | Condition | Slices 1 and 2 | Status |
|---|---|---|---|
| 1 | Serves the player path and the quests | the Console is the player's tool for goal work; the dial tells them the next step of it. Not yet wired to the moon call (row 4.3) or the one-next-thing card (row 5): both are later and named | partial |
| 2 | Shift sits on the skill tree (rule 11) | the contract in §0. It is **not yet placed on a node**: the tree names an «AI console» line beside the Uniqueness line ([uniqueness-line-2026-12.md §6.2](../../core/synthesis/uniqueness-line-2026-12.md)) but gives it no nodes yet; Sasha or row 4.4 places it | open |
| 3 | Hidden initiation carried, unnamed | the dial's needle moving from station to station is the crossing made visible (Порог); no screen of the three-beat shape is added or renamed here | partial |
| 4 | Cult check | plain words; one thing lit; no pomp. «Would a player tell a friend» is not testable by an agent: Sasha's walk | open |
| 5 | Design finished to the etalon bar | slices 1 and 2: tokens reused (one glass value added), one shape per state, 44 px controls, reduced motion, contrast reused from the tested palette and computed for the glass worst case. The whole Console is not finished: slices 3 to 6 | partial |
| 6 | Walked live in the browser, phone and desktop | done by an agent on a local dev server at 390×844 and 1440×900, slice 1 in three chain states (0, 2, 5 cards) and slice 2 on the Conversation and Console tabs, guest view with a seeded session chain and conversation: no sideways scroll, no console error; screenshots below. **Not done:** a signed-in run with a live model call (spends money; needs Sasha's yes), the user-testing pass with a first-time player, axe in CI beyond the existing `e2e/tests/console.spec.ts` | partial |

Screenshots (slice 1, merged): `screenshots/slice1-phone-{0,2,5}-cards.png` (390×844, 2×) and `screenshots/slice1-desktop-{0,2,5}-cards.png` (1440×900). They are the guest view with a chain seeded in session storage; the model is never called.

## 10. Decisions for Sasha

| # | Decision | Recommendation | Why |
|---|---|---|---|
| D1 | One register for S1 and S4: Moonlight (E5), retiring the Hark prism look on `/ai` | yes, after #713 merges | one product, one look; slice 3 |
| D2 | Is the dial the Console's face, or one part of it? | one part now; the crystal stays the face (cult synthesis principle) | the object, not a widget, is the interface |
| D3 | Where does the Console sit on the skill tree (Bar 2)? | the first node of the «AI console» line, next to row 5's card; Sasha names it | the line exists in the tree's outline, its nodes do not |

## 11. Genealogy and what was enriched

Read: roadmap row 9 and «Bar for every row», `docs/templates/{integral-synthesis,interface-etalon,spec-handoff,qa-pass,console-button,console-buttons-four-fields,cult-icon}.md`, `docs/specs/my-ai/console-v1.md`, `docs/specs/default-design/architecture.md`, `docs/02-strategy/research/your-ai-interface/cult-synthesis-v0.md`, `docs/02-strategy/console_ai_holomaps_section_architecture.md` (read-only), `docs/core/synthesis/{module-map-facet-4-console,plata-cx-spirit-2026-12}.md`; code: `src/components/game/console/*`, `src/lib/console/phoenixChain.ts`, `src/pages/AiPage.tsx` (+ CSS), `public/ai/index.html` head only.
Enrichment under the Console skill's rule 4: nothing in the etalons was changed; the one gap found (no etalon for «visual design of one product», only the combo) is named in the header for Sasha to decide whether to make it one.
Humanizer pass: applied to the new player-facing strings (`yourAiConsole.dial.*` and `yourAiInstrument.you`, en/es/ru): short, plain, no stacked phrases.
