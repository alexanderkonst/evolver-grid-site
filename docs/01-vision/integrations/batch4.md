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

**Status.** All seven checked (2026-12-26). Each item was committed as its source was opened.

| # | Draft | Verdict (draft) | Checked? |
|---|---|---|---|
| M1 | Re-entry fork (Banaschewski 1977, Spencer-Brown ch. 11, Varela 1975, Schwartz 1981) → H2 | **embed** as the fork, not as proof of alternation; fork has a third branch (even depth = memory) | ✅ (Varela, Schwartz 🟡) |
| M2 | Heawood guard on «seven» (torus vs horn torus of vision §24) | **guard**; horn torus = pinched sphere, chromatic number 5 | ✅ |
| M3 | Heim and Mills clause, five conditions → HC, 4a | **guard**; (5) extended to a missing known state (Heim's tauon) | ✅ (Mills details 🟡) |
| J1 | Mersenne's laws → H10, Steps 178, 179, 182 | **guard**; Steps 178, 179, 182 pass (ratios used as rates), Step 182 wording «sorted by size» to fix; Step 186 is the model case | ✅ (Mersenne primary ⬜) |
| J2 | Kepler's third law → Newtonian limit, Step 83.3 | **guard (check)**, dormant until a Newtonian limit is written | ✅ |
| J3 | Laplace resonance 1:2:4 vs Step 178 | **precedent only**; no contradiction (parametric pump vs mean-motion lock); pairs detuned, only 3-body combination exact | ✅ |
| J4 | Hales 2005/2017; octahedral and tetrahedral holes in close packing | **embed** (conditional: equal cells, density); 1 octa + 2 tetra per ball, any stacking | ✅ (Hales 2005 ⬜, 2017 ✅) |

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

---

## J3. Laplace resonance 1:2:4 against Step 178 (precedent, not a step)

Sources: F. Paita, A. Celletti, G. Pucacco, «Element history of the Laplace resonance: a dynamical approach», A&A 617 (2018), arXiv:1807.02516 (✅ full text PDF), quoting Brown (1977); C. F. Yoder, S. J. Peale, «The tides of Io», Icarus 47:1 (1981), https://doi.org/10.1016/0019-1035(81)90088-9 (✅ full text PDF, introduction and abstract); Celletti et al., Celest. Mech. Dyn. Astron. (2024), https://link.springer.com/article/10.1007/s10569-024-10191-6 (🟡 excerpt). Step 178 of the chain (read by line range from the blob, lines 11104 to 11125).

**J3.1 [E] What is measured (verbatim).** arXiv:1807.02516, §1 (✅): «the product of two different 2:1 quasi-resonant interactions, which can be described in terms of the observed mean motions … as (Brown 1977) n₁ − 2n₂ = 0.7395507361°/day, n₂ − 2n₃ = 0.7395507301°/day.» Yoder and Peale 1981, §1 (✅): the mean motions «satisfy the relation n₁ − 3n₂ + 2n₃ = 0 in a time-average sense to less than one part in 10⁸»; «λ₁ − 3λ₂ + 2λ₃ = 180°, with a libration amplitude 0.066 ± 0.013° and a period of 2074 days (Lieske, 1980)». Abstract (✅): «From an initially quasi-random distribution of the orbits the resonances are assembled through differential tidal expansion of the orbits.»
`kind MEAS · proof published · data published · test post · confidence VH · source cited(Brown 1977; Yoder-Peale 1981; Paita et al. 2018) · circle clean` `deps: none`

**J3.2 [E] What is exact and what is not.** Each pair is **not** exactly 2:1: n₁ − 2n₂ ≈ 0.7396°/day ≠ 0 (it equals minus the precession rate of the pericentres). Only the three-body combination n₁ − 3n₂ + 2n₃ is zero (to 10⁻⁸). So «1:2:4» is a lock of resonant **angles** (with precession), not an exact ratio of periods. The lock was **assembled by dissipation** (tides), with capture «with unit probability» in the Yoder-Peale model.

**J3.3 [M] Against Step 178 (verbatim of the step).** Step 178.2: «A level driven by the next one at exactly twice its own rate (Ω/ω = q = 2) is not held still … but pumped: its amplitude grows.» 178.6: «At q = 2 all 12 cells pump.» 178.8: «The model is one slow level driven from outside, not the nested chain, and has no damping.» Comparison: Step 178 is **parametric resonance** (Hill/Mathieu: a parameter of one oscillator modulated at 2ω; the quantity that grows is an amplitude). The Laplace resonance is **mean-motion resonance** of three mutually coupled orbits (the quantity that locks is a phase combination; amplitudes, i.e. eccentricities, are forced and held by tidal damping). Different equation, different quantity. **No contradiction**: Step 178 says nothing about frequency locking of coupled levels, and the Laplace case says nothing about a parametrically driven amplitude. What the precedent adds is a pre-registered question for any later step: a 2:1 relation between levels can **hold** only with (a) mutual coupling (not a one-way drive), (b) dissipation, (c) for three levels, a three-body combination that is exact while each pair is detuned.
`kind CND · proof sketch · data none · test pre · confidence M · source our-synthesis · circle clean` `deps: J3.1, 178.2, 178.6, 178.8`

**J3.4 Hole moved.** H10: none closed; the «2:1 pump vs 2:1 lock» question is made exact (three conditions above). Correction to the meta-study: «a chain of neighbouring 2:1 ratios» should read «two detuned 2:1 near-commensurabilities whose three-body combination is exact»; the held object is the angle, not the ratio of sizes or rates.

**J3.5 Failure condition.** The precedent does not transfer if (a) the act's level coupling is one-way or has no dissipative or averaging term (then Step 178 stands as is); (b) a lock in the chain needs three levels at once, which the one-level model of Steps 176 to 179 cannot show (a three-level model must be written, rule first); (c) the chain reads «2:1» as a ratio of sizes (Laplace holds rates and angles; sizes follow only through Kepler's third law, see J1, J2).

**J3.6 Verdict.** **Precedent only** (known law as measurement; not embedded as a step, not a guard). It neither confirms nor refutes Step 178.

**Plain layer.**
## Шаг N. Луны Юпитера: удвоение, которое держится
Ио, Европа и Ганимед обходят Юпитер почти как 1, 2 и 4. Каждая пара чуть сбита, но комбинация всех трёх держится точно, до одной стомиллионной, и собралась она благодаря приливному трению. В нашем шаге 178 удвоение частоты раскачивает уровень, а не удерживает его. Противоречия нет: там один уровень, которого толкают снаружи без трения, здесь три тела, связанных друг с другом и с трением. Урок на будущее: чтобы удвоение держалось, нужны взаимная связь, потеря энергии и, возможно, сразу три уровня.

---

## J4. Densest packing (Hales) and its holes: one octahedral and two tetrahedral per ball

Sources: T. Hales et al., «A formal proof of the Kepler conjecture», Forum Math. Pi 5:e2 (2017), arXiv:1501.02155 (✅ full HTML, §1); T. C. Hales, «A proof of the Kepler conjecture», Ann. of Math. 162:1065 (2005) (⬜ not opened; statement as restated in the 2017 paper); P. Krishna, D. Pandey, «Close-packed structures», IUCr Teaching Pamphlet No. 5, https://www.iucr.org/what-we-do/education/pamphlets/close-packed-structures (✅ full text, section «Voids in a close-packing»); cross-check MathWorld «Cubic Close Packing» (🟡 excerpt).

**J4.1 [E] The theorem.** arXiv:1501.02155, §1 (✅): «the Kepler conjecture: no packing of congruent balls in Euclidean three-space has density greater than that of the face-centered cubic packing.» And: «That density is π/√18, or approximately 0.74. The hexagonal-close packing and various packings combining layers from the hexagonal-close packing and the face-centered cubic packing also achieve this bound. The theorem that has been formalized does not make any uniqueness claims.»
`kind THM · proof formal (HOL Light, Isabelle) · data none · test post · confidence VH · source cited(Hales 2005; Hales et al. 2017) · circle clean` `deps: none`

**J4.2 [E] The holes (verified source, replaces ⬜).** IUCr pamphlet (✅): «Three-dimensional close-packings of spheres have two kinds of voids»: tetrahedral («the four spheres surrounding it are arranged on the corners of a regular tetrahedron», fits 0.225 R) and octahedral («the six spheres surrounding it lie at the corners of a regular octahedron», fits 0.414 R). Count: «2 × 3 + 1 + 1 = 8 tetrahedral voids and 2 × 3 = 6 octahedral voids surrounding the sphere. Since a tetrahedral void is shared by four spheres, there are twice as many tetrahedral voids as there are spheres. Similarly, since an octahedral void is surrounded by six spheres, there are as many octahedral voids as there are spheres.» Each sphere touches 12 others. This holds for every stacking (fcc, hcp, polytypes), not only fcc.
`kind THM · proof hand (counting) · data textbook · test post · confidence VH · source cited(Krishna-Pandey, IUCr) · circle clean` `deps: J4.1`

**J4.3 [M] Link to the act.** If at some level the act's cells are equal balls and the arrangement maximises density, J4.1 forces a close packing, and J4.2 then gives exactly two kinds of gaps, octahedra and tetrahedra, in the fixed ratio 1 : 2 per cell, with 12 neighbours per cell. The octahedron is the solid of row 7; tetrahedra pairing into the stella octangula is Step 155. Per ball: 1 octahedron + 2 tetrahedra; around each ball: 6 octahedra and 8 tetrahedra (in fcc the 8 tetrahedral holes around a ball lie along the 8 cube-diagonal directions and the 6 octahedral holes along the 6 axis directions; in hcp the arrangement differs, the counts do not). This is a proved route from «equal cells, densest» to «octahedra and tetrahedra», independent of the lift argument (Steps 180, 185, 190).
`kind CND · proof sketch · data none · test post · confidence M · source our-synthesis · circle clean` `deps: J4.1, J4.2, 155, 190`

**J4.4 Hole moved.** H7 (why the lift, why octahedra): a second, conditional route, narrowed to two inputs: equal size of cells at a level (Step 190 leaves the scale r free, so equal size is an input) and density as the extremised quantity (not in the chain). HC: none. Step 189 (2n² ladder): the coordination shells of fcc are 12, 6, 24, 12, 24, … (⬜ standard, not checked here), not 2, 8, 18, 32; a match must be tested rule first, and is not expected.

**J4.5 Tautology check.** Equal balls and density are inputs; 3D Euclidean space is an input (Step 78). The theorem selects the neighbourhood (12 neighbours, octa and tetra holes), not one lattice (fcc and hcp tie).

**J4.6 Failure condition.** The embedding fails if (a) the act's cells at a level are not of one size; (b) density is not what the act extremises (then the theorem does not apply); (c) the act's octahedra are cells, not gaps (in close packing the octahedra are the holes between balls; reading them as the balls themselves is a different structure, e.g. the octahedral-tetrahedral honeycomb, which is the dual picture and needs its own argument).

**J4.7 Verdict.** **Embed** (known law, embedded in the chain: Hales 2005, Flyspeck 2017; void count, Krishna and Pandey, IUCr) as a conditional second route to octahedra and tetrahedra, with inputs (a), (b) marked.

**Plain layer.**
## Шаг N. Самая плотная укладка шаров даёт октаэдры и тетраэдры
Хейлс доказал (и компьютер проверил доказательство), что одинаковые шары нельзя уложить плотнее, чем так, как кладут апельсины на рынке: 74% объёма. В такой укладке между шарами остаются щели только двух форм: октаэдр и тетраэдр, на каждый шар одна октаэдрическая и две тетраэдрические. Если ячейки нашего акта на каком-то уровне одинаковы и ложатся как можно плотнее, то октаэдр и звезда из тетраэдров появляются сами, вторым путём, независимо от прежнего рассуждения о подъёме звезды. Условия честно записаны: одинаковый размер и плотность пока взяты как допущения.

---

## J1. Mersenne's laws: a ratio needs its carrying variable (guard)

Sources: M. Mersenne, *Harmonie universelle* (Paris 1636 to 1637), Seconde partie, Livre troisiesme des instruments à chordes, pp. 123 to 125 (⬜ primary not opened; scan at Gallica, text PDF https://soundandscience.net/wp-content/uploads/2023/04/1733_Harmonie_universelle_text.pdf); «Vincenzo Galilei and Musical Experiments», Encyclopedia (MDPI) 6(3):68 (2026), https://www.mdpi.com/2673-8392/6/3/68 (✅ full text, section «Mersenne Law»); Treccani, «Legge di Mersenne» (🟡 excerpt); the law itself as the fundamental of the wave equation on a string, f₁ = (1/2L)√(T/μ) (textbook, Taylor 1713, d'Alembert 1747; ⬜ not reopened here).

**J1.1 [E] What holds.** MDPI 2026 (✅), summarising V. Galilei's *Discorso particolare intorno alle forme del diapason* (c. 1589): «1. The pitch of a string … goes down by an octave when its length is doubled. 2. … rises by an octave when its tensile stress is quadrupled. 3. … goes down by an octave when its section is quadrupled. A modern reader is tempted see in the previous items what is known as Mersenne's law (Second partie. Livre troisiesme des instruments à chordes, pp. 123 to 125).» The same article warns: Galilei «had no concept of the frequency of string vibrations». Modern form: f ∝ (1/L)·√(T/μ).
`kind THM · proof textbook · data measured · test post · confidence VH · source cited(V. Galilei c. 1589; Mersenne 1636) · circle clean` `deps: none`

**J1.2 [M] The guard.** One musical interval is a different number in different variables: the octave is 2:1 in frequency or length, 4:1 in tension, 4:1 in cross-section. So a ratio taken from music (2:1, 3:2, 9:8, 2^(1/12)) means nothing in the chain until the step names (a) the quantity that carries it (rate of the pulse, size of a level, a coupling) and (b) the law that maps it to the other quantities.
`kind RULE · proof sketch · data none · test pre · confidence H · source our-synthesis · circle clean` `deps: J1.1`

**J1.3 Check against the chain (by line range).** Steps 178 and 179 use q as a ratio of drive rate to own rate (Ω/ω) in the Hill equation: carrier named (rate), law named (Hill): **pass**. Step 182 uses 2^a·3^b as drive-rate ratios in the same model: **pass** in substance, but 182.2 calls the numbers «levels … sorted by size»; the wording should say «sorted by value, used as rate ratios», since no rate-to-size law is stated. Step 186 is the model case: it reports a size ratio 2.5029 and a time ratio 2 as two different numbers from one equation. Step 174 (q = √3, geometric nesting) uses a size ratio from geometry, not from music: outside the guard.

**J1.4 Hole moved.** H10: none closed; one wording correction (Step 182.2) for the writer; the guard is added to the H10 failure list.

**J1.5 Failure condition (as guard).** A pre-registered rule that uses a musical ratio as a size ratio with no stated law from rate to size is marked «menu» (meta-study §4, check 3).

**J1.6 Verdict.** **Guard** (known law, embedded as a guard: V. Galilei c. 1589; Mersenne 1636).

**Plain layer.**
## Шаг N. У каждого отношения есть свой носитель
Винченцо Галилей заметил, а Мерсенн записал законом: чтобы струна зазвучала октавой выше, её надо укоротить вдвое, а натяжение увеличить вчетверо. Одна и та же октава даёт 2 в длине и 4 в натяжении. Значит, когда мы берём из музыки отношение вроде 2:1 или 3:2, надо сразу сказать, чего это отношение: частоты, размера или силы связи, и по какому закону одно переходит в другое. Наши шаги 178, 179 и 182 используют отношения частот и проверку проходят; в шаге 182 надо поправить слово «по размеру».

---

## J2. Kepler's third law as a check on the chain's gravity (dormant guard)

Sources: J. Kepler, *Harmonices Mundi* (Linz 1619), lib. V, cap. 3, item 8 (KGW VI, 302), as given by the Kepler Commission of the Bavarian Academy of Sciences, https://kepler.badw.de/en/on-johannes-kepler/the-planetary-laws.html (✅ page, Latin and the Aiton-Duncan-Field translation p. 411); full Latin with Kepler's qualifier in PMC6395789, https://pmc.ncbi.nlm.nih.gov/articles/PMC6395789 (🟡 excerpt).

**J2.1 [E] What Kepler wrote (verbatim).** «… res est certissima exactissimaque, quod proportio quae est inter binorum quorumcunque Planetarum tempora periodica, sit praecise sesquialtera proportionis mediarum distantiarum, id est Orbium ipsorum.» Translation (Aiton et al., p. 411): «It is absolutely certain and exact that the proportion between the periodic times of any two planets is precisely the sesquialterate proportion of their mean distances.» Kepler adds (🟡) that the «mean distance» is the arithmetic mean of the two diameters of the ellipse, i.e. the semi-major axis. Modern form: T² ∝ a³ for bodies about one centre; in Newton's form T² = 4π² a³ / G(M + m).
`kind MEAS · proof data (Brahe) · data measured · test post · confidence VH · source cited(Kepler 1619) · circle clean` `deps: none`

**J2.2 [M] The check.** Kepler's «sesquialtera» is the musical word for 3:2, but here it is an exponent (T ∝ a^(3/2)), not an interval: an instance of J1 (the same «3:2» carried by an exponent, not a ratio). For the chain: whatever Newtonian limit is later derived (Step 83.3; laws checklist row 12, «not reached») must give T ∝ a^(3/2) for orbits around one mass, which is equivalent to an inverse-square force for circular orbits (F ∝ r ω², ω ∝ r^(−3/2) ⇒ F ∝ r^(−2)).
`kind CND · proof hand · data none · test pre · confidence VH · source our-synthesis · circle clean` `deps: J2.1, 83.3`

**J2.3 Hole moved.** None now. A pre-registered failure condition is added to the not-yet-written Newtonian limit.

**J2.4 Failure condition (as check).** Not applicable until a Newtonian limit is written; then that limit fails if it does not reproduce the exponent 3/2 (equivalently 1/r² in 3 space dimensions). A reading of Kepler's «sesquialtera» as a musical consonance in the chain is forbidden by J1.

**J2.5 Verdict.** **Guard (check)**, dormant (known law, embedded as a check: Kepler 1619).

**Plain layer.**
## Шаг N. Третий закон Кеплера как экзамен для нашей гравитации
Кеплер в 1619 году нашёл: квадраты периодов обращения планет относятся как кубы их средних расстояний до Солнца. Он назвал это «полуторным» отношением, тем же словом, что и музыкальную квинту, но здесь это степень, а не интервал. Мы пока не вывели закон тяготения на больших расстояниях. Когда выведем, он обязан дать именно этот закон; если не даст, вывод неверен.

---

## Summary for the writer (nothing applied to the chain or the hole map)

| # | Verdict | Hole | Correction to the meta-study |
|---|---|---|---|
| M1 | embed (as the fork) | H2 narrowed to two questions: odd depth; time vs static completion | fork has a third branch: even re-entry gives memory (Spencer-Brown Preface, ch. 11) |
| M2 | guard | none (guard on «seven») | horn torus = pinched sphere (sphere with two points glued): chromatic number 5 (Dewdney 1969), maps 4 to 5; Heawood's 7 only on a ring torus |
| M3 | guard | HC, 4a: five clauses | add «a known state the rule cannot produce is a miss» (Heim's tauon) |
| J1 | guard | H10 | Step 182.2 wording «sorted by size» → «used as rate ratios» |
| J2 | guard (dormant check) | Newtonian limit, Step 83.3 | «sesquialtera» is an exponent, not an interval |
| J3 | precedent only | H10: no contradiction with Step 178 | pairs are detuned (0.7396°/day); only n₁ − 3n₂ + 2n₃ = 0 is exact; lock assembled by tides |
| J4 | embed (conditional) | H7: second conditional route to octa and tetra | void count verified: 1 octahedral, 2 tetrahedral per ball, any close stacking |
