# Town Hall layer: placement and check (row 32 slice 4)

Card: [R32](../../../tasks/R32.md). Rail: [violet-haze/README.md](../violet-haze/README.md) (layers over the existing renders only; same camera, sun and sea).
Source art: `town-hall-restored-v1.png` (the building), `sketch-day-map-v2.png` (where it stands on the day map; concept only, never ships).

## Layers
`public/game/village/town-hall-layer/{morning,day,golden,night,lunar}.webp`: lossless RGBA, 1024×1024, transparent everywhere except the building.
`night` goes over `map.webp`, `lunar` over `lunar/map.webp`; `VillageMapArt.tsx` picks by the night map it was given. `morning` is not in the issue's list of four but the village has a morning render, so it gets the same layer (otherwise the hall would blink out at dawn).

## Placement box (frame px, 1024×1024)
- **Layer box:** x 561–761, y 123–215 (200×92). Same on every light (alpha is shared). Also in `town-hall-layer/box.json`.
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

## Repaint v2 (judge FAIL round 2, 2026-12-28 05:10 MST: «pale, pasted-looking overlay»)
v1 left a soft grey fog over a flat slab. What v2 changes in `build_town_hall_layer.py`:
| Defect seen | Change |
|---|---|
| soft blurred edge, grey fog, translucent slab | the jungle's occlusion mask is now hard-edged and leaf-sized (follows the render's own crown texture), about one pixel of anti-alias; no half-transparent mixing over the wall, so the walls keep their colour and the cornices read |
| a clean rectangle on the hill | leafy fringe on every edge (roofline, towers, flanks) and a few creeper clumps on the lower wall, as on the Villas Paradise photos |
| wall pale against dark jungle | per-light exposure lowered (day .86, golden .86 with a warm cast, night .24 cool, lunar .26 grey), light ramp, mild dapple from the crowns above, a little green bounce |
| air over the hall | haze cut to 5–10% (it was greying the wall); night and Lunar no longer mix in the bright sky colour |

## Inside the hall (judge FAIL round 2: the hall page showed the exterior)
`public/game/village/town-hall-inside.webp` (1600×900), built by `scripts/village/build_town_hall_inside.py`, shown on `/village/town-hall` instead of the exterior picture (`TownHall.tsx`, alt text `townHall.insideAlt` in EN/RU/ES). The Hall of Fame main hall: a whitewashed hall with pointed arches open on the jungle, zellige floor with sun pools, a blue-and-gold runner, teak beams, a lantern, blue doors under a pointed arch at the far end, and two walls of empty gold frames (nothing is honoured yet, so the frames are empty). No text and no faces in the picture. It is a procedural illustration, not a painting from the photos: the arches are plain pointed, not horseshoe or ogee, and Sasha may want it repainted by hand.

## Rebuild and check
```
pip install pillow numpy opencv-python-headless
python3 scripts/village/build_town_hall_layer.py    # writes the layers and box.json
python3 scripts/village/build_town_hall_inside.py   # writes the inside-hall picture
python3 scripts/village/check_town_hall_layer.py    # exit 0 = pass
```
The check composites each layer over its render and requires: 0 differing pixels outside the box, 0 opaque layer pixels outside the box, a painted building inside, the Aether crystal and the minaret's pale pixels unchanged.

## Known limits (for Sasha's eye)
- The hall is a re-lit photo cut-out, not a new painting: facade detail is the restored image's, softened to the map's sharpness. The porch, steps and palms are not shown (hidden by the canopy).
- The right tower's eave still ends at the source's tree line; the canopy and jungle colour soften it, a hard look is possible on the Dry clay finish.
- Pin and tap target are out of scope here (Lovable, `Village.tsx`); the layer is `pointer-events: none`.
