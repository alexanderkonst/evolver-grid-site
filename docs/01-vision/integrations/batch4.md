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
| M1 | Re-entry fork (Banaschewski 1977, Spencer-Brown ch. 11, Varela 1975, Schwartz 1981) → H2 | **embed** as the fork, not as proof of alternation; fork has a third branch (even depth = memory) | ✅ (Varela, Schwartz 🟡) |
| M2 | Heawood guard on «seven» (torus vs horn torus of vision §24) | **guard**; horn torus = pinched sphere, chromatic number 5 | ✅ |
| M3 | Heim and Mills clause, five conditions → HC, 4a | **guard**; (5) extended to a missing known state (Heim's tauon) | ✅ (Mills details 🟡) |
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

---

## M1. The re-entry fork: odd re-entry has no value in space; its value is in time (Spencer-Brown 1969; Banaschewski 1977; Varela 1975; Schwartz 1981)

Sources: G. Spencer-Brown, *Laws of Form* (1969; Dutton/Plume ed. 1979), ch. 11 «Equations of the second degree» and Preface (✅ full text, Plume 1979 PDF, https://library.josh8.com/philosophy/Spencer-Brown%20-%20Laws%20of%20Form-Plume%20(1979).pdf); B. Banaschewski, «On G. Spencer Brown's laws of form», Notre Dame J. Formal Logic 18(3):507 to 509 (1977), https://doi.org/10.1305/ndjfl/1093888028 (✅ first page, indexed text; the key sentence also quoted by Bricken, iconicmath.com bl-containment v47 §10.4.1 🟡); F. J. Varela, «A calculus for self-reference», Int. J. General Systems 2:5 to 24 (1975), https://doi.org/10.1080/03081077508960828 (✅ abstract per the meta-study; bibliographic data checked at Crossref); D. G. Schwartz, «Isomorphisms of Spencer-Brown's Laws of Form and Varela's Calculus for Self-Reference», Int. J. General Systems 6:239 to 255 (1981), https://doi.org/10.1080/03081078108934802 (✅ title and data at Crossref; isomorphism with Kleene's three-valued logic per the meta-study's reading of the abstract 🟡).

**M1.1 [E] The algebra is Boolean.** Banaschewski 1977, p. 507 (✅): «This paper clarifies the mathematical nature of G. Spencer Brown's concept of primary algebra by establishing its equivalence with Boolean algebra.» «Thus, primary arithmetic is, up to isomorphism, given by join and addition in the two-element Boolean algebra.» Conclusion (via Bricken 🟡): «primary algebra is exactly the theory of join and addition (= symmetric difference) of Boolean algebras».
`kind THM · proof published · data none · test post · confidence VH · source cited(Banaschewski 1977) · circle clean` `deps: none`

**M1.2 [E] Re-entry has two kinds, by depth (Spencer-Brown's own text).** Preface (✅): «we can construct an implicit function of itself so that it re-enters its own space at either an odd or an even depth. In the former case we find the possibility of a self-denying equation … the roots of the equation so set up are imaginary. But in the latter case we find a self-confirming equation which is satisfied, for some given configuration of the variables, by two real roots.» Ch. 11, «Imaginary state» (✅): E3 «is satisfied by neither of these solutions … if we wish to pretend that E3 has a solution, we must allow it to have a solution representing an imaginary state, not hitherto envisaged, of the form.» «Time» (✅): «Since we do not wish, if we can avoid it, to leave the form, the state we envisage is not in space but in time.» «Oscillator function» (✅): «we have, in time, a succession of square waves of a given frequency.» «Memory function» (✅): for the even-depth case E1, «it remembers which of them last indicated the marked state.»
`kind THM · proof hand · data none · test post · confidence VH · source cited(Spencer-Brown 1969, ch. 11) · circle clean` `deps: M1.1`

**M1.3 [E] The other completion: a third static value.** Varela 1975 adds a third value «arising by self-indication» (autonomous value); Schwartz 1981 shows Varela's calculus is isomorphic to a three-valued logic of Kleene type (🟡 for the exact wording; title and data ✅).
`kind THM · proof published · data none · test post · confidence H · source cited(Varela 1975; Schwartz 1981) · circle clean` `deps: M1.1`

**M1.4 [M] Link to the act, and the fork.** If L1 (point relates to itself, row 1) is read as re-entry of a two-valued distinction into itself, the full texts give a three-way fork, not two-way as in the meta-study: (a) **odd re-entry** (self-denying, f = not f): no value in space; Spencer-Brown's completion is a value in time, an oscillation (square wave); (b) Varela's completion of the same case: a static third value; (c) **even re-entry** (self-confirming): two real roots, memory, no oscillation. So H2 («why the re-entry must alternate») becomes: why is the act's self-relation of **odd** depth (it denies, crosses itself once), and why is its completion taken in time rather than as a third static value. Step 195 (Kauffman 2014, i = εη) already gives the time completion its algebra; M1 adds that the alternative completions are proved consistent too, so the choice is not forced by logic alone.
`kind CND · proof sketch · data none · test post · confidence M · source our-synthesis · circle clean` `deps: M1.2, M1.3, 195`

**M1.5 Hole moved.** Row 1 (L1): formal home stated (primary algebra = Boolean algebra; re-entry as an implicit equation of degree 2). Row 2 (H2): **narrowed**, not closed: from «why alternate» to two exact questions: (i) odd depth (self-denial) rather than even (self-confirmation); (ii) time completion rather than Varela's static value. Correction to the meta-study: the fork has a third branch (even depth gives memory, not oscillation).

**M1.6 Tautology check.** Spencer-Brown's «time» is a reading he chooses («since we do not wish to leave the form»), not a theorem: the theorem is only that E3 has no solution in the two values. So the oscillation is a completion, of the same standing as Varela's third value. We must not cite ch. 11 as a proof that re-entry oscillates.

**M1.7 Failure condition.** Drop M1 if (a) L1 in the chain's own objects is not a re-entry of a two-valued distinction; (b) it is of even depth (then it gives memory, two stable states, and H2 is untouched by M1); (c) the static third value (Varela) can be carried through Steps 156 and 195 with nothing breaking (then the hole map must write «menu» for the time completion).

**M1.8 Verdict.** **Embed** (known law, embedded in the chain: Banaschewski 1977; Spencer-Brown 1969 ch. 11 for the fork; Varela 1975, Schwartz 1981 for the static branch), as the formal statement of the H2 fork, not as a proof of alternation.

**Plain layer.**
## Шаг N. Возврат в себя: три способа и наш выбор
Спенсер-Браун построил исчисление различений, и Банашевский доказал, что это в точности булева алгебра «да и нет». Если форма входит сама в себя, бывает два случая. Когда она себя отрицает («я есть не я»), у неё нет ответа ни «да», ни «нет»; Спенсер-Браун предлагает искать ответ не в пространстве, а во времени: да, нет, да, нет, как маятник. Варела показал, что можно вместо этого ввести третье, неподвижное значение, и это тоже непротиворечиво. Когда же форма себя подтверждает, она просто запоминает своё состояние и не качается. Значит, качание из возврата в себя не следует автоматически: нам надо объяснить, почему точка в своём отношении к себе себя отрицает и почему её ответ живёт во времени.

---

## M3. The Heim and Mills clause: five conditions on any constant (guard on HC and queue 4a)

Sources: de.wikipedia «Burkhard Heim» (✅ page, raw text read 2026-12-26), quoting B. Heim, *Elementarstrukturen der Materie* Bd. 2 (Resch, Innsbruck 1984), and I. von Ludwiger, K. Grüner, *Zur Herleitung der Heimschen Massenformel* (2003) pp. 80 to 81; A. Rathke, «A critical analysis of the hydrino model», New J. Phys. 7:127 (2005), https://doi.org/10.1088/1367-2630/7/1/127 (✅ abstract, open access); meta-study §2.1, §2.2 for the rest (Landis quoting Heim ✅ there; independent GUTCP reading 🟡).

**M3.1 [E] What the record shows (verbatim).** Heim 1984 (quoted on de.wikipedia ✅): «Es war bislang nicht möglich, die F_im explizit herzuleiten, so daß dies auch für die A_im und A_66 gilt. Untersucht man jedoch … die empirischen Daten der Grundzustände, dann kann man heuristisch die A_im und A_66 … zurückführen.» The 1989 version: «Die Formel ergibt korrekte Werte für acht verschiedene Elementarteilchen, einige weitere liegen außerhalb der damals bekannten Toleranzen. Weiterhin wird eine Masse für ein „neutrales Elektron" angegeben; die Masse für das … Tauon fehlt hingegen. … Neben mathematischen Konstanten gehen nur die Planck-Konstante, die Lichtgeschwindigkeit und die Gravitationskonstante sowie eine Vielzahl von nicht herleitbaren „Quantenzahlen" in die Formel ein.» Rathke 2005 (✅ abstract): «Severe inconsistencies in the deterministic model are pointed out and the incompatibility of hydrino states with quantum mechanics is reviewed.»
`kind MEAS · proof record · data published · test post · confidence H · source cited(Heim 1984 via de.wikipedia; Rathke 2005) · circle clean` `deps: none`

**M3.2 [M] The five conditions (unchanged from the meta-study, each now tied to a documented failure).** Before any HC or 4a number: (1) no measured mass, coupling or scale of the target family enters, including through a fitted unit or a constant fixed by one target (Heim: coefficients read off «empirische Daten der Grundzustände»; G as input); (2) every integer label is derived from the act before counting (Heim: «nicht herleitbare Quantenzahlen»); (3) the formula and every correction term are pre-registered once for all cases (Heim: heuristic matrix, later version «ohne die Matrix»; Mills per-case corrections, 🟡); (4) comparison is with current CODATA or PDG and its uncertainty (Heim: «außerhalb der damals bekannten Toleranzen»); (5) a predicted stable particle or state that is not observed counts as a miss (Heim's «neutrales Elektron»; Mills' hydrino, inconsistent with QM by Rathke 2005).
`kind RULE · proof record · data none · test pre · confidence H · source our-synthesis · circle clean` `deps: M3.1`

**M3.3 Hole moved.** None closed. HC and queue 4a get five pre-registered failure clauses. Already consistent with what the chain does (Steps 175, 181, 184 were pre-registered and scored as misses), so the clause formalises an existing habit and adds (2) and (5) explicitly.

**M3.4 Failure condition (as guard).** Any HC or 4a candidate that breaks one of the five is a foil, whatever its agreement. A sixth item, a missing known particle (Heim's tauon), is folded into (5) as «a known state the rule cannot produce also counts as a miss» (addition of this batch, for the writer).

**M3.5 Verdict.** **Guard** (guard from documented failures; S3 as record). Not a law of nature, so not «known law, embedded».

**Plain layer.**
## Шаг N. Пять правил честности для любой константы
Хайм и Миллс оба заявляли, что вывели массы частиц из одной теории. При проверке оказалось: в формулы подставлялись измеренные массы, целые числа для каждой частицы брались без вывода, поправки подгонялись по случаю, сравнение шло с устаревшими данными, а предсказанные частицы (нейтральный электрон, гидрино) так и не нашлись. Поэтому мы заранее записываем пять запретов: никаких измеренных масс на входе, все целые числа выводятся до подсчёта, формула одна для всех случаев и фиксируется заранее, сравнение только с современными данными, а лишняя или недостающая частица считается промахом.
