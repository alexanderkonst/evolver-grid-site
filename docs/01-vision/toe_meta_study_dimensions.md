# How many dimensions? A meta-study of theorems and hypotheses, on Sasha's ladder

Status: **Draft, Evolver.** 2026-12-27. Written on Sasha's question (2026-12-27 13:48 CST, verbatim): «Сколько измерений? Пока мы еще не дошли достаточно близко чтобы попробовать предположить. Хотя наверное в математике есть гипотезы?»

Claim tag: `kind META-STUDY · proof cited+code · data cited (Eöt-Wash 2020, ATLAS 2021, CDT 2005) · test none · confidence H (theorems, limits), L (readings of the ladder) · source see §9 · circle clean` `deps: sacred_geometry_metastudy.md (seam 161, E answers 2026-12-27); vision §11.1, §13.2, §19, §22; Steps 154, 155, 180, 185, 190, 193, 205, 226; seams 159 to 164`

Nothing here changes the ontology core (universal_ontology.md is untouched). Candidate seams 165 to 169 are proposed with numbers only (§6). Companion: `toe_meta_study_dimensions_ru.md` (Russian, same content).

Registers: **[E]** proven (theorem, computation, or measured limit), **[M]** model or reading (a mapping that could be otherwise), **[O]** Sasha's vision (his words), **[P]** proposal (ours, with a failure condition written before any count).

---

## 0. BLUF

- **Measured:** 3 space dimensions + 1 time. No extra dimension has been seen. Gravity keeps its 1/r² law down to 52 µm (any gravity-strength deviation has range < 38.6 µm, 95% CL; Eöt-Wash 2020); the LHC excludes the higher-dimensional Planck scale below 11.2 TeV for 2 large extra dimensions (ATLAS 2021). [E]
- **Proposed by theories:** 5 (Kaluza–Klein), 10 (superstrings), 11 (M-theory), 26 (bosonic string). Each number is forced inside its theory; none is confirmed by experiment. 
- **Mathematics does not give a total number.** It shows which dimensions are *special*: 3 and 4 have the richest regular solids; 4 alone has exotic smooth structures; 1, 2, 4, 8 alone carry division algebras and Hopf maps; 8 and 24 have perfect sphere packings; 8 is the period of Bott periodicity. [E]
- **For Sasha's ladder** (0 → inversion → 1 → growth and division → inversion → 2 …), three facts are strongest: (1) the vesica repeated (each new centre at equal distance from all earlier ones) needs exactly one new dimension per step, so dimensions come only as whole numbers and the ladder never stops by itself [E]; (2) "inversion" read as central inversion (x → −x) turns the triangle into the hexagram and the tetrahedron into the stella octangula with an octahedron core, which are the figures our chain already has [E, computed]; (3) physics stops the ladder at 3 + 1: stable orbits and atoms exist only in 3 space dimensions (Ehrenfest 1917, Tangherlini 1963), and predictive equations need exactly 1 time (Tegmark 1997) [E for the calculations, selection argument for the conclusion].
- Proposed: seams 165 to 169, three [P] hypotheses with failure conditions (§5). No numerology: §7.

---

## 1. The axis: Sasha's ladder [O]

Sasha, 2026-12-27 13:48 CST, verbatim: «Про измерения хочу сказать: странно что ты путаешься. Точка - нулевое измерение. Логично же что измерения создаются как целые числа??? Нулевое, выворот, первое, процесс роста и деления, выворот, второе - затем рост и деление, затем выворот в третье, рост и процесс, выворот в четвертое, и так далее!»

Plain English: a point is dimension zero; dimensions are created as whole numbers: zero, inversion, first, growth and division, inversion, second, then growth and division, then inversion into the third, growth and process, inversion into the fourth, and so on.

Written as a rule: **rung n → (growth and division) → (inversion) → rung n+1.** The order in our chain (triangle → hexagram in 2D → lift → octahedron in 3D; six directions arrive with the third dimension) is this order; it settles candidate seam 161 S_dimorder in favour of the chain (see `sacred_geometry_metastudy.md`, E answers).

Terms used below:
- **Dimension** (of a space): how many independent numbers fix a point in it (a line 1, a plane 2, space 3).
- **Hausdorff (fractal) dimension:** how the number of small boxes needed to cover a set grows as the box shrinks; it can be a fraction.
- **Spectral dimension:** the dimension a random walker "feels": the chance to return to the start after time t falls as t^(−d/2).
- **Smooth structure:** a rule saying which functions on a space count as smooth (differentiable). Two spaces can be the same as rubber shapes (homeomorphic) but differ as smooth spaces (not diffeomorphic); the second one is then called **exotic**.
- **Division algebra:** a number system where you can add, multiply and divide (except by zero) and the size of a product is the product of sizes.
- **Hopf map:** a way to cut a sphere into circles (or bigger spheres) so that the circles themselves form a smaller sphere, e.g. S³ → S² (each point of the ordinary sphere S² stands for one circle in S³).

---

## 2. Results, by kind

### 2.1 Why 3 (+1): stability and predictability

| # | Result | Register | Bears on the ladder |
|---|---|---|---|
| D1 | **Ehrenfest 1917.** In n space dimensions Newton's force goes as 1/r^(n−1). Bound orbits that survive a small push exist only for n = 3 (n = 2 gives a logarithmic potential: everything stays bound, nothing escapes; n ≥ 4: a small push sends the planet into the centre or away). Communicated 26 May 1917, Proc. KNAW 20, 200 (1918). | [E] calculation | First physical stop of the ladder at 3. |
| D2 | **Tangherlini 1963.** The same in general relativity (Schwarzschild field in n dimensions) and for the hydrogen atom in quantum mechanics: stable bound states only for 3 space dimensions. | [E] calculation | Same stop, for atoms (matter). |
| D3 | **Whitrow 1955.** Adds a lower bound: complex nerve networks need crossings without intersection and knots exist only in 3 dimensions; together with Ehrenfest this picks 3. Br. J. Phil. Sci. 6, 13. (Read via the review Caruso and Xavier 2016, arXiv 1608.05298.) | argument, not a theorem | Biological reading of the stop; weaker. |
| D4 | **Tegmark 1997.** With more or fewer than 1 time dimension the field equations lose hyperbolicity (the property that lets the present predict the future); with more than 3 space dimensions there are no traditional atoms; with fewer than 3 there is no gravitational force (in 2+1 general relativity masses do not attract). Class. Quantum Grav. 14, L69. | [E] for each calculation; the conclusion "therefore 3+1" is a selection (anthropic) argument | The ladder needs a separate rule for time: time is not one more rung of the same kind. |

### 2.2 More dimensions: theories that need them

| # | Result | Register | Bears on the ladder |
|---|---|---|---|
| D5 | **Kaluza 1921, Klein 1926.** General relativity in 5 dimensions, with the 5th rolled into a tiny circle, gives 4D gravity plus Maxwell's electromagnetism (plus one extra scalar field); Klein: the circle's size near the Planck length, electric charge comes in whole units. | [E] as mathematics; no physical evidence for the 5th dimension | A rung can exist but be curled up and invisible: "how many" and "how many visible" are different questions. |
| D6 | **Superstrings: 10.** Consistency of the quantum superstring (cancellation of the conformal anomaly) requires 10 spacetime dimensions. | [E] inside the theory; theory unconfirmed | Number fixed by internal consistency, not by a ladder. |
| D7 | **M-theory: 11** (Witten 1995): the five superstring theories as limits of one 11-dimensional theory. 11 is also the largest dimension for supergravity. | [E] inside the theory for supergravity; M-theory itself is conjectural | Same. |
| D8 | **Bosonic string: 26.** The same consistency condition without supersymmetry. Has a tachyon (an unstable state), so not a model of our world. | [E] inside the theory | Shows that such numbers depend on the matter content assumed. |

### 2.3 Experiment: no extra dimension seen

| # | Result | Register |
|---|---|---|
| D9 | **Eöt-Wash torsion balance** (Lee, Adelberger, Cook, Fleischer, Heckel 2020, Phys. Rev. Lett. 124, 101101): Newton's 1/r² law tested at separations 52 µm to 3 mm; any gravitational-strength Yukawa deviation must have range < 38.6 µm (95% CL). Large extra dimensions that only gravity enters must be smaller than about this. | [E] measured limit |
| D10 | **LHC, ATLAS** (monojet + missing momentum, 139 fb⁻¹ at 13 TeV, Phys. Rev. D 103, 112006, 2021): the fundamental Planck scale in 4+n dimensions M_D > 11.2 TeV for n = 2, > 5.9 TeV for n = 6 (95% CL). | [E] measured limit |

### 2.4 Mathematics: which dimensions are special

| # | Result | Register | Bears on the ladder |
|---|---|---|---|
| D11 | **Schläfli** (1852, published 1901): number of regular convex polytopes by dimension: dim 2: infinitely many polygons; dim 3: 5 (Platonic solids); dim 4: 6; every dim ≥ 5: only 3 (simplex, cube, cross-polytope). | [E] | The ladder is richest at rungs 2 to 4 and becomes uniform from 5 on. The three families that never stop are exactly the three ways to climb one rung (§3). |
| D12 | **Exotic smooth structures only in 4.** For n ≠ 4 every smooth space shaped like ℝⁿ is the standard one (Stallings 1962 for n ≥ 5); ℝ⁴ has exotic versions (Freedman 1982 with Donaldson 1983), in fact a continuum of them (Taubes 1987). New (December 2026): two independent machine-checked Lean proofs that an exotic 4-sphere exists, i.e. the smooth Poincaré conjecture fails in dimension 4 (OpenAI, 4 Dec; Alpöge at Anthropic, posted by Manolescu, 7 Dec); both passed independent checks by Sutherland (MIT) on 8 Dec 2026; human refereeing not complete. | [E] for ℝ⁴ (classical); exotic S⁴: machine-checked, not yet refereed | Rung 4 (3 space + 1 time) is the one rung where "the same shape" admits many inequivalent smooth versions. Mathematical fact; no physical use yet. |
| D13 | **Sphere packing.** Densest packing proved in dims 1, 2, 3 (3: Hales), 8 (E8 lattice, Viazovska 2016, Annals 185, 991) and 24 (Leech lattice, Cohn, Kumar, Miller, Radchenko, Viazovska 2016, Annals 185, 1017; Fields Medal 2022). All other dimensions open. | [E] | 8 and 24 are islands of perfect order; links our Step 226 (Hales, 3D) to higher rungs. |
| D14 | **Division algebras and Hopf maps: 1, 2, 4, 8.** Hurwitz 1898: normed division algebras only in dims 1, 2, 4, 8 (real, complex, quaternion, octonion numbers). Adams 1960: maps of Hopf invariant one only for n = 1, 2, 4, 8, giving the Hopf fibrations S¹→S¹, S³→S², S⁷→S⁴, S¹⁵→S⁸. The Cayley–Dickson construction doubles the dimension each step and loses one property each time: order (at ℂ), commutativity (at ℍ), associativity (at 𝕆), division itself (at 16, sedenions). | [E] | This is a **doubling** ladder (×2), not Sasha's **+1** ladder, and it stops at 8 by theorem. The word "division" in "growth and division" is a homonym of "division algebra"; no link is claimed. |
| D15 | **Bott periodicity: 8** (Bott 1959). The homotopy groups of the stable orthogonal group, and the real Clifford algebras, repeat with period 8. | [E] | A second "8"; see the warning in §7. |

### 2.5 Dimension that is not a whole number

| # | Result | Register | Bears on the ladder |
|---|---|---|---|
| D16 | **Hausdorff dimension** (1918): fractals have fractional dimension, e.g. Koch curve log 4 / log 3 ≈ 1.262, Sierpiński triangle log 3 / log 2 ≈ 1.585. | [E] | Sasha's integers are the dimension of the *rungs* (the spaces); a structure built inside a rung can have a fractional dimension. Both can hold. |
| D17 | **Spectral dimension runs from 4 to about 2 at the Planck scale.** Causal dynamical triangulations (Ambjørn, Jurkiewicz, Loll 2005, Phys. Rev. Lett. 95, 171301): D_S = 4.02 ± 0.1 at large scales, 1.80 ± 0.25 at the shortest. Asymptotic safety (Lauscher, Reuter 2005, JHEP 0510:050): spectral dimension exactly 2 at sub-Planck distances if gravity is asymptotically safe. | [E] as computations inside these models; physically unobserved | Read as a scale ladder: at the innermost levels spacetime behaves as if it had fewer dimensions. Tension with "integers only": the running value is continuous. See seam 168. |

---

## 3. What maps onto the ladder, and what does not

**3.1 Climbing one rung: three exact constructions [E].** Each regular family that never stops (D11) is one way to go from rung n to rung n+1:
- **Simplex (cone):** add one new point outside the current space, at equal distance from all earlier points. Point → segment → triangle → tetrahedron → 5-cell … (n+1 vertices).
- **Cube (extrusion):** move the whole shape along a new direction and join old and new copies. Vertices double: 1, 2, 4, 8 … (2ⁿ). This is literally "growth and division": the shape grows and splits into two copies.
- **Cross-polytope (directions):** add the pair ±e along a new axis. Vertices 2n: 2 in 1D, 4 in 2D, **6 in 3D (the octahedron, the six directions)**, 8 in 4D. This is Sasha's "six directions come with the third dimension".

**3.2 The vesica repeated gives the simplex ladder, and forces whole numbers [E].** Sasha's vesica (the universe goes to the point of the newly created and repeats from it) is Euclid I.1: the second circle centred on a point of the first circle's rim; the two crossings give the equilateral triangle. Repeat it with each new centre at equal distance from all earlier centres. Theorem: in n-dimensional space at most n+1 points can be pairwise equidistant. So each new centre **cannot fit** in the current space and needs exactly one new dimension. Hence: dimensions come only one at a time, as whole numbers, and the ladder never ends by itself (a simplex exists in every dimension). This supports "dimensions are created as whole numbers" as a theorem, under the reading "growth = one new equidistant centre".

**3.3 Four candidate readings of "inversion" (выворот).**
- **(a) Step out [M].** The new centre lies outside the current space; "inversion" is the passage out of it. Fits every rung, including 0 → 1. Adds nothing beyond 3.2.
- **(b) Central inversion x → −x [E computed, reading M].** Triangle together with its inverse = the hexagram (our chain's 2D figure 𝒮³); their common part is the regular hexagon. Tetrahedron together with its inverse = the stella octangula; their common part is the regular octahedron (our chain's 3D figure). Checked by `/workspace/projects/fb931ee9-a0fd-44e4-ba01-6908e14f41a1/work/dims/check.py` (intersection of half-spaces: 2D gives 6 points on one circle with side = radius; 3D gives 6 points at distance √2 and 2, the octahedron). Limit: a point and a centred segment are their own inverses, so (b) produces nothing new at the rungs 0 → 1 and 1 → 2, where Sasha also places an inversion.
- **(c) Sphere inversion / adding the point at infinity [E].** Inversion in a sphere swaps the centre and infinity; ℝⁿ plus one point at infinity is the sphere Sⁿ. The 0-dimensional point is "turned out" into the far point that closes the space. Works at every rung but does not by itself add a dimension.
- **(d) Hopf maps and Cayley–Dickson [E], not a fit.** They double (1, 2, 4, 8) rather than add one, and stop at 8. They belong to a different ladder (seam 169).

**3.4 Where the ladder stops.** Mathematics: nowhere (3.2). Physics: at 3 space + 1 time, by stability (D1, D2) and predictability (D4), and by experiment no extra dimension down to 38.6 µm or up to about 10 TeV (D9, D10). These are selection arguments and limits, not a derivation of 3 from a deeper rule. Our chain reaches 3 by the lift (Steps 180, 185, 190: the flat hexagram unstable, the octahedron the only minimum) and has a conditional second route (Step 193, Müller–Masanes). What stops the lift from continuing to a 4th space dimension is not yet stated in the chain (seam 166).

---

## 4. The three strongest facts for Sasha's ladder

1. **Equidistance forces whole numbers (3.2) [E].** The vesica repeated needs one new dimension per step, never a fraction, never a stop. Sasha's «Логично же что измерения создаются как целые числа» is a theorem under this reading.
2. **Central inversion reproduces the chain's own figures (3.3 b) [E computed].** Triangle → hexagram, tetrahedron → stella octangula with an octahedron core: "growth, then inversion" gives exactly what the chain already found by other means.
3. **Physics stops at 3 + 1 (§2.1, §2.3) [E].** Only 3 space dimensions hold stable orbits and atoms; only 1 time keeps the equations predictive; no extra dimension has been seen. And rung 4 is mathematically unique (D12). The ladder therefore needs a stop rule and a separate rule for time; neither is yet in the chain.

---

## 5. Three [P] hypotheses (failure conditions written before any count)

**P-D1. "Inversion" is central inversion, and the core of each compound is the next stage.** In 2D the core of triangle ∪ inverse is the regular hexagon; in 3D the core of tetrahedron ∪ inverse is the regular octahedron. Prediction: in 4D the core of the 4-simplex (5-cell) ∪ its inverse is again a **regular** 4-polytope.
- *Failure condition (written now, 2026-12-27, nothing computed for 4D):* if the common part of the 5-cell and its central inverse is not a regular 4-polytope (Schläfli's list of 6), P-D1 is refuted as a pattern beyond 3D.
- *Known limit, stated now:* (b) gives nothing new at 0 → 1 and 1 → 2. If the vision requires the same operation at those rungs, P-D1 cannot be the whole reading of «выворот»; reading (a) or (c) is then needed there.

**P-D2. The ladder has no internal stop; the number of space dimensions is set by the hold.** The chain's count of space dimensions is fixed where its own hold law (S_hold, S_couple) first allows stable bound structures: 3.
- *Failure condition:* when the chain's hold law is written in n space dimensions, it gives stable holds for some n ≠ 3, or none for n = 3. Or: a large extra dimension is found (a deviation from 1/r² in a torsion balance, or missing-energy excess at a collider of the ADD type).
- *Status:* not testable until the hold law is written (S_couple 151 is a definition, not yet a law). Recorded so that it cannot be adjusted after the fact.

**P-D3 (Evolver, 2026-12-27). Integer at the inversions, fractional during growth.** Between inversions, during «growth and division», the dimension may be fractional (Hausdorff dimension, D16; e.g. a coastline ≈ 1.25, Mandelbrot 1967, «How long is the coast of Britain?»). Integer dimensions sit at the inversions (the rungs); fractional ones during growth between them.
- *Failure condition (written now, 2026-12-27, nothing modelled):* if the chain's growth stage between two rungs cannot be modelled as a self-similar set whose dimension is computed by a named rule (no free choice of the scaling), P-D3 is refuted.

---

### 5.1 P-D1 run (ledger row 27; rule committed first in e3e5d0f, 2026-12-27 14:54 CST)

**Verdict: P-D1 refused as written (regular); the weaker ladder rule «uniform» holds in every dimension checked.** [E, computed; `work/form_dims/pd1.py`, output `pd1.out`]

Method: the simplex is the set x_i ≥ 0, Σx = 1 in ℝⁿ⁺¹; its central inverse is x_i ≤ 2/(n+1). The core is their common part. Vertices by exact rational enumeration, cross-checked by scipy HalfspaceIntersection (same counts in every case); edges as 1-faces; symmetry by the permutation group of the simplex.

| n | core vertices | edges | degree | facets | edge / simplex edge | volume / simplex volume | name | regular? | uniform? |
|---|---|---|---|---|---|---|---|---|---|
| 2 | 6 | 6 | 2 | 6 segments | 1/3 | 2/3 | hexagon | yes | yes |
| 3 | 6 | 12 | 4 | 4 + 4 triangles | 1/2 | 1/2 | octahedron (= rectified tetrahedron) | yes | yes |
| **4** | **30** | **60** | **4** | **5 + 5 truncated tetrahedra (12 vertices each)** | **1/5** | **0.368** | **bitruncated 5-cell**, vertices = permutations of (0, 0, 1, 2, 2)/5 | **no** (not one of Schläfli's six: 5, 8, 16, 24, 120, 600 vertices) | **yes** |
| 5 | 20 | 90 | 9 | 6 + 6 rectified 5-cells (10 vertices each) | 1/3 | 0.272 | birectified 5-simplex, permutations of (0, 0, 0, 1, 1, 1)/3 | no | yes |
| 6 | 140 | 420 | 6 | 7 + 7 bitruncated 5-simplices (60 vertices each) | 1/7 | 0.200 | tritruncated 6-simplex, permutations of (0, 0, 0, 1, 2, 2, 2)/7 | no | yes |

**General statement [E].** For every n the core is 0 ≤ x_i ≤ 2/(n+1), Σx = 1. Its vertices are all permutations of one vector: for odd n, (n+1)/2 zeros and (n+1)/2 values 2/(n+1); for even n, n/2 zeros, one 1/(n+1), n/2 values 2/(n+1). One orbit of the permutation group, every edge swaps two neighbouring values, so all edges are equal: it is the Wythoff polytope of the simplex with the middle node (odd n: one node; even n: the two middle nodes) ringed, uniform by construction. Central inversion maps the core to itself and doubles its symmetry (for n = 4, order 240 instead of 120). Regular only for n = 2 and n = 3, where the middle-ringed simplex happens to coincide with a regular polygon or polyhedron.

**What this means for the ladder (plain).** «Grow a simplex, then turn it out through the centre» gives a perfectly even shape at every rung, but a *regular* shape, the same on every face, only up to 3D. In 2D and 3D the core is the chain's own figure (hexagon, octahedron = the six directions); in 4D the core is not the 16-cell (the eight directions) but a 30-vertex shape of a new kind. So reading (b) of «выворот» stops reproducing «the next regular stage» after 3D. Seam 165 (S_dimrung) is narrowed: (b) is a uniform-stage rule, not a regular-stage rule.

**Post-hoc, not credited.** «3 is the last dimension in which a simplex and its inverse have a regular core» touches seam 166 (S_dimstop, why the lift stops at 3). It was noticed after the run and the guard of §7 applies (many special dimensions); it counts for nothing until a rule that names this property as the stop is written first and then tested on something else.

---

## 6. Candidate seams (numbers only; not entered as hole-map rows)

165. **S_dimrung** (what one rung is). Which operations are "growth and division" and "inversion": readings (a) step out, (b) central inversion, (c) sphere inversion; carried together. Question for the chain: which one the act forces.
166. **S_dimstop** (why the lift stops at 3). The chain lifts 2D → 3D (Steps 180 to 190); nothing yet says why it does not lift again to a 4th space dimension. Candidate: the hold (P-D2).
167. **S_time** (where the one time comes from). In Sasha's ladder "the fourth" follows the third; physics says the fourth is of a different kind (time, with the opposite sign in the metric; Tegmark: exactly one, for predictability). Is "inversion into the fourth" the birth of time, and why one?
168. **S_dimrun** (whole rungs vs running dimension). The template's rungs are whole numbers; several quantum-gravity models find the effective (spectral) dimension falling continuously to about 2 at the Planck scale. Are both the same picture (whole rungs, fractional measure between them, cf. D16), and does the chain predict the inner value (2?) before looking?
169. **S_double** (+1 ladder vs ×2 ladder). Cube vertices and Cayley–Dickson double (1, 2, 4, 8) and the division property ends at 8 by theorem; Sasha's ladder adds one. Is "growth and division" the doubling (cell division), and if so does anything in the chain stop at 8?

---

## 7. Guards

- **Look-elsewhere warning.** Special dimensions in this file: 2, 3, 4, 5, 6, 8, 10, 11, 24, 26. With this many, almost any number the chain produces will "match" something. A match counts only if the chain's number was written down first, with a failure condition, and then compared (ledger rule).
- **The number 8.** Octonions, Hopf S¹⁵→S⁸, Bott period, E8 packing, the octave and the stella's 8 vertices all carry an 8. These are different mathematical facts; some are linked (octonions ↔ Bott ↔ E8 have real connections in mathematics), the octave link is not established. No claim from the shared number.
- **No numerology.** Nothing here is a derivation of any constant. No step or ledger row was added.
- **Haramein / ISF** are not used.

---

## 8. Plain answer to «Сколько измерений?»

Seen: 3 + 1. If more exist, they are either curled up smaller than about 40 µm (for ones only gravity enters) or show up only above about 10 TeV; nothing has been found. Theories propose 5, 10, 11 or 26, each forced by its own consistency, none confirmed. Mathematics proves no total; it proves that 3 and 4 are the richest and strangest rungs, and that a rung-by-rung construction (the vesica repeated) gives whole numbers and never stops by itself. So the count is a question for the chain's stop rule (seam 166), not for mathematics alone.

---

## 9. Sources

Opened for this file:
- Ehrenfest P., Proc. KNAW 20, 200–209 (1918; communicated 26 May 1917): https://dwc.knaw.nl/DL/publications/PU00012213.pdf (citation page read).
- Whitrow G. J., Br. J. Phil. Sci. 6, 13–31 (1955): https://doi.org/10.1093/bjps/VI.21.13 (abstract page); content via Caruso F., Xavier R. M., arXiv 1608.05298 (excerpt).
- Tangherlini F. R., Nuovo Cimento 27, 636 (1963): https://link.springer.com/article/10.1007/BF02784569 (summary page).
- Tegmark M., Class. Quantum Grav. 14, L69 (1997): https://arxiv.org/abs/gr-qc/9702052
- Lee J. G. et al., Phys. Rev. Lett. 124, 101101 (2020): https://arxiv.org/abs/2002.11761
- ATLAS Collaboration, Phys. Rev. D 103, 112006 (2021): https://arxiv.org/abs/2102.10874 (limits read from the published text via search excerpt of https://journals.aps.org/prd/pdf/10.1103/PhysRevD.103.112006).
- Viazovska M., Annals 185, 991 (2017): https://arxiv.org/abs/1603.04246
- Cohn H., Kumar A., Miller S. D., Radchenko D., Viazovska M., Annals 185, 1017 (2017): https://arxiv.org/abs/1603.06518
- Ambjørn J., Jurkiewicz J., Loll R., Phys. Rev. Lett. 95, 171301 (2005): https://arxiv.org/abs/hep-th/0505113 (full text: D_S = 4.02 ± 0.1 and 1.80 ± 0.25).
- Lauscher O., Reuter M., JHEP 0510:050 (2005): https://arxiv.org/abs/hep-th/0508202
- Hopf invariant, Adams 1960, Adams–Atiyah 1966: https://en.wikipedia.org/wiki/Hopf_invariant
- Exotic ℝ⁴ (Freedman, Donaldson, Taubes, Stallings): https://en.wikipedia.org/wiki/Exotic_R4
- Exotic S⁴ verification (Sutherland, 2026-12-08): https://math.mit.edu/~drew/exotic4sphere
- Regular polytopes by dimension: https://en.wikipedia.org/wiki/Regular_polytope

Standard references, not opened this session: Kaluza Th., Sitzungsber. Preuss. Akad. Wiss. 966 (1921); Klein O., Z. Phys. 37, 895 (1926); Witten E., Nucl. Phys. B 443, 85 (1995), arXiv hep-th/9503124; Hurwitz A. (1898); Bott R., Annals 70, 313 (1959); Schläfli L., *Theorie der vielfachen Kontinuität* (1852, publ. 1901); Hausdorff F., Math. Ann. 79, 157 (1918).

Computation: `/workspace/projects/fb931ee9-a0fd-44e4-ba01-6908e14f41a1/work/dims/check.py` (Hark workspace, not in the repository).
