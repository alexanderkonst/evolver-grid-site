# Biologic Clock (spec v1)

> **Law now lives in [clock/README.md](clock/README.md) (the clock manual, v1.0, 2026-12-07).** This file is the decision log and history; where they differ, the manual wins.

Sasha, 2026-11-21 16:35 MST: «чисто как часы персональные биологические, на основании движка эквилибриума, на основном игровом экране». Decided design: **mockup v5**, Sasha 2026-11-22 11:47 MST «А вот это уже хорошо! Делаем!».
Mockup v5 (real engine values for Sasha, Sun 2026-11-22 ~11:15 MST: Waxing Gibbous, Full Moon Tue 2026-11-24 08:25 Mazatlán; Sunday): [village, desktop](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v5-village.jpg) · [phone 390 px](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v5-mobile.jpg). Static, not in code.

## What it is
A personal biological clock: in 5 seconds the player feels **where they are in their cycles**, not in time («время — это на самом деле циклы»). For each rhythm: the current phase, its symbol and its meaning, the previous and next phase, and (for the moon) how long until the next phase.

## Rules
- Not tied to actions. The clock shows cycles and their energy, never progress, scores or streaks.
- One engine: `src/lib/equilibrium-cycles` via `useCycles` / `getAllCyclesV2(now, birthday)`. No second calculation.
- Reuse Equilibrium first: `CycleEnergyBar` already carries the model (orbs, prev / current / next labels); `MoonOrb` draws the real moon per phase; `formatPhaseEndsAt` / `daysRemainingInPhase` give the time to the next phase.
- Every phase has two things: a **symbol** (what it looks like) and **information** (what it means).
- No mechanical clock time on the clock (it should not hurry anyone). No moon in the centre. No Do now.
- 5-second test without a legend before any UI change ships.

## (history; law: clock/README.md) Default view: two rings (Moon, Week)
| Ring | Phases | Symbol | Information |
|---|---|---|---|
| Moon (outer) | 8, New Moon at top, clockwise | the real moon of each phase (`MoonOrb`) | `MOON_PHASES[i].energy`: first word = phase word, the rest = meaning line |
| Week (inner) | 7, Monday at top, clockwise | the planet as a photo (table below); the chakra colour on the ring track | `PLANETARY_DAYS[i]`: first word of `energy` = day word, `description` = meaning line |

Drawing (one grammar for both rings):
- A thin track per ring. Moon: a light arc from the top to now (`lunar.progress`). Week: 7 track segments in the chakra colours, today's bright and thicker, others ~35%.
- Moon orbs up to the current phase lit, later ones dim. Planets ~75%, today's full.
- The current orb is larger, with a soft glow (moon: warm white; week: today's chakra colour).
- Centre: two words, the moon phase word (large serif) over the day word (smaller).
- Three views, one tap cycles them (Sasha 2026-11-22 14:49): **1 dial only** (default: the two rings + the two centre words, no text) → **2 dial + text** (the readout below, one block per ring: `prev symbol + word › CURRENT (bold) › next`; phase name; meaning line; Moon only: «Full Moon in 1 d 21 h»; Week shows no time left; on the village the Moon Focus line sits here) → **3 + Year and day** (adds Year as the outer ring, 4 seasons birthday to birthday: `SOLAR_HOLONIC` Seeding, Sprouting, Fruiting, Harvest, no birthday → `BirthdayPrompt`; the part of the day as a thin gold arc; their readout blocks in the same grammar) → tap again → back to 1. Tap target: the dial itself, plus one small round control under it (`+` in views 1–2, `−` in view 3) with aria-label naming the next view. Last view remembered (localStorage). Still no clock time.

## Week: planets and chakras (Sasha 2026-11-21)
| Day | Planet (photo) | Chakra | Colour |
|---|---|---|---|
| Monday | Moon | Third eye | indigo #5b4fc4 |
| Tuesday | Mars | Root | red #c9483c |
| Wednesday | Mercury | Throat | blue #3f84d0 |
| Thursday | Jupiter | Crown | violet #9a62d6 |
| Friday | Venus | Sacral | orange #e48a3c |
| Saturday | Saturn | Solar plexus | yellow #e8c447 |
| Sunday | Sun | Heart | green #4fb06e |

Planet images: `public/assets/equilibrium/planets/{moon,mars,mercury,jupiter,venus,saturn,sun}.png` (240 px, transparent background). Sources: NASA / ESA public domain via Wikimedia Commons (Mars: OSIRIS true colour; Mercury: «Mercury in true color»; Jupiter: Hubble 2014 full disc; Venus: «Venus globe»; Saturn: Hubble natural colour); Moon and Sun from `public/assets/equilibrium/`. Saturn's rings make its disc small: draw it ~1.7× the other planets' size.

## Words (engine copy; also changes Equilibrium)
- Waxing Gibbous: `Leading` → **`Readying`** («готовить к жатве»): energy `Readying · Prep for harvest · Set up infrastructure · Get the help`.
- Waxing Gibbous again (Sasha 2026-11-22 21:09): `Readying` → **`Prepping`**, in the clock and everywhere in Equilibrium.
- Sunday: `Illumination & Celebration` → **`Threshold & Celebration`** (liminal day between weeks; later decided as **Renewal**, commits 7c52860, 69c0924, see «Live bugs after #625»); description starts «Between weeks: vision, ceremony, sharing with community. Write, don't send; seed Monday.»

## (history; law: clock/README.md) Where it lives
- Village map: a compact watch in the **top-right corner of the map** (Sasha asked where; my pick 2026-11-22: it stays visible while you look at the village, never covers place labels, and on a phone it sits as a small dial over the map's corner). Views 2–3 open as a card dropping down from the dial over the map, closing back to the dial. Replaces the old `MoonDial` block in the header; Do now gone.
- Character sheet header `/game/me/overview`: the same component, beside the name, same three views (opens in place, pushing content down).
- Sizes (Sasha 2026-11-22 15:36 «слишком маленькие», commit 056d963): village dial 200 px desktop, 148 px phone; profile up to 320 px. Phone (~390 px): the card is full width under the dial; nothing clipped. v6: the centre words never render below 12 px, so the phone dial is 200 px too (148 px gave ~9 px words).

## Improvements v6 (from the live review, Sasha 2026-11-22 21:06 «сделай спецификацию по улучшению»)
8. **Card text, one grid per ring** (Sasha 21:13 «текст очень малоорганизованный»; was: three different layouts, two fonts, five sizes, no ring names, Moon Focus floating between blocks). Every block the same 3 lines: (a) small caps label in the ring colour with its address (`MOON · WAXING GIBBOUS`, `WEEK · SUNDAY, SUN`, `YOUR YEAR · FROM YOUR BIRTHDAY`) and time left right-aligned; (b) current symbol + current word large in the ring colour, `was … · next …` small and dim on the right; (c) meaning as one plain sentence. Extras sit under their own block: Moon Focus link under Moon; `Today: N% of the day left` (gold) under Year. Thin dividers between blocks. Three sizes only (11 / 13 / 20), one serif for names, sans for the rest.
9. **Sun image clipped to a circle** (Sasha 21:13 «Солнце обрезано»): `planets/sun.png` has a square crop with black bars and a cut corona; render the Sun through a circular mask (disc ~88% of the image) with our own glow.
Mockup v6 (real values, Sun 2026-11-22 ~21:00 MST): [three views](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v6-views.jpg) · [village, desktop 200 px](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v6-village.jpg) · [phone 390 px, dial 200 px](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v6-mobile.jpg). Static, not in code.
Why: live check 2026-11-22. The two centre words don't say which cycle they belong to; the second is grey and barely readable; each ring shows «where I am» its own way; symbols are 9–13 px and merge into dots; the rings jump when Year and day open. The 5-second test fails.

1. **One grammar for every ring** (Moon, Week, Year, Day): the current phase is one large glowing symbol; what is already lived is dim (~35%); what is still ahead is bright (~85%). Track arcs follow the same rule: the part from now to the end of the cycle bright, the part already lived faint. (Today the moon lights the past, the week has no progress, and the day lights the lived part; the founding idea was «lived part dim, what's left bright».)
2. **Readable symbols**: the current moon and today's planet 2–3× the others (radius ~15–16 viewBox units instead of ~10); the other phases stay small, quiet marks. At 148 px (phone) the current symbols are at least ~20 px. Nothing overlaps the centre words.
3. **Centre words with an address**: each word carries its ring's symbol and colour. Line 1: small current moon + phase word, in moon colour (warm white). Line 2: small planet of the day + day word, in today's chakra colour (Sunday green). Both words same size, weight and full brightness. A newcomer links each word to its ring without a legend.
4. **Stable rings**: Moon and Week keep the same size and place in all three views. View 3 adds two thin rings outside them, Day (gold) then Year (silver), and the dial grows outward; nothing new goes inside the week ring (no room beside the centre words); the centre words don't shrink.
5. **Year names** (decided A, Sasha 2026-11-22 21:08 «делай»): the personal year runs birthday to birthday, so calendar names mislead (on 2026-11-22 the clock said «Autumn Equinox»). A: show only the energy names (Seeding, Sprouting, Fruiting, Harvest) with the line «Your year, from your birthday», no calendar season. B: keep the names and add «your year:» before them.
6. **Small fixes**:
   - The dial itself is the control (role button, keyboard Enter/Space, aria-label naming the next view); the separate round `+` / `−` goes.
   - Moon Focus line also in the profile card (view 2), as on the village.
   - The village card is narrower (≤ 340 px on desktop) so it covers fewer places.
   - The view is remembered per place (village and profile separately).
7. **Test**: first a static mockup of views 1–3 from real engine values (desktop + 390 px), 5-second check without legend, Sasha's yes; then the @claude issue. After going live: show it to 2–3 people with no explanation and ask «where are you now in the moon cycle and in the week?».

Done when: a newcomer, without a legend, names the moon phase and the day of the week from the dial in 5 seconds, on desktop and phone.

## Observations: user walk-through 2026-11-24 (live v6 + #409, signed in, desktop ~1920; phone not checked)
Sasha 2026-11-24 09:39 «Просмотри как пользователь, наблюдай, запиши наблюдения». Observed by a browser agent as a first-time user on /village and /game/me/overview, Tuesday, Full Moon. Observations only, no decisions yet.

**«Done when» fails.** Without a legend the newcomer named neither the moon phase nor the weekday from the dial in 5 s: the dial read as decoration. The phase was guessed only from the separate sky moon and the caption «Full moon. Harvest.»; the weekday not at all.

Confusing:
1. Nothing says the dial is clickable on either page (the cue is only its accessible name).
2. One moment, three names: village caption «Full moon. Harvest.», Moon card «Harvesting», Year card «Harvest» (moon phase and year season collide on the same word family).
3. «Waning Gibbous in 3 d 4 h» beside «MOON · FULL MOON»: not clear it is the next phase.
4. «was Prepping · next Celebrating»: no time for «next».
5. «Reap what's ripe · Cut · Receive the fruits of labor»: three near-synonyms; one instruction or three?
6. Week copy «The week's kinetic day.»: «kinetic» is jargon.
7. View 3: the two outer rings carry no label; which is year and which is day is not readable.
8. «Today: 60% of the day left»: no ring points to it.
9. Card asks for things elsewhere: village «Add your birthday to see your year» / «Sign in to see your Moon Focus», profile «Name your Moon Focus in Equilibrium»; each leaves the page.
10. Village: open card covers TOWN HALL, CO-WORKING, MASTERMIND, WORKSHOP labels (by spec, still felt).
11. Profile: last card line still below the fold on the agent's screen (#409 scroll fix to recheck).

Cosmetic:
12. Small low-contrast grey «was · next» and orange «Action» over the dark textured map.
13. Profile shows «Loading profile...» bars while the clock is already drawn above the name.
14. The same dial looks like two different objects (small over the map vs large on a dark disc).
15. Text layer runs words together («Harvestingwas Prepping», «MOON · FULL MOONWaning Gibbous in 3 d 4 h»): screen readers may read one word. Unverified: may be the agent's DOM reader; check the JSX before filing.

Works well:
16. Three-click cycle dial → card → Year and day → dial is clean and reversible on both pages; the button name updates («Show Year and day», «Back to the dial only»).
17. Year is right against the birthday: «Harvest», «41 days to 4 Jan», «was Fruiting · next Seeding».

## Fixes v6.2 (Sasha 2026-11-24 10:09 «правь», from the walk-through above)
1. **Centre words name the cycle.** Each centre line gets its address as a small caps label above the meaning word: `FULL MOON` over «Harvesting» (moon colour), `TUESDAY` over «Action» (chakra colour). This is what the 5-second test needs.
2. **Click cue.** View 1 shows a small «tap» hint under the dial («+» chip, ≥24 px target) and the dial has `cursor: pointer` and a soft glow on hover/focus.
3. **One word per moment.** The village caption («Full moon. Harvest.») uses the same engine word as the card («Harvesting»); never a second spelling. Year seasons keep their own names (Harvest etc.) but always under `YOUR YEAR`.
4. **«next» has a time.** Moon: `Next: Waning Gibbous in 3 d 4 h` (word «Next:» added). Meta line: `before Prepping · next Celebrating, in 3 d 4 h`; week: `before Intuition · next Clarity, tomorrow`.
5. **Copy (engine, also Equilibrium):** Full Moon line «Reap what's ripe · Cut · Receive the fruits of labor» → «Reap what's ripe. Receive the fruits of your work.»; Tuesday «The week's kinetic day.» → «The week's day to move.»
6. **View 3 rings labelled.** Small labels `YEAR` and `DAY` on the two outer rings; the line «Today: 60% of the day left» starts with a dot in the day ring's colour.
7. **One invitation, not three.** Signed out: one quiet line «Sign in to see your year and Moon Focus». Signed in: «Moon Focus: name it in Equilibrium →». No «Add your birthday» line when the player is signed out.
8. **Contrast.** «before · next» meta text and coloured words reach WCAG AA (4.5:1) on the map: lighter grey, subtle text-shadow behind the card text.
9. **Text layer.** Every adjacent label/word pair is separated by a space or its own block so screen readers don't read «Harvestingwas» (check first; fix only if real).
10. **Profile.** After opening view 2 or 3, the whole card scrolls into view (recheck #409).
Not changed (by spec): the open village card may cover map labels; dial framing differs per place.

## Observations: phone 390 px, 2026-11-24 (live v6.2 after #439, guest, local Chromium 390x844, iPhone UA)
Works: centre reads FULL MOON / Harvesting / TUESDAY / Action at a glance; «+ tap» cue visible under the dial; three views cycle; YEAR and DAY labels present.
1. The open card covers the primary CTA block («YOUR NEXT MOVE · ENTRY PORTAL · Start by finding your top talent»), and that text shows through the card (card not opaque), reading as ghost text under «Action» and «Massive action…». For a new player this hides the first move.
2. View 3 for a guest: header «YOUR YEAR · FROM YOUR BIRTHDAY» is followed only by «Today: 40% of the day left» (a day line under a year header; a guest has no birthday).
3. «Next: Waning Gibbous in 2 d 22 h» (card header) and «next Celebrating, in 2 d 22 h» (line below) say the same moment twice with two names.
4. YEAR / DAY sit stacked in a small pill at 12 o'clock and crowd the ring stroke (also on the desktop profile dial).
5. Screen reader: adjacent spans join without spaces («FULL MOONHarvestingTUESDAYAction», «YOUR YEAR · FROM YOUR BIRTHDAY41 days to 4 Jan»), seen in the accessibility tree.

## Fixes v6.3 (Sasha 2026-11-24 19:53 «Да», from the phone 390 observations above)
1. Open card is fully opaque and never overlaps the page's own blocks: on phone it pushes «YOUR NEXT MOVE» (Entry Portal CTA) down instead of covering it; nothing shows through.
2. «Next» once: keep the header «Next: <phase> in <time>»; the line below keeps «before <word>» and drops the repeated «· next <word>, in <time>» (use the same word as the header, one name per moment). Same for the week block («next Clarity, tomorrow» stays only if the header has no next).
3. Guest (no birthday): view 3 shows no «YOUR YEAR · FROM YOUR BIRTHDAY» header; the day line gets its own label «TODAY» (or «DAY»). Signed in: year block unchanged, day line under its own «DAY» label, not under the year header.
4. YEAR / DAY ring labels: one label per ring, placed on its own ring's arc (not stacked in one pill at 12 o'clock), clear of the ring stroke, ≥11 px.
5. Accessibility text: visible words are separate (space or separator between spans), so a screen reader says «Full Moon, Harvesting, Tuesday, Action».
Done when: at 390x844 guest, opening the card leaves «ENTER» and the Entry Portal title fully visible and unobscured on scroll; no duplicated «next»; view 3 for a guest has no year header.

## Roast: thicker rings + live v6.3 review (2026-11-26, local Chromium 390x844 and 1280x900, guest, Thursday / Full Moon)
Measured (computed styles): dial 200x200 on phone AND desktop; Moon ring stroke 1.4 px, same cream colour, lived part opacity 0.35 vs ahead 0.85; Week ring ~3 px chakra segments.
Verdict: thicker is right but not enough alone. The split «lived / ahead» is carried only by opacity of one colour on a noisy dotted photo, so it stays unreadable at any width.
1. Ring weight: Moon and Week tracks 8 px on the 200 px dial (4% of diameter; Apple-style 12% would swallow the phase and planet glyphs). Year 6 px, Day 4 px dashed kept.
2. Lived vs ahead by two cues, not one: ahead = solid full colour; lived = same hue at ≤25% plus thin (2 px) centreline. Contrast ahead vs map ≥3:1 (WCAG 1.4.11).
3. Solid dark plate: a full circle behind the dial, ~85% opaque, concentric. Today the dark shape is offset left and only partly covers the map.
4. Centre words collide with inner glyphs: «Harvesting» touches the Saturn orb, «Expansion» touches the Sun orb. Either shrink inner orbs off the text box or push the Week ring out by ~8 px.
5. Two big discs compete: the current Full Moon (bottom) and a large pale disc at top. One big = now; everything else small.
6. Desktop dial is 200 px too: at 1280 it reads as an icon. Desktop 260–280 px.
7. Card now pushes «YOUR NEXT MOVE» and ENTER below the fold on phone (trade-off of v6.3). Keep card short: drop «before …» lines on phone, or the card closes on scroll.
8. The header line «Full moon. Harvesting.» repeats the dial centre; one of them is enough.

## Rings v7: segmented rings, phase brightness, neutral phase names (Sasha 2026-11-26 12:45 MST «да, делай»; 12:46 «маленькие луны пусть остаются»)

Mockups: [final dial](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v8-final.png) · [phone, real 200 px](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v8-phone.png) · [A vs B](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v8.png) (B chosen). Replaces the ring styling of v6–v6.3; the views, toggle, card and engine stay as they are. The 8-point roast above is NOT part of this change except where repeated here.

1. **Segmented rings.** Moon ring = 8 segments (one per phase), Week ring = 7 segments (one per day, chakra colour). Small gaps between segments: 0.004 of a turn at each end (~1.4°). Square (butt) caps, no round caps.
2. **Width grows with radius** (Sasha asked for Apple Watch geometry; Activity rings are actually equal width, so we scale by radius instead). In the 200-unit viewBox: Moon radius 84, stroke 15; Week radius 56, stroke 15×56/84 = 10. Year and Day rings (view 3) follow the same rule: stroke = 15 × r/84.
3. **Moon segment brightness = how lit that phase is.** Colour is a mix from #343640 (dark) to #fff1d6 (cream) by illumination: New 0.03, Growing Crescent 0.25, Growing Half 0.5, Almost Full 0.8, Full 1.0, Past Full 0.8, Fading Half 0.5, Fading Crescent 0.25.
4. **Lived vs ahead (variant B).** Ahead = full-width solid segment, opacity 1. Lived = the same colour as a thin line, 30% of the stroke width, opacity 0.85, centred on the ring radius. The current segment is split at "now": lived part thin, rest full. Same rule on the Week ring and on Year/Day rings.
5. **Small symbols stay.** Small moon-phase glyph centred on each Moon segment (lived ones at 45% opacity); current phase as the big MoonOrb with glow. Week ring: small planet on each day, current day big with glow. Reuse MoonOrb and the planet assets.
6. **Dark backing:** one full concentric dark disc behind the dial (rgba(6,9,20,.9)), radius = dial radius.
7. **Neutral phase names** everywhere the user reads them (clock, card, Equilibrium pages, transitions, harvest, Telegram/eyebrow copy in the frontend), en/ru/es locales:
   | old | en | ru | es |
   |---|---|---|---|
   | New Moon | New Moon | Новолуние | Luna nueva |
   | Waxing Crescent | Growing Crescent | Растущий серп | Creciente fina |
   | First Quarter | Growing Half | Растущая половина | Media creciente |
   | Waxing Gibbous | Almost Full | Почти полная | Casi llena |
   | Full Moon | Full Moon | Полнолуние | Luna llena |
   | Waning Gibbous | Past Full | После полнолуния | Recién llena |
   | Last Quarter | Fading Half | Убывающая половина | Media menguante |
   | Waning Crescent | Fading Crescent | Убывающий серп | Menguante fina |
   Display strings only: keep internal keys, ids, stored values and astronomy comments. Do not touch supabase/functions in this change (edge deploys cost Lovable credits); list any user-facing old names left there in the PR.
8. **Texture: "Light flow"** (Sasha 2026-11-26 12:51 «2 точно круче»; [three textures](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v9-styles.png), #2 chosen). Each ahead (full-width) segment is stroked with a linear gradient along its arc: start colour = 65% own + 35% previous segment's colour, middle = own colour, end = 65% own + 35% next segment's colour (gradientUnits userSpaceOnUse, from the segment's start point to its end point). So the Moon ring brightens and fades smoothly phase to phase and each day flows into the next. Lived thin lines stay flat colour. No glow, no shadow, no rim.
9. **All rings in the expanded view use the same style** (Sasha 2026-11-26 12:55 «применить такой стиль и ко всем кругам (годовому и так далее) в раскрытой версии»): Year ring = 4 season segments, Day ring = one continuous gold arc. Both: width ∝ radius (stroke = 15·r/84), small gaps between Year segments, butt caps, lived = thin line 30% width at .85, ahead = full width with the «Light flow» gradient (Year: toward neighbouring season colour; Day: gold #f2c46b → deeper amber toward the end of the day), current segment split at now. Small symbols/markers on these rings follow the Moon/Week rule (lived 45% opacity).
10. Out of scope (ideas, not approved): breathing glow on "now", a soft "click" at phase/day change.

Done when: on /village and /game/me/overview at 390 and 1280 the dial matches the final mockup; no "Gibbous"/"Waxing"/"Waning"/"First Quarter"/"Last Quarter" in user-facing UI text; tests green.


## Concept: «Light Instrument» — the dial as Bloom Stage 8 (proposal, 2026-11-26; not approved for build)

Source: `docs/01-vision/new_ui_paradigm_vision.md` (Bloom, the 8 primitives, Stage 8 Neo-Dimensional, B.1 rules, Part C anti-patterns) and `docs/03-playbooks/ui_playbook.md` (performance budgets, breathing UI, liquid glass). Sketch: [v7 vs concept](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v10-concept.png) · [phone](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v10-phone.png).

**Master result.** In one glance the dial reads as a real object under real light that tells true time of the sky and of my life. Futurism comes from light behaving intelligently; realism comes from material and the true sky. Not from more pixels.

**Core metaphor.** A dark stone instrument (astrolabe) with light channels cut into it. Light = what is still ahead in the cycle. Lived time = the empty engraved groove the light already passed through. This turns v7's «lived thin line» into a physical truth instead of a style.

### Eight primitives on one object
| Primitive | Dial rule | Realism ↔ futurism |
|---|---|---|
| Material | One material: night stone (pre-baked texture) with a thin gold rim. No glass blur. | real |
| Depth | Three planes only: stone (far), channels cut in (middle), moons/planets/words (near). Channels are inset (inner shadow + 1 px lower highlight). | real |
| Form | Circles and arcs only; butt-cut segment ends like cut stone. | real |
| Color | Moon channels = true illumination of each phase; week = chakra hues; year = four seasons; day = gold. Light flow gradient between neighbours. Bloom level tints the rim/sheen only. | both |
| Light | One light source = the real sun for this moment: the sheen on the stone sits where the sun is (time of day, computed locally). Ahead channels emit a soft halo; current moon carries its true terminator. | futurism through truth |
| Motion | One slow breath (≈12 s): light drifts along the ahead channels (gradient offset). Nothing else moves. Fast motion only on tap (view change). | futurism |
| Sound | Seed, off by default: one soft tone when a phase or day turns. | later |
| Typography | Serif for meanings, thin mono caps for names (current). | — |

### Truth layer (imitation of reality, computed, no network)
- Moon disc terminator and tilt from the engine's illumination and the local sky (already in `getAllCyclesV2` + one formula), not a photo swap per phase.
- Stone sheen angle = sun azimuth for the player's time zone and hour; at night the sheen dims and the moon becomes the light source (sheen moves to the moon's side).
- Day ring lit part ends at local sunset/sunrise when known from the timezone (optional, phase 3).

### Performance architecture (fits ui_playbook budgets)
- **Rendering:** SVG only. No WebGL, no canvas, no `backdrop-filter`, no runtime SVG filters (`feTurbulence`/`feGaussianBlur` are CPU-heavy on phones). Halos are a wider low-opacity stroke; inset is two strokes.
- **Assets:** one stone texture WebP ~20–30 KB (2× of 280 px), cached; moon/planet images already shipped. Total added weight ≤ 40 KB, zero new requests after first load, zero runtime network.
- **Compute:** geometry recomputed once a minute (memoised), the only animation is CSS `stroke-dashoffset`/gradient-transform on the ahead layer (GPU-composited). Paused by IntersectionObserver when off-screen and by `document.hidden`.
- **Tiers:** T0 `prefers-reduced-motion` or low-end (deviceMemory ≤ 2 / saveData): static, no breath. T1 default: breath. T2 desktop pointer: sheen follows pointer slightly (≤ 6°), parallax ≤ 2 px between planes.
- **Accessibility:** contrast of lit channels vs stone ≥ 3:1; text AA; screen-reader text unchanged.

### Build order (each step shippable)
1. Material + depth: stone disc, gold rim, engraved lived grooves, inset lit channels (static).
2. Truth light: sun/moon-driven sheen; true moon terminator.
3. Motion: the one breath; tiers T0–T2.
4. Sound seed (off by default) and Bloom tint of rim.

### Anti-patterns kept out
Neon/glow outlines, glassmorphism blur on the dial, more than one moving thing, particles, rainbow gradients behind text, any number or score on the rings.

### Roast v2 of the concept with Sasha's ideas (2026-11-26 13:23; proposal, not approved for build)
Sasha's inputs: background makes the dial physical; light through stone; Excalibur on a rock in the mountains joined to the village, peacock metallic light; new top-down landing view with the sword visible; the sword may lead to the top talent reveal («извлечь свою силу из камня»); dial from dry clay (his earlier carved clay surfaces). Sketches: [clay](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v11-clay.png) · [village + Excalibur](../../02-strategy/research/iconic-mechanics/mockups/village-excalibur-v1.jpg).
1. **One material story across scales.** Mountain rock → sword in stone → clay dial with light coming through carved channels. Myth = product: your power is already in the stone; only you can pull it out. Strongest part; keep it.
2. **Clay: dark fired, not raw.** Raw light clay (sketch, middle) kills the phase-brightness encoding and the centre text: light segments merge with the surface. Dark fired clay keeps the handmade warmth and the ≥3:1 contrast. Raw light clay can stay as the carved-symbol material elsewhere (cards, plaques).
3. **Sword light within Bloom rules.** Peacock palette as thin-film iridescence on the metal plus light falling on the rock; no halo, no beams. On the map it is the only moving thing (slow shimmer, CSS overlay), clock breath stays inside the dial.
4. **Scale.** The sketch's sword is taller than the minaret, which reads as a fantasy monument (kitsch risk). Recommend human-to-heroic scale (≈ 2–3× human) on a clearly visible rock; it is found by its light and a lit path, not by size.
5. **Collision found.** On the phone the dial sits top-right; the sketch puts the sword top-right too, so the dial would cover it. Place the sword upper-left/centre ridge, or move the dial. Must be checked in the 390 px crop before anything ships.
6. **Excalibur → top talent reveal** (core flow, needs Sasha's exact yes to a sketched flow): before the reveal the sword sits in the stone and the path glows; the reveal is pulling it; after it the stone is empty and the sword lives in the character profile (your talent). Map state, not ring state, so the rings rule (time and energy only) holds.
7. **Performance.** New map replaces the old one at the same budget (WebP ≤ 250 KB desktop, separate phone crop), sword shimmer is a small transparent overlay, clay texture one shared ≤ 30 KB tile. No WebGL.
9. **Moonlit dry clay** (Sasha 2026-11-26 13:38, replaces «dark fired clay» in (a)): raw dry clay under cool moonlight; the surface brightness and the silver sheen follow tonight's real moon illumination (Full Moon brightest, New Moon nearly dark, only the light channels glow); sheen sits on the moon's side of the sky. Contrast holds in all phases ([sketch](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v12-moonlit.png)). Same cost: one clay tile, tint and sheen in CSS/SVG from the engine's illumination.
8. **Order.** (a) dial in moonlit dry clay (item 9) (concept step 1); (b) map v2: mountains + sword, placed clear of the dial, phone crop checked; (c) Excalibur → reveal flow sketch; build each only after Sasha's yes.

### Craft layer: moonlit dry clay with inlaid light (2026-11-26 13:44; sketch [v13](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v13-inlay.png) · [phone](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v13-phone.png); approved 13:47)
**Idea.** The dial is a disc thrown on a potter's wheel; the rings are carved into it like a craftsman's grooves, and the light lives in inlays set into those grooves. Precision from Japanese craft, analog feel from the wheel and the hand.
1. **Base drawing = the potter's wheel (rokuro).** Faint concentric throwing lines with a slight hand wobble; the rings continue the wheel's own circles, so the clock looks born from the clay, not printed on it. Thrown raised lip at the edge instead of a painted gold rim.
2. **Dry clay, photoreal.** Multi-scale grain (6 octaves), pinholes, warm clay albedo under cool moonlight, carved grooves with shadow inside (ambient occlusion), surface lit by a real normal map from one light.
3. **Micro-glints.** Dry clay carries mica and quartz: about 1% of grains are tiny facets that catch the moon and sparkle; brighter at Full Moon, almost none at New Moon. Desktop pointer: glints shift slightly with the light angle.
4. **Inlay (zōgan / raden logic).** Lit segment = translucent stone set into the groove: a black urushi hairline around it, a soft core of light inside (subsurface), one thin bevel glint on the edge facing the moon. Light flow gradient stays.
5. **Lived = silver wire (nunome zōgan).** The empty groove keeps a single silver wire along its centre: the v7 «thin line» as metal, not paint.
6. **Hand-made ends.** Segment ends are hand-cut: tiny irregular angle (±0.1°), 0.9-unit bevel, never perfectly radial. Wabi-sabi, read only up close.
7. **Words impressed, not floating.** Centre words in dark ink (#2b2620; week name in deep chakra tone), like a stamped seal in clay; no white text on clay.
8. **Moonlight drives all of it.** Clay brightness, glint count and sheen side follow tonight's illumination (item 9 of the roast).
**Architecture.** Ring geometry is fixed (8 + 7 segments), so carving, wheel lines, grain and glints are baked once into one clay tile; only the state (which inlays glow, where now is) is live SVG. Measured: baked tile at 280 px WebP = 17 KB. Moonlight = CSS filter/opacity on that tile plus one sparkle layer. No WebGL, no runtime filters, no network.
**Approved** (Sasha 2026-11-26 13:47 «это все ОЧЕНЬ круто, делай»; 13:48 «слишком много неровностей… именно dry clay»): build the craft layer on top of Rings v7. Final look = [v15](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v15-inlay.png) · [phone](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v15-phone.png): smooth matte dry clay (chalky, fine powder grain, almost no relief, rare pinholes, faint wheel lines), not stone and not bumpy. Supersedes the v13 texture.
**Implementation**
- Assets (committed): `public/assets/equilibrium/clay/clay-surface.webp` (384 px, ~14 KB: grain, wheel lines, thrown lip; no grooves, so one tile serves every view and scales to the disc) and `clay-glints.webp` (320 px, ~6 KB, alpha: mica glints).
- Disc: replace the dark backing disc (v7 item 6) with the clay tile clipped to the dial circle; in view 3 the disc grows to cover the Year/Day rings.
- Carving in SVG per ring: full-ring stroke #2a221b at .55 opacity, ring width; plus 0.8-unit highlight #fff on the outer edge (.22, offset +0.6,+0.8) and inner edge (.18, offset −0.6,−0.8).
- Inlay (ahead segments): urushi hairline = #120f0c .85 stroke at width×0.8+1.6 under the Light-flow stroke at width×0.8; core #fff .22 at 30% of that width; bevel glint #fff .55 0.7 units on the outer edge, shade #000 .30 0.9 units on the inner edge.
- Lived: silver wire #c9ced8 .85, width max(12% stroke, 1.1), plus a hair #fff .35 0.5 and the segment colour .35 at 5% width (replaces v7 «thin line 30%»).
- Hand-cut ends: each segment end offset by a fixed pseudo-random ±0.1° (seeded by segment index, stable).
- Centre words: ink #2b2620; week words in the deep chakra tone (Thursday #4a2a78; derive the others by darkening the chakra colour to ≥4.5:1 on #c4b4a0).
- Moonlight: CSS on the disc only: `filter: brightness(b)` with b = 0.55 + 0.45 × illumination (from the engine), glints layer opacity = 0.15 + 0.85 × illumination; sheen = radial gradient #dfe8ff on the moon's side (upper-right when the moon is up, else upper-left warm #fff6e0 for daytime).
- Budget: +20 KB images, no WebGL/canvas/runtime filters (CSS brightness is GPU), works offline; `prefers-reduced-motion` unaffected (nothing moves).

**(history; law: clock/README.md) Finishes + side button** (Sasha 2026-11-26 14:02 «Как бы нам сделать кнопку которая меняет цвет дисплея между этими тремя опциями… кнопку стиля Apple… справа… большую зону реакции… Одна кнопка, и нажатие на сами часы»). Mockup [v18](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v18-finishes.png), finishes compared in [v17](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v17-ab.jpg).
- Three finishes, same rings and inlay, only the clay tile and ink change: **1 Wheel clay** `clay-wheel.webp` (v15, beige with faint wheel lines, ink #2b2620, week word deep chakra tone); **2 Dry clay** `clay-dry.webp` (v17a, beige, chalky, rare hairline cracks, sparkle, tan lip, same ink); **3 Moonlit clay** `clay-moonlit.webp` (v17b, dark slate, ink #efe6d6, week word light chakra tone e.g. Thursday #c8b2ff). All in `public/assets/equilibrium/clay/` (384 px, ~14–20 KB each; load only the active one). `clay-glints.webp` shared. Replaces the single `clay-surface.webp`.
- Default finish: 3 Moonlit clay (approved by Sasha 2026-11-26 14:06, «моя любимая! Делай»).
- Active moon fits inside its ring (Sasha 2026-11-26 14:13: it ran over the dial edge): radius 11/200 of dial size (was 15), centre 1.5/200 inward from the Moon ring radius, glow the same radius. Its outer edge stays at least 4/200 inside the clay rim. Mockup bioclock-v19-finishes.
- **Side button**: Apple-Watch-style pill on the dial's right edge at 3 o'clock (18×68 px at 260 px dial, scale with dial), bezel-coloured, with three dots showing the active finish. Tap = next finish 1→2→3→1. Invisible hit area ≥60×112 px (WCAG 2.5.8 and Apple 44 pt satisfied), does not trigger the dial. `aria-label="Clock finish: Moonlit clay. Tap for next"`, keyboard: Enter/Space. Choice saved in localStorage (`bioclock-finish`), same on village and profile. Cross-fade 200 ms (none with prefers-reduced-motion).
- **Tap on the dial** keeps its role: dial → + words card → + Year and Day → back to dial (two steps to fully open). These are the only two controls.


### Year ring colour (Sasha, 2026-11-29 15:56 MST)
«неон, причем золотой, это же солнечный год». The Year ring is gold neon (the solar year), replacing `SEASON_COLOURS` and the teal/green/amber/rust mockup palette. Decided and built (Sasha 2026-11-29 16:01 / 16:04 MST, issue #629): Year = light sun gold on all four sections, core rgb 255, 214, 120 (`YEAR_GOLD`), glow rgb 255, 190, 80 (`YEAR_GOLD_GLOW`); lived part keeps the same thickness and dimness. Day = warm amber from rgb 245, 160, 70 (night end) to rgb 214, 120, 60 (evening end), so the two rings read apart. The «Day» line under the rings (its dot and the «Today» text) takes the Day ring's amber, so it still points at its ring. `SEASON_COLOURS` is gone; the four seasons are told apart by their names, not by colour.

## Redo after revert (2026-12-05)

Sasha 2026-12-05 09:03 CST: «Порекомендуй что сделать, сделай спеку, и выполни».

**What happened.** #654 and #655 (2026-12-04) went live broken: the 7de0256 files `clay-{moonlit,dry,wheel}.webp` are whole 384 px mockup discs with ring channels and finish baked in, and #654 drew one under the live SVG. Result on live: a huge embossed wordmark, half the moon ring painted pale, wires in channels. Commit b0ae69a reverted main to the tree of f501fc2 (undoes b60ed4f, a911a38, #654, #655). Lesson: the 7de0256 files are mockup renders, never textures.

### A. Redo now (approved 2026-12-04 16:24 and 16:30 CST; no new look)
Clay stays exactly as live after b0ae69a: no file under `public/assets/equilibrium/clay/` changes, no dial background image is added.
1. iPad: fallbacks so the stage always draws (`100vh` before `100dvh`; vmin/px size before the cq formula; container-type only inside `@supports`).
2. Text panel removed. Dial tap toggles dial ↔ dial + Year/Day rings only.
3. One pill under the dial, «Open Equilibrium →» → /build/equilibrium, ≥44 px, focusable; on /equilibrium, /village, /game/me/overview.
4. Moon phase from one call `getLunarState(now)` on every surface; current moon picture shows real illumination and side.
5. Moon ring display order starts at Fading Half at 12 o'clock, clockwise, as the Equilibrium instrument. Engine order unchanged.
6. «Lost? Show me the way» removed.
7. Your AI octahedron: no sphere, no tiny moon icon, ×0.75, hit area ≥44 px.

Built (issue #656, 2026-12-05): items 1–7 as the approved parts of #654 / #655, re-applied on the tree of main with every clay line kept as live: no file under `public/assets/equilibrium/clay/` touched, no image behind the dial, SVG grooves, 512 px tile, brightness 0.55 … 1 as before. Item 1 is `e2e/tests/clock-redo-656.spec.ts` (WebKit iPad Pro 11 and iPad gen 9 screen, portrait and landscape, /equilibrium and /village); item 4 is `src/lib/__tests__/moonSurfaces.test.tsx` (2026-12-04T22:30Z, 2026-11-24, 2026-12-09); item 5 is `src/lib/moonRing.ts` (lived = ring positions before now). Screenshots: `e2e/screenshots/issue-redo-*` (script `e2e/scripts/shots-656.mjs`). Not built here: `/game/me/overview` is behind sign-in, so its door is covered by the shared `BiologicClock` unit tests, not a screenshot.

Gate: before merge Hark compares PR screenshots (390×844, 1024×1366, 1440×900, all three finishes) against the live look; anything beyond items 1–7 visibly changed → not merged.

### B. Premium direction (concept agreed 2026-12-05 09:03 «с этим продолжаю быть согласен»)
Decided: three cycles always visible (Moon, Week, Year), no Day ring, no clicks between views; light only inside the inlay channel (no thin lines in channels); Moon and Week light what has passed (moonlight; neon metal in each day's planet colour); Year lights what remains in solar gold and starts at 12 o'clock on the birthday; all metal and lettering in electrum, one tonality; no sapphire glint; crown as on the sketch with three small lights at crown level; guilloché in the centre optional, later maybe three patterns; whole dial vector (SVG). Three clays stay as the disc material under the electrum (Sasha 2026-12-04 decision), restored only from real texture, never redrawn.
Next: sketch v4 from the live screenshot, fixing the roast of premium-next-v3 (clay kept, carved v5 wordmark, moon glow inside the channel, week as lit metal not tubes, fewer rims, planet scale, no moiré) → Sasha's yes on the look → build issue. Part A ships first; no-clicks/no-Day ships with premium.


### Year ring: solar burn-down, fuel gauge (Sasha 2026-12-05 18:50 CST «Да, делай спеку и отправляй»; colours and birthday glow refined 18:56 CST «Спеку, и делай»). Supersedes «Year ring colour» (2026-11-29, one gold colour) where they differ.

Why: the Year ring is a fuel tank. What is lit is what is left of this solar year; its colour shows how far the fuel has burned.

1. **Lit = what is left.** As today (unchanged): from today clockwise to the next birthday the arc is lit; the lived part from the birthday to today is dark.
2. **Colour by position on the ring, not by today.** From the birthday (turn 0, top) clockwise to the next birthday (turn 1):
   - 0 – 1/4: bright yellow
   - 1/4 – 1/2: deep yellow
   - 1/2 – 3/4: orange-tinted (orangish yellow)
   - 3/4 – 7/8: amber
   - 7/8 – 1: deep orange-amber
   **Transitions are gradients, never steps.** Colour stops (core / glow), linear interpolation between them:
   | turn | core | glow | name |
   |---|---|---|---|
   | 0 | `#fff07a` | `#ffe04a` | bright yellow |
   | 0.25 | `#ffd23c` | `#ffc21e` | deep yellow |
   | 0.5 | `#ffb53a` | `#ffa01e` | orangish |
   | 0.75 | `#ff9a2a` | `#ff8418` | amber |
   | 0.875 | `#f57a1c` | `#e86410` | deep orange-amber |
   | 1 | `#e8661a` | `#d8540c` | deep orange-amber, end |
   The band names hold across each quarter/eighth; the stops sit at the band starts so the gradient flows through every band with no edge.
3. **Birthday glow.** On the birthday (local day of `birthday`) the whole lit ring gets an extra outer glow (halo ≈ 2× the normal Year glow radius, opacity +60%). On the 2 days after the birthday the same halo at about half that strength (radius ≈ 1.5×, opacity +30%). From day 3 the normal glow. Glow colour = the ring's glow colour at each position.
4. **All four seasons keep their gaps**; the gradient runs through them as one line.
5. **Plasma dot** at today takes the core colour of its position; Year label (`labelColour`) follows the dot.
6. **No visible steps** at 390 px and 1280 px: short arcs (≤ 2°) or per-section `linearGradient` along the arc; result reads as one smooth gradient.
7. **Constants:** replace `YEAR_GOLD` / `YEAR_GOLD_GLOW` with `YEAR_COLOUR_AT(turn)` / `YEAR_GLOW_AT(turn)` and `YEAR_BIRTHDAY_GLOW(daysSinceBirthday)` → `{ radius, opacity }` in one place. Tests: turn 0 → `#fff07a`, 0.25 → `#ffd23c`, 0.5 → `#ffb53a`, 0.75 → `#ff9a2a`, 0.875 → `#f57a1c`, 1 → `#e8661a`; 0.125 is strictly between the first two stops; birthday glow: day 0 strongest, days 1–2 weaker, day 3 none.
8. **Nothing else changes.** Moon ring order stays as live (`src/lib/moonRing.ts`: Fading Half · Intending at 12, Past Full · Celebrating last); add a test that pins this order. Wordmark ring, crown, Day ring, layout untouched.

Risks
- **Year amber vs Day amber** (Day runs `rgb(245,160,70)` → `rgb(214,120,60)`): near the end of the year both rings may read as one colour in view 3. Mitigation: Year keeps its stronger neon glow and the gap; check side by side; if they merge, Sasha decides.
- **Gold identity:** near the birthday the Year reads deep orange, not gold. Intended.
- **Main screen = core flow:** PR held (label `hold`) until Sasha sees screenshots of /equilibrium and /village view 3 (guest, 390 and 1280) and says yes.

### Ancient-futurist finish: guilloché, crown, rim seam (Sasha 2026-12-05 19:21 CST «Красиво!» to sketch v12, answering «Да на корону и шов? Тогда в спеку»)

Sketch: [bioclock-premium-v12.png](../../02-strategy/research/iconic-mechanics/mockups/bioclock-premium-v12.png). Clays stay exactly as they are (Sasha: «материалы нет нужды менять, они уже крутые»). Nothing is removed; only finish is added.

1. **Guilloché** on the centre plate: about 2× more visible than now (line contrast roughly doubled), still under the words; words stay fully readable.
2. **Crown:** keep the live crown and its knurl at both ends. Middle third becomes a smooth electrum band with thin engraved edges and small carved marks (sun-ray ticks, ancient script feel, not mechanical). Along the band a thin **moonlight seam** (cool white-blue `#d6e4ff` core, soft glow `#5a78aa`). On the outer face a small **moonstone cabochon** (milky blue-white, one highlight, faint glow). The three small lights next to the crown are unchanged.
3. **Rim seam:** the same moonlight seam runs as one thin ring just inside the outer electrum rim, all around the dial (≈ 2–3 px at 1280, ≥ 1 px at 390), with a soft glow; it visually flows into the crown seam. Cool light against the warm Year fuel; must not cross or tint the Year ring.
4. **Static.** No animation, no sapphire glint, no clicks added.
5. **Nothing else changes**: rings, words, wordmark ring, layout.

Risk: on light backgrounds the rim seam can disappear; check the screenshot at 390 and 1280 and raise glow if needed. Main screen = core flow: PR held (`hold`) until Sasha sees screenshots and says yes.

## (history; law: clock/README.md) Done when
A player opens the village map and, without a legend, sees in the dial alone the moon phase and the day of the week (symbols + two words); one tap opens meaning, previous, next and the time to the next moon phase; a second adds Year and day; a third closes back to the dial. Checked live on desktop and on a phone.

## History
- v0/v1 (2026-11-21): four rings Year · Moon · Week · Day, built in PR #378. Sasha 2026-11-22 10:38: hard to read even for its author; insider glyphs, four grammars, legend only in the mockup.
- v2: one grammar, word labels (rejected: cut pieces, lost the meaning). v3: Equilibrium-style strips with meanings (rejected: must look like cycles). v4: v3 content on two rings. v5: photo planets, chakra track, new words → decided.
- Lessons: reuse Equilibrium before drawing new visuals; 5-second test without a legend.
- v5 built (issue #381, 2026-11-22): `BiologicClock.tsx` rewritten to two rings + readout + «+ Year and day» (localStorage `bioclock:expanded`); engine words changed; Do now removed from `MoonDial`. The day-part arc carries no words (the engine has none for parts of the day).
- 2026-11-22 14:49: Sasha: default shows only the dial; the toggle cycles dial → text → + Year and day → dial. Placement asked; picked the map's top-right corner (also clears the Moon Focus line running under the CAFÉ label).
- Three views + village placement built (issue #385, 2026-11-22): `BiologicClock` takes `view` 1/2/3 (`onCycleView`, round `+` / `−` control under the dial, localStorage `bioclock:view`; the v5 key `bioclock:expanded` migrates: «1» → view 3, «0» → view 2). The village mounts `MoonDial` as a watch in the top-right of `vl-frame` (dial 128 px, 96 px on a phone; Moon Focus moved into the card, view 2 onward; sky moon steps left of it; offset below the fixed language pill). Character sheet: same component, `placement="inline"`.
- 2026-11-22 21:06: live review (two-part analysis in chat) → «Improvements v6» section; Sasha asked for the spec. Next: mockup, his yes, then build.
- 2026-11-22 21:08–21:09: Sasha «делай» (Year names A) and Readying → Prepping everywhere; mockup v6 made.
- Built v6 (issue #405, 2026-11-23): `BiologicClock` rewritten to the v6 grammar (lived 35% / ahead 85% / now ×2.5 on every ring, addressed centre words, Day + Year rings outside in view 3 with the viewBox growing outward, Sun through a circular mask, card grid per ring, the dial is the control with Enter/Space). The view is remembered per place (`bioclock:view:village`, `bioclock:view:profile`; a place without its own key starts from the shared `bioclock:view`). Moon Focus is `MoonFocusLine`, under the Moon block in the village card and, via `ProfileClock`, in the profile card. `Readying` → `Prepping` in the engine copy. Not checked in a browser from CI: look at it live on desktop and a phone (5-second test) before closing the issue.
- Built v6.2 (issue #434, 2026-11-24): items 1–10. Centre: small caps address over each word (`FULL MOON` / `TUESDAY`, 11 px, ring colour) and the Moon / Week blocks keep their grid; the dial gets a `+ tap` chip (view 1 only, 24 px, out of the tab order) and a glow on hover / focus; the village caption takes its Full Moon word from the engine (`phaseWord(MOON_PHASES[4].energy)`, «Harvesting»; `phaseWord` now lives in the engine); `Next: Waning Gibbous in 3 d 4 h`, `before … · next …, in …` (week: `tomorrow`; year: days to the next season); engine copy for Full Moon and Tuesday changed (also Equilibrium); `YEAR` / `DAY` curved labels on the two outer rings and a gold dot before «Today: …»; one invitation (signed out: `Sign in to see your year and Moon Focus`, no birthday line; signed in: `Moon Focus: name it in Equilibrium →`); chakra colours lightened for WORDS only until they reach 4.5:1 (Monday indigo, Tuesday red), track colours unchanged; spaces between adjacent label / word pieces; the card scrolls whole into view (end if it fits, start if taller than the screen). The «before … · next …» line moved from the right of the word to its own row under it (it no longer fits beside it). Not done: waxing / waning captions on the village («Build», «Digest») are bucket verbs over three engine words each, so they were left. Looked at in headless Chromium from CI (desktop); phone and live not checked.
- Built v6.3 (issue #448, 2026-11-25): items 1–5. (1) The open village card is a solid `#070b16`; on a phone `MoonDial` measures how far the watch runs below the map frame (`clockPush`, ResizeObserver, breakpoint 767 px) and the Village adds that much `margin-bottom` to `.vl-frame`, so the card pushes «YOUR NEXT MOVE» down instead of covering it (checked in headless Chromium 390x844, guest, views 2 and 3: ENTER and the Entry Portal title sit fully below the card). (2) The Moon line below the word is `before <word>` only (the header keeps `Next: <phase> in <time>`); Week and Year keep «· next …» because their headers carry no next. (3) A guest's view 3 has no year block; the day line has its own `DAY` block (for signed-in players too, no longer inside the year block). (4) `YEAR` / `DAY` are 11 px, each on its own ring at its own angle in the upper half (moved clear of the ring's own dot), with the ring stroke cut under the letters. (5) The centre `<g>` is `aria-hidden` (the dial's name carries the words: «Waxing Gibbous, Prepping, Saturday, Structure»); card rows get a visually hidden «, » (`.bio-clock__sr`) between pieces, since flex rows drop plain spaces. Not checked: live site, desktop and signed-in views in a real browser.
- Built Rings v7 (issue #532, 2026-11-26): items 1–8. `BiologicClock.tsx`: `RingSegment` draws every segment as a full-width band for what is ahead (Light flow gradient along the arc on Moon and Week; flat on Day and Year) and a thin flat line (30% width, opacity .85) for what is lived, split at now; Moon r 84 / stroke 15, Week r 56 / stroke 10, gaps 0.004 turn, butt caps; Moon colours by illumination (`MOON_SEGMENT_COLOURS`); dark disc `rgba(6,9,20,.9)` r 100. View 3: Day r 103 (stroke 18.4) and Year r 126 (stroke 22.5) so that, with stroke 15·r/84, they clear the ring inside (the spec gave the stroke rule, not the radii); the viewBox pad is 38 (276 wide, `--bc-grow` 1.38), so Moon and Week keep their size; the Day / Year moving dots are gone (the thin-to-full junction marks now); an empty year is a thin dotted line. Small planets r 5.5 (fit the 10-wide Week stroke); lived small moons / planets 45%. Neutral names: `src/lib/moonPhaseNames.ts` + catalog `moonPhase.0–7` (en / ru / es; `waterFace.phase.*` updated too); engine names stay as keys. Left alone on purpose: `supabase/functions/equilibrium-telegram` (Telegram message shows `moon.name`), the prompt examples in `generate-equilibrium-v2-synthesis`, and the separate `equilibrium/` app source (its built bundle is in `public/equilibrium/`). Checked in headless Chromium at 390 and 1280 on /village (views 1 and 3, guest); /game/me/overview not opened (needs sign-in).
- Built Rings v7 item 9 + craft layer + word ring + centre words v8 (issue #574, 2026-11-28; PR #541 merged in, closes it). **Item 9:** Year = four seasons in their own colours (`SEASON_COLOURS`: Seeding #6f8fd8, Sprouting #6cbf7a, Fruiting #eb8a3d, Harvest #b5503f; my pick, one table to change), each flowing into its neighbour; Day = one gold arc in 8 sub-bands, gold #f2c46b → amber #c4812a towards the end of the day; both carry the inlay and silver wire. **Craft layer:** a clay disc behind the dial (`clay-{wheel,dry,moonlit}.webp`, only the active one loads; the tile has the Moon and Week grooves baked in at the Rings v7 radii, so only Year and Day get SVG grooves, and in view 3 the tile sits in a wider disc of plain clay), inlay = urushi hairline + stone at 80% width + core + bevel glint + shade, lived = silver wire + hair + trace of the colour, hand-cut ends (stable ±0.1°), moonlight (CSS brightness 0.55–1 on the dark finish, glints opacity, sheen side). Active moon r 11 centred 1.5 inside the Moon ring; today's planet also r 11 (v27). **Finishes + side button:** `bioclock-finish` in localStorage, default Moonlit; button 18×68 px at a 260 px dial (scales), own look (stone pad with a seat line, three dots, no red ring), hit area 60×112 px, 200 ms cross-fade. **Word ring and emblem:** `wordmark-{finish}.webp` and `emblem-{2x,3x}.webp`, rendered by `scripts/bioclock-assets/`. **Centre v8:** Philosopher Regular + Bold woff2 (19 KB each, Latin + Cyrillic) in `public/fonts/`, four lowercase lines at -15.5 / -10 / +10 / +15.5% of the dial, font 5% of the dial and never under 12 px; a longer word is squeezed sideways to fit inside the Week ring, never made smaller; engine and `en` words changed (`phaseWord` now returns the whole term before « · », so «Clarity & comms» and «Fun & beauty» stay whole). `size` prop on `BiologicClock`, `MoonDial`, `ProfileClock`. **Deviations to look at:** (1) ~~stand-in emblem and lettering~~ resolved in this PR: `emblem-{2x,3x}.webp` come from Sasha's 1254 px original (`scripts/bioclock-assets/emblem.py`, white keyed to transparent, only scaled down) and `wordmark-{wheel,dry,moonlit}.webp` from the approved hand-carved v5 (`scripts/bioclock-assets/wordmark.py` runs `src/carve7.py` + `carve4.py` unchanged, turns the carve into a transparent overlay per finish and bends it onto the ring: centre radius 68.8, letter height 8.2, tracking 0.30, start 3.2 units clockwise of 12 o'clock). Philosopher is only the centre words now. The word spans about 3–63° (v5's letters are narrow, 0.53 of their height), not the ~130° the sketch above guessed; the v22 mockup runs about 0–75°. (2) Beige finishes are never dimmed by moonlight: dark ink on that clay is 4.7:1 at full brightness and drops under AA as soon as it dims; the dark finish dims 0.55–1 as specified. (3) Moonlit has a soft dark plate (34% at the centre fading out at the Week ring) under the words so Thursday's #c9b6ff reaches 4.5:1. (4) Beige Thursday is #4a2a78 darkened to AA (3.7:1 as given on the measured tile). (5) Glints do not shift with the pointer (optional in the spec). (6) The moon-is-up test for the sheen side is an approximation from the phase and the local hour.

- Built Year and Day v9 + Bezel index v1 (issue #608, 2026-11-28). **Rings:** Day r 108, Year r 121, stroke 3 for lived AND ahead (lived 28% opacity, no glow; ahead = three stacked wider strokes at 7 / 11 / 20% under the core, plus a hot centre line: no SVG filter, no canvas, so Safari draws the same), four sections each with the dial's gap (0.004 turn at each end), now dot with a gradient halo. Day parts are equal quarters from midnight (night 0–6, morning 6–12, day 12–18, evening 18–24; colour = gold → amber at the middle of each quarter); a 16:38 reading is therefore «day / day». The clay disc is dial-sized in view 3 (the layer is inset by `--bc-k`; the old carved Year / Day grooves, inlay and the curved `YEAR` / `DAY` letters are gone). **Labels:** `year` + season, `day` + part of the day, Philosopher regular + bold, 12 px floor (5.5 viewBox units above that), colours lifted to 4.5:1 on the night colour under a dark halo; each sits in the corner quadrant of the view-3 square nearest its dot, as close to the dial as the Year glow allows; hidden under a 240 px dial (the 200 px village). A guest's Year is the empty dotted track with no dot and no label. **Bezel:** side button, its CSS and its padding removed; 256 knurl positions (237 drawn: a clear patch ±13° round 3 o'clock) as a dark cut + light lip at r 94.8–97.8; points at 81° / 90° / 99° on r 95.75; the light is one group rotated about the centre (350 ms ease-out), the gem breathes 8 s (0.85–1); the hit band is a stroke-only circle ≥ 44 px thick (35% inside the rim, the rest outside), the button's own box takes no taps; a tap steps once, a drag steps once per 16° travelled (either direction), Enter / Space step; `vibrate(8)` unless reduced motion. **Not done:** the optional stone-click sound (needs your yes to play sound by default). Not checked: signed-in views (profile with a real birthday was checked in a harness, not behind sign-in).

## Word ring: ЭКВИЛИБРИУМ (decided 2026-11-26)
- Sasha 17:40 approved the hand-carved wordmark look (v5: straight stems; a growing sine wave only on horizontal bars, Э middle bar, Б top bar, А middle bar; small elegant feet to the right on the bottom ends of К, Л, И; В bottom-left corner runs along the floor; round, slightly heavier ends; micro roughness). Sasha 17:41: «ставь вариантом три» = variant C.
- Variant C: the word sits in the gap between the Moon and Week rings, radius 68.8/200 of dial size, letter height 8.2/200, compact arc starting at 12 o'clock and running clockwise (about 0–130°), tracking 0.30 of letter height. Carved into the clay (same light as the dial: from upper left), never a flat text label. The active moon and planet orbs draw above the letters.
- Centre: Sasha's muted gold solar emblem, 26/200 of dial size, small shadow; phase words above it, day words below (v22 layout). v23 (36/200) tried and rejected 2026-11-27: text lost its harmony. Ship the emblem from his 1254 px original as 2×/3× WebP, never upscaled.
- Built as one pre-rendered transparent WebP per finish (wordmark arc with its carved shading), not as a runtime font. Mockup: bioclock-v22-word.jpg.
- Ships with the craft-layer issue.

## iPad clock stage on /equilibrium — concept and spec (APPROVED 2026-11-26 17:45 «да!»; backgrounds decided 17:54)
Ask (Sasha 2026-11-26 17:40): the same clock, same function and design, full screen on a black iPad screen; game shell collapsed; on /equilibrium.

### What is on /equilibrium today
- `/equilibrium` is only a redirect to `/build/equilibrium` (App.tsx). `/build/equilibrium` is the Equilibrium product page (EquilibriumV2Page): synthesis, PDF, Telegram, Products page link, the village dial link (MoonDial → /build/equilibrium), Sections panel row. It stays.
- Dead code: `src/pages/EquilibriumPage.tsx` (no route uses it) and `public/equilibrium/` (an old standalone build: index.html + assets). The static folder would also answer `/equilibrium/` with a trailing slash and shadow the new page.

### Concept architecture
1. One clock. The stage renders the existing `BiologicClock` with the same engine (`getAllCyclesV2`), finishes button, dial tap cycle (dial → words → Year and Day → dial), word ring, emblem. The only new input is its size.
2. Stage page `ClockStagePage` at `/equilibrium`, inside `GameShellV2` with `hideLogo`, no background video, pane 2 closed and pane 1 rail folded on entry, its restore toggle kept (one small control in a corner).
3. Stage in full-moon light, not black (Sasha 17:45 «только не черный фон, а FULL MOON LIGHT»): a soft radial moonlight field behind the dial, CSS gradient only, no image; three shades from mockup stage-v1: A moonlit night, B full-moon light (default), C pearl. Decided (Sasha 17:54): a tap anywhere outside the dial cycles the background A→B→C→A (cross-fade 400 ms, none with reduced motion; localStorage `bioclock-stage-bg`); the side crown keeps cycling the dial finish (wheel, dry, moonlit) exactly as on the village. Taps on the dial itself keep the dial → words → Year and Day cycle. Formerly: black stage, background #000; dial centred, size = 92% of min(viewport width, viewport height), respecting safe-area insets; works in portrait and landscape and re-centres on rotation. The open words card and the Year and Day view fit inside the same square.
4. Full screen: one small button in a corner, fades after 3 s without touch, comes back on touch. Calls `requestFullscreen` on the stage (webkit-prefixed fallback). If the browser refuses, the page still works as a black stage; the tip line says «Add to Home Screen» for a chrome-free view (web manifest `display: standalone` already or added for this route).
5. Screen stays on: Screen Wake Lock API while the stage is visible; re-acquire on `visibilitychange`; release on leave. No fallback video trick.
6. Time: the clock recomputes once a minute and on wake; nothing else polls. No network after load except the existing birthday read.
7. Who: signed-in player = all four rings from their birthday. Guest = the same guest behaviour as on the village (Year ring needs a birthday).
8. Screen care: the whole dial shifts by up to 2 px every 10 minutes (OLED iPads); brightness stays as the finish defines.
9. No new assets; the craft layer and word ring arrive through their own issue and show here automatically.

### Removal (recommendation)
- Keep `/build/equilibrium` and the Equilibrium product untouched.
- Replace the `/equilibrium` redirect route with the stage.
- Delete `src/pages/EquilibriumPage.tsx` and `public/equilibrium/` after a repo-wide grep shows no import or link (2026-11-21 snapshot: none).
- Update the path lists that name `/equilibrium` (SiteLogo.tsx, GameShellV2.tsx, shellRoutes.ts) so the stage gets: logo hidden, no video, nav collapsed.
- External links to `/equilibrium` that expect the product (old posts, emails) will now land on the clock; the stage carries one small text link «Equilibrium →» to `/build/equilibrium` in the restore corner.

### (history; law: clock/README.md) Done when
On iPad Safari, `/equilibrium` shows only the clock in full-moon light; full screen works from one tap; the screen stays on for 30 minutes; finish button and dial taps work as on the village; the shell opens from its toggle; `/build/equilibrium` still works; `/equilibrium/` no longer serves the old static app.

## Concept: realistic inlay and light through it (NOT APPROVED FOR BUILD, 2026-11-26)
Ask (Sasha 17:53): make the inlaid pieces more real, and the light passing through them more real.
1. Real stone, one per segment colour: malachite (green), carnelian (red/orange), lapis (blue), amethyst (violet), citrine (yellow), moonstone (Moon ring). Each a small photographed-style texture with its own banding and inclusions; one sprite of six tiles, about 20 KB WebP total, tiled along the arc so no two segments look stamped.
2. Thickness drives colour (how real translucent stone behaves): thin edges are lighter and clearer, the centre is deeper and more saturated. One radial gradient per segment over the texture.
3. Light from within, not a glow on top: the groove floor under ahead segments is lit, so colour spills a little onto the clay walls of the groove in the segment's own hue. No outer halo (replaces the Jupiter purple glow).
4. Moon as the light source: one moving highlight along each ring, placed at the real moon direction for the user's local time and as strong as the moon's illumination (full moon = bright cool sheen, new moon = almost none).
5. Seating: a hairline dark gap between pieces and clay on the shadow side, a thin bright lip on the lit side, a tiny resin meniscus at segment joints. Width varies ±0.3 px so the cut looks hand-made.
6. Now point: the inner light is strongest at "now" and fades toward the end of the ring, as a very slow drift (12 s loop, CSS gradient only, off with reduced motion). Lived segments stay silver wire.
7. Cost: about +20 KB for the stone sprite plus CSS; no WebGL, no canvas. Supersedes the roast's single grey mineral tile if approved.

## Phase and day words: Sasha's cursive (direction, 2026-11-26 17:53)
- All lowercase (it's just a word): "full moon", "harvesting", "thursday", "expansion".
- Font: Sasha's own handwriting (cursive), bold for the phase and day name, regular for its meaning. Source: a sheet in his hand with the alphabet and every word the clock shows; vectorised into one font (latin + cyrillic + spanish accents). Replaces the roast's Cormorant Garamond proposal.
- Legibility floor: on the 200 px phone dial the words are about 12 px; cursive needs strong strokes there, so bold stays heavier than the reference.


## Concept: phase and day words in Sasha's cursive (sketch v24, NOT APPROVED FOR BUILD)
Sasha 2026-11-27: a font for every reading. Moon: 8 names + 8 energy words. Week: 7 names + 7 energy words. All lowercase. Name and energy in ONE size; name bold, energy thin. He writes the words by hand; we vectorise them (fixed word images per finish, or a small font from his letters).
- A: cursive name bold + cursive energy thin (Caveat used as a stand-in for his hand).
- B: cursive name bold + energy carved like the ЭКВИЛИБРИУМ wordmark and filled with metallic-neon light as paint in stone: moon words pearl-silver, day words in the planet's colour (Thursday violet). Comfortaa is a stand-in for carved letters.
Words: moon (Sasha 2026-11-28, decided; Equilibrium MOON_PHASES lead word changes too) new moon/clearing, growing crescent/resourcing, growing half/clarifying, almost full/prepping, full moon/harvesting, past full/celebrating, fading half/intending, fading crescent/planning; week (Sasha 2026-11-28, decided; one engine, so Equilibrium PLANETARY_DAYS copy changes too) monday/envisioning, tuesday/action (kept, Sasha 11-28), wednesday/clarity & comms, thursday/expansion, friday/fun & beauty, saturday/structure, sunday/renewal. Mockups bioclock-v24A, bioclock-v24B.

Roast of v24 (2026-11-28): A 7/10 (calm, one voice, but stand-in Caveat is slanted and narrow vs Sasha's upright round hand; thin line at ~11 px on a 200 px dial is at the legibility floor). B 6/10 as drawn (three type voices: carved caps, cursive, geometric; halo blurs at small size; neon reads digital on matte clay; silver word has less contrast than A). Proposed C: one voice, his cursive for both; energy word as a hairline groove in his hand filled with soft light inside the groove only, no halo; pearl for moon, planet tint for day.
Sketch C (2026-11-28, Sasha «Да!» to drawing it; NOT APPROVED FOR BUILD): name in cursive bold; energy in cursive as a hairline groove filled with soft light inside only (lit cut edge, inner wall shade, no halo). Mockup bioclock-v25C. Check: on the 200 px phone dial the groove effect disappears and reads as thin light text (same as A, slightly dimmer); the inlay reads on profile 320 px and iPad stage.
Cursive dropped (Sasha 2026-11-28 «Курсив не выглядит хорошо. Давай просто подберем подходящие по вайбу шрифты»). Font sheet v26 (NOT APPROVED): Cormorant Garamond, Jost, Alegreya Sans, Philosopher, all OFL with Cyrillic; name bold, energy light, one size, lowercase. Recommendation: Jost (monoline like the carved wordmark, clearest at 200 px); Philosopher as the warmer backup.

## Centre words v8: Philosopher (APPROVED FOR BUILD, Sasha 2026-11-28 10:01 CST «делай ставь на сайт»)
Mockup: [v27](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v27.jpg) · [centre](../../02-strategy/research/iconic-mechanics/mockups/bioclock-v27-centre.png). Replaces the cursive direction and sketches A/B/C.
1. Font: Philosopher (OFL, Google Fonts), Regular + Bold, self-hosted woff2 in `public/fonts/`, subset Latin + Cyrillic, `font-display: swap`. Used only for the centre words.
2. Four lines, all lowercase, one size: top = moon phase name (Regular), moon energy word (**Bold**); emblem (26/200) at the exact centre; bottom = weekday name (Regular), day energy word (**Bold**). Energy is bold, the name is not.
3. Symmetric about the dial centre: line centres at −15.5%, −10%, +10%, +15.5% of dial diameter. Horizontally centred on the dial centre. Font size 5% of dial diameter, never under 12 px.
4. Colours: moon lines pearl rgb(239,233,220); day lines in the day's planet tint (Thursday rgb(201,182,255); other days: the existing planet colour lifted to ≥4.5:1 on the dial).
5. Energy words (English; engine lead words, also Equilibrium): moon New Moon clearing · Growing Crescent resourcing · Growing Half clarifying · Almost Full prepping · Full Moon harvesting · Past Full celebrating · Fading Half intending · Fading Crescent planning. Week Monday envisioning · Tuesday action · Wednesday clarity & comms · Thursday expansion · Friday fun & beauty · Saturday structure · Sunday renewal. Change only the lead word of each energy string in `src/lib/equilibrium-cycles/index.ts` and the `en` locale values; keep keys and stored values; ru/es values unchanged until Sasha sets them.
6. All screens: phone 390 px (dial 200 px), tablet 768/1024, desktop 1280+, iPad stage.

## Year and Day v9: plasma rings (approved by Sasha 2026-11-28 15:46 MST, «Делай»)

Mockup: `docs/02-strategy/research/iconic-mechanics/mockups/bioclock-v28-yearday.jpg` (sketch; the change below to lived parts wins over the sketch).

- The dial stays exactly as it is live now (Moon and Week rings, clay, words, emblem). Moon and Week are not changed (Sasha 15:33).
- Year and Day become two thin glowing rings outside the dial rim, like plasma light around the dial. Day is the inner one, Year the outer one. Both start at 12 o'clock and run clockwise.
- **Lived and ahead have the same thickness.** Ahead glows (soft outer glow, CSS `box-shadow`/SVG blur pre-rendered or `filter: drop-shadow` on a static element, no WebGL/canvas/runtime filters on every frame). Lived is the same width, dim (about 25–30% opacity, no glow).
- **Both rings are cut into 4 sections** with small gaps: Year = 4 seasons from the birthday (Seeding, Sprouting, Fruiting, Harvest, colours from `SEASON_COLOURS`); Day = 4 parts of day (night, morning, day, evening; gold → amber). The section gap is the same as the dial ring gaps.
- A small bright dot marks now on each ring.
- One short label per ring near the now dot, Philosopher: «year» (regular) + current season (bold); «day» (regular) + current part of day (bold). Same contrast rule (≥4.5:1, ≥12 px). The labels may be hidden on the 200 px village dial if they collide; keep them on the profile and on `/equilibrium`.
- Shown in the same view as today (view 3 «+ Year and day» on the village and profile; always on `/equilibrium`).
- No clock time, no digits.

## Bezel index v1: ring with a mark (approved by Sasha 2026-11-28 15:49 MST, «да! только культово»)

Replaces the side button (finish switch). Mockup: `docs/02-strategy/research/iconic-mechanics/mockups/bioclock-v30-ring.jpg` (v29 was rejected as too faint: ticks ran into the dial, points barely visible).
- **Visibility rule (Sasha 15:49):** the ticks sit only on the outer rim band and never cross into the rings; the three points are clearly visible at every size: gold-rimmed sockets (≈12% of the bezel band larger than a tick), the lit one a glowing warm gem with a visible halo.

Primitive: the control is the object itself, a ring with a mark. The clock is made of rings and points, so the finish switch is too.
- **Remove the side button** entirely. The outer contour of the dial stays a perfect circle; nothing sticks out or overlaps.
- **The rim becomes a bezel:** fine knurl ticks carved into the outer clay rim (about 240 ticks, carved like the ring grooves, quiet).
- **Three inlaid points at 3 o'clock** (at −9°, 0°, +9°): the three finishes (wheel, dry, moonlit). The current one is a lit warm-pearl gem; the other two are dark inlaid points.
- **Iconic moment (the signature):** tap anywhere on the bezel, or drag along it, and the light travels along the bezel groove from the lit point to the next one (≈350 ms, ease-out), the clay finish cross-fades underneath, with one soft click: `navigator.vibrate(8)` where supported and an optional quiet stone-click sound only after a user gesture. The lit gem breathes very slowly (8 s cycle, opacity 0.85–1) so the clock feels alive. `prefers-reduced-motion`: no travel and no breathing, instant switch.
- Hit area: the bezel band, at least 44 px thick on phone. `aria-label="Clock finish: Moonlit clay. Tap for next"` moves to the bezel; keyboard: Enter/Space cycles.
- localStorage `bioclock-finish` unchanged.

## Crown v2 (Sasha 2026-11-28 17:08 CST: «Берем айвотч за основу, прилагаем инварианты и элементы культовости»). Supersedes «Bezel index v1» where they differ.

Mockup: `docs/02-strategy/research/iconic-mechanics/mockups/bioclock-v31-crown.jpg`. v30 was rejected: too faint, too thin, barely visible.
- **Base: a Digital-Crown-class crown**, clearly visible like Apple Watch's: a solid knurled cylinder at 3 o'clock, about 9% of dial diameter tall and 3% wide (at a 200 px dial: ~18×6 px, hit area ≥44×64 px), short stem, sits fully outside the rim and never overlaps the dial.
- **Material in harmony with the clock:** warm pewter/clay tone of the bezel, photoreal 3D: cylinder shading, specular highlight, fine knurl grooves, a thin gold seam where it meets the stem, soft drop shadow. Pre-rendered WebP per finish (2×/3×), no runtime filters.
- **Own signature, not Apple's:** no red ring. Instead the crown tip carries a thin **glowing gem band** in warm pearl-gold light.
- **Ring with a mark (invariant):** three inlaid points in gold-rimmed sockets on the rim just above the crown (at about −21°, −15°, −9°): wheel, dry, moonlit. The current one is a lit gem with halo; it breathes slowly (8 s).
- **Cult moment:** press the crown (or drag it vertically, like turning it) → it depresses 1 px, the light flows along the rim groove from the lit point to the next one (≈350 ms ease-out), the clay finish cross-fades, soft click (`navigator.vibrate(8)` where supported). `prefers-reduced-motion`: instant switch, no breathing.
- Bezel knurl ticks from v1 are dropped (the crown is the turn affordance). aria-label and keyboard as in v1; localStorage `bioclock-finish` unchanged.

## Crisp v1: one rendering system (Sasha 2026-11-28 17:09 CST, «Бери все в работу»)

Observed on `/equilibrium` full screen on a laptop (dial ~1100 px): the clay dial is pixelated (texture upscaled), the ЭКВИЛИБРИУМ word ring is blurry, and raster parts (clay, baked grooves, wordmark) clash with sharp vector parts (ring arcs, orbs, words). Goal: every part equally crisp at any size from 200 px to 1400 px, one visual language.
- **Geometry is vector, material is texture.** All grooves, ring channels and segment gaps are drawn in SVG at the dial's real size (no grooves baked into bitmaps). The clay material is a seamless high-res tile (≥1024 px, WebP) repeated at 1:1 device pixels via `background-size` in px, never stretched to the dial size. Grooves get their depth from vector inner shadow (two offset strokes, light and dark), not raster.
- **Bitmaps only where they must be** (planet and moon photos, emblem, wordmark): served via `srcset` at 1×/2×/3× of their real displayed size, with a 4× (≥1600 px) source for the full-screen stage; never upscaled. Wordmark ЭКВИЛИБРИУМ: render from `carve7.py` geometry as SVG paths (preferred) or at 4×; edges must be as sharp as the Philosopher words.
- **One lighting model:** the same light direction (top-left) and the same shadow softness for clay grooves, orbs, crown and words.
- On `/equilibrium` hide the «+ tap» pill and the bottom handle after 3 s like the full-screen button.
- Done when: screenshots at 390×844, 1024×1366 and 1920×1200 full screen show no visible pixels or blur on clay, grooves or wordmark at 100% zoom; Lighthouse performance not lower.
- **Crown v2 amendment (Sasha 2026-11-28 17:11 CST):** the three points sit **along the crown**, on the rim beside it, inside the crown's vertical span (top, middle, bottom of the crown), not above it. The lit point glows **dim but clearly distinguishable**: soft warm light, small halo, about half the brightness of v31; never a bright spark. Unlit points: dark inlaid sockets.

## Walk-through point fixes (issue #614, Sasha 2026-11-28 22:55 CST; guest, `/equilibrium` and `/village`)

Moon and Week design, words, emblem and finishes unchanged.
1. **Z-order.** The text panel is `position: relative; z-index: 6`; the stage is its own stacking context (`isolation: isolate`) holding the dial (3), emblem (4) and crown (5). Nothing the clock draws can cover the panel. The iPad stage's absolutely placed panel carries the same z-index.
2. **Village panel.** On the desktop map (≥ 768 px) `MoonDial` measures the place labels, the title, «Your next move» and the hint, and slides the open panel (`placePanel`) to the spot that covers no label; place art (the pin's dot ± 44 px) counts 1000× less than a label. If no spot is free at 340 px it narrows to 300 or 270 px. It keeps 8 px from the screen edge and clear of the dial. The dial never moves. A phone keeps the card under the map (labels are in the list there).
3. **Clay.** The tiles are plain seamless 1024 px WebP (`scripts/bioclock-assets/clay_tile.py`), drawn at 512 CSS px and repeated. The grooves are SVG arcs under the rings (stroke width = ring + 1.6, one arc per segment, a dark floor with an inner shadow along the upper-left walls, a pale lip at the lower right, no filter). The baked 384 px tiles with straight-edged dark blocks are gone.
4. **Crown.** Head, stem, shadows and hit box are centred on y = 100 (3 o'clock); the shadow no longer falls below the axis. On `/village` the watch keeps `right: 16px` (the crown sticks out 7.6 px: 8.4 px to the viewport edge); on `/equilibrium` the square leaves room for the crown.
5. **Lights.** Top, middle (on the axis), bottom of the crown, at y = 100 − 6.4 / 100 / 100 + 6.4 on the rim line, sockets r 2.3 (2.7 px clear between two at the 200 px dial). The lit gem is r 1.5 with a halo r 3.7 at 45% (it does not reach the next socket).
6. **Year and Day.** Lived parts are drawn at 62% (was 28%) with a night underlay (core + 1.4) under every section, lived or ahead, so all 4 sections read on both rings on the dark map and on the pale stage. A guest's Year is the same four sections in neutral silver (no season colours, no glow, no dot) instead of a dotted track.
7. **Lilac line.** A mask on the Moon and Week ring groups cuts the thin lines out under every moon and planet disc; the dimmed lived discs show clay through them, not a line.

## Leftovers after #614 (issue #623, guest check 2026-11-29 13:10 CST)
1. **`/equilibrium` panel below the dial.** In views 2–3 the words panel is no longer laid over the dial's lower half: it sits in the flow under the dial's square (8 px gap), the pair centred on the stage. The dial leaves room for it: `STAGE_SIZE_CSS` takes `--stage-reserve` off the height it may use (0 in view 1; `--stage-panel-max` + 20 px in views 2–3, set by `.clock-stage:has(.bio-clock[data-view="2"], .bio-clock[data-view="3"])`). The panel is capped at `--stage-panel-max` = min(420 px, 46dvh) and scrolls inside. Measured (guest, Chromium): panel 8 px under the dial and fully on screen at 390×844, 1024×1366, 1920×1200 in views 2 and 3; on the 1920×1200 stage the dial is ~700 px in views 2–3 (1104 px in view 1).
2. **`/village` crown clearance.** The watch's `right` is 20 px (was 16 px, desktop and phone); the sky moon's offset follows. The crown is not shrunk (dial 200 px). The crown with its soft shadow reaches 8.7 px past the dial, so the gap to the viewport edge is 11.3 px at every width checked (360–1920); the 8 px rule now counts the shadow, not only the head. The reported «~3 px» did not reproduce here (7.3 px incl. shadow, 8.4 px head only, before the change).
Tests: `BiologicClock.test.tsx` (4b, 4c) and `e2e/tests/clock-panel-623.spec.ts`.

## Live bugs after #625 (issue #626, Sasha's laptop screenshot 2026-11-29 13:20 CST, signed in, menu expanded; guest check 14:52 CST)
1. **Dial fits its box.** `STAGE_SIZE_CSS` (`src/lib/clockStage.ts`) = min(box width − margins, box height − margins − what sits under the dial) ÷ the view's outward growth (`--bc-grow`: 1 in views 1–2, 1.38 in view 3). The box is `.clock-stage` itself (`container-type: size`), so the numbers are the width and height the shell leaves it, with the menu open or folded. Before: `100vw` / `100dvh` ignored the menu and the shell's top bar, and view 3 added 1.38× on top. Margins 16 px; the width leaves 1.08× for the crown (3.8% on one side of a centred dial). The dial is centred in the box.
2. **No second panel on /equilibrium.** `GameShellV2` takes `hideSectionsPane`: pane 2 and its expand strip are never drawn, and the rail seam stays as the one chevron. Before: the page started with the rail folded and pane 2 closed; the first click unfolded the rail and the rail seam disappeared (it showed only while pane 2 was open or the rail folded), leaving the strip that opened pane 2. Pane 2 has no rows here, so it was an empty dark column with no control to close it.
3. **Week words.** `village.clock.dayWord` (en, ru, es): Monday Envisioning, Tuesday Action, Wednesday Clarity & comms, Thursday Expansion, Friday Fun & beauty, Saturday Structure, Sunday Renewal. Keys 0–6 unchanged. The «before … / next …» line reads the same table (it read the engine's English). `supabase/functions` untouched.
4. **Panel fully below the dial.** The reserve under the dial is a fixed height per view (view 1: the «tap» chip; view 2: panel cap 340 px or 42% of the box; view 3: 400 px or 46%) and the panel scrolls inside its cap, so the two cannot overlap at any size. The panel's width follows the box, not the dial, so there is no size feedback loop.
5. **No «day / day».** When the part of the day has the ring's own name («day», about 12:00 to 18:00), the Day label is one bold line instead of the same word twice.

Not changed (by decision): Moon / Week ring design, emblem, finishes, crown look. Left as is, for Sasha: the Moon block's «before …» line still reads the engine word (Resourcing) while the centre reads the locale word (Gathering) for the second phase.
Tests: `BiologicClock.dayWords.test.tsx`, `BiologicClock.test.tsx` (4, 4c, 4d), `clockStage.test.ts`, `ClockStagePage.test.tsx`, `shellWave3.test.ts`, and `e2e/tests/clock-stage-626.spec.ts` (1280×800, 1440×900, 1920×1200, 1024×1366 with the menu open and folded; 390×844; guest).

### Finish fixes after the live check (Sasha «Да делай», 2026-12-06 12:54 CST)

Live check of #660 on /village (guest, 200 px dial) found three gaps. Fix only these; nothing else changes.

1. **Guilloché must be visible.** At 200 px the centre plate reads as a smooth grey disc. Raise contrast until the engraved rose is clearly seen at 200 px and at 1280 (target: opacity about 0.45 on moonlit, stroke about 0.3 units, or whatever reaches that), while the centre words stay fully readable (no line crosses inside a word's box at full strength; dim under the words if needed).
2. **Rim seam must read blue, not white.** Keep it thin and inside the rim. Shift the core toward a clear moon-blue (for example `#b8cdff`) and strengthen the `#5a78aa` glow so the blue tint is visible at 200 px. It must still not touch or tint the Year ring.
3. **ЭКВИЛИБРИУМ must stay readable where the lit moon segment crosses it.** Position, size and letter shapes stay exactly as now. Draw the word ring above the lit segment and give the letters a soft dark under-edge (or local dimming of the segment under the letters) so they keep contrast on the cream light. Check its reading direction is unchanged.

Crown: no change in this pass (its details are fine when zoomed; size is a separate decision).

## Calibration against the approved concept (2026-12-07)

Sasha 2026-12-07 11:01 CST: «посмотри на результат через призму утвержденного концепта… найди расхождения… что уже было реализовано и хорошо, но мы откатили случайно… составь спеку… архи скрупулезно». Template: [calibration.md](../../templates/calibration.md) v1.1 (W1 → W2 → W5 → W7). Object: the live clock after #661 (main `c83d363`), `/village` and `/equilibrium`, guest, local Chromium 390×844 (touch) and 1280×800 (mouse), en/es/ru, all three clays, all three backgrounds. Etalons, top down: **E1** Sasha's approvals quoted in this spec; **E1-concept** «B. Premium direction» (agreed 2026-12-05 09:03, look not yet approved) and sketch [premium-v12](../../02-strategy/research/iconic-mechanics/mockups/bioclock-premium-v12.png) (approved 2026-12-05 19:21 for guilloché, crown, rim seam only); **E2** the sections of this spec marked approved for build; **E4** live.
Evidence: [v12 vs live, 1280](../../02-strategy/research/iconic-mechanics/mockups/bioclock-calib-1207-v12-vs-live.jpg) · [clay tiles #578 vs live](../../02-strategy/research/iconic-mechanics/mockups/bioclock-calib-1207-clay-tiles.jpg) · click-through log: 98 checks ([script](../../templates/tools/clickthrough_qa.py)).

### 1. Lost after it was built and good (regressions)
| # | What was live and approved | Lost in | Live now (evidence) | Fix |
|---|---|---|---|---|
| R1 | **Clay with a face.** Craft layer (approved 2026-11-26 13:47/13:48, v15/v17): wheel clay = faint concentric throwing lines and a thrown lip; dry clay = chalky grain, rare hairline cracks, sparkle. Built in #578 (`4829d9f`). | #614 (`1274922`, 2026-11-29): baked 384 px tiles replaced by plain seamless 1024 px tiles to remove baked grooves; the face of each clay went with the grooves. | Tiles are near-flat noise (grey stddev 2.7 moonlit, 3.7 dry, 4.3 wheel); **wheel and dry are almost indistinguishable** at 390 and 1280; no wheel lines, no lip, no cracks. | Ask Sasha first (he said 2026-12-05 «материалы… уже крутые», and premium B says «restored only from real texture, never redrawn»). If yes: wheel lines and lip as vector (SVG, centred on the dial, Crisp v1 rule), grain and cracks as a seamless texture cut from the #578 tiles' groove-free areas, never a whole-disc image (lesson of b0ae69a). |
| R2 | **One grammar on all rings** (v6 2026-11-22; Rings v7 item 4: «same rule on the Week ring and on Year/Day»). | #656 (`64e31f0`, 2026-12-05): Moon switched to «lit = what has passed» (`litPassed`), Week left as «lit = what is ahead». Not in the approved list A.1–A.7; it is half of premium B. | Monday: Moon lights 12 o'clock → now, Week lights now → Sunday. The two rings read opposite. | Finish B for the Week (lit = passed incl. today, ahead = dark channel), so both rings speak one grammar again. Needs Sasha's yes (main screen); alternative: return the Moon to «lit ahead». |
| R3 | **Moon Focus line** (v6 item, approved 2026-11-22; village card and profile). | #652 / #656 (A.2 «Text panel removed»): it lived in the panel. | Nowhere on /village, /equilibrium or the profile clock. | Ask: keep gone, or one line under the door («Moon Focus: …» / invite). |
| R4 | **Time to the next moon phase, previous and next phase, meanings** («What it is», line 1 of this spec). | Same: the text panel (A.2, approved). | Only behind the door «Open Equilibrium →» (/build/equilibrium). | Decide where the promise lives now; then fix «What it is» and «Done when» (see D1). |
| R5 | **Crown hit area ≥ 44×64 px on screen** (Crown v2; #623 kept the watch 20 px from the edge). | #658/#660 crown band and the hit rect growing outward. | /village: hit rect 44×64 but only **20 px of its width inside the viewport** at 390 and 1280 (x 1260–1304 / 370–414). Taps on the visible crown work. | Grow the hit rect inward (over the rim, still taking no dial taps) or move the watch so the full 44 px is on screen. |

### 2. Deviations from sections approved for build (E2)
| # | Etalon line | Live | Fix |
|---|---|---|---|
| A1 | Crisp v1: «wordmark… SVG paths (preferred) or 4×; edges as sharp as the Philosopher words». | `wordmark-*.webp` are 1000 px; on /equilibrium 1280 the dial is 716 CSS px = 1432 device px, so the word ring is upscaled and softer than the words. | Wordmark as SVG paths from `carve7.py` geometry (or a 2048 px source with srcset). |
| A2 | Finish fixes 2026-12-06 item 1 «engraved rose clearly seen… words fully readable» + sketch v12 (fine rose under the words) + premium roast «no moiré». | Guilloché at 0.45 reads as a coarse grey net at 1280 (moiré), and three dark rounded plates sit behind the word lines (not in v12). | Finer, denser rose at lower contrast that scales with the dial (constant on-screen line pitch), the dimming under the words as a soft vignette, not plates. Compare with v12 at 390 and 1280. |
| A3 | Ancient-futurist finish item 3: seam «just inside the outer electrum rim, ≈ 2–3 px at 1280, ≥ 1 px at 390». | At 1280 the blue reads as the outermost edge of the dial with a wide outward glow; no electrum rim outside it. | Seam inside a visible electrum rim; glow inward-weighted; measure 2–3 px at 1280. |
| A4 | Labels: «Clock finish: {name}. Tap for next» (Bezel/Crown v2, a11y) and every player-facing line in en/es/ru (calibration §10). | Keys `village.clock.finish` and `village.clock.finishName.*` exist in **no** locale; es and ru read English. | Add the keys in en, ru, es. |
| A5 | iPad stage: «logo hidden… nav collapsed… shows only the clock». | Phone /equilibrium: shell top bar with logo, menu and the section name **VILLAGE** («ДЕРЕВНЯ»); «Chat with us» launcher on the stage at 390 and 1280. | Section name «Equilibrium» (or none) on /equilibrium; hide the chat launcher on the stage (or fade it with the full-screen button). |
| A6 | Year and Day v9: «one short label per ring near the now dot». | /equilibrium 390, view 3: «day / morning» sits below-right outside both rings, far from the Day dot, touching the Year track. | Place the label in the free corner nearest its dot with the same clearance rule as 1280; if none fits, hide it (as on the village). |
| A7 | #614: the open dial never covers what is around it. | /village 390, view 3 (guest): the Year ring touches the sky-moon disc above the watch. | Sky moon steps aside in view 3, or the watch grows downward. |

### 3. Deviations from the agreed concept (premium B; look still needs Sasha's yes, ship together)
B1 three cycles always visible: live Year only after a tap. · B2 no Day ring: live Day ring in view 3. · B3 no clicks between views: live dial tap toggles. · B4 Moon and Week light what has passed: Moon yes, Week no (R2). · B5 no thin lines in channels: live silver wire in every unlit Moon and Week channel. · B6 Year starts at 12 o'clock on the birthday and lights what remains: built (#658); signed-in view not checked here. · B7 all metal and lettering in electrum, one tonality: crown brass-gold, gold sockets, gold emblem, dark wordmark. · B8 moon glow inside the channel; week as lit metal, not tubes: live week bands are tube-like with no electrum edge (v12 shows thin edges). · B9 clays from real texture: see R1. · B10 no sapphire glint: holds.

### 4. Spec lines that contradict what was later approved (fix the text)
- D1 «Done when» (main) still asks for «one tap opens meaning, previous, next and the time…; a second adds Year and day; a third closes» → after A.2 there are two views and no text. Rewrite with R3/R4's answer.
- D2 «Default view» describes three views, the `+`/`−` control and the readout block. Mark superseded by A.2 and #652.
- D3 «Finishes + side button» still describes the side button and «dial → + words card → + Year and Day». Mark superseded by Crown v2.
- D4 «Where it lives»: «Views 2–3 open as a card dropping down» is gone; add /equilibrium and the profile door.
- D5 Rings v7 item 4 vs #656 Moon `litPassed`: the spec never recorded the Moon flip. Record it here (R2) and choose.
- D6 Crisp v1 «hide the + tap pill and the bottom handle after 3 s on /equilibrium»: the pill is now the door. Decide: does the door fade on the stage?
- D7 Craft layer «lived = silver wire» vs premium B «no thin lines in channels»: B wins when premium ships; until then the wire stays.
- D8 Crown v2 «pre-rendered WebP per finish» vs Crisp v1 «geometry is vector»: live crown is SVG. Keep SVG; strike the WebP line.

### 5. Checked and holding (do not lose)
Same component on both pages (same rings, words, crown, emblem, door); dial tap and Enter/Space toggle 1 ↔ 3 on both; /equilibrium background tap B → C → A → B and dial/crown taps never change it; crown cycles moonlit → wheel → dry by tap and keyboard; door 171×44 px, 8 px under the dial, not covered, → /build/equilibrium; clay and background remembered after reload, view resets by design on both (stage mounts `place="village"`); moon ring order Fading Half at 12; ru/es centre words and door; no horizontal overflow; reduced motion; wake lock, full-screen button, 2 px drift present in code; guilloché visible, seam blue, ЭКВИЛИБРИУМ readable over the lit segment (#661).
Not checked: signed-in views (profile, Year from a real birthday, Year amber vs Day amber), real iPad Safari, 1920 stage.

### 6. Order of work
1. Without new look (bugs against approved text, point fixes): A4, A5, A6, A7, R5, A1, D1–D8 text. One @claude issue, label `hold` (main screen), screenshots at 390 and 1280 for Sasha.
2. Look decisions for Sasha, one sheet: R1 (clay face back?), R2 (one grammar: Week lights the past like the Moon?), R3/R4 (where Moon Focus and «time to next phase» live), A2/A3 (guilloché and seam as v12).
3. Premium B (B1–B10) as its own sketch → yes → issue.
