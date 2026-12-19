---
protocol: etalon/v1
id: lightweight-3d-objects
button: "A 3D object that costs one small canvas"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A solid turns on the page as one small 2D canvas: exact geometry, faces that carry the look, a loop that sleeps when nobody looks"
calibration: "The object draws on one canvas with no 3D library, runs at most 30 frames a second, runs no loop when the tab is hidden or motion is reduced, and its geometry has tests"
attunement: "Pure geometry in a lib file, one canvas component beside it, faces lit by the one light, the loop gated"
input: "The object (a regular solid or another convex body, what it stands for), the approved look (a reference page or image), and the box it lives in"
output: "A geometry and drawing module in `src/lib/`, a canvas component in `src/components/`, tests for both, within the performance budget"
examples: []
feeds: []
shift: "Craft (nearest 115)"
summary: "How the site draws light-weight 3D objects: one 2D canvas, exact vertices, orthographic projection, front faces only, one light, 30 fps cap, still frame under reduced motion; read from `AirOctahedron.tsx` and `ElementCrystal.tsx`; Wizard W1–W6"
status: "draft v0.1 (2026-12-19; written from the code that exists, row 14; awaits Sasha)"
when:
  - task: "Add or change a light-weight 3D object on the site (a rotating solid, a crystal, an element body, a carried object) without a 3D library"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Lightweight 3D objects: one small canvas, no library

> **DRAFT v0.1, awaiting Sasha's yes.** Button (= the result): **A 3D object that costs one small canvas** (candidate label). Source: Sasha, 2026-11-27 13:50 CST: «создадим шаблон создания light-weight 3Д объектов». Born by [template-creation.md](./template-creation.md), roadmap row 14. Written from what the code already does: [`src/components/game/AirOctahedron.tsx`](../../src/components/game/AirOctahedron.tsx), [`src/components/game/ElementCrystal.tsx`](../../src/components/game/ElementCrystal.tsx), and the files they stand on, `src/lib/airOctahedron.ts` and `src/lib/elementCrystals.ts`.
>
> *Nothing here is new doctrine. Every rule is read from that code and its tests; the source is named on each line. Where a line is an AI reading and not Sasha's word, it says so. The code is not changed by this file.*

## Meta-description
- **Level / parent:** L2 · Content & Transmission (**proposed**; a level call is Sasha's, `[MT §7.6]`) · parent: [meta-template.md](./meta-template.md); born by [template-creation.md](./template-creation.md).
- **Lens:** Ideal Forms (the exact solid) with Causal (pose → projection → faces → paint).
- **Shift carried:** **Craft** (nearest 115 Articulation Is the Mechanism of Growth; Sasha picks). **Before:** a 3D object means a 3D library or a video, and the way the octahedron and the element crystals were made lived in their code and in chat. **After:** one written way: a pure geometry module, one canvas, one light, one performance budget. **Check:** the object draws with no 3D library, loops at 30 fps at most, sleeps when hidden or when motion is reduced, and the geometry is tested.
- **What emerges:** the next solid (or another convex body) is added in the same family as the air octahedron and the four element crystals, and weighs one small canvas.
- **As a part of the whole:** the 3D layer of the design etalons. Siblings: [cult-icon.md](./cult-icon.md) (its exemplar E3 is the five-element crystals), [door-sign.md](./door-sign.md) (the sign sits at the centre of a crystal), [design-process.md](./design-process.md) (a 3D object passes its seven steps), [interface-etalon.md](./interface-etalon.md).
- **Status · applied in · last reviewed:** draft v0.1 · the air octahedron (My AI instrument, `YourAiInstrument.tsx`), the element crystals (Fire, Water, Earth, Aether; `Village.tsx`) · 2026-12-19

### Awakened holon: four fields (§6a)
- **Input:** The object and what it stands for, the approved look (a reference page or image), and the box it lives in (CSS px, square).
- **Output:** `src/lib/<object>.ts` (pure geometry and drawing), `src/components/game/<Object>.tsx` (the canvas), tests for both.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default). The two that exist are the air octahedron and the element crystals, §1.
- **Place:** L2 · Content & Transmission (proposed), parent [meta-template.md](./meta-template.md); beside [cult-icon.md](./cult-icon.md) and [door-sign.md](./door-sign.md).

## 1 · The two objects that exist
| Object | Component | Library | What it adds |
|---|---|---|---|
| Air: octahedron | `AirOctahedron.tsx` | `src/lib/airOctahedron.ts` | the base: vertices, faces, edges, pose, projection, frame gate, `shouldAnimate`; the sky-tone look (a clear crystal, near-opaque faces) |
| Fire (tetrahedron), Water (icosahedron), Earth (cube), Aether (dodecahedron) | `ElementCrystal.tsx` | `src/lib/elementCrystals.ts` | `buildSolid` (faces and edges from a vertex set alone), per-element seams and inner light, lazy textures; pose, light, frame gate and `shouldAnimate` are **imported from `airOctahedron.ts`, not repeated** |

## 2 · The laws, read from the code
1. **One small 2D canvas, no WebGL, no 3D library.** Exact vertices of the solid on a unit circumradius, **orthographic projection**, plain `canvas` 2D (`airOctahedron.ts` header; `elementCrystals.ts` header).
2. **Pure geometry apart from the drawing.** Vertices, faces, edges, rotation and projection are pure functions in `src/lib/`, tested in `src/lib/__tests__/`; the `draw*` functions only paint on a context handed to them. The component holds the canvas and the loop and nothing else (`elementCrystals.ts` header).
3. **One look, approved before the code.** The air crystal's look is Sasha's etalon of 2026-11-29: a clear crystal whose **faces carry the look**, a soft gradient per face, hairline seams, no halo, no additive glow, no `shadowBlur`. The element crystals port the approved reference page `docs/assets/infographics/solids/live/five-elements-live.html`. The reference is read first; the code ports it.
4. **Front faces only.** A convex solid's front faces cover the whole silhouette, so back faces and back edges are never painted. Faces are sorted far to near (painter's order, exact for a convex solid); an edge is drawn only if it borders a front face (`projectFaces`, `projectEdges`).
5. **One light for the family.** Upper left, a little toward the viewer: `[-0.45, 0.6, 0.66]`, normalized. A face takes its tone by how much it faces the light (0 = turned away, 1 = facing it). *AI reading:* a new object uses the same direction so the family reads as one scene.
6. **Pose: yaw, then tilt, then roll.** `STATIC_POSE` is the still view (reduced motion, open panel, header). The spin is slow and never repeats exactly: yaw one turn in about 42 s, tilt and roll on their own beats of 61 s and 83 s (`poseAt`).
7. **Performance budget.** The loop is `requestAnimationFrame` gated to **30 fps** (`frameGate`, 2 ms slack so a 60 Hz display lands on every second frame). The loop **does not run** when the tab is hidden, when the panel is open, or under `prefers-reduced-motion`; then one still frame is drawn (`shouldAnimate`). It listens to `visibilitychange`, and stops and removes the listener on unmount.
8. **No jump after a pause.** The spin time is kept in a ref across pauses, so the turn resumes where it stopped; the first frame after a start has `dt = 0`, and `dt` is capped at 0.1 s.
9. **Sharp on any screen, light on any phone.** The canvas is sized in CSS px (a fixed box, so no layout shift and the tap target does not shrink); its pixel size is `size × dpr`, with `dpr` capped at 2.
10. **Hidden from assistive tech.** `aria-hidden="true"`; the object is decoration (the control around it carries the label).
11. **Textures are lazy and optional.** One download per element for the whole page; on failure the bare crystal stays, in the same box (`ElementCrystal.tsx`, `loadTexture`). The object never waits for its texture to appear.
12. **Size is a share of the viewport, clamped.** `crystalPx`: 21% of the shorter side, between 120 and 168 px, so rotating a device does not change it. The octahedron is drawn at 0.75 of its box (issue #653) so the box, and the tap target, keep their size.

## 0 · Wizard (add a light-weight 3D object)
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 | **Name the object and what it stands for.** Which solid; what it means in the game or the page; where it lives and in what box (CSS px) | the brief; the page | one line: object, meaning, place, box | named in one line; the body is a convex solid (law 4 depends on it) |
| W2 | **The look.** Find or make the approved reference (a page or an image); Sasha's «да» on the look comes before code. Name the tones, the seams, whether a glow is allowed (air: none; elements: seams with a soft core and halo) | W1 | the reference file and the look in words | his yes on the look is quoted and dated |
| W3 | **Geometry in `src/lib/`.** Exact vertices on a unit circumradius; faces and edges (`buildSolid` gives them from a vertex set); projection with a 3 px margin; import pose, light, `frameGate`, `shouldAnimate` from `airOctahedron.ts` | W1 | the geometry module | tests: vertex count, face and edge count, every vertex on the unit sphere, outward normals, far-to-near order |
| W4 | **Drawing.** Front faces far to near, each with its gradient by how much it faces the light; seams only on front edges; the one inner effect the look asks for. No `shadowBlur` or additive glow unless the look names it | W2, W3 | the `draw<Object>(ctx, …)` function | the picture matches the reference at the still pose, side by side |
| W5 | **The component.** One `<canvas>`, `aria-hidden`, fixed box, `dpr` capped at 2; a loop gated by `frameGate` and `shouldAnimate`; `visibilitychange`; cleanup on unmount; `spin`, `reduced` as props | W4 | `src/components/game/<Object>.tsx` | spin off or reduced motion: one still frame and no loop; spin on: one loop at most 30 fps; hidden tab: no loop |
| W6 | **Check and close.** Run the tests (`src/lib/__tests__/`, `src/components/game/__tests__/`); look at it at the smallest and largest box; roast once; write the trace line and «Template change: …» | W5 | the tests passing; a screenshot at both sizes; the PR | tests pass (output quoted); the look matches the reference; the budget (laws 7 to 9) holds |

Short form for the button: `A 3D object that costs one small canvas = W1 → W2 → W3 → W4 → W5 → W6`.
Branches: **a new element on the existing family** → W1, W2, W3 (add its vertices to `elementCrystals.ts`), W4, W5 (the existing component takes it by the `element` prop), W6. **A change to the look only** → W2, W4, W6.

## 3 · Check (each yes, or not ready)
1. No 3D library is imported; one `<canvas>` per object.
2. Geometry is pure and has tests; the drawing paints on a context it is given.
3. Beside the approved reference, at the still pose, it looks the same.
4. Under `prefers-reduced-motion`, and with `spin` off, no loop is scheduled.
5. At most 30 draws a second; no loop with the tab hidden; the loop stops on unmount.
6. A failed texture leaves a bare crystal in the same box.
7. The box does not change its size when the object loads or animates.

The component tests already show how to check 4 to 7: `src/components/game/__tests__/elementCrystal.test.tsx` («spin=false draws one still frame and runs no animation loop», «is capped at 30 fps», «stops the loop when the tab is hidden and resumes when it is visible»).

## 4 · Observations from reading the code (for Sasha; nothing changed)
- The light vector `[-0.45, 0.6, 0.66]` is written out twice: in `AirOctahedron.tsx` and in `elementCrystals.ts` (`LIGHT`). Law 5 says the family shares one light; a single exported constant would make that structural. Not changed here (docs only).
- `AirOctahedron.tsx` paints with a `setTransform(dpr)` and draws in CSS px; `ElementCrystal.tsx` passes `dpr` into `drawElementCrystal`. Both work; a new object picks one and says which.

## 5 · Open for Sasha
| # | Question | Default if no answer |
|---|---|---|
| Q1 | Level: L2 · Content & Transmission, beside cult-icon? | yes, proposed |
| Q2 | Is law 3 (air: no glow; elements: soft seams) one rule for the family, or two looks? | two looks, one budget |
| Q3 | Which solid or object is next, if any? | none named |
| Q4 | The air octahedron and the element crystals as the first Examples (§6b Library)? | yes, after his yes |

## 6 · Version and trace
draft v0.1 (2026-12-19), parent: meta-template (first version). Trace line on everything the etalon makes: `Template: lightweight-3d-objects v0.1 · Version: vX.Y · Shift check: yes / no / unknown`. Template change: none yet. The Wizard is a reading of work already done, not yet run cold on a new object.

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
