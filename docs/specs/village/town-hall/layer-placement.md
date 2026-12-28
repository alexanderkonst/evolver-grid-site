# Town Hall layer: placement and check (row 32 slice 4, v2 after the judge FAIL of 2026-12-28)

## v2 (judge fix)
The judge said v1 looked pasted. v2 of `build_town_hall_layer.py`: leafy, noise-eroded left/right/bottom edges (the jungle grows over the hall; the colour of the hill under each rim pixel is mixed in), roofline corners rounded, no floating islands; a mild keystone and 0.93 vertical squash (aerial perspective like the compound); per-light exposure (night and lunar ×0.42, canopy shade toward the foot), a little air (7-12 % of the hill's colour), a touch of sharpening so the cornices read; lit windows with a soft bloom on morning, golden, night and lunar (lunar: pale grey, the brightest thing on the hill). Layer box is now x 565-769, y 120-226 (`box.json`).
- **Pin:** the `town-hall` place in `villagePlaces.ts` moved from (66, 29), on the compound's tower, to (65, 17), on the building; its label sits 18 px under the dot.
- **Tappable building:** `TOWN_HALL_BUILDING` (`villagePlaces.ts`, % of the frame, covers the layer box) is an invisible link to `/village/town-hall` in `Village.tsx` (`data-testid="town-hall-building-link"`), under all pins. On the phone the moon dial covers part of it; the list below the map still has the Town Hall row.
- **Rail image:** `icons/{,aurum/,lunar/,dao/}waterfall{,@2x}.webp` did not exist, so the rail row showed a broken image. Cut from `waterfall-chest.webp` by `scripts/village/build_waterfall_icon.py`.
Known limit: it is still a cut-out from a photo, now softened; a hand-painted version stays Evolver's call.


Card: [R32](../../../tasks/R32.md). Rail: [violet-haze/README.md](../violet-haze/README.md) (layers over the existing renders only; same camera, sun and sea).
Source art: `town-hall-restored-v1.png` (the building), `sketch-day-map-v2.png` (where it stands on the day map; concept only, never ships).

## Layers
`public/game/village/town-hall-layer/{morning,day,golden,night,lunar}.webp`: lossless RGBA, 1024×1024, transparent everywhere except the building.
`night` goes over `map.webp`, `lunar` over `lunar/map.webp`; `VillageMapArt.tsx` picks by the night map it was given. `morning` is not in the issue's list of four but the village has a morning render, so it gets the same layer (otherwise the hall would blink out at dawn).

## Placement box (frame px, 1024×1024)
- **Layer box:** x 557–779, y 101–229 (222×128). Same on every light. Also in `town-hall-layer/box.json`.
- Restored-image silhouette scaled ×0.235; left edge/base of the plinth at (560, 226).
- **Departures from the sketch (both forced by the shipped renders):** the sketch's box (x 498–770, y 125–277) covers the floating Aether crystal (x 498–557, y 201–261) and the minaret. The hall is narrower (×0.235, not ≈×0.30), starts right of the crystal and ends at y 229, above the minaret's finial (y ≈ 214 at x 682). A soft mask keeps the minaret in front where they touch.
- Pin: `TOWN_HALL_PIN` (63, 20) in `Village.tsx` is unchanged (it is the hidden custom pin; the canonical `town-hall` pin in `villagePlaces.ts` is (66, 29)). The hall's centre is ≈ x 65, y 15.

## Per light
Colour is matched to the existing render by gain on the white walls (half from the compound's sunlit walls, half from the minaret's dome), then exposure and tint: day ×0.95, morning ×0.95 with a 10% mix of the local haze colour, golden ×0.9 warm, night ×0.72 cool, lunar greyscale ×0.8. Lit windows keep their amber at night and are dulled by day.

## Rebuild and check
```
pip install pillow numpy opencv-python-headless
python3 scripts/village/build_town_hall_layer.py    # writes the layers and box.json
python3 scripts/village/check_town_hall_layer.py    # exit 0 = pass
```
The check composites each layer over its render and requires: 0 differing pixels outside the box, 0 opaque layer pixels outside the box, a painted building inside, the Aether crystal and the minaret's pale pixels unchanged.

## Known limits (v0, for Sasha's eye)
- Trees, the bare trunk and palms in the source photo are cut out automatically; where they hid the porch the jungle shows through, so the hall's foot is ragged and fades into the hill.
- The right tower's eave and the right wall are cut at the source's tree line (a straight edge at x ≈ 779).
- The restored image is sharper than the map renders; no blur was added.
