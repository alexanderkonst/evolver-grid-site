# Hand Letter Restoration: architecture v0.1 (2026-12-09)
Goal: Sasha's hand sketches (Я, I, YO) become a new quality: every design idea kept, execution restored digitally. Very cool art design, no longer rough.

## Principle
The sketch is a score, not pixels to filter. Split INTENT (what he meant) from EXECUTION (how the marker landed). Keep intent exactly, re-execute it in real materials. Hand stays visible; accidents go.

## Stages (each shown to Sasha: да / правка)
0. Design DNA. Per letter, a named list of elements and meanings: skeleton, black outline, body fill, inlays, halo, symbols. YO: Y = grail, O = vesica piscis. I: gold vine winding the stem, electrum bands. Я: electrum and gold lines running inside the black outline. Sasha confirms or corrects the list.
1. Materials (his words): halo = soft tonal neon (not bright, emissive, pale); gold paint = gold (metal, warm, specular, fine glitter); white = white metallic, electrum (cool-warm silver, bright highlights); outline = deep black ink; body colours sampled from his photo.
2. Geometry restored. Centre lines and contours traced from his photo. Low-frequency shape kept (his proportions, curves, asymmetry, symbols); high-frequency jitter removed (wobble, gaps, smudges, uneven widths he did not mean). Tolerance set so overlay with the original still matches.
3. Material render. Each element on its own layer: height from the stroke, light on metals, glow on neon. Done in code (2.5D), real, not flat vector. Geometry locked, so no AI redraw can change a shape.
4. Fidelity check. Overlay on his original; all DNA elements present; symbols intact; materials read right; still his hand. Fails go back one stage.
5. In the door. Screen layer in the crystal; checked at hero, menu and icon size.

## Order
One letter first (YO, richest), through all stages; the method then runs on Я and I. Result goes into the Door Sign etalon, [door-sign.md](../../../../templates/door-sign.md).
