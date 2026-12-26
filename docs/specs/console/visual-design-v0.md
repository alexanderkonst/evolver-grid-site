# Console visual design v0: one grammar for every Console surface

Status: draft v0, 2026-12-19 (slice 1, merged), 2026-12-20 (slice 2, merged; slice 3 stopped at a decision, §6b; slice 4 built, §6c; slice 3 built after Sasha's go-by-recommendation, §6d), 2026-12-21 (slice 5, the iris, §6e, merged; slice 6, authorship and My set, §6f; judge fixes §6g and §6h), by Evolver (Claude Code) for roadmap row 9 (issue #761). **Every choice below is Evolver's proposal until Sasha confirms it.** The row is not marked done: the judge step (row 15) and Sasha's walk come first.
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
| Touch | every control ≥ 44 px; the dial's five stations are the only controls it carries (doors, slice 4), each 44 px | existing `PILL` |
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

## 6b. Slice 3 (one landing): stopped at a decision (built later, see §6d)

#713 has merged, so the block in §7 is gone. Reading both looks before touching either turned up three facts the plan did not have:

1. **Production already shows one look.** `vercel.json` and `public/_redirects` rewrite `/ai` and `/ai/` to the static `public/ai/index.html` (Hark prism look, Geist). The React `AiPage.tsx` (Moonlight, Cormorant) at the same path is reached only where the SPA serves it (dev, previews without the rewrite). So «two looks for one page» is two sources for one page, and the player sees the static one.
2. **They are two different texts, not one text in two skins.** Static: «My AI. Your models already know the world. This one knows you.», the three circles, what activation switches on, the console spells, «Launching January 2027», the holomaps section. React: «Console, your AI friend and colleague», Sasha's 2026-12-17 opening lines and the «Presenting» block, the article synthesis. Choosing the Moonlight look (D1) means choosing which text lives, or writing the order that joins them. The page rule for the React file is «do not add copy that is not in those keys», and the static page's draft lines are marked unapproved in `docs/specs/my-ai/page-spec.md` §9.
3. **The Hark look is the five prism landings' look.** Each of `/regeneration`, `/network-states`, `/consciousness`, `/metacrisis`, `/business` links «See it» to `/ai`. Moving `/ai` to Moonlight makes it the one page of that family in another register, and the holomaps section (`public/ai/holomaps.{css,js}`, vanilla, built only on Hark tokens) would need a token bridge or a rewrite to live inside React; #713 asked that its section stay untouched.

So slice 3 needs three answers from Sasha before it is built, and the doc recommends one:

| # | Question | Options | Recommendation |
|---|---|---|---|
| D4 | Which text is the landing? | (a) the static «My AI» text; (b) the React «Console» text; (c) both, in an order Sasha sets | (c), with the order written by Sasha, because both are his and neither is dead copy |
| D5 | Which register? | Hark (matches the five prism pages) or Moonlight (matches `/etalon`, D1) | Hark for `/ai`, since five pages send people there; Moonlight stays for `/etalon`. This reverses the D1 recommendation, with the reason above |
| D6 | One source | delete the shadowed copy, keep one file | after D4 and D5: if Hark, retire `AiPage.tsx` and keep the static file (no holomaps change at all); if Moonlight, retire the static file and bridge the holomaps tokens |

Nothing was edited for slice 3 in that round. Slice 4 was built instead because it does not depend on any of these answers. Sasha then told Evolver to go by its own recommendation on D4 to D6 (2026-12-20, after #811 merged); §6d is that build.

## 6c. Slice 4 (built in this PR): stations as doors

**Where:** the dial at the top of the Console tab (S3).
**What:** each of the five stations is a real button laid over its station, 44 px square, transparent, with the same ice-blue focus ring as every control. A tap or Enter moves focus to that row of the list and scrolls it into view (`block: "nearest"`, smooth; instant under `prefers-reduced-motion`). It runs nothing: the row's own button still does the work. A closed station is a door too: it takes the player to the lock line («Opens when… Inside…»), which is the answer to «what is closed and when does it open» (C4). Each door is named by its place and state, `Step 3 of 5: your next move` (en «in hand», «your next move», «closed»; es and ru the same three), never by the button's label: a door named with the label made `getByRole('button', {name: label})` find two buttons (QA pass on #811), so a screen reader hears the same grammar the eye sees.
**Keyboard:** the doors come before the list in the page order, 1 to 5, so Tab walks them in the order of the list and then into it. The picture itself stays `aria-hidden`.
**Why this slice:** it needs no answer from Sasha, touches nothing of #713, makes the ring a way to move and not only a picture, and uses no new colour, shape or token.
**Removed:** nothing. One thing added to the budget: five controls (each ≥ 44 px; on a 104 px phone ring the stations sit 45 px apart, so the targets do not overlap; measured in the browser).

Files: `src/components/game/console/ConsoleDial.tsx` (`onStation`) · `ConsolePanel.tsx` (rows take a ref and `tabIndex={-1}`; `goTo`) · `yourAiConsole.dial.go` and `.state.{done,current,closed}` in `en`, `es`, `ru` · tests `src/components/game/console/__tests__/ConsoleDialDoors.test.tsx` (8 cases, written first, all seen failing) and two lines changed in `ConsolePanel.test.tsx` (the list still has one button on a fresh chain; the dial now adds five doors).

Node card (interface-etalon §2):
```
Node: station door · Level: part of the dial (S3) · Parent: dial · Children: none
Input: a tap or Enter on a station
Promise: take me to that row
Lit next move: unchanged, the ringed station; the door to it is one of five
Proof: the row is focused and in view; the door's name says its state
Gate: none; closed stations are doors to their lock line
Etalon underneath: this file · Shift: rule 11 contract in §0
```

Screenshots (this PR): `screenshots/slice4-phone-{before,after-tap-5}.png` (390×844, 2×) and `screenshots/slice4-desktop-{before,after-tap-5}.png` (1440×900): guest view, a chain with cards 1 and 2 seeded in session storage, the second image after tapping station 5 (closed): the list has scrolled to its lock line and the dial has not moved. The model is never called.

## 6d. Slice 3 (built in this PR): one landing

**Decision taken (Sasha, 2026-12-20, «by your own recommendation on D4–D6»):** D4 both texts, D5 the Hark register, D6 retire `AiPage.tsx` and keep the static file. The order of the two texts, which D4 left to Sasha, is Evolver's proposal below until he changes it.
**What:** `/ai` is one page from one source, `public/ai/index.html`, in the Hark look the five prism pages share. The React «Console» text (the `aiLanding.*` keys, Sasha 2026-12-17) now stands in that file word for word, in Hark classes only (`section`, `head`, `prose`, `cards`, `fineprint`, `x-sub`); no new CSS, no new token, no new copy. The static «My AI» text is kept as it was. The holomaps section is byte-identical (a test pins its hash).
**Order (the story, then what it is, how it works, the maps, how to help, activate):**

| # | Section | Text | Source |
|---|---|---|---|
| 0 | hero | «My AI» · «Your models already know the world. This one knows you.» | static, unchanged |
| 1 | `intro` | the three opening lines | React, `p1` to `p3` |
| 2 | `matters` | «One brain, no authors», three cards, «Why now» | React, `deadLabel` to `now` |
| 3 | `circles` | «Three circles. My AI is where they meet.», what activation switches on | static, unchanged |
| 4 | `why` | «Models know everything…», «It shows up when it matters» | static, unchanged |
| 5 | `presenting` | «Presenting · Console · your AI friend and colleague», two sides, the loop, the honest measure | React, `presenting` to `honest` |
| 6 | `console` | «The site is the console.», your spells | static, unchanged |
| 7 | `holomaps` | three maps | **#713, untouched** |
| 8 | `help` | «How to help», three cards, the closing line | React, `helpLabel` to `close` |
| 9 | `activate` | «Activate = reveal your signal.», «Launching January 2027», «Not an average answer. Yours.» | static, unchanged |

Why this order: a stranger meets the problem first (one brain, no authors), then the answer in two names, «My AI» for what they get and «Console» for the instrument it is carried in (the opening lines already say «the Console, an AI that truly becomes yours»), then the proof (maps), then the two doors (help, activate). «Presenting Console» sits after the three circles because the circles say what My AI is made of, and the Console says how it is used.
**Retired:** `src/pages/AiPage.tsx` and `AiPage.css`. In `App.tsx`, `/ai` is now `<ExternalRedirect to="/ai/index.html" />`: production never reaches it (the rewrite serves the static file first), but in-app links such as the Console door on `/etalon` and the dev server land on the same page. The `aiLanding.*` keys stay in en, es and ru: `/etalon` reuses `loop` and `honest`, and the RU and ES text is kept for the day the static page gets those languages.
**Cost, said plainly:** the React page was in EN, RU and ES; the static page is EN only, as it already was in production. The player in RU or ES saw the English static page before this PR too, so nothing the player could see is lost; the RU and ES `/ai` text waits for a localized static page (not in this slice).
**Humanizer pass:** not applied to the new HTML on purpose. The copy is Sasha's, 2026-12-17, locked master text (CLAUDE.md: quote, don't paraphrase); Evolver wrote no new sentence.

Files: `public/ai/index.html` (three sections added before `circles`, `console` and `activate`; nothing else edited) · `src/App.tsx` (import removed, route changed) · `src/pages/AiPage.tsx` and `AiPage.css` (deleted) · tests `src/pages/__tests__/aiLanding.test.ts` (7 cases, written first; 3 seen failing: verbatim text, section order, retirement).

Node card (interface-etalon §2):
```
Node: /ai landing · Level: S1, the door · Parent: the Console · Children: sections intro to activate
Input: a stranger arriving from a prism page, a link, or the Console door on /etalon
Promise: what My AI and the Console are, why it matters, and one door in
Lit next move: «Activate My AI» (hero and last section; one call, same target)
Proof: one h1, the section order above, the holomaps hash unchanged
Gate: none; public, no auth, no model call
Etalon underneath: the five prism pages' Hark look · Shift: rule 11 contract in §0
```

Screenshots (this PR): `screenshots/slice3-phone-{top,matters,presenting,help}.png` (390×844, 2×) and `screenshots/slice3-desktop-{top,matters,presenting,help}.png` (1440×900), the static page served by the dev server via `/ai` (the in-app route bounced to `/ai/index.html`).

## 6e. Slice 5 (built in this PR): the rite, the iris

**Where:** the air face (My AI), opening and closing. Cult synthesis Δ6 (open) and Δ9 (close folds into the crystal).
**What:** the panel was a box that scaled up from the crystal (`translate` + `scale(0.12)`, 600 ms). It is now a circle: `clip-path: circle(0px at <crystal>)` opens to `circle(150% at <crystal>)` over 450 ms on the existing `EASE`, and closes the same way back. «The crystal» is the offset the instrument already computes from the glyph (`--your-ai-rise-x/y`), added to the panel's own centre, so the circle opens from where the glyph sits on a phone and on a desktop. Reduced motion: no clip and no movement, a 150 ms crossfade (opacity only). The iris is paint only: the panel is interactive while it opens, and nothing waits for it (the instrument still unmounts at 600 ms, after the 450 ms iris).
**Not built, on purpose:** the **one air tone** (Δ6's optional part) is **D1 of the cult synthesis, a decision that is Sasha's**: sound on by default or silent. No sound was added. The one-frame glint of Δ9 is deferred in the cult synthesis itself.
**Why this slice:** slice 6 needs the row-4 loop and Sasha's yes; this one is the cult synthesis' own next package (P3 Rite), it is motion only, it adds no colour, token, control or copy, and it touches nothing of #713 or `supabase/`.
**Removed:** the panel's scale-down into the crystal and its opacity ramp (the circle hides it).

Files: `src/components/game/YourAiInstrument.tsx` (`IRIS_MS`; the air panel's style; `data-iris`; the unused `closeMs` prop no longer read) · tests `src/components/game/__tests__/airFaceIris.test.tsx` (5 cases, written first; 4 seen failing, the fifth, the panel staying interactive, holds before and after).

Node card (interface-etalon §2):
```
Node: the rite (iris) · Level: the open air face (S2) · Parent: the instrument · Children: none
Input: the player opens or closes My AI (glyph, I, Esc, close, scrim)
Promise: a set-apart moment that frames the question, and never a wait
Lit next move: the open panel, with the write line
Proof: data-iris is closed or open; the clip circle runs 0 to 150% from the crystal in 450 ms; reduced motion crossfades in 150 ms
Gate: none; same gestures as before
Etalon underneath: this file · Shift: rule 11 contract in §0
```

Screenshots (this PR): `screenshots/slice5-desktop-iris-mid.png` (1280×800, a frame in the middle of the opening, transitions slowed to 5 % through the browser's animation clock), `slice5-desktop-open.png` and `slice5-phone-open.png` (390×844, 2×), guest view on `/village`. Measured in the browser: phone clip values mid-open `circle(40.5%)` and mid-close `circle(47%)`, no sideways scroll at 390 (390/390) or 1280 (1280/1280), reduced motion `clip-path: none` with the panel at opacity 1, the dialog gone after close. **Not captured:** a phone image in the middle of the iris (the screenshot call lands after the 450 ms) and a mid-close image on either width; the numbers above are the evidence for those.

## 6f. Slice 6 (built in this PR): authorship mark and My set

**Where:** the Console tab of the air face (S3). Roadmap C2 (authorship mark) and C3 (My set). Sasha asked for this slice on 2026-12-21 (after #819), which is the «Sasha's yes» the §7 table named; the row-4 loop is still not built, so the slice is cut to what the data already carries.
**What:**
- **C2 · the mark.** A step with a card in hand shows one muted line under the card title: «Etalon by Evolver» (es «Etalon de Evolver», ru «Эталон: Evolver»). The name is read from the button record's `author` (`authorName()` maps the id; an id not in the registry shows as written). A step that is open or closed carries no mark: nothing is said before there is something to credit. No control, no switch.
- **C3 · My set.** One closed disclosure at the foot of the Console tab, «My set» (es «Mi conjunto», ru «Мой набор»), a 44 px control with `aria-expanded`. Open, it lists the modules in the player's Console: today one line, «The Phoenix chain · Etalon by Evolver · 5 steps · free». It is the only place the shared layer shows as a list. Author and tier come from the button records (`mySet()`), so a button by another author appears with no rewrite.
**Not built, on purpose:**
- **Face, thanks and tip** of C2: a tip is money (Sasha approves any money), and there is no author face asset. The mark is a name only.
- **Add and remove** of C3: the Console has one module and removing it would empty the Console, so the list is read-only and carries no control. This needs a second module, a store of the player's set, and Sasha's yes.
- **Row 4 loop.** Nothing here calls the moon call or the one-next-thing card.
**Why this slice last:** it carries the least shift for a first-time player (a credit line and a quiet list), and it is the only slice that touches the registry of who made what; the other five were the cult synthesis' order (position, answer, door, rite).
**Added:** one line per card in hand, one closed disclosure. No colour, token, shape or animation: the muted ink and the 44 px `PILL` are the existing ones.

Files: `src/lib/console/consoleSet.ts` (new) · `src/components/game/console/ConsolePanel.tsx` · `yourAiConsole.author.mark` and `yourAiConsole.set.*` in `en`, `es`, `ru` · tests `src/lib/console/__tests__/consoleSet.test.ts` (3 cases) and `src/components/game/console/__tests__/ConsoleAuthorSet.test.tsx` (13 cases), written first, 12 of 13 and 3 of 3 seen failing (the thirteenth, «a fresh chain shows no mark», holds before and after). One existing line changed in `ConsolePanel.test.tsx`: «a fresh chain has one button» now counts buttons between `<ol` and `</ol>`, since My set sits below the list. That is the intended new behaviour.

Node card (interface-etalon §2):
```
Node: authorship mark and My set · Level: the Console tab (S3) · Parent: Console panel · Children: none (no control inside; the toggle opens it)
Input: the button records (author, tier) and the chain the panel already holds
Promise: the player knows whose step this is and which modules are in their Console
Lit next move: unchanged, the ringed station; the mark and the set stay quiet
Proof: the mark appears when a card exists and names the record's author; the set lists one module with its author, step count and price
Gate: none; read-only
Etalon underneath: console-v1.md «Button format» (author and tier in the record) · Shift: rule 11 contract in §0
```

Screenshots (this PR): `screenshots/slice6-phone-{closed,set}.png` (390×844, 2×) and `screenshots/slice6-desktop-{closed,set}.png` (1280×800), guest view with cards 1 and 2 seeded in session storage, My set closed and open. The model is never called. Measured in the browser: two marks, «Etalon by Evolver»; the toggle 44 px tall on both widths; the open list sits inside the panel; Enter on the toggle closes it; no sideways scroll at 390 (390/390) or 1280 (1280/1280); the only console message was the «Permissions policy: unload» notice, not from this code.

## 6g. Judge FAIL fixes (built in this PR, 2026-12-21)

Source: the verdict in [judge-verdicts.md](../../02-strategy/judge-verdicts.md#row-9). Six items, one by one:

1. **See the mark and the rite live, no model call.** `/console/preview` (public, no sign-in) opens the real My AI instrument over a guest chain seeded with two sample cards (`src/lib/console/previewSeed.ts`, labelled «Sample»). Tap the crystal, then Air, then the Console tab: the rite (iris) runs on open and close, and two steps in hand each show «Etalon by Evolver». The seed writes only into an empty guest chain; a guest cannot call the model, so a guest chain is never real. This is a preview of the shipped components, not a copy.
2. **44 px, measured.** In a browser at 390 and at 1280 the five station doors are 44×44 px each and the My set row is 44 px tall (356 px wide on the phone, 768 px on desktop). The judge's 15 to 21 px is the painted dot (the door is transparent, so a screenshot shows only the dot). The shape now says what the hit area is: a tap puts a ring on the station (item 5), and My set is a full-width bordered row, so what you see is what you press. Numbers are in the PR.
3. **/ru/ai and /es/ai.** The static page is English only, so the honest route is a redirect with a note: `/ru/ai` and `/es/ai` go to `/ai/index.html?lang=ru|es`, and the page shows one line in that language above the hero («Эта страница пока только на английском.» / «Esta página está solo en inglés por ahora.»). The page text itself is not translated (it is Sasha's locked text; translating it is his call). ES «Vibe Code» became «Programar con IA» in the four es strings that carried it. RU keeps «Vibe Code» (not flagged).
4. **Closed-step name.** The group is named «title. Closed» (es «. Cerrado», ru «. Закрыто»), once, with the separator.
5. **A tap on a station shows something.** The station gets one accent ring and its row gets one accent ring for 1.4 s, then both let go. No new colour or shape; the ring uses the accent of the dial. It holds under reduced motion (it is a ring, not a movement).
6. **Roadmap row.** Set back to «waits on the judge» with the fixes listed. Slices 3 to 6 each still need their own verdict; that is the judge's step, not this PR's.

## 6h. Judge FAIL fixes, second round (built in this PR, 2026-12-21 06:20 MST verdict)

Source: the second FAIL in [judge-verdicts.md](../../02-strategy/judge-verdicts.md#row-9). Six items:

1. **The tour no longer clips text.** Cause, found in a browser: each tour beat scaled the lit group to 1.06, and a group spans the panel (or its scroll box) edge to edge, so the first and last letters fell outside the box («CONSOLE» read «QSOLE», «Clarify» «larify», «Vibe Code» «ibe Code», and the footer «wered by My AI OS»). The lit group now holds its size (`TOUR_SCALE_IN = 1`); the rest recede to 0.92 and dim as before. The zoom is carried by the contrast, as the comment above the constant already said. Measured on desktop and phone: the lit group's box sits inside the panel on every beat.
2. **No ghost after close; no footer outside the panel.** The footer clip was the same scale. The ghost was the stage: closing from the air face made the crystal (and its «Air · My AI» label) fade back in under the closing iris, blurred by the scrim, fly to the glyph and pop out. A close from a face is the iris closing into the crystal (Δ9), so the stage stays hidden (`irisClose` in `YourAiInstrument.tsx`). Closing from the arc, with no face open, still returns the crystal to the glyph. Measured: the crystal's opacity is 0 on every frame of the close, on both widths.
3. **Sample text in RU and ES; names with a separator.** `previewSeed.ts` carries the sample in EN, RU and ES (`previewChainFor`), seeded in the visitor's language and re-seeded when they switch language while the chain is still only the sample (a chain with any real card is never touched). `/ru/console/preview` and `/es/console/preview` were walked. In a card, a mistake and its sign are separated for a screen reader («Sample mistake one. Sign: Sample sign one»).
4. **Touch size: the drawn size now matches the door.** The dial is 148 px on a phone (160 px on desktop) and each station is drawn at the size of its 44 px door: done r 15, next r 16.5, closed r 15 (units of the 120 viewBox), i.e. 37 to 41 px on the phone and 40 to 44 px on desktop. The needle is shorter to clear the bigger ring. «My set» is a raised 48 px row in the ink colour. Measured in a browser (Chromium, 390×844 touch emulation and 1280×800, not a physical phone): doors 44×44 on both, My set 356×48 and 768×48, marks 37 to 41 px (phone) and 40 to 44 px (desktop), no sideways scroll. Screenshots with the hit areas drawn in red: `screenshots/judge2-{phone,desktop}-hitareas.png`. A check on a real phone is still a person with a phone.
5. **Where slices 3 and 4 can be seen live.**
   - **Slice 3 (one landing):** `/ai` on the live site. The app route bounces to `/ai/index.html`, the one static page with both texts (hero «My AI», Sasha's Console text, then «Presenting · Console»). `/ru/ai` and `/es/ai` land there with the one-line language note (§6g, item 3).
   - **Slice 4 (stations as doors):** `/console/preview`: tap the crystal, then Air, then the Console tab. Tap any of the five stations on the dial: the list scrolls to that step and the station and the step each wear a ring for 1.4 s. Station 5 (closed) takes you to its lock line.
6. **Roadmap row.** Set back to «PR open, merges, then waits on the judge» (it says «merged» only after the merge). Slices 3 to 6 still each need their own verdict, which is the judge's step.

## 6i. Judge FAIL fixes, fifth round (built in this PR, 2026-12-25 20:30 MST verdict)

Source: the fifth FAIL in [judge-verdicts.md](../../02-strategy/judge-verdicts.md#row-9). Four items:

1. **No «Screenshot coming» on `/ai`.** The three cards under «The site is the console» («Part of your signal profile», «The story you live by», «What you are here to do») carry `hidden` until the real screenshots exist; a comment in `public/ai/index.html` says how to bring them back (an `<img>` in each `.x-shot`, then drop `hidden`). `hark.css` sets `.cards` to `display: grid`, which beats the browser's `[hidden]`, so the page adds `.cards[hidden] { display: none; }`.
2. **No «Open slot» in the holomaps.** `public/ai/holomaps.js` draws only what is written. The «Values» and «Links between AIs» cards are gone from the entrance (they come back when their maps are written); a transition card field with no lines (today «Typical duration» on both cards) is left out; the button shift measure line («Value not recorded yet») joins the metrics once a value exists; a row with no growth logic shows its name only, under the note that already says the logic is not written; step 8 lists the two aspects that are placed and names the other five in one line («… are not placed yet»). The holomaps section of `index.html` is byte-identical (the hash test still passes).
3. **`/console/preview` copy matches what opens.** It used to say «two example cards» and «tap the crystal, then the Console tab», but a tap on the crystal shows Ether, Water, Fire and Earth around «Air · My AI», and the Console tab is behind Air. The line now names the four bodies and the Air step, then the two example cards, in EN, RU and ES.
4. **The crystal control's name.** Not reproduced. Audited in Chrome on the live site and on the dev server, at 390 and 1280, signed out: `/`, `/village`, `/console/preview`, `/ai/index.html`. No visible control without a name. The crystal reads «Open your instrument» / «Close your instrument» (RU «Открыть / Закрыть твой инструмент», ES «Abrir / Cerrar tu instrumento»), the medallion «Back to village», the mark «I: Find Your Top Talent home», the village pin «My AI», the raised crystal «Air: My AI». The blurred round blob seen near the crystal or the language pill is the site's cursor glow (`pointer-events: none`, `blur(24px)`, follows the mouse), not a control. The judge is asked to name the page and the element if one is still unnamed.

Screenshots: `screenshots/judge5-{phone,desktop}-{ai-console,ai-holomaps,ai-step8,ai-card,preview-open,preview-console}.png` (390×844 at 2×, 1280×800), dev server, signed out.

## 6j. Judge FAIL fixes, sixth round (built in this PR, 2026-12-26 verdict)

Source: the sixth FAIL in [judge-verdicts.md](../../02-strategy/judge-verdicts.md#row-9). One item: «Screenshot coming» still on `/ai` (`public/ai/index.html` lines 241, 245, 249 on `main`). Hiding the cards (§6i item 1) left them in the page source, and the judge still found them. They are now deleted, with the `.cards[hidden]` and `.x-shot` rules that only served them. When real screenshots of the player's Console exist, they go in as a new block of `<img>` cards; nothing waits in the page for them. `aiPlaceholders.test.ts` now fails on «Screenshot coming», «Screenshot placeholder» or an `.x-shot` anywhere in the source, hidden or not.

Screenshots: `screenshots/judge6-{phone,desktop}-ai-console.png` (390 with touch, 1280), static page served from `public/`.

## 7. Slices after slice 1 (2 to 6 are built, §6a, §6d, §6c, §6e and §6f)

| # | Slice | What | Depends on | Owner's yes? |
|---|---|---|---|---|
| 2 | **Oracle surface** (cult synthesis Δ2, Δ7, Δ8) | **built, see §6a.** The name under the crystal is not built: there is no naming yet, the title stays | slice 1 live and seen | no (platform-fix grant) |
| 3 | **One landing** | `/ai` in one register, one source. **built, see §6d, by Evolver's recommendation on D4 to D6 (Sasha, 2026-12-20): both texts, Hark, `AiPage.tsx` retired** | D4 to D6 (answered by «by your recommendation») | order of the two texts is still Sasha's to change |
| 4 | **Stations as doors** | **built, see §6c.** tap a ring station to scroll to its button; keyboard order follows the list | slice 1, QA | no |
| 5 | **The rite** (Δ6, Δ9) | **built, see §6e (the iris only).** The air tone is not built: D1 of the cult synthesis is Sasha's | slice 2 | tone only: yes (D1) |
| 6 | **Authorship and My set** (roadmap C2, C3) | **built, see §6f (the mark and the read-only list).** A step with a card shows its author; My set lists the modules. Face, thanks, tip, add and remove are not built: money, a second module and Sasha's yes | Sasha's yes (given 2026-12-21) | add / remove, tip: yes |

Order rule inherited from the cult synthesis' meta-roast: the pretty parts (rite, tone) never come before the parts that carry the shift (position, one next move, the answer surface).

## 8. Cut list (what this design removes or refuses)

- The grey lap badge (replaced by the caption).
- A second, separate Console app or page: the site is the console (Technology 190; D9 no-go).
- A progress bar, percent or points on the ring: the world fills with what the player did, there is no score (interface-etalon P8).
- Station labels printed on the ring: at 104 px they would be below 12 px. The caption carries the one label that matters.
- New colours, glow, particles, sound: none in slice 1.

## 9. Bar for every row: the six conditions, checked honestly

| # | Condition | Slices 1 to 6 | Status |
|---|---|---|---|
| 1 | Serves the player path and the quests | the Console is the player's tool for goal work; the dial tells them the next step of it. Not yet wired to the moon call (row 4.3) or the one-next-thing card (row 5): both are later and named | partial |
| 2 | Shift sits on the skill tree (rule 11) | the contract in §0. It is **not yet placed on a node**: the tree names an «AI console» line beside the Uniqueness line ([uniqueness-line-2026-12.md §6.2](../../core/synthesis/uniqueness-line-2026-12.md)) but gives it no nodes yet; Sasha or row 4.4 places it | open |
| 3 | Hidden initiation carried, unnamed | the dial's needle moving from station to station is the crossing made visible (Порог); no screen of the three-beat shape is added or renamed here | partial |
| 4 | Cult check | plain words; one thing lit; no pomp. «Would a player tell a friend» is not testable by an agent: Sasha's walk | open |
| 5 | Design finished to the etalon bar | slices 1, 2, 3, 4 and 5 (the iris: no colour or token added, reduced motion a 150 ms crossfade): tokens reused (one glass value added), one shape per state, 44 px controls (the five doors measured 44×44 on both widths), reduced motion (the needle, the answer fade and the door scroll), contrast reused from the tested palette and computed for the glass worst case. Slice 3 adds no CSS (Hark classes only), no sideways scroll at 390, nav targets ≥ 44 px on the phone. Slice 6 adds a name line and a closed disclosure with the existing muted ink and 44 px control, and no colour, token or motion. The whole Console is not finished: the air tone of slice 5 waits for D1, and the tip, face, add and remove of slice 6 wait for Sasha | partial |
| 6 | Walked live in the browser, phone and desktop | done by an agent on a local dev server at 390×844 and 1440×900, slice 1 in three chain states (0, 2, 5 cards), slice 2 on the Conversation and Console tabs, slice 3 (`/ai` at 390×844 and 1440×900: the in-app route bounced to the static file, one h1, the nine sections in order, no sideways scroll, no console error), slice 5 (the iris at 390×844 and 1280×800, reduced motion too), slice 6 (the mark and My set at 390×844 and 1280×800: toggle 44 px, keyboard Enter, no sideways scroll), and slice 4 (tap on a closed station, Tab order 1 to 5, all five doors 44×44, no overlap on the 390 phone), guest view with a seeded session chain and conversation: no sideways scroll, no console error; screenshots below. **Not done:** a signed-in run with a live model call (spends money; needs Sasha's yes), the user-testing pass with a first-time player, axe in CI beyond the existing `e2e/tests/console.spec.ts` | partial |

Screenshots (slice 1, merged): `screenshots/slice1-phone-{0,2,5}-cards.png` (390×844, 2×) and `screenshots/slice1-desktop-{0,2,5}-cards.png` (1440×900). They are the guest view with a chain seeded in session storage; the model is never called.

## 10. Decisions for Sasha

| # | Decision | Recommendation | Why |
|---|---|---|---|
| D1 | One register for S1 and S4: Moonlight (E5), retiring the Hark prism look on `/ai` | **revised, see D5:** Hark for `/ai`, Moonlight for `/etalon` | five prism pages send people to `/ai`; slice 3 (§6d) |
| D2 | Is the dial the Console's face, or one part of it? | one part now; the crystal stays the face (cult synthesis principle) | the object, not a widget, is the interface |
| D3 | Where does the Console sit on the skill tree (Bar 2)? | the first node of the «AI console» line, next to row 5's card; Sasha names it | the line exists in the tree's outline, its nodes do not |
| D4 | Which text is the `/ai` landing: static «My AI», React «Console», or both? | **taken 2026-12-20 («by your recommendation»): both**, in the order of §6d | §6b: two different texts, both his; the order is Evolver's, Sasha may rewrite it |
| D5 | Which register for `/ai`: Hark or Moonlight? | **taken: Hark** | §6b: five prism pages link to it; the holomaps section is built on Hark tokens |
| D6 | Which source file survives? | **taken: Hark keeps `public/ai/index.html`, `AiPage.tsx` retired (§6d).** Follows D5: Hark keeps `public/ai/index.html` and retires `AiPage.tsx`; Moonlight does the opposite and needs a token bridge for the holomaps | one source, no edit to #713's section either way if Hark |

## 11. Genealogy and what was enriched

Read: roadmap row 9 and «Bar for every row», `docs/templates/{integral-synthesis,interface-etalon,spec-handoff,qa-pass,console-button,console-buttons-four-fields,cult-icon}.md`, `docs/specs/my-ai/console-v1.md`, `docs/specs/default-design/architecture.md`, `docs/02-strategy/research/your-ai-interface/cult-synthesis-v0.md`, `docs/02-strategy/console_ai_holomaps_section_architecture.md` (read-only), `docs/core/synthesis/{module-map-facet-4-console,plata-cx-spirit-2026-12}.md`; code: `src/components/game/console/*`, `src/lib/console/phoenixChain.ts`, `src/pages/AiPage.tsx` (+ CSS), `public/ai/index.html` head only.
Enrichment under the Console skill's rule 4: nothing in the etalons was changed; the one gap found (no etalon for «visual design of one product», only the combo) is named in the header for Sasha to decide whether to make it one.
Humanizer pass: applied to the new player-facing strings (`yourAiConsole.dial.*` and `yourAiInstrument.you`, en/es/ru): short, plain, no stacked phrases.
