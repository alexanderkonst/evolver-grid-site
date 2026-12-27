---
id: docs/01-vision/integrations/batch4
status: "draft, Evolver"
date: 2026-12-26
source: "Proposed integrations of docs/01-vision/toe_meta_study_mystics.md (J1 to J3, here M1 to M3) and docs/01-vision/toe_meta_study_ancients.md (J1 to J4)"
scope: "Seven drafts, each checked against a primary or a reliable full text; nothing written into the chain"
---
# Integrations, batch 4 (M1 to M3, J1 to J4): mystics and ancients, checked against sources

**What this file is.** Seven drafts from the two meta-studies of 2026-12-25 (mystics: M1 re-entry fork, M2 Heawood guard, M3 Heim and Mills clause; ancients: J1 Mersenne, J2 Kepler III, J3 Laplace resonance, J4 Hales and close-packing holes). Nothing here is written into the chain (`docs/01-vision/universal_ontology_formalization.md`), the vision or the core. No step number is assigned. Format as [batch1.md](./batch1.md), shortened: take (exact wording), source with tag, hole moved ([toe_hole_map.md](../toe_hole_map.md)), failure condition, verdict.

**Tags.** ✅ read in the primary or a reliable full text (which one is said); 🟡 secondary or excerpt; ⬜ not opened. Verdicts: **embed** (known law, embedded in the chain, author, year), **guard** (only forbids a bad derivation), **no**.

**Status of this commit.** First write, before checking; each item is updated by its own commit as its source is opened.

| # | Draft | Verdict (draft) | Checked? |
|---|---|---|---|
| M1 | Re-entry fork: third value or alternation (Banaschewski 1977, Varela 1975, Schwartz 1981) → H2 | embed | pending |
| M2 | Heawood guard on «seven» (torus vs horn torus of vision §24) | **guard**; horn torus = pinched sphere, chromatic number 5 | ✅ |
| M3 | Heim and Mills clause, five conditions → HC, 4a | guard | pending |
| J1 | Mersenne's laws → H10, Steps 178, 179, 182 | guard | pending |
| J2 | Kepler's third law → Newtonian limit, Step 83.3 | guard (check) | pending |
| J3 | Laplace resonance 1:2:4 vs Step 178 | precedent | pending |
| J4 | Hales 2005/2017; octahedral and tetrahedral holes in close packing | embed | pending |

Drafts as proposed (verbatim summaries) are in the two meta-studies, section «Proposed integrations».

---

## M2. Heawood's seven holds on the ring torus, not on the horn torus (guard)

Sources: P. J. Heawood, «Map-colour theorem», Quart. J. Pure Appl. Math. 24 (1890) 332 (⬜ not opened); G. Ringel, J. W. T. Youngs, «Solution of the Heawood map-coloring problem», PNAS 60:438 (1968), https://doi.org/10.1073/pnas.60.2.438 (✅ abstract, as cited in the meta-study); MathWorld «Torus Coloring», https://mathworld.wolfram.com/TorusColoring.html (✅ page). For the horn torus: L. Morelle, E. Protopapas, D. M. Thilikos, S. Wiederrecht, «Excluding pinched spheres», arXiv:2506.14421 (2025), https://arxiv.org/html/2506.14421v1 (✅ full HTML, §1 and Observation 1.1); W. S. Petroelje, «Imbedding graphs in pseudosurfaces», Western Michigan Univ. (1971), https://scholarworks.wmich.edu/masters_theses/2908 (✅ full text, ch. I), reporting A. K. Dewdney (1969).

**M2.1 [E] What holds on the ring torus.** MathWorld (✅): «for a connected closed surface that is an orientable surface of genus g ≥ 0, the maximum chromatic number over maps with connected regions, where adjacent regions share a boundary arc, is χ(g) = ⌊(7 + √(48g + 1))/2⌋»; for g = 1 this is 7, sharp (Heawood's seven mutually adjacent hexagons). The hypotheses are: closed surface (every point has a disc neighbourhood), orientable, genus 1, adjacency along an arc.
`kind THM · proof published · data none · test post · confidence VH · source cited(Heawood 1890; Ringel-Youngs 1968) · circle clean` `deps: none`

**M2.2 [E] The horn torus is a pinched sphere, not a torus.** Morelle et al. 2025, §1 (✅): «the pinched sphere S°₀ can be seen as the set of points of the horn-torus {(x, y, z) ∈ R³ | (x² + y² + z²)² = 4(x² + y²)}». The pinched sphere is «the pseudo-surface obtained by identifying two distinct points of the sphere» (abstract ✅). So the horn torus (tube radius = distance of the tube centre from the axis) has genus 0 with one singular point; Euler characteristic 2 − 1 = 1, not 0. At the touching point it is not a manifold (its neighbourhood is two discs joined at a point). Heawood's theorem therefore does not apply to it.
`kind THM · proof published · data none · test post · confidence VH · source cited(Morelle et al. 2025) · circle clean` `deps: none`

**M2.3 [E] The chromatic number of the horn torus is 5.** Petroelje 1971, ch. I (✅): «In 1969 Dewdney showed that if G is a graph imbeddable in S(0;1) [the sphere with one identification], then the chromatic number χ(G) is ≤ 5. Furthermore, this bound is best possible.» Independent check from Morelle et al. Observation 1.1 (✅): the graphs embeddable in the pinched sphere are exactly the edge-apex graphs (planar after removing one edge). By the four-colour theorem, colour the planar part with 4 colours and, if the removed edge joins equal colours, give one end a fifth colour: ≤ 5. K₅ is edge-apex (K₅ minus an edge is planar) and needs 5. So the bound 5 is exact.
`kind THM · proof published + hand check · data none · test post · confidence VH · source cited(Dewdney 1969 via Petroelje 1971; Morelle et al. 2025) · circle clean` `deps: M2.2`

**M2.4 [M] Maps of countries on the horn torus (our reading, short proof).** Countries that are closed discs cannot contain the pinch point inside (its neighbourhood is not a disc), so the pinch point lies on boundaries and gives no new boundary arc: the adjacency graph is that of a map on the sphere, 4 colours suffice. If one country is allowed to pass through the pinch point (on the sphere: one country in two pieces around the two identified points), the adjacency graph is a planar graph with two vertices identified, which embeds in S(0;1): at most 5, and 5 occurs (split one vertex of K₅ into two, each joined to two of the other four; the result is planar). **Either way never 7.**
`kind DER · proof hand · data none · test pre · confidence H · source our-synthesis · circle clean` `deps: M2.1, M2.3`

**M2.5 Hole moved.** No hole of the map is moved. Guard on any future use of «seven» tied to a torus (vision §4e 7-prism, the octave, §24 horn torus; HX by reading of Young). The guard is now proved, not a reading: on the horn torus of §24 the colouring number is 5 (graphs) or 4 to 5 (maps), and the route «torus → 7» is open only for a ring torus (tube radius strictly smaller than the distance to the axis), a genus-1 closed surface. The spindle torus (tube radius larger) self-intersects and is not an embedded torus either.

**M2.6 Failure condition (as guard).** The guard trips if any step reads seven off the horn torus of §24, or off a torus without an adjacency map of seven mutually touching regions, or reads seven stages in time as seven regions. A step that wants Heawood's seven must (a) show a ring torus (genus 1, no pinch) in the act's own objects and (b) show seven mutually adjacent regions on it.

**M2.7 Verdict.** **Guard** (known law: Heawood 1890, Ringel-Youngs 1968; plus Dewdney 1969 for the horn torus). Correction to the meta-study: «our reading, to be checked» is checked and holds, with the exact number 5.

**Plain layer.**
## Шаг N. Семь цветов живут на бублике, а не на роговом торе
На обычном бублике можно нарисовать семь стран, где каждая граничит с каждой, и больше семи красок никогда не нужно (Хивуд, Рингель и Янгс). Роговой тор из видения, у которого дырка стянулась в точку, устроен иначе: это сфера, у которой склеили две точки. На нём хватает пяти красок, а иногда и четырёх. Значит, «семь» нельзя выводить из рогового тора: если семёрка понадобится, нужен настоящий бублик и семь стран, которые все касаются друг друга.
