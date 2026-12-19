# Biologic Clock: the approved concept (the clock manual)

**This is the one document that says what the clock is.** Every line here is approved by Sasha (date in brackets) or is marked otherwise. Code, tests, mockups and issues follow this file; when they disagree, this file wins and the code is the bug. The decision log, the mockups and every earlier version live in [biologic_clock_rings_spec.md](../biologic_clock_rings_spec.md) (history, not law).
Owner: this project (Hark, «Упрощение биологических часов»). Changed only after Sasha's yes to the exact change, in the same PR as the code. Version 1.1, 2026-12-07 (from the spec up to commit 16d75d2 and the live check of main `c83d363`; v1.1 = calibration step 1 and the sameness mechanism, #668, Sasha's yes 2026-12-07 12:44 MST).

Line IDs (`K-…`) are stable. Each one has a test that names it (see §10). Status words: **live** (built and checked), **approved, to build**, **agreed concept, look not approved**, **open** (Sasha decides).

---

## 1. What the clock is
- K-WHY-1 A personal biological clock: in 5 seconds the player feels where they are in their cycles, not in time («время — это на самом деле циклы») [2026-11-21, 11-22]. live
- K-WHY-2 It shows cycles and their energy only: never progress, scores, streaks, tasks or «do now» [11-21, 11-22]. live
- K-WHY-3 No clock time, no digits on the dial [11-22, 11-28]. live
- K-WHY-4 5-second test without a legend before any look change ships [11-22]. rule
- K-WHY-5 Ancient-futurist instrument: clay, inlaid light, electrum metal, made like a watchmaker's piece; precision from Japanese craft, warmth from the potter's wheel [11-26, 12-05].

## 2. One clock, three places (sameness law)
- K-ONE-1 One component `BiologicClock`, one engine, one drawing. The village watch (`/village`), the clock stage (`/equilibrium`) and the character sheet (`/game/me/overview`) render the same SVG in the same 200-unit geometry [11-22, 11-26]. live (checked 12-07: the SVG is identical between /village and /equilibrium at a fixed time except the lines in K-ONE-2)
- K-ONE-2 The only allowed differences between places (everything else is a bug):
  a) dial size in CSS px (village 200 px desktop and phone; stage = fits its box, K-STG-2; profile up to 320 px) [11-22];
  b) centre words never below 12 px, so on a dial under 240 px they are drawn at 12 px instead of 5% of the dial, and a long name is squeezed sideways to fit inside the Week ring [11-28];
  c) Year and Day labels hidden under a 240 px dial [11-28];
  d) the crown hit area is a fixed 44×64 px whatever the dial size [11-28];
  e) what is around the clock: the village map and sky moon (which steps aside while the Year and Day rings are open, so the open Year ring never touches it); the stage background (K-STG-3); the profile header;
  f) the remembered view key per place (K-CTL-3).
- K-ONE-3 A new difference needs a line in K-ONE-2 first (Sasha's yes). A prop or CSS rule that changes the clock's look for one place only is not allowed.

## 3. Time logic (engine)
- K-ENG-1 One engine: `src/lib/equilibrium-cycles` (`getAllCyclesV2(now, birthday)`); the moon from one call `getLunarState(now)` on every surface; no second calculation [11-21, 12-04]. live
- K-ENG-2 Local time of the player's device; the clock recomputes once a minute and on wake; nothing else polls [11-26]. live
- K-ENG-3 Moon: 8 phases. Display order on the ring starts at **Fading Half at 12 o'clock**, clockwise, as in the Equilibrium instrument (Fading Half · Fading Crescent · New Moon · Growing Crescent · Growing Half · Almost Full · Full Moon · Past Full). Engine order unchanged [12-04]. live, test pins it
- K-ENG-4 Week: 7 days, Monday at 12 o'clock, clockwise [11-21]. live
- K-ENG-5 Year: from the player's birthday (birthday at 12 o'clock) to the next birthday; four seasons Seeding, Sprouting, Fruiting, Harvest; no birthday = guest Year (K-YR-5) [11-22, 12-05]. live
- K-ENG-6 Day: four equal parts from midnight: night 0–6, morning 6–12, day 12–18, evening 18–24 [11-28]. live
- K-ENG-7 Names the player reads: neutral moon names New Moon, Growing Crescent, Growing Half, Almost Full, Full Moon, Past Full, Fading Half, Fading Crescent (ru/es in the spec, Rings v7 item 7); no «Gibbous», «Waxing», «Waning», «Quarter» [11-26]. live
- K-ENG-8 Energy words. Moon: clearing, resourcing, clarifying, prepping, harvesting, celebrating, intending, planning. Week: envisioning, action, clarity & comms, expansion, fun & beauty, structure, renewal [11-28]. ru/es per locale tables. live
- K-ENG-9 Phase verbs: beside each one-word moon energy, one soft imperative verb (notice · note · release · receive · see · equip · reap · thank). Sub-module, single source: [phase_verbs.md](phase_verbs.md) (Clock · Phase Verbs v1.0) [12-07]. approved, to build
- K-ENG-10 Moon phases v2.0: 16 half-phases (each phase in two halves of ~1.85 days) and short phase descriptions; newest version, older ones kept. Single source: [phases_v2.md](phases_v2.md) [12-12]. draft, waits for Sasha's yes on Hark-proposed lines
- K-ENG-11 Plant map: plants for each weekday energy and moon half-phase, for the «plant of the moment». Single source: [plant_map.md](plant_map.md) (Clock · Plant Map v1.0) [12-12]. draft, not built

## 4. Geometry (200-unit viewBox, centre 100,100)
- K-GEO-1 Moon ring r 84, Week ring r 56; ring width = 15 × r/84 (Moon 15, Week 10) [11-26]. live
- K-GEO-2 Segments: Moon 8, Week 7; gap 0.004 turn at each end; butt caps; each segment end hand-cut by a stable ±0.1° [11-26]. live
- K-GEO-3 Inlay channel (groove) = ring width + 1.6; inlay band = 80% of ring width; urushi hairline = band + 1.6; core = 30% of band; bevel glint 0.7 on the outer edge, shade 0.9 on the inner edge [11-26]. live
- K-GEO-4 Active moon r 11, its centre 1.5 inside the Moon ring radius, at least 4 inside the rim; today's planet r 11; small moons r 6; small planets r 5.5; Saturn drawn about 1.7× its disc because of its rings [11-22, 11-26, 11-28]. live
- K-GEO-5 Word ring ЭКВИЛИБРИУМ: centre radius 68.8, letter height 8.2, tracking 0.30, starts 3.2 clockwise of 12 o'clock; hand-carved v5 letters; moon and planet orbs draw above the letters; the word stays readable where a lit segment crosses it [11-26, 11-28, 12-06]. live
- K-GEO-6 Centre: Sasha's solar emblem 26/200 at the exact centre; four lowercase lines centred at −15.5%, −10%, +10%, +15.5% of the dial; font 5% of the dial (K-ONE-2b) [11-27, 11-28]. live
- K-GEO-7 Year and Day rings outside the dial (when shown): Day r 108, Year r 121, stroke 3, four sections each with the dial's gap, a now dot; the viewBox grows by 38 on each side so Moon and Week keep their size [11-28]. live
- K-GEO-8 Crown at 3 o'clock, centred on y = 100, fully outside the rim, never over the dial; three lights on the rim beside it at y = 100 − 6.4, 100, 100 + 6.4 [11-28]. live
- K-GEO-9 The disc outline is a perfect circle; nothing else sticks out [11-28]. live

## 5. Rings: what is lit (grammar)
- K-GRM-1 **One grammar on every ring** [11-22, 11-26]. **Currently broken** (12-07): the Moon lights what has passed, the Week lights what is ahead. Open: O-1.
- K-GRM-2 Lit = the inlay (stone band with the Light-flow gradient toward the neighbouring segment colours); unlit = empty channel with a silver wire (12% of ring width, min 1.1) [11-26]. live. Premium concept removes the wire (K-PRM-5).
- K-GRM-3 Moon segment brightness = how lit that phase is: mix #343640 → #fff1d6 by illumination New 0.03, Growing Crescent 0.25, Growing Half 0.5, Almost Full 0.8, Full 1.0, Past Full 0.8, Fading Half 0.5, Fading Crescent 0.25 [11-26]. live
- K-GRM-4 Week colours = chakra colours: Monday indigo #5b4fc4, Tuesday red #c9483c, Wednesday blue #3f84d0, Thursday violet #9a62d6, Friday orange #e48a3c, Saturday yellow #e8c447, Sunday green #4fb06e; planets as photos (NASA/ESA public domain) [11-21, 11-22]. live
- K-GRM-5 The current moon is the real moon picture with its real illumination and side [12-04]. live

## 6. Year and Day
- K-YR-1 Year = fuel gauge: lit = what is left of this solar year, from today clockwise to the next birthday; the lived part dark [12-05]. live
- K-YR-2 Year colour by position on the ring, smooth gradient, never steps: 0 #fff07a · 0.25 #ffd23c · 0.5 #ffb53a · 0.75 #ff9a2a · 0.875 #f57a1c · 1 #e8661a (glow stops in the spec) [12-05]. live
- K-YR-3 Birthday glow: on the birthday halo 2× radius, opacity +60%; the next 2 days 1.5×, +30%; from day 3 normal [12-05]. live
- K-YR-4 Day ring: warm amber rgb 245,160,70 → 214,120,60; lived 62%, ahead glows; four parts [11-29]. live
- K-YR-5 Guest (no birthday): Year = four neutral silver sections, no colour, no glow, no dot, no label [11-28]. live
- K-YR-6 Labels: «year» + season, «day» + part of day, Philosopher, ≥ 12 px, ≥ 4.5:1, in the free corner nearest the ring's own dot, clear of every track and the Year glow; when no corner is free the label is hidden; when the part of day is «day», one bold word [11-28, 11-29, 12-07]. live

## 7. Material and finish
- K-MAT-1 Three clays: **Moonlit** (default, dark slate, light ink), **Wheel** (beige, faint throwing lines, thrown lip), **Dry** (beige, chalky, rare hairline cracks, sparkle) [11-26]. **Live tiles have lost the wheel lines, lip and cracks** (F-1); the decision is O-2.
- K-MAT-2 Clay is texture, geometry is vector: seamless tile ≥ 1024 px drawn 1:1 and repeated, never stretched; no whole-disc image behind the dial; grooves, gaps, rim and seams in SVG [11-28, 12-04 lesson]. live
- K-MAT-3 Moonlight drives the clay: brightness 0.55 + 0.45 × illumination on Moonlit (beige clays never dimmed, for contrast); glints opacity 0.15 + 0.85 × illumination; sheen on the moon's side [11-26, 11-28]. live
- K-MAT-4 Guilloché rose on the centre plate, clearly seen at 200 px and on the stage, under the words; words fully readable [12-05, 12-06]. live, look off (F-4)
- K-MAT-5 Moonlight seam: one thin moon-blue line (#b8cdff core, #5a78aa glow) **just inside the outer electrum rim** (rim r 98.6–100, seam core at r 97.4, glow weighted inward), flowing into the crown seam; never touches or tints the Year ring [12-05, 12-06, 12-07]. live
- K-MAT-6 Crown: knurled cylinder with a smooth electrum middle band, engraved edges and sun-ray marks, moonlight seam along the band, a small moonstone cabochon; the three lights beside it are the three clays (lit one = current, breathes 8 s 0.85–1) [11-28, 12-05]. live
- K-MAT-7 Centre words: Philosopher Regular (names) + Bold (energy), lowercase; moon lines pearl rgb 239,233,220; day lines in the day's planet tint lifted to ≥ 4.5:1 [11-28]. live
- K-MAT-8 No sapphire glint, no rim outline on light clays [12-05, 12-06]. live

## 8. Controls
- K-CTL-1 Tap or Enter/Space on the dial: dial ↔ dial + Year and Day (two views; no text panel) [12-04]. live
- K-CTL-2 Crown: tap, Enter/Space or vertical drag = next clay (Moonlit → Wheel → Dry → Moonlit); light travels 350 ms; vibrate 8 ms; hit area 44×64 px fully on screen; aria-label «Clock finish: {name}. Tap for next» in the player's language (en, ru, es); where the screen edge leaves less than 44 px beside the dial, the hit area grows inward over the rim [11-26, 11-28, 12-07]. live
- K-CTL-3 Remembered: clay (`bioclock-finish`) and stage background (`bioclock-stage-bg`) everywhere; the view resets to the dial on load [12-04, by code]. live
- K-CTL-4 Door «Open Equilibrium →» under the dial, ≥ 44 px, focusable, → `/build/equilibrium`, on all three places [12-04]. live
- K-CTL-5 Reduced motion: no light travel, no breathing, instant switches [11-26]. live

## 9. Stage `/equilibrium`
- K-STG-1 Only the clock in full-moon light: shell collapsed, logo hidden, no second pane, no video [11-26, 11-29, 12-07]; on a phone the top bar names the stage «Equilibrium», and there is no chat launcher. live
- K-STG-2 Dial fits its box (menu open or folded), centred, room left for the crown and the door [11-29]. live
- K-STG-3 Tap outside the dial: background A moonlit night → B full-moon light (default) → C pearl → A; 400 ms cross-fade; dial and crown taps never change it [11-26]. live
- K-STG-4 Full-screen button (fades after 3 s, back on touch), screen wake lock, 2 px drift every 10 min, «Add to Home Screen» tip [11-26]. live

## 10. Rendering, access, language
- K-RND-1 Everything equally crisp from 200 px to 1400 px: bitmaps (planets, moon, emblem, wordmark) never upscaled, served at the displayed size × device pixel ratio; wordmark as vector paths preferred [11-28]. Done as `w`-descriptor srcsets with `sizes` equal to the drawn width: emblem 256 / 512 / 1024 px; wordmark 1000 / 2048 / 4200 px per clay (4200 = 1400 CSS px at 3x) [12-07]. live
- K-RND-2 No WebGL, no canvas, no runtime filters per frame; works offline after load [11-26]. live
- K-A11Y-1 The dial's name says the phase, energy, day and energy; every control ≥ 44 px; every player-facing string in en, ru, es [11-24, 12-07]. live

## 11. Agreed concept, look not yet approved (premium) [12-05 09:03 «с этим продолжаю быть согласен»]
- K-PRM-1 Three cycles always visible: Moon, Week, Year. K-PRM-2 No Day ring. K-PRM-3 No clicks between views. K-PRM-4 Moon and Week light what has passed (moonlight; neon metal in each day's planet colour). K-PRM-5 Light only inside the inlay channel, no thin lines in channels. K-PRM-6 Year lights what remains in solar colours from 12 o'clock on the birthday (built, K-YR-1). K-PRM-7 All metal and lettering in electrum, one tonality. K-PRM-8 Clays stay, restored only from real texture, never redrawn. K-PRM-9 Whole dial vector. K-PRM-10 Guilloché centre optional, later maybe three patterns.
Ships as one change after a sketch and Sasha's yes on the look.

## 12. Open decisions (Sasha)
- O-1 One grammar: Week lights the past like the Moon (premium direction), or the Moon goes back to lighting what is ahead?
- O-2 Clay face: bring back the wheel lines, lip and dry cracks (vector lines + texture from the #578 tiles), or keep today's smooth clays?
- O-3 Moon Focus line, time to the next phase, previous and next: gone with the text panel; bring back one line under the door, or leave them to `/build/equilibrium`?
- O-4 Does the door fade with the full-screen button on the stage?
- O-5 Year amber vs Day amber near the end of the year; crown gem gold or pearl; Day ring at all (premium says no).

## 13. Deviations (F-2, F-3, F-5, F-7 – F-10, F-12 – F-14 fixed in #668; the rest are open; from the roast 2026-12-07, main `c83d363`, guest, fixed time 2026-12-07 11:00 Mazatlán)
| ID | Breaks | What is live | Fix |
|---|---|---|---|
| F-1 | K-MAT-1 | Clay tiles near-flat (grey stddev 2.7 / 3.7 / 4.3); Wheel and Dry almost the same; lost in #614 (2026-11-29) | O-2 |
| F-2 | K-RND-1 | Emblem: 128 px source drawn at 93 CSS px on the 1280 stage (186 device px) = upscaled 1.45×; srcset uses 2x/3x density for a picture whose size changes with the dial; `emblem-2x` 128 px and `emblem-3x` 384 px are not a 2:3 pair | fixed in #668 (`sizes`-based srcset, w descriptors, 256 / 512 / 1024 px sources from the 1254 px original) |
| F-3 | K-RND-1, K-GEO-5 | Wordmark 1000 px drawn at 716 CSS px (1432 device px) on the 1280 stage, softer than the words | fixed in #668 (w-srcset, sources 1000 / 2048 / 4200 px per clay from `wordmark.py`) |
| F-4 | K-MAT-4 | Guilloché = 96 identical ellipses (rx 49.5, ry 27, every 3.75°) at 0.45: reads as a coarse net / moiré on the stage; four dark rounded plates (rgb 51,51,51) behind the word lines, sized by the text, so they differ between places | Finer rose at constant on-screen pitch; soft vignette under the words instead of plates; compare with sketch v12 |
| F-5 | K-MAT-5 | Seam at r 98.8 with glow out to r 99.9 = the outermost edge of the disc; there is no electrum rim outside it | fixed in #668 |
| F-6 | K-GRM-1 | Moon lights the past, Week the future | O-1 |
| F-7 | K-CTL-2 | /village: crown hit 44 px wide but only 20 px inside the viewport (watch 20 px from the edge) | fixed in #668 (grows inward only as far as the screen edge requires) |
| F-8 | K-CTL-2, K-A11Y-1 | Keys `village.clock.finish`, `village.clock.finishName.*` exist in no locale; es and ru read English | fixed in #668 |
| F-9 | K-STG-1 | Phone `/equilibrium`: shell top bar with logo, menu and the section name VILLAGE / ДЕРЕВНЯ | fixed in #668 (the bar says «Equilibrium») |
| F-10 | K-STG-1 | «Chat with us» launcher on the stage | fixed in #668 (hidden on this route only) |
| F-11 | K-ONE-2b | Village words drawn at 12/200 (floor) vs 10/200 on the stage, and «Fading Crescent» squeezed by textLength: the same clock reads 20% larger in the middle on the village | Allowed by K-ONE-2b; to look at with the premium sketch (smaller words or a 240 px village dial) |
| F-12 | K-YR-6 | Stage 390, view 3: «day / morning» far below-right of its dot, touching the Year track | fixed in #668 |
| F-13 | #614 rule (nothing covered) | Village 390, view 3: Year ring touches the sky moon | fixed in #668 |
| F-14 | spec text | The old spec's «Done when», «Default view», «Finishes + side button», «Where it lives» still describe three views, a text panel and a side button | fixed in #668 (the four sections are marked «history») |

## 14. How the clock stays the same everywhere and follows this manual (approved 2026-12-07 12:44 MST, built in #668)
1. **Parity test** (`e2e/tests/clock-parity.spec.ts`; built): fixed time, `/village` and `/equilibrium` at 390 and 1280, views 1 and 3; serialise the clock SVG in viewBox units, normalise React ids, compare. Any difference outside K-ONE-2 fails CI. (Prototype run 2026-12-07: 22 differing lines at 1280, all K-ONE-2b/c/d.)
2. **Manual check** (`scripts/clock-manual-check.mjs`; built, runs before every build and with `npm test`): every `K-…` ID in this file must be named by at least one test; every clock test names an ID that exists here. A missing or unknown ID fails CI.
3. **Single config** (built): all numbers in §4–§7 live in one module (`src/lib/clock/manual.ts`) that both this file and the tests point to; `BiologicClock` takes no look props: `size` and `place` (plus layout and callback props: `className`, `placement`, `tickMs`, `onViewChange`).
4. **Change rule** (built: CLAUDE.md «Clock» and `.github/pull_request_template.md`): a clock PR names the `K-…` IDs it touches; a change of look edits this manual in the same PR and carries label `hold` until Sasha says yes on screenshots of both places.
