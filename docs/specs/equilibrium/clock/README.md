# Biologic Clock: the approved concept (the clock manual)

**This is the one document that says what the clock is.** Every line here is approved by Sasha (date in brackets) or is marked otherwise. Code, tests, mockups and issues follow this file; when they disagree, this file wins and the code is the bug. The decision log, the mockups and every earlier version live in [biologic_clock_rings_spec.md](../biologic_clock_rings_spec.md) (history, not law).
Owner: this project (Hark, «Упрощение биологических часов»). Changed only after Sasha's yes to the exact change, in the same PR as the code. Version 2.0, 2026-12-19: **§0 Final etalon (LOCKED) added from Sasha's brief and picture; §0 wins over every line below.** Version 1.0, 2026-12-07 (from the spec up to commit 16d75d2 and the live check of main `c83d363`).

Line IDs (`K-…`) are stable. Each one has a test that names it (see §10). Status words: **live** (built and checked), **approved, to build**, **agreed concept, look not approved**, **open** (Sasha decides).

---

## 0. Final etalon v2.0 (2026-12-19, LOCKED)

**This section wins over every other line of this manual, the old spec, earlier mockups, the code and any agent's memory.** Source: [Sasha's brief, verbatim](sasha-2026-12-19.md) (2026-12-19 17:31 and 17:47 CST) and his picture [etalon/etalon-2026-12-19.jpg](etalon/etalon-2026-12-19.jpg) (dial crop [etalon-2026-12-19-dial.png](etalon/etalon-2026-12-19-dial.png)). He is away until 2027-01-05 and gives no more input: nothing here is reopened, no fork goes to him, no element is «improved» beyond what is written. When something is unclear, the picture decides; when the picture cannot decide, the etalon commit (0.1) decides.

**Why this section exists** (Sasha, 17:31): «ты часто зачемто приносишь старые решения от которых мы уже вроде подвинулись дальше … ты их откатываешь к предыдущим и получается такая бесконечная гонка». Rule from now on: a **LOCKED** item is never changed, reverted, «tidied» or re-designed by any agent. A PR that touches a LOCKED item's look fails the judge unless that PR brings it closer to the picture.

### 0.1 The etalon commit (find it first)

The picture shows Saturday, moon «fading crescent / planning», week word «saturday / structure». That is **Saturday 2026-12-05, evening, America/Mazatlan** (moon age ≈ 26.1 days). Main at that hour was **`64e31f0`** (#656/#657, merged 2026-12-05 09:06 MST); the next clock commit `f6c463e` landed 19:55 MST, `c83d363` on 12-06.
1. Render `64e31f0`, `f6c463e`, `c83d363` and current main with Playwright, clock frozen at `2026-12-05T17:27:00-07:00`, guest, Moonlit clay, on `/equilibrium` (390×844 and 1280×800) and `/village` (1280×800).
2. Compare each dial crop with `etalon-2026-12-19-dial.png` (scale to the same diameter; SSIM per element: face, Moon ring, Week ring, Year ring, centre words, emblem, wordmark, crown + dots). The closest commit is **the etalon commit**; write its SHA and scores into `etalon/README.md`.
**Result (2026-12-20, row 19 step 1): `64e31f0` is the closest commit (whole-disc SSIM 0.386 against 0.329 for `f6c463e`, `c83d363` and main), but none of them is the picture: it is the premium sketch v12 and no commit drew it (Week lights the future, coarse net and plates in the centre, no Year track in the default view). Per-element picks and the method are in [etalon/README.md](etalon/README.md).**
3. Where main differs from the etalon commit in a LOCKED element, take the etalon commit's code for that element. Never take anything back from before the etalon commit.

### 0.2 Places (one clock, one component, one config)

Every place renders the same `BiologicClock` from `src/lib/clock/manual.ts` (mechanism of §14 / PR #669): **(a)** the Village map `/village`; **(b)** the stage `/equilibrium` (iPad and any big screen); **(c)** the Equilibrium product `/build/equilibrium`; **(d)** every other mount found by `grep -rn "BiologicClock\|ProfileClock\|MoonDial" src` (e.g. `/game/me/overview`). Allowed differences are only K-ONE-2 plus L-2 (background) and L-17 (open icon not on the stage). The parity test covers all mounts.

### 0.3 LOCKED list (each item is checked on its own; done = matches the picture)

| ID | Element | LOCKED look and behaviour | Check (judge) |
|---|---|---|---|
| L-1 | **Three finishes (clays) of the face** | Three themes of the dial: Moonlit (default, as in the picture), Wheel, Dry. The three restored disc clays are kept; no new clay is invented. | Crown cycles 3 → each finish renders; Moonlit matches picture SSIM ≥ 0.9 on the face |
| L-2 | **Three backgrounds around the dial** | Three background pictures around the dial, one per theme, on the stage and the product only. **Never on the Village**: its map is the background. | Stage + product show 3 backgrounds; Village shows none |
| L-3 | **Face texture, high resolution** | The clay grain is visible, never blurred or smeared: drawn from the originals at ≥ 1 source pixel per device pixel at every size and DPR 1–3 (w-srcset + sizes, F-2/F-3 method). Sasha: «вроде как текущая версия с этим уже все нормально» → verify, change only if it fails. | At 1280 stage DPR 2 and 390 DPR 3: source px ≥ drawn device px; grain stddev not below the etalon commit |
| L-4 | **Crown** | Exactly the crown of the picture: right side at 3 o'clock, knurled, same size and metal. Press = next finish. | Pixel crop vs picture; press changes the finish |
| L-5 | **Three indicator dots by the crown** | Three small round dots just left of the crown, in one vertical column, **centred on the crown's axis**; the active finish lit amber-gold, the others hollow rings, as in the picture. They never move up, down, left or right between finishes, places, sizes or themes. | Dot centres identical (±0.5 unit of the 200 viewBox) across 3 finishes × all places; colours as in the picture |
| L-6 | **Crown hit area** | Easy to press but not oversized: at least 44×44 CSS px, at most 56×64, covering the crown and its dots, fully inside the viewport, taking no taps from the dial. | Measured hit rect in range at 390 and 1280 on every place |
| L-7 | **Centre words: text only** | The two word pairs («fading crescent / planning», «saturday / structure») sit **straight on the face**, with **no plate, gel, frosted or glass layer** under them. Remove the four dark plates (rgb 51,51,51) added in `c83d363` and any blur/backdrop behind words. Font, size ratio, weight, cream-gold colour and spacing exactly as in the picture. | No `rect`/backdrop under words in the DOM; crop vs picture |
| L-8 | **Nothing between the two word groups but the emblem** | No bar, strip, line or indicator in the middle of the face between the Moon words and the Week words («нету полоски посередине … нужно её убрать»). Only the eight-ray emblem in the centre, as in the picture. | DOM has no divider element in the centre; crop vs picture |
| L-9 | **Guilloché centre and emblem** | The centre stays as it is in the picture: fine guilloché rose under the words, the gold eight-ray emblem in the middle. | Crop vs picture |
| L-10 | **Wordmark ЭКВИЛИБРИУМ** | Carved dark wordmark on the Moon ring, top right, the colour and placement of the picture, no plate. | Crop vs picture |
| L-11 | **Three cycles only** | Outer: **solar Year** from the player's birthday; middle: **Moon** (8 inlays); inner: **Week** (7 inlays). **No Day ring.** All share one zero at 12 o'clock and run clockwise. | DOM has exactly these 3 rings |
| L-12 | **What is lit = what has passed** (decree) | In **all three cycles, Year, Moon and Week**, lit inlays are exactly the parts **already lived since the cycle started**: whole past inlays lit, the current inlay lit for the fraction already lived, filling in the cycle's direction, future inlays dark. Week starts **Monday 00:00** in the player's own time zone (Wednesday noon = Mon + Tue full, Wed half). Moon starts at **Intending** (Fading Half, the phase after Celebrating) at 12 o'clock. **Year** starts at the player's birthday at 12 o'clock: the lit arc is the part of the year lived since the last birthday, never the part left (Sasha, 2026-12-19 17:50 CST: «пусть солннчный год тоже показывает подсвеченным ПРОЙДЕННОЕ, не сколько осталось»). This closes O-1 and F-6: the Week no longer lights the future. | Unit tests at fixed times: Wed 12:00 local, Sun 23:59, Mon 00:01; moon at the start of Intending, mid Planning, end of Celebrating |
| L-13 | **Moon light of the lived part: a bit brighter** | As the picture, but the lived Moon inlays are filled with moonlight **about 25% brighter** (mean luminance of the lit inlay +20–30% vs the etalon commit), still below the current moon's highlight, words and moons still readable. The only look change vs the picture besides L-7/L-8/L-14. | Luminance measured vs etalon commit in range |
| L-14 | **Week colours** | Exactly the gamut and brightness of the picture: Mon indigo-violet, Tue red, Wed blue, Thu violet, Fri orange, Sat yellow, Sun (heart) as in the etalon commit; colourful but not loud; planet orbs as in the picture; current day glows as in the picture. | Mean colour per inlay within ΔE ≤ 3 of the picture |
| L-15 | **Year ring, pixel for pixel** | The outer solar Year track exactly as in the picture: thin track on the rim, birthday dot at 12, its colours and spark at «now», exactly as drawn there, **with one change: the glowing arc shows the part LIVED since the birthday, from 12 clockwise to «now», not what is left** (Sasha, 2026-12-19 17:50 CST: «пусть солннчный год тоже показывает подсвеченным ПРОЙДЕННОЕ, не сколько осталось»; this overrides the «fuel gauge / burn-down» of `f6c463e`). Everything else of the Year: take the etalon commit's code. | Crop vs picture SSIM ≥ 0.9 except the arc's extent; birthday 1985-01-04: on 2026-12-19 the lit arc covers ≈ 95% from 12 clockwise, on 2027-01-05 ≈ 0% |
| L-16 | **Moon ring drawing** | Eight segments with the small real moons as in the picture; the current moon larger as in the picture; Fading Half at 12 (pinned order). | Crop vs picture; pinned-order test |
| L-17 | **Open the full page: one quiet icon** | Replace the big «Open Equilibrium» pill/button with **one small symbol**: noticeable, not loud, inviting. Evolver's choice (no fork): a small electrum circle (visual 28 px, hit 44 px) with a thin «open in full» glyph (arrow out of a corner), set just outside the rim at about 5 o'clock, hover/focus glow in the crown's amber, label and aria «Open Equilibrium» (en/ru/es). On the stage itself it is not shown (it already is the full page). | Pill gone; icon present on Village, product, other mounts; 44 px hit; opens `/equilibrium` |
| L-18 | **All other elements present** | Nothing of the picture may disappear: face, rings, moons, planets, wordmark, emblem, guilloché, crown, dots, rim, door/icon. | Element checklist in the judge verdict, one line per element |

### 0.4 Superseded by §0 (do not bring back)

- F-4 «soft vignette under the words instead of plates» → **no vignette, no plate** (L-7).
- O-1 ring grammar, F-6 → closed by L-12 (all three light the past).
- Year «fuel gauge» showing what is left (`f6c463e`) → the Year lights what is lived (L-12, L-15).
- O-4 door → closed by L-17 (quiet icon; no pill).
- Any centre divider, text panel, Day ring, three-view toggle or second Moon readout → removed (L-8, L-11).
- §11 «premium» concept and O-2/O-3/O-5 stay open and are **not** built in this work.

### 0.5 How the work is done (Autopilot)

1. Find the etalon commit (0.1). 2. Review PR #669 (step 1 fixes + parity mechanism) against §0: keep what agrees (rim, crown reach, labels, phone header, chat launcher, srcset, parity test, manual check, single config), drop what disagrees, rebase, merge. 3. One @claude issue per group: (A) words: L-7, L-8, L-9, L-10; (B) cycles: L-11, L-12, L-13, L-14, L-15, L-16; (C) crown: L-4, L-5, L-6, L-1; (D) backgrounds + texture: L-2, L-3; (E) open icon + places: L-17, 0.2. One surface per agent at a time. 4. Each PR shows, for every place, screenshots at 390 and 1280 at the frozen etalon time next to the picture, plus at «now». 5. A separate judge agent fills the §0.3 table with PASS/FAIL per L-item (all 18) and the element checklist (L-18); any FAIL returns the row. 6. When all PASS: this section's status becomes «built», the roadmap row «done», and the §13 rows it fixes «fixed». Sasha checks on 2027-01-05.
8. **Judge-FAIL fix (2026-12-20 14:40 MST, issue #778):** [judge-fix-2026-12-20.md](judge-fix-2026-12-20.md): the six items of the verdict, what changed per L-item, and how a signed-out judge reaches all four places (`/village`, `/equilibrium`, `/preview/equilibrium-v2`, `/preview/clock-profile`, each with `?clockBirthday=1985-01-04`).
9. **Judge FAIL #4 (2026-12-26 22:10 MST, issue #778):** [judge-fix-4-2026-12-27.md](judge-fix-4-2026-12-27.md): the Year is a visible band and a signed-out clock lights the calendar year lived; the Week is Monday-first (pinned, not reproduced); the crown hit box never under 44×44; the Year tooltip shows by the pointer.
10. **Judge FAIL #7 (2026-12-27 05:15 MST, issue #778):** [judge-fix-7-2026-12-27.md](judge-fix-7-2026-12-27.md): the Village dial moves 12 px further from the right edge so a 44 px tap box round the crown head is wholly on screen; the band «dark for its last 45°» is the Moon ring, not the Year; the amber count over the whole dial needs Sasha's decision (L-5, L-14, L-15 lock it).
11. **Judge FAIL #8 (2026-12-27 08:20 MST, issue #778):** [judge-fix-8-2026-12-27.md](judge-fix-8-2026-12-27.md): the crown's tap box is centred on the drawn knob (a probe at ±22 px lands on it, 11 of 11 real taps step the finish at the Village and the stage, 390 and 1280); the RU day lines on the 200 px Village dial now clear the weekday labels (squeezed to the gap, font still ≥ 12 px). Left for a decision: the long Wednesday and Friday words and the top moon-name line sit close to the labels on the small dial.
7. **Browser pass of all 18 L-items (2026-12-20, issue #778):** [browser-pass-2026-12-20.md](browser-pass-2026-12-20.md) (every place at 390 and 1280, before/after; two defects found and fixed: the Moonlit plate under the words, the 0 × 0 profile dial). Judge verdicts still pending.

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
  d) the crown hit rect is 44 to 56 px wide and 64 px tall in CSS px, whatever the dial size (L-6, built in Clock C) [11-28];
  e) what is around the clock: the village map and sky moon; the stage background (K-STG-3); the profile header;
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
- K-GEO-8 Crown at 3 o'clock, centred on y = 100, fully outside the rim, never over the dial (head x 202.2 to 210, 18 tall); three dots just left of it in one vertical column at x = 196.8, y = 100 − 6.4, 100, 100 + 6.4 (L-4, L-5, built in Clock C, judge pending) [11-28, 12-19]. live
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
- K-YR-5 Guest (no birthday): Year = an empty neutral track, no colour, no glow, no dot, no label; the track is a dark groove with a silver wire drawn at 0.8 opacity so it reads as the outer ring on every clay (12-20). To see a lit Year without an account (tester, judge), add `?clockBirthday=1985-01-04` to the page: read only when no birthday is saved, never stored [11-28, 12-20]. live
- K-YR-6 Labels: «year» + season, «day» + part of day, Philosopher, ≥ 12 px, ≥ 4.5:1, in the free corner nearest the ring's own dot; when the part of day is «day», one bold word [11-28, 11-29]. live (placement bug at 390 on the stage: F-12)

## 7. Material and finish
- K-MAT-1 Three clays: **Moonlit** (default, dark slate, light ink), **Wheel** (beige, faint throwing lines, thrown lip), **Dry** (beige, chalky, rare hairline cracks, sparkle) [11-26]. **Live tiles have lost the wheel lines, lip and cracks** (F-1); the decision is O-2.
- K-MAT-2 Clay is texture, geometry is vector: seamless tile drawn at 512 CSS px and repeated, never stretched, from real pixels at every density (§0 L-3): 1x and 2x screens use the 1024 px tile (1:1 at DPR 2), 3x screens the 1536 px tile (`image-set`, `clay-<finish>-1536.webp`); no whole-disc image behind the dial; grooves, gaps, rim and seams in SVG [11-28, 12-04 lesson, 12-20]. built in Clock D (row 19), judge pending
- K-MAT-3 Moonlight drives the clay: brightness 0.55 + 0.45 × illumination on Moonlit (beige clays never dimmed, for contrast); glints opacity 0.15 + 0.85 × illumination; sheen on the moon's side [11-26, 11-28]. live
- K-MAT-4 Guilloché rose on the centre plate: fine, of one constant on-screen pitch at every dial size, over the whole plate, under the words and the emblem; **no plate, mask or dimming under the words** (§0 L-7, L-9) [12-05, 12-06, 12-19]. built in Clock A (row 19), judge pending
- K-MAT-5 Moonlight seam: one thin moon-blue line (#b8cdff core, #5a78aa glow) **just inside the outer electrum rim**; it stops at the rim (no seam over the crown, L-4); never touches or tints the Year ring [12-05, 12-06, 12-19]. live, position off (F-5)
- K-MAT-6 Crown (the picture's, L-4): a knurled electrum cylinder, two knurled side bands round a pale smooth band with small ticks and one white line, on a smooth sleeve; no gem, no seam over it. The three dots beside it are the three clays (L-5): hollow gold-bronze rings that fill with amber light; **exactly one dot is lit, the active finish's** (the other two stay hollow rings; the first build lit two, the judge failed it 12-20 and L-5's own text says one); the three dots never move, only the light moves; the active one breathes 8 s 0.85–1 [11-28, 12-05, 12-19, 12-20]. built in Clock C, fixed 12-20 (judge fix), judge pending
- K-MAT-7 Centre words: Philosopher Regular (names) + Bold (energy), lowercase; moon lines pearl rgb 239,233,220; on Moonlit the day lines are the same pearl, as in the picture (§0 L-7; the per-day tint stays on the beige clays) [11-28, 12-19]. live
- K-MAT-8 No sapphire glint, no rim outline on light clays [12-05, 12-06]. live

## 8. Controls
- K-CTL-1 Tap or Enter/Space on the dial: dial ↔ dial + Year and Day (two views; no text panel) [12-04]. live
- K-CTL-2 Crown: tap, Enter/Space or vertical drag = next clay (Moonlit → Wheel → Dry → Moonlit); light travels 350 ms; vibrate 8 ms; the control button IS the hit rect (44 to 56 × 64 px, fully on screen, L-6), above the dial, so a click at its own centre lands on it (judge 12-20: the old dial-sized button was covered by the dial SVG); aria-label «Clock finish: {name}. Tap for next» in the player's language [11-26, 11-28]. live; hit area and language off (F-7, F-8)
- K-CTL-3 Remembered: clay (`bioclock-finish`) everywhere; the background picture is not stored on its own, it follows the clay (K-STG-3, L-2; the old `bioclock-stage-bg` key is no longer read or written) [12-04, 12-19, 12-20]. built in Clock D (row 19), judge pending
- K-CTL-4 Open icon (§0 L-17; it replaced the «Open Equilibrium →» pill of [12-04]): one electrum circle (28 px seen, 44 px hit) with a thin «open in full» glyph, centred 18 px beyond the rim at 5 o'clock, hover and focus glow in the crown's amber, aria-label and title «Open Equilibrium» (en/ru/es), focusable, → `/equilibrium`; on every place except the stage (`place="stage"`). built in Clock E (row 19), judge pending
- K-CTL-5 Reduced motion: no light travel, no breathing, instant switches [11-26]. live

## 9. Stage `/equilibrium`
- K-STG-1 Only the clock in full-moon light: shell collapsed, logo hidden, no second pane, no video [11-26, 11-29]. live; header and chat launcher visible on phone (F-9, F-10)
- K-STG-2 Dial fits its box (menu open or folded), centred, room left for the crown (nothing sits under the dial since Clock E: no pill, no icon on the stage, `STAGE_RESERVE_PX` 0) [11-29]. live
- K-STG-3 Three background **pictures** (`public/assets/equilibrium/stage/`, made by `scripts/bioclock-assets/stage_bg.py`; each a sky, a light source and layered ridges, redrawn 12-20 after the judge read the first smooth gradients as one flat one), one per theme (§0 L-2): Moonlit → B full-moon light (the picture's own), Wheel → C pearl, Dry → A moonlit night; the crown that changes the clay changes the picture, 400 ms cross-fade. On the stage `/equilibrium` and the product `/build/equilibrium` only, never on the Village. A tap on empty stage space no longer changes it (it would pull the picture away from its theme) [11-26, 12-19, 12-20]. built in Clock D (row 19), judge pending
- K-STG-4 Full-screen button (fades after 3 s, back on touch), screen wake lock, 2 px drift every 10 min, «Add to Home Screen» tip [11-26]. live

## 10. Rendering, access, language
- K-RND-1 Everything equally crisp from 200 px to 1400 px: bitmaps (planets, moon, emblem, wordmark) never upscaled, served at the displayed size × device pixel ratio; wordmark as vector paths preferred [11-28]. **Off on the stage** (F-2, F-3)
- K-RND-2 No WebGL, no canvas, no runtime filters per frame; works offline after load [11-26]. live
- K-A11Y-1 The dial's name says the phase, energy, day and energy; every control ≥ 44 px; every player-facing string in en, ru, es [11-24, 12-07]. off for the crown (F-8)

## 11. Agreed concept, look not yet approved (premium) [12-05 09:03 «с этим продолжаю быть согласен»]
- K-PRM-1 Three cycles always visible: Moon, Week, Year. K-PRM-2 No Day ring. K-PRM-3 No clicks between views. K-PRM-4 Moon and Week light what has passed (moonlight; neon metal in each day's planet colour). K-PRM-5 Light only inside the inlay channel, no thin lines in channels. K-PRM-6 Year lights what remains in solar colours from 12 o'clock on the birthday (built, K-YR-1). K-PRM-7 All metal and lettering in electrum, one tonality. K-PRM-8 Clays stay, restored only from real texture, never redrawn. K-PRM-9 Whole dial vector. K-PRM-10 Guilloché centre optional, later maybe three patterns.
Ships as one change after a sketch and Sasha's yes on the look.

## 12. Open decisions (Sasha)
- O-1 One grammar: Week lights the past like the Moon (premium direction), or the Moon goes back to lighting what is ahead?
- O-2 Clay face: bring back the wheel lines, lip and dry cracks (vector lines + texture from the #578 tiles), or keep today's smooth clays?
- O-3 Moon Focus line, time to the next phase, previous and next: gone with the text panel; bring back one line under the door, or leave them to `/build/equilibrium`?
- O-4 Does the door fade with the full-screen button on the stage?
- O-5 Year amber vs Day amber near the end of the year; crown gem gold or pearl; Day ring at all (premium says no).

## 13. Current deviations (to fix; from the roast 2026-12-07, main `c83d363`, guest, fixed time 2026-12-07 11:00 Mazatlán)
| ID | Breaks | What is live | Fix |
|---|---|---|---|
| F-1 | K-MAT-1 | Clay tiles near-flat (grey stddev 2.7 / 3.7 / 4.3); Wheel and Dry almost the same; lost in #614 (2026-11-29) | O-2 |
| F-2 | K-RND-1 | Emblem: 128 px source drawn at 93 CSS px on the 1280 stage (186 device px) = upscaled 1.45×; srcset uses 2x/3x density for a picture whose size changes with the dial; `emblem-2x` 128 px and `emblem-3x` 384 px are not a 2:3 pair | `sizes`-based srcset (w descriptors) with 256 / 512 / 1024 px sources from the 1254 px original |
| F-3 | K-RND-1, K-GEO-5 | Wordmark 1000 px drawn at 716 CSS px (1432 device px) on the 1280 stage, softer than the words | SVG paths from carve7 geometry (or 2048 px source + w-srcset) |
| F-4 | K-MAT-4 | Guilloché = 96 identical ellipses (rx 49.5, ry 27, every 3.75°) at 0.45: reads as a coarse net / moiré on the stage; four dark rounded plates (rgb 51,51,51) behind the word lines, sized by the text, so they differ between places | Finer rose at constant on-screen pitch; soft vignette under the words instead of plates; compare with sketch v12 |
| F-5 | K-MAT-5 | Seam at r 98.8 with glow out to r 99.9 = the outermost edge of the disc; there is no electrum rim outside it | Electrum rim r 98.6–100, seam at ≈ r 97.4 inside it, glow weighted inward |
| F-6 | K-GRM-1 | Moon lights the past, Week the future | O-1 |
| F-7 | K-CTL-2 | /village: crown hit 44 px wide but only 20 px inside the viewport (watch 20 px from the edge) | Grow the hit area inward over the rim (taking no dial taps) |
| F-8 | K-CTL-2, K-A11Y-1 | Keys `village.clock.finish`, `village.clock.finishName.*` exist in no locale; es and ru read English | Add en, ru, es |
| F-9 | K-STG-1 | Phone `/equilibrium`: shell top bar with logo, menu and the section name VILLAGE / ДЕРЕВНЯ | Section name «Equilibrium» or no bar |
| F-10 | K-STG-1 | «Chat with us» launcher on the stage | Hide on the stage (or fade with the full-screen button) |
| F-11 | K-ONE-2b | Village words drawn at 12/200 (floor) vs 10/200 on the stage, and «Fading Crescent» squeezed by textLength: the same clock reads 20% larger in the middle on the village | Allowed by K-ONE-2b; to look at with the premium sketch (smaller words or a 240 px village dial) |
| F-12 | K-YR-6 | Stage 390, view 3: «day / morning» far below-right of its dot, touching the Year track | Nearest free corner or hide |
| F-13 | #614 rule (nothing covered) | Village 390, view 3: Year ring touches the sky moon | Sky moon steps aside in view 3 |
| F-14 | spec text | The old spec's «Done when», «Default view», «Finishes + side button», «Where it lives» still describe three views, a text panel and a side button | Superseded by this manual; mark them «history» |

## 14. How the clock stays the same everywhere and follows this manual (proposed 2026-12-07, needs Sasha's yes)
1. **Parity test** (`e2e/tests/clock-parity.spec.ts`): fixed time, `/village` and `/equilibrium` at 390 and 1280, views 1 and 3; serialise the clock SVG in viewBox units, normalise React ids, compare. Any difference outside K-ONE-2 fails CI. (Prototype run 2026-12-07: 22 differing lines at 1280, all K-ONE-2b/c/d.)
2. **Manual check** (`scripts/clock-manual-check.mjs`): every `K-…` ID in this file must be named by at least one test; every clock test names an ID that exists here. A missing or unknown ID fails CI.
3. **Single config**: all numbers in §4–§7 live in one module (`src/lib/clock/manual.ts`) that both this file and the tests point to; `BiologicClock` takes no look props except `size` and `place`.
4. **Change rule** (CLAUDE.md and the PR template): a clock PR names the `K-…` IDs it touches; a change of look edits this manual in the same PR and carries label `hold` until Sasha says yes on screenshots of both places.
