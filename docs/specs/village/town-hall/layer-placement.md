# Town Hall layer: placement and check (row 32 slice 4)

Card: [R32](../../../tasks/R32.md). Rail: [violet-haze/README.md](../violet-haze/README.md) (layers over the existing renders only; same camera, sun and sea).
Source art: `town-hall-restored-v1.png` (the building), `sketch-day-map-v2.png` (where it stands on the day map; concept only, never ships).

## Layers
`public/game/village/town-hall-layer/{morning,day,golden,night,lunar}.webp`: lossless RGBA, 1024×1024, transparent everywhere except the building.
`night` goes over `map.webp`, `lunar` over `lunar/map.webp`; `VillageMapArt.tsx` picks by the night map it was given. `morning` is not in the issue's list of four but the village has a morning render, so it gets the same layer (otherwise the hall would blink out at dawn).

## Placement box (frame px, 1024×1024)
- **Layer box:** x 562–761, y 123–214 (199×91). Same on every light (alpha is shared). Also in `town-hall-layer/box.json`.
- **Visual centre of the building:** ≈ (662, 168) = 64.6% / 16.4% of the frame, for whoever moves the pin (the pin is not part of this slice).
- Perspective warp of the restored facade (src rect 95,225–1010,745) onto the quad TL (560,118) TR (764,128) BR (764,224) BL (560,227): seen from above, receding to the right. The hall's lower floors and foot are hidden by the jungle's own crowns, so the visible body ends at y ≈ 214.
- **Departures from the sketch (both forced by the shipped renders):** the sketch's box (x 498–770, y 125–277) covers the floating Aether crystal (x 498–557, y 201–261) and the minaret. The hall starts right of the crystal and ends above the minaret's finial (y ≈ 205 at x 682). A soft mask keeps the minaret in front where they touch.

## Repaint v1 (judge FAIL 2026-12-28 02:50 MST: «pasted, not painted»)
| Judge point | What the build does |
|---|---|
| hard rectangular edges | alpha is cut by a canopy mask shaped by the render's own crown texture (high-pass of the day render), on the foot and both flanks; contact shade and jungle colour on half-transparent pixels, so no straight edge and no pale fog |
| daylight-flat exposure in a moonlit scene | per-light exposure and cast: night ×0.36 cool blue, lunar ×0.38 greyscale, golden ×0.86 warm, day ×0.90, morning ×0.92; roofline catches the light, lower floors fall into shade |
| front-on elevation vs aerial perspective | perspective warp (above), 14–18% haze of the local air (sea/hill mix), 8–10% contrast flattening, 0.45 px softness |
| smeared foliage at the base | source palms, trunk, plinth and steps are not used; the foot is hidden behind the jungle's crowns |
| no lit windows | windows rebuilt from a clean amber mask, each lit 62–100%, brighter low in the arch, source mullions kept, bloom on the wall; strongest at night and on Lunar, subtle by day |

## Rebuild and check
```
pip install pillow numpy opencv-python-headless
python3 scripts/village/build_town_hall_layer.py    # writes the layers and box.json
python3 scripts/village/check_town_hall_layer.py    # exit 0 = pass
```
The check composites each layer over its render and requires: 0 differing pixels outside the box, 0 opaque layer pixels outside the box, a painted building inside, the Aether crystal and the minaret's pale pixels unchanged.

## Known limits (for Sasha's eye)
- The hall is a re-lit photo cut-out, not a new painting: facade detail is the restored image's, softened to the map's sharpness. The porch, steps and palms are not shown (hidden by the canopy).
- The right tower's eave still ends at the source's tree line; the canopy and jungle colour soften it, a hard look is possible on the Dry clay finish.
- Pin and tap target are out of scope here (Lovable, `Village.tsx`); the layer is `pointer-events: none`.
