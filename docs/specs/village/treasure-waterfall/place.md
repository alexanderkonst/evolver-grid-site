# Treasure at the waterfall: where it sits in the Village (row 8d, step one)

> **draft, Evolver** · 2026-12-23 · Roadmap row **8d** step one (find the place); feeds row **29** (the ritual: map place + close-up). *(guess)* marks Evolver's reading; Sasha's words are quoted verbatim with the time. Nothing here is built; no `src/` change.
>
> **Sources read:** roadmap rows 8d and 29; [inspiration README](./inspiration/README.md); [Sasha's note 2026-12-22](./sasha-note-2026-12-22/README.md); [five-places-and-villages-2026-12.md](../../../02-strategy/five-places-and-villages-2026-12.md) (the five quarters and five main places); `src/data/villagePlaces.ts` (map image, pin coordinates, elements); `src/components/game/VillageMapArt.tsx` (four light renders, one geometry); `src/lib/__tests__/villageMobileLayout.test.ts` (pins clear of the moon on mobile); the map picture `public/game/village/map.webp` looked at with the pins drawn on it.

## 1. Sasha's words (verbatim)

- 2026-12-19 06:46 MST: «чтобы показать сокровища у водопада, только камень можно заменить на сундук к примеру. Пока точно не знаю куда это пойдет но чую что пойдет. Сделай задачу найти этому место в деревне.»
- 2026-12-19 06:48 MST: «Видишь там какой эффект чудесный? надо его подхватить для этой сцены.»
- 2026-12-22 15:00 MST: «Водопад и сундук с сокровищем (одно предложение уникальности человека)… по сундуку (он будет вместо камня)… Есть место где происходит ритуал - на общей карте, есть оно крупным планом - водопад.»
- His note, same time: «Сокровище у водопада → одно предложение = Кристалл».

So the chest holds the player's Uniqueness in one sentence, the crystal. The earlier guess in row 8d («the harvest of a moon at Celebrating») is dropped.

## 2. What the map is today

The Village map (`/game/village/map.webp`, 1024×1024, pins in % of width/height) is one picture: a white compound of domes on a **jungle hillside**, a lantern path winding between the buildings, a **rocky shore and the sea** below. Eleven pins: Reception (9, 57) on the left, where every guest arrives; Café (16, 44); Quest Board (35, 37); Oracle pool (36, 53); Academy (51, 33); Town Hall (66, 29); Market (67, 51); Fire circle (74, 36); Co-working (83, 30); Workshop (89, 39); House (90, 57) at the right end of the path. The floating crystal sits at about (51, 23).

There is **no waterfall or stream on the map yet.** The waterfall has to be added to the picture, in all four lights (morning, day, golden, night, plus the Lunar night), at the same spot, because every render shares one geometry so the pins line up.

Constraints the place must meet:
- **The photos.** A forest waterfall in a dark gorge, ferns on wet rock, mossy stone at its foot. That is jungle-slope country, not the sea shore and not a terrace.
- **The effect.** «The light should feel found, not lit» (inspiration README): the place should sit in shadow, off the lantern path, so the gold reads against dark.
- **Spacing.** A pin's Lunar aura has a radius of 10% of the map width, so a new pin needs about 12% or more from its neighbours.
- **Mobile.** On a phone the moon sits in the top-right corner; the mobile test asks every pin to be low enough to clear it (y ≥ 28 at 320 px). The top-right is the most crowded corner already (Town Hall, Co-working, Workshop).

## 3. The proposal *(guess)*

**The waterfall falls down the jungle slope above and behind the Café, upper left of the compound; the chest stands at its foot. Pin at about (22, 30). Its quarter: Water.**

| Reason | How the place meets it |
|---|---|
| Matches the photos | The upper-left band is uninterrupted dark jungle hillside with a fold behind the Café's thatched roof; a gorge there reads as natural. |
| Carries the effect | It is the darkest part of the map near a pin, off the lantern path; the gold of the chest is the only warm light in that corner, so it is *found*. On the map it is a small gold glint in the spray; the full effect lives in the close-up (row 29). |
| Ties to the five places | Water is «cycles and connection» (GoBY §25.14), and the waterfall is water. Its nearest pin is the Café, which is already in the Water quarter. One place, one element, as `villagePlaces.ts` requires. |
| Ties to the path | The trail forks from the Café's back stair, uphill, a few steps off the first stretch of the lantern path that starts at Reception: close to where a player arrives, so the treasure is found early in the walk, yet hidden in the green. |
| Spacing | About 15% from Café (16, 44) and from Quest Board (35, 37); far from Academy and the crystal. |
| Mobile | y = 30 clears the moon at 320–767 px; the top-left corner has no moon and no pins. |

**What the place is called and how it opens** *(guess, for row 29 to confirm)*: a plain name, «Waterfall» (Водопад, Cascada), by the 8b rule against grand names. Closed until the top talent is saved, the same lock as the House («your crystal, mission and save file»): the chest has nothing to hold until the player's one sentence exists. Opening the pin opens the close-up scene of row 29.

## 4. Alternatives looked at

| Option | Why not first |
|---|---|
| **Right edge, past the House** (about 96, 48), at the end of the lantern path | Meaning is strong (the end of the path, next to the House that keeps «your crystal»), but the pin would sit within 8–10% of both House and Workshop, in the corner already crowded and nearest the mobile moon. Second choice if Sasha wants the treasure at the end of the walk, not the start. |
| **Rocky shore below the path** (about 50, 75), water falling over the rocks into the sea | The rocks are there, but the photos show a forest gorge, not surf; the shore is the brightest moving part of the map, so the gold would not read as found. |
| **Inside the compound** (by the Oracle pool) | The pool is already the Oracle (Air); a terrace is lit, not a gorge. |

## 5. What this does not decide

- The close-up scene, the chest model and its animation: row 29 (waits on the chest photo from Sasha).
- The exact painted shape of the waterfall in the four renders: the build step, which keeps the one-geometry rule of `VillageMapArt.tsx`.
- Whether the treasure place is a sixth Water place or replaces nothing: it is added as a new place, the eleven stay.

One choice for Sasha is in the [pile](../../../02-strategy/autopilot-pile.md): the upper-left slope above the Café (Evolver's recommendation) or the end of the path past the House.

*Template: conceptual-architecture (structure before look), used for the shape only.*
