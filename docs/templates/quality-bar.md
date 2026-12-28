---
protocol: etalon/v1
id: quality-bar
button: "«Прошло планку или нет»"
version: 0.2.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: calibration
etalon: "Every screen, page, card and flow is judged by one short list of filters that together mean «Jobs would ship it, it is iconic, it feels sacred without religion, anyone can use it, and nothing can be removed»"
calibration: "Each filter is a question with an observable pass test and a named failure; a thing passes only when every filter scores 4 or 5 and the gates (F1 Focus, F2 Simplicity, F3 Usability) score 5"
attunement: "Holy, simple, unmistakable"
input: "One object (a screen, a page, a card, a flow, the whole site) and, when it exists, the reference page"
output: "A scorecard: each filter 1–5 with the one thing to cut or change, a pass / not-yet verdict, and the line to the reference page"
examples: []
feeds: [player-walk, interface-etalon, design-process, infographic, cult-icon, roasting, honest-judge]
shift: "Craft (nearest 115)"
summary: "Quality bar («Прошло планку или нет»): eleven filters every artifact must pass. Sasha's five (Jobs approval, iconic wholeness, sacred without religion, usability, maximal simplicity) plus five Evolver proposals marked as guesses (truth, craft, aliveness, recognition, one language). Each filter: question, pass test, failure, calibrators. Used as lens 8 of player-walk, as §3b of interface-etalon, and as the gate of the reference page."
status: "draft v0.1 (2026-12-28, Evolver, on Sasha 10:38 CST; filters F6–F10 are proposals awaiting Sasha)"
when:
  - task: "Judge whether a screen, page, card or flow is good enough to ship or to become a reference"
    at: "every player walk station, every design step 4 (polish and approval), every infographic before the Book, before any announcement"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
changes: "0.2.0 (2026-12-28 10:50 CST): F11 Navigation without loss added as a gate on Sasha 10:47; naming follows docs/canon/glossary.md (village → space → quests and work tools) · 0.1.0 (2026-12-28): born from the first player walk and Sasha's words 09:24–10:38 CST"
---
# Quality bar: pass or not yet («Прошло планку или нет»)

*Born 2026-12-28 on Sasha's words. 09:24 CST: «Что я точно знаю это то что я хочу продукт который бы одобрил бы Стив Джобс. Пока что он бы разругался.» 10:38 CST: «Но фильтр джобса не единственный. Еще цельная культовость ("iconic" grade). Еще ощущение священности без религиозности и даже "spirituality" в ее мейнстрим понимании. Что еще включим? Юзабилити точно! Максимальную простоту. Обе эти вещи наверное у Стива. Сделаем список и вообще эталон по этому пожалуйста.» And: «У нас мощнейший концепт, но реализация пока сильно не дотягивает.» Evolver draft; the first walk (docs/02-strategy/player-walk/2026-12-28) is its evidence.*

## Meta-description
- **Level / parent:** L2 · Craft · parent: [calibration.md](./calibration.md) (this is the E1 canon of «good» that every calibration run measures against).
- **Used by:** [player-walk.md](./player-walk.md) lens 8, [interface-etalon.md](./interface-etalon.md) §3a–3b, [design-process.md](./design-process.md) step 4, [infographic.md](./infographic.md), [cult-icon.md](./cult-icon.md), [roasting.md](./roasting.md).
- **Why one list:** one filter alone lets the others slip. A simple screen can be soulless; a sacred screen can be unusable; an iconic screen can lie. The bar is the eleven together.

## The eleven filters

Score each 1–5 (1 breaks it, 3 works but forgettable, 5 best in class). **Pass** = every filter 4 or 5, and the gates F1, F2, F3 and F11 at 5. Any lower score names the one thing to cut or change.

### Sasha's five (canon, his words)

**F1 · Jobs would ship it (focus) · gate.**
Question: would he put this on stage as it is, or say «what is all this»?
Pass: everything visible is alive for this person now; nothing locked, empty, «coming soon», «example», or for another audience (investor, developer, sales). You can name what was removed.
Fail: half-built surface shown; two audiences on one screen; features instead of one experience.
Calibrators: the first iPhone keynote; Apple's 1997 cut from 350 products to 10; «Focus means saying no to the hundred other good ideas».
Walk evidence: 4 locked pins, 4 empty spaces, ABOUT and CODE in the game menu.

**F2 · Maximal simplicity · gate.**
Question: does the person need to read, wait, ask or go somewhere else to do the one thing they came for?
Pass: in 3 seconds a stranger says where they are, what this is for, and the one move; at most one primary action; no wait; problem and fix in one place.
Fail: two equal buttons; a wall of text before the action; the fix lives on another screen.
Calibrators: Telegram (instant), Wikipedia (one page per subject), Plata (control sized to the real problem); interface-etalon §3a five primitives.
Walk evidence: the 14,000-character prompt at the reveal; «Two courses, one path. Start with either.»

**F3 · Usability · gate.**
Question: can anyone use it, one-handed at 11 pm, by keyboard, in their language, without help?
Pass: Nielsen's ten at 4+; tap targets 44 px; keyboard reaches the main action in 3 stops with a visible focus; Esc closes and never leaves; reload keeps the place; loading under 1 s or a skeleton; every control does something.
Fail: dead controls, focus lost in hidden duplicates, gates with no way back, 8–21 s blank waits.
Calibrators: Nielsen heuristics; Fitts, Hick, Doherty (scout-playtest-review step 2); Apple HIG.
Walk evidence: CTA at Tab press 32; «My AI» opens nothing; Esc throws you out of a room.

**F4 · Iconic wholeness («культовость», iconic grade).**
Question: could a person draw it from memory, and would any fragment be recognised as ours?
Pass: one hand, one world, one grammar: same shell, art, type, palette, names and voice everywhere; at least one image or gesture so distinctive it becomes a symbol; nothing generic.
Fail: a page that looks like another product; stock or default components; names that drift between screens.
Calibrators: Nintendo (Mario's silhouette), Heroes III town screens, Pokémon types, Apple's apple, the Tube map; cult-icon.md; docs/02-strategy/research/iconic-mechanics.
Walk evidence: Forum, sign-in and shop drawn by another hand; «Quest Board» and «This moon's call» for one place.

**F5 · Sacred without religion.**
Question: does it make a person slow down and feel that something matters here, with no religious symbol and no new-age vocabulary?
Pass: a threshold (you feel you enter), silence and space (room to breathe, nothing shouts), care in every detail, ritual (an act done with attention: naming, opening, keeping), light and proportion, the person treated as sacred. Words are plain and true.
Fail: kitsch (chakras, galaxies, «energy», «vibration», «spiritual journey», «unlock your potential»); church or temple symbols; noise, urgency, sales pressure inside a ritual.
Calibrators: thatgamecompany's Journey; Tadao Ando's Church of the Light (light as the only ornament); the Japanese tea ceremony; the Rothko Chapel; Studio Ghibli's quiet scenes; Monument Valley; a well-made library.
Walk evidence: the waterfall chest and the moon clock pass; the $222 card inside the Live Room and the Café fails.

### Five proposals (Evolver, awaiting Sasha's yes; mark *(guess, Evolver)* until then)

**F6 · Truth.** Nothing promises what is not there: no «Others are here» with nobody, no «Digest» never shown, no level that contradicts a rule elsewhere, no fake social proof. Pass: every claim on the screen is backed by a control or a fact behind it. *(guess, Evolver; walk: 9 contradictions between screens)*

**F7 · Craft where nobody looks.** The back of the cabinet is finished: labels legible on the art, no ghost layers, consistent spacing and type, empty and error states written and drawn as carefully as the main state. Pass: the worst state of the screen is still beautiful. *(guess, Evolver; Jobs' father's fence)*

**F8 · Aliveness (game feel).** An action has a visible consequence; there is a reason to come back tomorrow; others are present without clutter. Pass: after the first action something changes that the person can see and name. *(guess, Evolver; scout-playtest-review step 4)*

**F9 · Recognition.** The person sees themselves: the screen speaks about them, in their words, from what they gave. Pass: a returning player meets their own name, talent and next step, never a first-run menu. *(guess, Evolver; the core of «The Game of Being Me»)*

**F11 · Navigation without loss** (Sasha's canon, 2026-12-28 10:47 CST: «Навигация - важнейшая часть культовости!!!!!! Навигация должна быть супер понятной всегда! Потерянности быть не должно.»). Pass: the person always knows where they are (village → space → quest or work tool, named by the canon glossary) and has all four ways on: wander by tapping, see their one suggested next quest, see what exists through the menu, see what exists through the six faces panel (six aspects as six spaces, Sasha 10:54 CST), open the village map from any screen (fifth way, Sasha 10:49 CST). Fail: a wrong or drifting name, a shell naming another space, a back link to the wrong level, a dead end. Gate-level weight: score must be 5. Walk evidence: Town Hall shows «THIS MOON'S CALL»; the UI drawer is called «ROOMS».

**F10 · One language.** Every word in the reader's language and in our linguistic canon (linguistic-etalon.md); no internal term, spec number, engineer's prompt or broken sentence. Pass: zero untranslated or internal strings. *(guess, Evolver; walk: RU/ES title screen in English, «DUAL-ACTOR DISCIPLINE»)*

## Wizard (Q1–Q5, five minutes per object)
1. **Name the object and its one job** (one sentence; if you cannot, F2 already fails).
2. **Look as a stranger first** (phone 390, then desktop), then as a returning player.
3. **Score F1–F11**, each with one quoted observation. No observation, no score.
4. **Verdict:** pass, or not yet with the shortest list of cuts and changes (cuts first: F1 is solved by removing).
5. **Reference line:** when a reference page exists, one line «vs reference: what differs». Log the run in the Library.

## Scorecard (copy)
| Filter | Score 1–5 | Observation (quote) | Cut or change |
|---|---|---|---|
| F1 Jobs (gate) | | | |
| F2 Simplicity (gate) | | | |
| F3 Usability (gate) | | | |
| F4 Iconic | | | |
| F5 Sacred | | | |
| F6 Truth *(proposal)* | | | |
| F7 Craft *(proposal)* | | | |
| F8 Aliveness *(proposal)* | | | |
| F9 Recognition *(proposal)* | | | |
| F10 One language *(proposal)* | | | |
| F11 Navigation (gate) | | | |
| **Verdict** | pass / not yet | | |

## Anti-patterns
- Raising the score because the concept is strong. The bar judges what a person meets, not what we mean.
- Fixing F1 by adding explanations. Focus is solved by removing.
- Reading «sacred» as decoration (gold, glow, symbols). It comes from space, care, threshold and truth.
- Inventing a stricter metric than the bar; scoring without a quoted observation.

## Open for Sasha
1. Keep F6–F10, or which of them?
2. Is F5 judged by him only (taste), or can Evolver score it with the calibrators?
3. Which page becomes the reference once his menu, hero's path and site structure are written.

## Library of results
| Date | Run | Shift check | Template change |
|---|---|---|---|
| 2026-12-28 | First player walk, retro-scored by root cause (docs/02-strategy/player-walk/2026-12-28) | unknown | born |

Template: calibration v1 + interface-etalon §3a · Version: v0.1 · Shift check: unknown
Template change: new etalon quality-bar v0.1; player-walk lens 8 and interface-etalon §3b now point here.
