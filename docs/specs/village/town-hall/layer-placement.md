# Town Hall layer: placement and check (row 32 slice 4)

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
