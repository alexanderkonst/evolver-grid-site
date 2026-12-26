---
id: docs/01-vision/integrations/batch2
status: "draft, Evolver"
date: 2026-12-25
source: "Sasha, 2026-12-25 22:03 CST: «Отлично, делай.» (on the 22 proposed integrations of docs/01-vision/toe_meta_study_programs.md)"
scope: "Integrations I8-I14 of toe_meta_study_programs.md §Proposed integrations"
template: "theory-formalization (etalon v2.0: registers [E]/[M]/[P]/[O], rule 14 claim tag, deps)"
---
# Integrations, batch 2 (I8-I14): draft chain steps from the full texts

Sasha, 2026-12-25 22:03 CST: «Отлично, делай.»

**What this file is.** Seven draft steps for the chain (`docs/01-vision/universal_ontology_formalization.md`), one per proposed integration I8-I14 of [toe_meta_study_programs.md](../toe_meta_study_programs.md). Nothing here is written into the chain, the vision or the core; no step number is assigned (each plain paragraph carries «Шаг N» until a pre-registered step adopts it). Each draft was checked against the **full text** of its primary source (arXiv PDF, read 2026-12-25), not the abstract; where a primary could not be opened, that is said per line. Page numbers are PDF pages of the arXiv version. Registers and the tag follow the etalon [theory-formalization](../../templates/theory-formalization.md), rule 14: a cited theorem stays [E] as a theorem; every link to the act is [M]. Standing rule kept throughout: **oscillation ≠ turn** (Steps 78, 155.6, 170).

**Result in one table.**

| Draft | Source read | Holds by the full text? | Hole moved | Change against the meta-study row |
|---|---|---|---|---|
| I8 Masanes-Müller 2011 | full text | yes, as a known law; link to the act conditional | checklist No. 15 (second support); H6 only for the state space, not for space | the «3» is the dimension of the qubit's state space, forced by local tomography; it is not the number of space axes |
| I9 Penrose-Moussouris | Penrose 1971 full text; theorem statement from Major 1999 full text; Moussouris 1983 not opened | yes for large spins; «3» is an input (SU(2) has three generators) | H5 (angle from counting); row 6: 120° exact by closure | new: three equal spins closing to zero give cos = −1/2 exactly at every integer spin; spin ½ cannot close in threes |
| I10 Renou et al. 2021 (guard) | full text | the guard holds; the chain does not violate it, compliance on composites not yet shown | constraint on H2, 4c, I3, I4 | new risk found: a cycle-averaged mirror pair is exactly the real-QT simulation; independent cells must share one i |
| I11 Knuth-Bahreyni 2014 | full text | partly: Minkowski form and Lorentz map in 1+1 from coordinated chains; number of space dimensions not fixed (authors' own words) | H4 narrowed to «chains and their coordination»; queue 4(b) in 1+1 only | fails the meta-study's own condition for 3+1 |
| I12 Gorard 2020 | full text (key sections) | as a criterion yes; as a derivation of Lorentz covariance no: Minkowski norm, one time function and light speed are put in | H4 not moved; gives a test for many-cell dynamics (H9) | downgrade: S1-S2, not a route to 4b |
| I13 Barbour-Koslowski-Mercati 2014 | full text | yes for the unique central point (exact, Lagrange-Jacobi); complexity growth numerical plus asymptotic | HX (time-split centre: one point, two arrows); H4 only the orientation, not the order | the act lacks the attractive homogeneous potential the theorem needs |
| I14 Ambjørn-Jurkiewicz-Loll 2004 | full text | yes as numerics, for building blocks that are 4D by choice | H4: the one-time slicing is not decoration (evidence) | does not derive 4; its order is a foliation, stronger than our cone order |

**Cross-seam found in this batch (new).** I10, I11 and I14 ask the same question of the act in three languages: do independent cells share one beat and one orientation? I10: one common complex unit across cells (no independent mirror flag per cell); I11: coordinated chains (equal interval lengths read by neighbouring observers); I14: a common slicing by proper time. Proposed seam **S_sync**: what in the act makes independent cells keep one common beat and one common orientation of i (ties to Step 169, «the cell sets its own beat», and Step 190, S_frust, «links compare with each other»).

---

### Draft I8 · The qubit's state space is a three-dimensional ball: quantum theory from five physical requirements

**Source.** Ll. Masanes, M. P. Müller, «A derivation of quantum theory from physical requirements», New J. Phys. 13:063001 (2011), arXiv:1004.1483v4. ✅ full text.

**What we take (verbatim, with place).**
- [E] Requirements (p. 5): «Requirement 1 (Finiteness). A state space with capacity c = 2 has finite dimension d.» «Requirement 2 (Local tomography). The state of a composite system AB is completely characterized by the statistics of measurements on the subsystems A, B.», equivalent to (d_AB + 1) = (d_A + 1)(d_B + 1). «Requirement 3 (Equivalence of subspaces). Let S_c and S_{c−1} be systems with capacities c and c − 1, respectively. If Ω_1, …, Ω_c is a complete measurement on S_c, then the set of states ψ ∈ S_c with Ω_c(ψ) = 0 is equivalent to S_{c−1}.» «Requirement 4 (Symmetry). For every pair of pure states ψ_1, ψ_2 ∈ S there is a reversible transformation G mapping one onto the other.» «Requirement 5 (All measurements allowed). All effects on S_2 are outcome probabilities of possible measurements.»
- [E] Framework assumed before the requirements (p. 1): generalized probabilistic theories, «which already assumes that some operational notions (preparation, mixture, measurement, and counting relative frequencies of measurement outcomes) make sense».
- [E] Theorem 4 (p. 8): «The only GPT with d_2 = 1 satisfying Requirements 1-5 is classical probability theory.» Theorem 5 (p. 9): «The state space of a generalized bit has dimension three (d_2 = 3).» Then the reversible group of the bit is SO(3) (O(3) excluded, p. 9). Main result (p. 1): quantum theory and classical probability theory are the only GPTs satisfying 1-5; with continuity of reversible transformations (Hardy) only quantum theory remains (p. 2: «This strengthening can be justified by the continuity of time evolution of physical systems»).
- [E] How the three is forced (pp. 8-9): Theorem 2 makes the bit's state space a unit ball of dimension d_2; local tomography makes d_2 odd; transitivity on the sphere leaves SO(d_2) (and G_2 for d_2 = 7); the composite of two bits then excludes every odd d_2 ≥ 5 by an irreducibility count. So **the «3» is the dimension of the state space of the simplest system, forced by how two systems compose**; it is not, in this paper, the number of space directions (that link is Müller-Masanes 2013, integration I1, batch 1).

**Link to the act and steps.**
- [M] The act's two states (Step 167.1: O and its mirror O′, alternating) are read as the two perfectly distinguishable pure states of one generalized bit (capacity c = 2). If the passage between them is continuous and reversible (Requirement 4 with continuity), the theorem gives: the pure states of that bit form a 2-sphere and the reversible maps form SO(3). This is the same S² = SO(3)/SO(2) that Step 24 reads as three axes and the octahedron; the theorem would make it forced by composition, not chosen.
- [M] Checklist No. 15 (superposition) and Step 82.2 (ray states, imported from Simon, Bužek and Gisin) get a second, independent support for the Hilbert-space form: rays come out of requirements 1-5 instead of being assumed.
- deps: 24, 78, 82.2, 167.1, 170, 189 (S_spin), 191 (S_spinloop).

**Hole moved and by how much.** Checklist No. 15: from «imported» to «imported, with a reconstruction available once the act supplies the operational layer» (R2 → R2+, no closure). H6: narrowed only for the state space of one cell (why the bit's sphere is S², i.e. three-dimensional), not for physical space; the identity «Bloch axes = space axes» stays open. H2 gets a sharp form shared with Hardy (I5, batch 1): continuous passage ⇒ quantum, jump ⇒ classical.

**Kind of link.** Known law, embedded in the chain (Masanes-Müller 2011).

**Register and tags.**
- [E] Theorems 4 and 5 under Requirements 1-5 in the GPT framework.
`kind THM · proof hand · data textbook · test post · confidence VH · source cited(Masanes Müller 2011, Thms 4-5) · circle clean` `deps: none`
- [M] The act's alternation O ↔ O′ is a generalized bit with continuous reversible passage, so its pure states form S² with group SO(3).
`kind CND · proof sketch · data none · test post · confidence L · source our-synthesis · circle clean` `deps: 167.1, 170, 24, Thm 5 above`

**Tautology check.** Step 24 already uses S² and SO(3). If the chain identifies the act's bit with Step 24's sphere and then cites Theorem 5 as the reason for the three, that is circular (the sphere is put in, then «derived»). The content that can fail is Requirement 2 (local tomography) for two acts: only if the composite of two cells is fixed by local statistics does the theorem force d_2 = 3. That must be shown from the act, not read off Step 24.

**Compatibility with the core [O] and «oscillation ≠ turn».** No [O] line is touched. Care: in the theorem the continuous passage between the two poles is a rotation **of the state** in the Bloch ball. The act's oscillation (O ↔ O′ in time) may be read as such a rotation of the state, never as a turn of the figure in space; the label is «turn of the state, not of space». With that label the standing rule holds.

**Failure condition (written now, before any computation).** The draft fails if (a) the act gives no continuous reversible passage between its two states (then the theorem lands on classical probability, Theorem 4); or (b) two cells composed do not satisfy (d_AB + 1) = (d_A + 1)(d_B + 1); or (c) O and O′ are not perfectly distinguishable states; or (d) the act has no operational reading of preparation and measurement at all (then the GPT framework does not apply and only the analogy remains).

**New seams.** S_gpt (what are preparation, mixture and measurement in the act); S_loctom (local tomography for two cells); S_blochaxes (are the three Bloch axes the three space axes of Step 154, the question of I1). Note, not evidence: the paper names Requirement 3 «an onion-like structure S_1 ⊂ S_2 ⊂ S_3 ⊂ …» (p. 5); a word coincidence with the chain's onion, kept [M] at most.

**Verdict by the full text.** Holds as a known law; the link to the act is conditional on S_gpt and S_loctom; the meta-study's «why three for the state space» is confirmed, its reading as space dimension is not in this paper.

## Шаг N (I8). Почему у простейшей системы ровно три оси состояний
Возьмём монетку, которая может лежать орлом или решкой, но переходить между ними плавно, как стрелка компаса. Масанес и Мюллер доказали: если описание пары монеток складывается из описаний каждой (так устроен наш мир), и всякое чистое состояние можно плавно перевести в любое другое, то все состояния одной монетки образуют шар ровно с тремя осями, а не с пятью или семью. Это строгая теорема. Для нашей цепи это значит: если два состояния акта (фигура и её зеркало) переходят друг в друга плавно и пара актов складывается честно, то сфера с тремя осями у одной ячейки получается сама, а не задаётся. Но это три оси состояний, не три оси пространства; что это одни и те же оси, ещё надо показать. Уверенность: в теореме высокая, в связи с актом низкая (наше прочтение).

---

### Draft I9 · Angles from spins; 120° as the closure of three equal spins

**Sources.** R. Penrose, «Angular momentum: an approach to combinatorial space-time», in *Quantum Theory and Beyond* (ed. T. Bastin, CUP 1971), pp. 151-180, retyped copy (math.ucr.edu/home/baez/penrose/), ✅ full text. S. A. Major, «Operators for quantized directions», Class. Quantum Grav. 16:3859 (1999), arXiv:gr-qc/9905019, ✅ full text (statement of the theorem and its conditions). J. Moussouris, D.Phil. thesis, Oxford 1983 (the proof), ⬜ not opened (unpublished). Script `q_i9.py` (this pass, exact fractions).

**What we take (verbatim, with place).**
- [E] Penrose (p. 12 of the copy): «Then there is a theorem which can be proved to the effect that these angles are all consistent with angles between directions in Euclidean three-dimensional space.» The angle between two large units is read from the probabilities of the two outcomes when a spin-½ unit is passed from one to the other, cos θ from «probability ½ − ½ cos θ» (p. 6); all such probabilities are rational (p. 6). Penrose himself on where the three comes from (p. 25): «undoubtedly the reason that we end up with directions in a Euclidean three-dimensional space is intimately related to the fact that we start with representations of the rotation group SO(3), the precise logical connections are not at all clear to me.»
- [E] Major, Theorem 1 (p. 4), the spin geometry theorem: «For all ε > 0, there exists a δ > 0 such that the values ⟨T̂^(kl)⟩_ω satisfy the ε-constraints for Riemannian 3-space, provided the observable T̂^(kl) is δ-classical in the state ω.» Here T̂^(kl) = Ĵ_(k) · Ĵ_(l), a sum over **three** components (eq. 1, p. 3), with eigenvalues ½[j(j+1) − j_1(j_1+1) − j_2(j_2+1)]. Its scalar-product lemma (p. 3): a real symmetric N × N matrix is a Gram matrix of 3-vectors ⇔ positive semidefinite of rank ≤ 3 ⇔ all 4 × 4 symmetric minors vanish. Conditions (p. 4): «Its spins must be large so the scalar products are fine enough to obtain the classical limit. And the state must be sufficiently correlated.»
- [E, code, `q_i9.py`] Three equal spins j coupled to total zero at one vertex (Ĵ_1 + Ĵ_2 + Ĵ_3 = 0) have T^(12) = −j(j+1)/2 exactly. With the normalisation of Major's cosine (by T^(kk) = j(j+1)): cos = −1/2 for every allowed j (checked j = 1 … 6), and the 3 × 3 Gram matrix with off-diagonal −1/2 has determinant 0 (the three directions are coplanar). With Penrose's large-unit normalisation (by j²): cos = −(j+1)/(2j), i.e. −1, −3/4, −2/3, −5/8, −3/5, −7/12 for j = 1 … 6, reaching −1/2 only as j → ∞. Three equal half-integer spins cannot couple to zero at all (3j must be an integer): spin ½ rays cannot close in threes.

**Link to the act and steps.**
- [M] Row 6 of the hole map cites «Penrose (angles from spins)» with no theorem; this supplies it, with its limit: angles of 3D space are recovered from counting for large, correlated spins.
- [M] The three rays at 120° (vision §9, Step 154): if each ray carries the same spin and the three balance at the point (closure, the point's self-relation symmetric), the angle is exactly 120° and the star is planar, at every integer spin, not only in a limit. This is the quantum form of «three equal arrows summing to zero lie in a plane at 120°».
- [M] Tension with Step 191: there the λ_C/2 perimeter needs the loop to carry spin ½ (S_spinloop); here three spin-½ rays cannot close at a vertex. If the star's rays carry spin, they carry integer spin (spin 1 is the photon's), and the spinor must come from elsewhere.
- deps: 154, 155, 159, 163, 189 (S_spin), 191 (S_spinloop), vision §9.

**Hole moved and by how much.** H5 (turn, angle): the angle gets a combinatorial definition (relative frequency of two outcomes), conditional on S_spin: R1 → R2. Row 6 (H6, 120°): the 120° is exact by closure at any integer spin (our computation on the cited operator, not a new law). H6 as «why three»: **not moved**; trivalent vertices are Penrose's input, and the three dimensions come from SU(2) having three generators (Penrose's own remark, p. 25).

**Kind of link.** Known law, embedded in the chain (Penrose 1971; Moussouris 1983); the closure computation is ours on their operator.

**Register and tags.**
- [E] Spin geometry theorem (large, correlated spins ⇒ angles of Riemannian 3-space).
`kind THM · proof open · data none · test post · confidence M · source cited(Penrose 1971; Moussouris 1983 via Major 1999, Thm 1) · circle clean` `deps: none` (proof not opened: one step down from VH, one more for «statement from a secondary»)
- [E] Three equal integer spins closing to zero: cos = −1/2 exactly (Casimir normalisation), coplanar; half-integer spins cannot close in threes.
`kind THM · proof code · data none · test post · confidence VH · source our-result (on Major's operator) · circle clean` `deps: Major 1999 eq. 1-2`
- [M] The act's three rays are three equal spins in closure, so 120° and planarity follow.
`kind CND · proof sketch · data none · test post · confidence L · source our-synthesis · circle clean` `deps: 154, vision §9, S_spin`

**Tautology check.** 120° from «equal magnitudes and sum zero» is elementary vector geometry; the spin form adds two things that can fail: exactness at small spins (it holds with the Casimir norm, fails with Penrose's j² norm, so the choice of norm must be fixed before use), and the exclusion of spin ½. The three of space is in the input (three components of Ĵ). No number is compared with a measurement.

**Compatibility with the core [O] and «oscillation ≠ turn».** Spins are turns (angular momentum), the bending side of the rule; nothing here is an oscillation. L0 (point) and L1 (self-relation) untouched: the closure reading needs the point to balance its three rays, which is a reading [M] of §9, not a new axiom.

**Failure condition (written now).** Fails if (a) the act's rays carry no SU(2) label (S_spin stays empty); or (b) the act's three rays are unequal or do not close at the point; or (c) the chain needs spin-½ rays at the vertex (then closure in threes is impossible); or (d) a step uses Penrose's j² normalisation at small spins and still claims 120°.

**New seams.** S_spin3 (which spin the three rays carry: integer for closure, half-integer for Step 191's loop; can both hold, e.g. spin-1 rays and a spin-½ loop?). S_norm (which normalisation of the cosine the chain adopts at small spins, fixed before use).

**Verdict by the full text.** Holds as a known theorem for large, correlated spins; the three of space is an input; the 120° of row 6 is exact by closure at integer spin; the meta-study's worry «120° needs small spins» is answered (fine with the Casimir norm), and a new tension with Step 191 appears.

## Шаг N (I9). Углы из спинов, и почему 120° выходит точно
Пенроуз показал: если у вас есть только «волчки» с целыми и полуцелыми спинами и правила, как их сцеплять, то из одних подсчётов вероятностей получаются углы обычного трёхмерного пространства, когда волчки большие. Тройку он не выводит, она сидит в самих волчках (у вращения три оси), и он сам это признаёт. Новое для нас: если три одинаковых волчка в точке уравновешивают друг друга, угол между ними ровно 120° и они лежат в одной плоскости, при любом целом спине, не только в пределе. Как три одинаковых каната, тянущих колечко в равновесии. Но три волчка со спином ½ так уравновеситься не могут вовсе, а шагу 191 нужен именно спин ½: это новый шов. Уверенность: в теореме средняя (доказательство Муссуриса не открыто), в 120° высокая, в связи с актом низкая (наше прочтение).

---

### Draft I10 · Guard: the act's i must stay complex on composites

**Source.** M.-O. Renou, D. Trillo, M. Weilenmann, T. P. Le, A. Tavakoli, N. Gisin, A. Acín, M. Navascués, «Quantum theory based on real numbers can be experimentally falsified», Nature 600:625 (2021), arXiv:2101.10873v2. ✅ full text. The 2022 experiments that report the violation (⬜, not opened here).

**What we take (verbatim, with place).**
- [E] Postulates (p. 1): (i) a Hilbert space per system, (ii) projective measurements, (iii) Born rule, and «(iv) the Hilbert space H_ST corresponding to the composition of two systems S, T is H_S ⊗ H_T. … Similarly, the state representing two independent preparations of the two systems is the tensor product of the two preparations. This last postulate plays a key role in our discussions». Real QT = (i_R) + (ii-iv).
- [E] Single systems never separate the two (p. 2, eq. 1): any complex ρ is reproduced by the real state ρ̃ = ½(ρ ⊗ |+i⟩⟨+i| + ρ* ⊗ |−i⟩⟨−i|), «an equal mixture of a state and its complex conjugate» carried by an extra real qubit.
- [E] Network (p. 4, Fig. 2): two independent sources, entanglement swapping at Bob, CHSH3 at Alice and Charlie. Theorem 3 (p. 12): «For any distribution P admitting a decomposition of the form (E1) with real quantum states and real measurement operators acting on real Hilbert space of arbitrary dimension, T(P) = Σ_b T_b(P) ≤ 7.6605», while complex QT reaches 6√2 ≈ 8.4852. The bound is an SDP certificate («a computer-generated proof», p. 12), it holds with shared randomness between the sources (p. 4), and «It remains open, whether this upper bound is tight» (p. 5).

**The constraint the chain must obey.**
- [E→guard] G10: in any composite of independently prepared acts, states and measurements must not all be real operators composed by the real tensor product; equivalently, the complex unit of the parts must be **one and the same** unit (i ⊗ 1 = 1 ⊗ i on the composite), not a separate real 2 × 2 rotation per part. If the reported experiments hold, a chain that predicts real-QT statistics on such a network is refuted.

**Does the chain obey it now?**
- Step 82.2: ray states in a complex Hilbert space, imported with Simon, Bužek and Gisin: complies, by import.
- Step 78.1: the frame-free quarter-turn J = ±⋆ is unique for the whole of 3+1 and makes so(3,1) ≅ sl(2, ℂ): one global complex structure, the right kind for G10 [M].
- Step 170: i = eη as a real 2 × 2 alternation of one cycle: allowed for a single system (Renou p. 2).
- **Risk found [M].** Step 170.3 reads the centre as «never both in one instant, always both in one cycle», and Step 78.1 says the mirror (orientation reversal) acts on J as complex conjugation, J ↦ −J. Averaged over one cycle, a cell spending equal time as O and as its mirror O′ is ½(ρ ⊗ flag₊ + ρ* ⊗ flag₋): exactly Renou's real simulation, eq. 1. Harmless for one cell; but if independent cells each carry their own mirror phase (Step 169: «the cell sets its own beat», with no common clock), the network is a real-QT model and Theorem 3 bounds it by 7.6605 < 8.4852. So G10 becomes, for the chain: **independent cells must keep one common orientation of i** (their mirror phases locked), or the cycle average must not be the physical state.
- Verdict: G10 not violated by any step; compliance on composites not yet shown, because no step yet defines the composite of two acts (Step 186's self-composition is composition of a map with itself, not a tensor product).

**Hole moved.** Not a hole closer: a constraint on H2, item 4c (Euler identity), integrations I3 (Kauffman) and I4 (Goyal-Knuth-Skilling) of batch 1, and on any future composite step.

**Kind of link.** Known law, embedded as a guard (Renou et al. 2021).

**Register and tags.**
- [E] Theorem 3 (real QT bounded by 7.6605 in the swapping network; complex QT 8.4852).
`kind THM · proof code · data none · test post · confidence H · source cited(Renou et al. 2021, Thm 3) · circle clean` `deps: none` (one step down: the real bound 7.6605 is not known to be tight; the 2022 experiments that report beating it are ⬜, not opened, so data stays none here)
- [M] G10 applied: independent cells share one complex unit; the cycle-averaged mirror pair with independent phases is a real model and is excluded.
`kind CND · proof sketch · data none · test post · confidence M · source our-synthesis · circle clean` `deps: 78.1, 82.2, 169, 170.3, Thm 3`

**Tautology check.** Not applicable as a number; the guard can bite: a step that composes cells with independent mirror phases fails it.

**Compatibility with the core [O] and «oscillation ≠ turn».** The core «both» of the centre (§23.3, Step 170.5 [O]) is not touched; the guard restricts only the [M] reading «the cycle average is the state». The i of Step 170 is an alternation in time (oscillation), the J of Step 78.1 a quarter-turn of turns; G10 needs the two to agree on one orientation across cells, it does not merge them.

**Failure condition (as guard).** Not applicable; it is a constraint. The chain fails it if a step builds the composite of independent acts as a real tensor product of real 2 × 2 alternations with independent orientations.

**New seams.** S_onei (what locks the orientation of i across independent cells: one J for all, as in 78.1, or a common mirror phase); part of the cross-seam S_sync.

**Verdict by the full text.** The guard holds and is sharper than the meta-study row: it does not forbid a real 2 × 2 i in one cell; it forbids independent cells from carrying independent real i's.

## Шаг N (I10). Сторож: мнимая единица должна быть общей
Внутри одной системы комплексные числа можно заменить на пару вещественных, и никакой опыт с одной системой этого не заметит. Ренью и соавторы доказали: с двумя независимыми источниками и тремя наблюдателями «вещественная» квантовая теория даёт не больше 7,66, а настоящая 8,49; опыты 2022 года, по сообщениям, получили больше 7,66. Для нашей цепи это значит: у каждой ячейки своё «туда-обратно» (фигура и зеркало), но мнимая единица у всех ячеек должна быть одна, как общий часовой пояс у всех часов. Если каждая ячейка тикает со своей независимой фазой зеркала, цепь превращается в вещественную модель, и опыт её опровергает. Сейчас цепь сторожа не нарушает, но и соблюдение на парах ячеек ещё не показано. Уверенность: в теореме высокая, в нашем прочтении средняя.

---

### Draft I11 · The Minkowski interval from consistent quantification of chains (one time; space dimension left open)

**Source.** K. H. Knuth, N. Bahreyni, «A potential foundation for emergent space-time», J. Math. Phys. 55:112501 (2014), arXiv:1209.0881v3. ✅ full text.

**What we take (verbatim, with place).**
- [E] Postulates (p. 2): events ordered by influence, «x ≤ y», reflexive, antisymmetric, transitive: a poset (a causal set). «While we take causality as a postulate» (p. 1).
- [E] Observer chains (p. 2): a distinguished chain, totally ordered; «we stress that we are not directly assuming a notion of time. Instead, we have a notion of succession».
- [E] Extra structure (p. 7): «Coordinated. Two chains P and Q are said to be coordinated … iff they are compatible over those intervals, and if the length of a closed interval on P is equal to the length of its image on Q and vice versa.» Two coordinated chains induce a subspace that «is 1+1 dimensional» (p. 7).
- [E] Result: intervals are quantified by a pair (Δp, Δq) with a unique scalar, Δs² = Δp Δq = ((Δp + Δq)/2)² − ((Δp − Δq)/2)² (eqs. 59-60, p. 17): the Minkowski interval in 1+1; quantification by two linearly related pairs of chains is a pair transformation equivalent to the Lorentz transformation (p. 22). Further space directions are added by orthogonal subspaces, with the Pythagorean theorem Δc² = Δa² + Δb² for orthogonal antichain-like intervals (eq. 106, p. 20), and a decomposition parameter θ the authors choose («There are many such parameterizations one could choose», p. 20).
- [E] Their own limit (p. 22): «Unfortunately, the symmetries introduced here by a distinguished chain are insufficient to constrain the number of spatial dimensions. … the present approach admits one-dimensional time and multi-dimensional space.» They also note (p. 22) that their interval pair transforms like Kauffman's iterant coordinates and Bondi's k-calculus (radar time).

**Link to the act and steps.**
- [M] One time: one distinguished chain gives one time dimension, in agreement with Step 78.3 and Step 91.1 (a pointed cone order has one time); a second, independent support.
- [M] Cone shape in 1+1: Step 91 shows the order gives a cone but not its shape (A78 → P91-iso). Knuth-Bahreyni supply the quadratic (Minkowski) form inside each 1+1 subspace from **coordination** of chains, not from isotropy. Coordination plays the role of P91-iso: it is a symmetry between observers, stated in the order's own terms.
- [M] Step 80's 1+1 exception (Zeeman: the order automorphisms of 1+1 are (Homeo⁺ℝ)² ⋊ ℤ₂, infinite-dimensional): coordination of chains is exactly what removes that freedom (each chain carries a fixed valuation), so in 1+1 the Lorentz map comes back. Reading, consistent with 80.1.
- [M] What a chain is in the act: one cell's succession of beats (Step 169, Step 73 product hook); coordination = two cells read each other's beats as equal. This is the same comparison as Step 190's S_frust («links compare with each other»).
- deps: 73, 78.3, 80.1, 91, 169, 170, 190 (S_frust).

**Hole moved and by how much.** H4: narrowed from «one-time order assumed» to «given chains and their coordination, one time and the 1+1 Minkowski form follow» (R2 → R3 for 1+1 only). Queue 4(b) (Lorentz factor): a second route in 1+1, conditional on coordination; for 3+1 nothing beyond Zeeman (Step 80) plus P91-iso. H3 (distance from order): distance between chains gets a definition (antichain-like intervals). H6 / 3+1: **not moved** (authors' own statement).

**Kind of link.** Known law, embedded in the chain (Knuth-Bahreyni 2014).

**Register and tags.**
- [E] Poset + coordinated chains ⇒ unique interval scalar Δp Δq (Minkowski form in 1+1) and Lorentz pair transformation; number of space dimensions not fixed.
`kind THM · proof hand · data none · test post · confidence H · source cited(Knuth Bahreyni 2014, eqs. 59-60, p. 22) · circle clean` `deps: none` (one step down: «it remains to be shown that this is the only reasonable scalar» is said on p. 17 and then argued, the multi-dimensional part rests on chosen orthogonality and θ)
- [M] The act's cells are chains; equal beats of neighbouring cells are coordination; then one time and the 1+1 interval follow.
`kind CND · proof sketch · data none · test post · confidence L · source our-synthesis · circle clean` `deps: 169, 190, Thm above`

**Tautology check.** Coordination («equal lengths») is a metric-like input: the Minkowski form is not built from the bare order. The honest gain: the shape of the cone comes from a symmetry between observers (equal reading of beats) instead of a quadratic form assumed outright (A78). If the chain then reads coordination off the same equalising tendency that Step 190 uses for links, it must not count the same input twice.

**Compatibility with the core [O] and «oscillation ≠ turn».** No [O] line touched. A chain is a succession (oscillation side: beats); the Lorentz map is a boost (turn side, Step 78.1: K = ⋆J). The draft reads beats as chains and leaves boosts to Step 78/80; the rule holds.

**Failure condition (written now).** Fails if (a) the act has no chains (a cell's beats are not totally ordered events); or (b) neighbouring cells' beats cannot be read as coordinated (lengths equal both ways) from the act; or (c) the chain needs 3+1 from this route (the paper does not give it).

**New seams.** S_coord (what in the act makes two cells' beats equal both ways; part of S_sync).

**Verdict by the full text.** Holds partly: one time and the 1+1 Minkowski form from coordinated chains; fails the meta-study's own condition for 3+1 (the dimension of space is left open by the authors).

## Шаг N (I11). Интервал Минковского из сверки часов
Кнут и Бахрейни взяли только порядок «что на что повлияло» и наблюдателей как цепочки событий. Если две цепочки сверяют друг друга честно (отрезок у одной равен своему отражению у другой), то единственный честный способ мерить промежутки даёт формулу теории относительности, и одно время. Как два человека, перекрикивающиеся эхом: из времени туда и обратно сами собой выходят и время, и расстояние. Для нас: время одно, и форма конуса берётся не из воздуха, а из сверки соседних ячеек. Но число измерений пространства этот путь не даёт, авторы прямо это пишут. Уверенность: в выводе для 1+1 высокая, в связи с актом низкая (наше прочтение).

---

### Draft I12 · Order of updates does not matter (causal invariance): a criterion, not a derivation of Lorentz

**Source.** J. Gorard, «Some relativistic and gravitational properties of the Wolfram model», Complex Systems 29:599 (2020), arXiv:2004.14810v2. ✅ full text (definitions, §§2-3 and the assumptions of the Einstein part read; long proofs of the curvature part skimmed).

**What we take (verbatim, with place).**
- [E] Definition 7-8 (p. 8): confluence (Church-Rosser). Definition 9 (p. 9): «A multiway system is "causal invariant" if the causal graphs that it generates … are all, eventually, isomorphic as directed, acyclic graphs.» «confluence is a necessary condition for such rules to exhibit … "causal invariance"» (p. 9); «causal invariance is best interpreted as a limiting statement about the global structure of the multiway system» (p. 10).
- [E] Inputs of the Lorentz part: embedding of the causal graph in the «discrete "Minkowski lattice" Z^{1,n}» with «Definition 12 The "discrete Minkowski norm" … ‖(t, x)‖ = ‖x‖² − t²» (p. 13); «Definition 15 A "discrete spacetime" is any pair (M, g) … g is a discrete Lorentzian metric of signature (− + + +)» (p. 14); «We proceed on the assumption that our spacetime is globally discretely hyperbolic … there exists some universal "time function"» (p. 15); and «constancy of the speed of light - is enforced axiomatically by our definition of the edge lengths in causal graphs» (p. 19).
- [E] What follows: updating orders = discrete foliations; lapse and shift of ADM = the freedom of updating order (p. 16); causal invariance ⇒ all observers agree on the order of timelike-separated events (p. 19), read as discrete general covariance, and for flat slices discrete Lorentz covariance (p. 19). Einstein part: «the assumption that the updating rules preserve the dimensionality of the causal graph in limiting cases» (abstract).

**Link to the act and steps.**
- [M] As a criterion: when the chain has many cells updating locally (H9, rays multiply and branch; Step 184's N cells), it must check that different orders of local updates give isomorphic causal graphs. Then the chain has one causal graph whatever the updating order.
- [M] Step 186 (self-composition): one deterministic map applied to its own output is a single path; causal invariance holds trivially there and carries no content. It becomes a real test only with several cells that can update in different orders.
- [M] The Minkowski norm, the signature, one time function and the light speed are all inputs in Gorard's construction; so this route does not touch A78, P91-iso or H4's «one-time order assumed».
- deps: 73, 78.3, 80, 91, 184, 186, H9.

**Hole moved and by how much.** H4: not moved (same imports). H9: gains a test criterion (confluence of local updates), R1 → R2 as a stated criterion. Checklist No. 8 (Einstein equation): no real second support (continuum-limit and dimension-preservation assumptions; S1-S2). Meta-study row I12 is downgraded.

**Kind of link.** Known definition, embedded as a criterion (Gorard 2020); not a derivation.

**Register and tags.**
- [E] Definition of causal invariance; confluence necessary for it.
`kind DEF · proof hand · data none · test post · confidence VH · source cited(Gorard 2020, Defs 7-9) · circle clean` `deps: none`
- [E] «Causal invariance ⇒ discrete Lorentz covariance», given the Minkowski lattice, signature, time function and light speed as inputs.
`kind CND · proof sketch · data none · test post · confidence L · source cited(Gorard 2020, pp. 13-19) · circle clean` `deps: none` (argued in the continuum limit; Lorentz structure put in)
- [M] Many-cell dynamics of the act must be confluent for one causal graph.
`kind CND · proof open · data none · test post · confidence L · source our-synthesis · circle clean` `deps: 184, 186, H9`

**Tautology check.** Using Gorard to «derive» Lorentz covariance for the chain would be circular: the light cone is in his definitions. The criterion itself (isomorphic causal graphs under reordering) can fail and is clean.

**Compatibility with the core [O] and «oscillation ≠ turn».** No [O] line touched; the criterion is about the order of updates, neither oscillation nor turn.

**Failure condition (written now).** As a criterion, the chain fails it if the act's local self-composition on several cells is not confluent (two update orders give non-isomorphic causal graphs). As a route to 4b or H4, already not available (inputs).

**New seams.** S_confluent (are the act's local updates on several cells confluent; a toy test can be pre-registered once H9 has a rule).

**Verdict by the full text.** Holds as a criterion; does not hold as a derivation of Lorentz covariance from order (the Minkowski structure and light speed are definitions in the paper). Downgrade from the meta-study's «second route».

## Шаг N (I12). Порядок обновлений не важен: проверка, а не вывод
Горард описывает мир как граф, который переписывается по местам. Если в каком порядке ни переписывать, причинный граф выходит один и тот же, это называют причинной инвариантностью: все наблюдатели согласны, что было раньше чего. Как сборка пазла: начинай с любого угла, картинка одна. Но при чтении полного текста видно, что форму светового конуса, одно время и скорость света он вкладывает в определения, а не выводит. Поэтому для нас это не второй путь к теории относительности, а проверка на будущее: когда ячеек станет много и они начнут ветвиться, их обновления должны давать одну картину. Уверенность: в определении высокая, в «выводе Лоренца» низкая, в связи с актом низкая (открыто).

---

### Draft I13 · One central point, two arrows: the Janus point

**Source.** J. Barbour, T. Koslowski, F. Mercati, «Identification of a gravitational arrow of time», Phys. Rev. Lett. 113:181101 (2014), arXiv:1409.0917. ✅ full text.

**What we take (verbatim, with place).**
- [E] Model (p. 1): the Newtonian N-body problem «with vanishing total energy and angular momentum»; E_tot = 0, P_tot = 0, J_tot = 0 «ensure scale-invariance» and no external frame or absolute unit of time (p. 1).
- [E] Exact core (p. 2): the Lagrange-Jacobi relation Ï_cm = 4E_cm − 2(2 + k)V_k for a potential homogeneous of degree k; for Newton (k = −1) and E_cm ≥ 0, Ï_cm > 0, so I_cm is U-shaped «with a unique minimum, corresponding to the "turning point"»; there D = 0 and D is monotonic, so D serves as time. Exceptions (total collision, parabolic escape) are «a measure-zero set» (footnote 3, p. 2).
- [E] Scale (p. 3): to rebuild the description with scale «it is necessary to specify a nominal initial value of I_cm (due to dynamical similarity, this value is completely conventional and unmeasurable)».
- [E, numerical + asymptotic] Complexity C_S = ℓ_rms / ℓ_mhl grows away from the minimum (Fig. 2, N = 1000, p. 3); a lower bound on C_S growing without bound follows from Marchal-Saari, assuming at least one bound system forms and no escape in finite time (footnote 6, p. 4). Conclusion (p. 4): «a dynamically-enforced scenario with one past (the minimum of C_S, which occurs near τ = 0) and two futures».
- [E] Scope (p. 5): «We do not propose the N-body model as a phenomenological model for cosmology; rather it serves as a toy model to explain a new mechanism.»

**Link to the act and steps.**
- [M] Hole X (centre both stillness and source; the hole map gives «time-split form [E]»): the Janus point is a dynamical instance of exactly that split. One central state is the most uniform and the stillest (D = 0, minimum size) and is the origin of two outward arrows. «At once» in Sasha's [O] sense is not reached; the instance is «one point of the history, both roles».
- [M] H4: the paper derives the **orientation** of time (which way is future) on each side, not the time order itself (Newtonian time is given). Step 78.3 gives one time once the cone order is granted and leaves the choice of the future component C₊ open; the Janus point gives a dynamical reason for that choice: future = away from the centre.
- [M] S_scalemode (Step 190): another accepted framework where the overall size is unmeasurable (dynamical similarity); consistent with the free zero mode r. (The GR form is I2, batch 1.)
- [M] Step 192 (two pairs, S_twopairs): a single Janus point gives one centre with two halves related by time reversal, not by the spatial mirror z ↦ −z of 192.2; it does not decide between the opposite pair and the equal pair.
- deps: 78.3, 162, 169, 170, 172, 190 (S_scalemode), 192.

**Hole moved and by how much.** HX: the time-split reading gets a named, partly exact dynamical model (R1 → R2, as an analogy). H4: only the orientation sub-question, by analogy. Nothing closed.

**Kind of link.** Known law, embedded in the chain by analogy (Barbour-Koslowski-Mercati 2014); exact part S3, arrow part S2.

**Register and tags.**
- [E] Lagrange-Jacobi ⇒ unique minimum of I_cm for E ≥ 0, k = −1 (exact).
`kind THM · proof hand · data textbook · test post · confidence VH · source cited(Barbour Koslowski Mercati 2014, eq. 4; Lagrange-Jacobi) · circle clean` `deps: none`
- [E] Complexity grows on both sides of the minimum (one past, two futures).
`kind THM · proof code · data none · test post · confidence M · source cited(BKM 2014, Fig. 2, footnote 6) · circle clean` `deps: none` (numerics plus asymptotic bounds under stated assumptions)
- [M] The act's centre is a Janus point: stillest state and source of two arrows.
`kind INT · proof sketch · data none · test post · confidence L · source our-synthesis · circle clean` `deps: 162, 170, vision §25, Thms above` (analogy only: one step down from M)

**Tautology check.** Not a number. The analogy can fail: the theorem needs an attractive potential homogeneous of degree k with −2 < k < 0 (so that −2(2 + k)V > 0). The act's equalising functionals of Steps 180, 185, 190 are scale-free (degree 0) and are not an attraction of that kind; so the unique minimum does not transfer by itself.

**Compatibility with the core [O] and «oscillation ≠ turn».** The core line «centre both stillness and source» stays [O]; the draft offers a time-split model beside it, never in place of «at once». Turn (angular momentum) is set to zero in the model (J_tot = 0), so nothing here is a turn; the two arrows are a growth in time on each side, not an oscillation.

**Failure condition (written now).** Fails if (a) the act has no analog of «no external unit of time and no total rotation» (E = 0, J = 0); or (b) the act supplies no attractive homogeneous interaction (−2 < k < 0); or (c) HX's centre must be a pair (Step 192: two pairs), which one Janus point does not give.

**New seams.** S_janus (which interaction in the act is attractive and homogeneous so that the size has one minimum).

**Verdict by the full text.** Holds for the unique central point (exact) and, numerically, for the two arrows; as a step of the chain it is an analogy until the act supplies the attractive homogeneous interaction.

## Шаг N (I13). Одна точка, две стрелы: точка Януса
Барбур с соавторами взяли рой тел, которые притягиваются, без внешних часов и без общего вращения. Строго доказано: размер роя проходит через один-единственный минимум. Там всё самое ровное и тихое, а в обе стороны от него растёт сложность: пары, скопления, «записи». Как двуликий Янус: одна точка, два лица, смотрящих в разные будущие. Для нас это готовая картинка центра, который одновременно покой и источник, но «одновременно» здесь значит «одна точка истории», а не «сразу» в твоём смысле. И чтобы картинка стала шагом, в акте нужно найти притяжение, которого у нас пока нет. Уверенность: в минимуме высокая, в стрелах средняя, в связи с актом низкая (наше прочтение).

---

### Draft I14 · With a causal slicing, 4D building blocks give an extended 4D world (numerical)

**Source.** J. Ambjørn, J. Jurkiewicz, R. Loll, «Emergence of a 4D world from causal quantum gravity», Phys. Rev. Lett. 93:131301 (2004), arXiv:hep-th/0404156v4. ✅ full text. Later CDT papers (de Sitter shape, spectral dimension) ⬜ not opened.

**What we take (verbatim, with place).**
- [E] Inputs (p. 3): «All causal simplicial spacetimes contributing to the path integral are foliated by an integer-valued "proper time" t, and each geometry can be obtained by gluing together four-simplices in a way that respects this foliation»; spatial slices of topology S³ (chosen); a_t² = −α a_s², α > 0 Lorentzian (eq. 1); Regge action with couplings k_0, k_4, Δ (eqs. 2-3), Δ in 0.4-0.6; fixed ⟨N_4⟩ (p. 5). The blocks are four-dimensional by choice; «the presence of discrete simplicial building blocks does not introduce any fundamental discreteness» (footnote 2, p. 2).
- [E] Contrast stated by the authors (pp. 2-3): in Euclidean dynamical triangulations with d > 2 one finds either «a geometry with no linear extension and d_h = ∞» or, past a first-order transition, «branched polymers or trees» with d_h = 2.
- [E, numerical] Results: scaling V_3 → V_3/V_4^{3/4}, τ → τ/V_4^{1/4} (eq. 5, p. 6); spatial Hausdorff dimension «d_h = 3.10 ± 0.15» (p. 7); «we have observed the emergence of a four-dimensional macroscopic world with three-dimensional spatial geometries» (p. 8). «without further observational input the value of Λ remains a free parameter» (footnote 7, p. 8).

**Link to the act and steps.**
- [M] Evidence that the one-time structure is not decoration: with the same 4D blocks, causal gluing gives an extended 4D world, Euclidean gluing gives degenerate ones. This supports keeping A78 (as P91-iso) and the cone order as inputs until derived (Steps 78, 91).
- [M] The CDT order is a **foliation** (a global integer proper time), stronger than the chain's cone order (Steps 78.3, 91.1: a pointed cone, no slicing). For the chain to inherit the evidence, the act's order must carry a common slicing: a common beat of all cells (Step 169 leaves each cell its own beat). Same question as I11's coordination and I10's common orientation: S_sync.
- [M] The four is not derived: d = 4 is the building blocks' dimension. Λ stays free: the same lesson as S_scalemode and H10 (no scale from the dynamics).
- deps: 73, 78, 91, 169, 190 (S_scalemode), H4, H10.

**Hole moved and by how much.** H4: evidence (not proof) that the one-time order is needed for an extended world (support for keeping it as an input, no closure). H6 / «why four»: **not moved** (input). H10: confirms the free global scale (Λ free).

**Kind of link.** Known result, embedded as [E num] (Ambjørn-Jurkiewicz-Loll 2004).

**Register and tags.**
- [E num] With causal foliation and 4D blocks, an extended 4D world with spatial d_h = 3.10 ± 0.15; Euclidean gluing degenerates (literature as stated by the authors).
`kind OBS · proof code · data none · test post · confidence M · source cited(Ambjørn Jurkiewicz Loll 2004, eq. 5, p. 7; Euclidean DT as cited there) · circle clean` `deps: none` (numerical, regulator-dependent, Euclidean comparison from their summary: one step down)
- [M] The act's order, if it carries a common slicing, inherits this support for one time.
`kind CND · proof open · data none · test post · confidence L · source our-synthesis · circle clean` `deps: 169, 78.3, 91.1, S_sync`

**Tautology check.** The 4 and the 3 + 1 split are put into the blocks; the measured d_h ≈ 3 of slices is a consistency check of the dynamics, not a derivation of dimension. Using it as «why four» would be circular.

**Compatibility with the core [O] and «oscillation ≠ turn».** No [O] line touched; the foliation is a succession of slices (beats), the time side; no turn is involved.

**Failure condition (written now).** Fails if (a) the act's order cannot carry a common slicing (cells' beats never align); or (b) a step uses CDT as evidence for «why four» (it is an input there).

**New seams.** S_slice (does the act's order admit a global slicing by a common beat; part of S_sync).

**Verdict by the full text.** Holds as numerical evidence that a causal slicing keeps a 4D world extended; does not derive the four (input) nor fix the scale (Λ free); our order is weaker than their foliation, so the support transfers only through S_sync.

## Шаг N (I14). Одно направление времени держит мир четырёхмерным (числа)
Амбьёрн, Юркевич и Лолль складывали пространство-время из одинаковых четырёхмерных кирпичиков на компьютере. Если кирпичики клеить как попало, мир схлопывается в комок или в ветвистое деревце. Если клеить слоями по одному времени, выходит протяжённый четырёхмерный мир с трёхмерными срезами (3,10 ± 0,15). Как кирпичная кладка: рядами получается стена, навалом получается куча. Для нас это довод, что одно время не украшение. Но четвёрку они вложили сами (кирпичики четырёхмерные), а наш порядок слабее их слоёв: чтобы довод перенёсся, ячейкам акта нужен общий такт. Уверенность: средняя (численный результат), в связи с актом низкая (открыто).

---

**Template change:** none. **Programme line:** латаем (no own number, no hole closed; one new cross-seam S_sync and two downgrades, I11 and I12, recorded).
