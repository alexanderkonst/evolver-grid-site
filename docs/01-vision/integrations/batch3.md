---
id: integrations/batch3
status: "draft, Evolver"
date: 2026-12-25
source: "docs/01-vision/toe_meta_study_programs.md, section «Proposed integrations», items I15 to I20 and I22 (I21 Tarski excluded: needs Sasha's separate yes)"
quote: "Sasha, 2026-12-25 22:03 CST: «Отлично, делай.» (on the list of 22 integrations)"
---
# Integrations, batch 3: I15, I16, I17, I18, I19, I20, I22 (draft, Evolver, 2026-12-25)

**What this file is.** Ready drafts of chain steps for seven results from the meta-study of programs, each written by the theory-formalization etalon (rule 14 tag, `deps:`, registers, tautology check, failure condition written now). No step number is assigned; nothing here is written into `universal_ontology_formalization.md`, the vision or the core. A draft becomes a step only when a pass of the chain adopts it. Item I21 (Tarski, points from regions) is **not** in this batch: it touches the axiom L0 and waits for Sasha's own yes.

**Sources read for this batch (full text unless said).** All seven primaries were read in full from arXiv (PDF page numbers below are pages of the arXiv version named):
- Jacobson, «Thermodynamics of spacetime: the Einstein equation of state», PRL 75:1260 (1995), arXiv:gr-qc/9504004v2 ✅ full text.
- Dakić and Brukner, «Quantum theory and beyond: is entanglement special?», arXiv:0911.0695v1 (2009; in *Deep Beauty*, CUP 2011, book not opened) ✅ full text.
- Distler and Garibaldi, «There is no "Theory of Everything" inside E8», CMP 298:419 (2010), arXiv:0905.2658v3 ✅ full text (proof sections read for structure, the case-by-case representation theory not re-checked).
- Pusey, Barrett, Rudolph, «On the reality of the quantum state», Nat. Phys. 8:475 (2012), arXiv:1111.3328v3 ✅ full text.
- Rovelli and Smolin, «Discreteness of area and volume in quantum gravity», Nucl. Phys. B 442:593 (1995), arXiv:gr-qc/9411005v1 ✅ full text; Lewandowski, Okołów, Sahlmann, Thiemann (LOST), CMP 267:703 (2006), arXiv:gr-qc/0504147v2 ✅ abstract and theorem statement only.
- Donadi et al., «Underground test of gravity-related wave function collapse», Nat. Phys. 17:74 (2021), arXiv:2111.13490v1 ✅ full text.
- Tegmark, «Importance of quantum decoherence in brain processes», PRE 61:4194 (2000), arXiv:quant-ph/9907009v2 ✅ full text; the dispute Hagan, Hameroff, Tuszyński, PRE 65:061901 (2002), arXiv:quant-ph/0005025 ✅ abstract.

**One correction to the meta-study found while reading (I19).** The meta-study says the size of the loop-gravity step «carries the free Immirzi parameter (⬜)». Rovelli-Smolin 1995 itself has no Immirzi parameter; it states the scale problem in its own words: the Planck length in its spectra «is a bare quantity» that may be renormalised (p. 32). The lesson «a step, but not its size» holds and now rests on the full text; the Immirzi parameter stays a later-literature pointer (⬜, not opened).

**Hand checks for this batch (sympy, 2026-12-25).** From Jacobson's eq. (6): 8πG = 2π/(ħη) gives G = 1/(4ħη); then η^(−1/2) = 2 l_P and η = 1/(4 l_P²), i.e. S = A/(4 l_P²), the Bekenstein-Hawking value (Jacobson p. 6 says «twice the Planck length»: reproduced). Rovelli-Smolin area term (1/2)√(p² + 2p) with p = 2j equals √(j(j+1)) exactly; the smallest non-zero term (j = 1/2) is √3/2 in units of the bare l_P².

---

## Draft I15. The Einstein equation as an equation of state (Jacobson 1995)

**What we take (verbatim, with page).** Abstract (p. 1): «The Einstein equation is derived from the proportionality of entropy and horizon area together with the fundamental relation δQ = T dS connecting heat, entropy, and temperature. The key idea is to demand that this relation hold for all the local Rindler causal horizons through each spacetime point, with δQ and T interpreted as the energy flux and Unruh temperature seen by an accelerated observer just inside the horizon.» Assumptions, each stated by Jacobson:
- (J1) heat = energy across a causal horizon: «we shall define heat as energy that flows across a causal horizon» (p. 2); «We assume that all the heat flow across the horizon is (boost) energy carried by matter» (p. 4); quantum fluctuations of T_ab neglected (p. 4).
- (J2) area entropy: «Assume now that the entropy is proportional to the horizon area, so the entropy variation … satisfies dS = η δA … The dimensional constant η is undetermined by anything we have said so far» (pp. 4-5). Its origin in his reading: entanglement entropy across the horizon is finite and ∝ area only «if … there is a fundamental cutoff length l_c» (p. 2).
- (J3) temperature = Unruh temperature ħκ/2π of the observer just inside the horizon (p. 3, p. 5).
- (J4) local equilibrium: «Our thermodynamic derivation … presumed the existence of local equilibrium conditions» (p. 6).
- (J5) local energy-momentum conservation plus the contracted Bianchi identity (p. 5).
Output, eq. (6) (p. 5): R_ab − ½R g_ab + Λ g_ab = (2π/ħη) T_ab, with «G = (4ħη)^(−1)» and «The undetermined cosmological constant Λ remains as enigmatic as ever» (p. 6). Reading by the author: «it may be no more appropriate to canonically quantize the Einstein equation than it would be to quantize the wave equation for sound in air» (p. 1).

**Link to the act and the steps.** The chain reaches Einstein today by one route: Theorem 83.3 (Deser 1970 self-consistency) from the postulate P83-grav (a helicity-2 turn field exists and interacts). Jacobson gives a second route with different inputs: no helicity-2 postulate, but area entropy (J2) and Unruh temperature (J3). The rest of what he needs the chain already has, given its own open holes: local causal horizons are null cones, which the order supplies (Step 73: order gives conformal geometry; Step 80: order fixes the Lorentz group, given one time order H4); local conservation is Noether (Step 6). Count gives volume (Step 73), **not area**; this is the gap.

**Which hole it moves.** Laws checklist No. 8 (Einstein): «known law, embedded» stays, but with two routes whose inputs differ (Deser: P83-grav; Jacobson: J2 + J3), so P83-grav is no longer the only door. Laws checklist No. 1 (first law): moves from «reading only» to «known law, embedded **as an input**» (δQ = T dS is used, not derived). H10 / S_scalemode: Jacobson ties Newton's constant to the entropy density per area, G = 1/(4ħη); in a discrete chain η is set by the number of elements per area, so «what fixes the size of a step» (Step 190, r a free zero mode; Step 188, unit = distance between centres) and «what fixes G» become one question. It gives no number.

**Kind of link.** Known law, embedded in the chain (Jacobson 1995); S2 (a derivation with assumptions the author names).

**Register and tags.**
- [E] Theorem (cited): given J1 to J5, the Einstein equation with free Λ and G = 1/(4ħη) follows.
`kind THM · proof hand · data textbook · test post · confidence H · source cited(Jacobson 1995) · circle clean` `deps: none (external)`
(Downgraded VH → H: J2 for all local horizons is not measured; Einstein's equation itself is textbook.)
- [M] Embedding: the chain's null cones (73, 80) are Jacobson's local Rindler horizons, and the chain's count can supply J2.
`kind CND · proof open · data none · test post · confidence L · source our-synthesis · circle clean` `deps: 73, 80, 6, 83.3, 190`
(L: J2 is not yet derivable from the count, J3 imports ħ.)

**Tautology check.** (1) Unused constants: η is free and G is expressed through it, so no constant is derived; Λ stays free, as in Step 83. (2) Input check: J2 is the place where the hole sits. If the chain puts «entropy ∝ area» in by hand, the step only restates Jacobson; it counts as progress only when area entropy follows from counting (causal links across a horizon is the known candidate in causal sets, Dou and Sorkin 2003, ⬜ not opened). J3 needs ħ and a quantum vacuum, both imported (the chain has no ħ of its own). (3) Hand count: G = 1/(4ħη) and η = 1/(4 l_P²) reproduced above.

**Core [O] and «oscillation ≠ turn».** No core line is touched. Unruh temperature comes from vacuum fluctuations; this must not be read as the act's oscillation (the oscillation is L2, a property of self-relation; vacuum fluctuations are a property of a quantum field). Jacobson's «equation of state» reading (gravity as thermodynamics of something underneath) is compatible with the core picture of geometry as a consequence of the act, but that is a reading [M], not a result.

**Failure condition (written now).** The embedding fails if (a) no counting rule on the chain's order gives entropy ∝ horizon area with a constant η (a volume law or a rule that depends on the frame fails); or (b) the act forbids local Rindler horizons through every point (no Lorentzian null cones without the one-time order H4); or (c) local equilibrium (J4) has no counterpart in the act. A pass would still leave G free (η ↔ step size) and Λ free.

**New seams.** S_area (area law of entropy from the count of the order); S_eta (η = element density per area, the same free scale as S_scalemode and S_delta); S_unruh (ħ and the thermal vacuum are imported).

## Шаг N. Гравитация как «уравнение состояния»
Представь воздух: звук в нём описывается своим уравнением, но это уравнение не про молекулы, а про то, как ведёт себя их огромная толпа. Джейкобсон в 1995 году показал, что уравнение Эйнштейна можно получить так же: если у любого горизонта энтропия пропорциональна площади, а тепло, текущее за горизонт, подчиняется обычной термодинамике, то пространство обязано искривляться ровно по Эйнштейну. Для нашей цепи это второй вход в гравитацию, помимо постулата о поле спина 2. Но есть условие: наш счёт точек даёт объём, а нужна площадь. И ещё одно: сила тяготения G выражается через то, сколько «зёрен» приходится на площадь, то есть упирается в тот же вопрос о масштабе, который у нас открыт. Уверенность: сама теорема высокая; встраивание в цепь низкая, это наше прочтение.

---

## Draft I16. Entanglement singles out quantum theory (Dakić and Brukner 2009)

**What we take (verbatim, with page).** Axioms (p. 2): «Axiom 1. (Information capacity) An elementary system has the information carrying capacity of at most one bit. All systems of the same information carrying capacity are equivalent.» «Axiom 2. (Locality) The state of a composite system is completely determined by local measurements on its subsystems and their correlations.» «Axiom 3. (Reversibility) Between any two pure states there exists a reversible transformation.» Plus (p. 3): «Axiom 3'. (Continuity) Between any two pure states there exists a continuous reversible transformation, which separates quantum theory from classical probability theory.» Further assumptions stated in the text: only finitely many distinguishable states (p. 2: «We will only consider the case where the number of distinguishable states is finite»); transformations have a matrix representation with an orthogonal form (p. 4: «Here we assume that every transformation has its matrix representation U and that there is an orthogonal representation of the group»); Axiom 2 «is formulated in a way that the non-signaling condition is implicitly assumed to hold» (p. 7). Results: «only the cases d = 1 and d = 3 are in agreement with our three axioms» (p. 8), d being the dimension of the Bloch representation of the elementary system (d = 1 classical bit, d = 3 qubit); «quantum theory is the only probabilistic theory in which one can construct entangled states and fulfill the three axioms» (p. 3); Axiom 2 holds in quantum theory with complex amplitudes «but not in quantum theory formulated on the basis of real or quaternionic amplitudes» (p. 3).

**Link to the act and the steps.** The act has two phases (Step 170, the mirror pair; Step 189 seam S_spin: «the two phases of the iterant give a Z2 label, not a spin»). In Dakić-Brukner terms that is an elementary system of one bit. The theorem then says exactly two things can follow: d = 1 (a classical bit, a jump between phases) or d = 3 (a qubit with a Bloch sphere, a continuous passage). Which one the act is, is H2 in its sharpest form, the same fork as Hardy's continuity (I5). Step 82.2 imports states as rays; this is a third reconstruction beside I5, I7 and I8 that would support it.

**Which hole it moves.** Laws checklist No. 15 (superposition): stays «known law, embedded», now with a named route to «conditionally derived»: if the act's two phases pass into one another continuously and reversibly, and composites of acts are locally tomographic, then states are rays of a complex Hilbert space. H6 (why three) gets a side result: the Bloch sphere of the simplest system is three-dimensional (d = 3) with no other dimension allowed, which joins Müller-Masanes (I1) and Masanes-Müller (I8). 4c (complex i): Axiom 2 excludes real and quaternionic amplitudes, which ties to the Renou guard (I10).

**Kind of link.** Known law, embedded in the chain (Dakić-Brukner 2009); S3 (theorem with stated assumptions; the paper is a preprint and book chapter, not a refereed journal article).

**Register and tags.**
- [E] Theorem (cited): under Axioms 1 to 3 (finite N, orthogonal representation, implicit no-signalling) only d = 1 and d = 3 survive; with 3' only quantum theory.
`kind THM · proof hand · data textbook · test post · confidence H · source cited(Dakić Brukner 2009) · circle clean` `deps: none (external)`
(H, not VH: book chapter, proof not re-checked line by line here.)
- [M] Embedding: the act's two phases form the one-bit elementary system of Axiom 1.
`kind CND · proof open · data none · test post · confidence L · source our-synthesis · circle clean` `deps: 170, 189, 82.2, 78`

**Tautology check.** (1) No constant. (2) Input check: Axiom 3' (continuity) is exactly H2; using it would put the answer in. So the step closes nothing by itself; it only says that H2 alone decides between classical (d = 1) and quantum (d = 3). Axiom 2 carries no-signalling, an order of operations (H4 input), as with CDP (I7). Probabilities and finitely many distinguishable states are imported. (3) Hand count: the d = 1 or d = 3 dichotomy agrees with the parameter count d(N) = N² − 1 for quantum theory at N = 2 (p. 2).

**Core [O] and «oscillation ≠ turn».** No core line touched. Care: the continuous reversible transformation of Axiom 3' is a rotation of the Bloch sphere. Reading the act's oscillation (L2) as that rotation would merge oscillation and turn, which the standing rule forbids (Steps 78, 170). Allowed reading: the oscillation is the passage between the two pure states; whether that passage is continuous is the question; the turn (L5) is a different object and must not be used to supply continuity.

**Failure condition (written now).** The embedding fails if (a) the act's elementary system carries more than one bit (more than two perfectly distinguishable phases), or its systems of equal capacity are not equivalent; (b) composites of acts are not locally tomographic (state not fixed by local measurements and correlations); (c) the act forces a jump between phases: then the theorem gives d = 1, classical probability, at that level (a valid outcome, not a failure of the theorem, but the chain then has no route to No. 15 from this step).

**New seams.** S_bit (why the act's elementary system is one bit, not more); S_compose (a tensor-type composition of acts with local tomography; Step 186's self-composition is a different operation); S_cont is H2 itself (shared with I5).

## Шаг N. Запутанность выделяет квантовый мир
Возьми самую простую вещь, которая может быть «да» или «нет», как монета. Дакич и Брукнер доказали: если такие вещи равноправны, если целое узнаётся по частям и их связям, и если из любого состояния можно обратимо попасть в любое другое, то возможны только два мира. Либо обычная монета (прыжок с «орла» на «решку»), либо квантовый бит, у которого состояния лежат на шаре в трёх измерениях. Выбирает одно слово: проходит ли переход плавно. У нашего акта две фазы, то есть он и есть такая «монета». Значит, весь спор «классика или квант» для цепи сводится к одному открытому вопросу: качается ли акт плавно или скачет. Уверенность: теорема высокая; встраивание низкая, наше прочтение.

---

## Draft I17. Guard: no Standard Model inside one E8 (Distler and Garibaldi 2010)

**What we take (verbatim, with page).** Abstract (p. 1): «any "Theory of Everything" obtained by embedding the gauge groups of gravity and the Standard Model into a real or complex form of E8 lacks certain representation-theoretic properties required by physical reality.» Hypotheses (pp. 1-2): «(ToE1) G is connected, compact, and centralizes SL(2, C)»; «(ToE2) V_m,n = 0 if m + n > 4» (no exotic higher-spin particles); «(ToE3) V_2,1 is a complex representation of G» («the statement that the gauge theory (with gauge group G) is chiral, as required by the Standard Model», p. 2). Main result (p. 2): «Theorem 1.3. There are no ToE subgroups in (the transfer of) the complex E8 nor in any real form of E8.» Mechanism (p. 2): in every candidate the representation V_2,1 «has a self-conjugate structure. In other words, (ToE3) fails.» Scope: the n-generation Standard Model is chiral «for any positive n» (p. 4).

**The guard (constraint the chain must keep).** G17: no step of the chain may place gravity (a copy of SL(2, C)) and the Standard Model gauge group together inside one real or complex form of E8 with (ToE1) and (ToE2). Positive form, which the chain must deliver at its matter layer: the fermion representation must be **complex** (chiral) for the gauge group it ends with.

**Does the chain keep it now.** Yes, trivially: grep finds no step that uses E8 (the hits for «exceptional» are unrelated (a citation on conformal representations in Step 89, a word in Step 113)). The chain's gauge-group candidate is the conformal/twistor group P82-G (Step 82), not E8; its matter route is knots of light held by breathing (L10, Steps 157, 162-174), with no gauge-group embedding yet. The positive form is **not yet met**: Step 128 says the weak hand (which Weyl half, the sign of i) is not touched by reconnection, so the chain has no chirality of its own. This is a standing requirement, not a violation.

**Which hole it touches.** L10 (matter) and HC (constants): it removes one family of routes for good. 4c and Step 128: chirality is where the complex i must matter physically.

**Kind of link.** Known law, embedded as a guard (Distler-Garibaldi 2010); S3 (theorem, CMP).

**Register and tags.**
- [E] Theorem 1.3 (cited).
`kind THM · proof hand · data none · test post · confidence VH · source cited(Distler Garibaldi 2010) · circle clean` `deps: none (external)`
- [M] Guard G17 attached to every future matter step.
`kind DEF · proof hand · data none · test post · confidence H · source our-synthesis · circle clean` `deps: 82, 128`

**Tautology check.** A guard derives nothing; no constant. Input check: the theorem rests on the physical requirement of chirality, which is measured (parity violation), so the guard is not circular.

**Core [O] and «oscillation ≠ turn».** No core line touched. The vision names no exceptional group. Scope limits stated honestly: the theorem covers real and complex forms of E8 with ToE1 to ToE3 only; it says nothing about other groups, or about E8 with extra structure beyond a subgroup embedding.

**Failure condition of the guard.** Not applicable: it is a constraint. A future step fails G17 if it embeds SL(2, C) × G_SM in one form of E8 under ToE1 and ToE2, or if its final fermion representation is self-conjugate.

**New seams.** S_chiral (what in the act makes the fermion representation complex; joins Step 128's open weak hand).

## Шаг N. Запрет: весь мир не помещается в один E8
Был красивый проект: уложить всю физику, и гравитацию, и все частицы, в одну симметрию с именем E8. Дистлер и Гарибальди строго доказали, что так нельзя: внутри E8 частицы всегда выходят «зеркально-симметричными», а в природе левое и правое различаются. Для нас это забор на будущее: какой бы путь к материи ни выбрала цепь, она не может пойти через E8 так, и обязана где-то получить разницу левого и правого. Сейчас цепь E8 нигде не использует, запрет соблюдён; а вот разница левого и правого у нас пока не выведена. Уверенность: запрет очень высокая.

---

## Draft I18. Guard: the quantum state is not mere knowledge (Pusey, Barrett, Rudolph 2012)

**What we take (verbatim, with page).** Abstract (p. 1): «any model in which a quantum state represents mere information about an underlying physical state of the system, and in which systems that are prepared independently have independent physical states, must make predictions which contradict those of quantum theory.» The two assumptions (p. 1): «One is that a system has a "real physical state" - not necessarily completely described by quantum theory, but objective and independent of the observer. This assumption only needs to hold for systems that are isolated, and not entangled with other systems»; «The other main assumption is that systems that are prepared independently have independent physical states.» Who escapes (p. 1): the first assumption «would be denied by instrumentalist approaches to quantum theory, wherein the quantum state is merely a calculational tool». Result in their terms (p. 4): «we have shown that ψ-epistemic models cannot reproduce the predictions of quantum theory»; it survives noise (Appendix B, eq. 7). Consequence they draw (p. 4): «If the quantum state is a physical property of a system then quantum collapse must correspond to a - problematic and poorly defined - physical process.»

**The guard (constraint the chain must keep).** G18: no reading of the chain may say that the quantum state (a ray of Step 82.2, the Grail field, the field of the act) is **only an observer's knowledge about an underlying real state**, while independently prepared systems have independent real states. Two readings remain open: (a) the state is itself real (ψ-ontic); (b) there is no observer-independent underlying state at all (the instrumentalist or a strong idealist reading). The forbidden middle is «knowledge about hidden reality».

**Does the chain keep it now.** Yes, with two places to watch.
- The chain's physics treats states as real objects: Step 82.2 takes ray states as the states of the field; the Grail field (Steps 23, 74) is a solution of Maxwell's equations; Step 43 [M] reads light, field, energy and information as aspects of one object («not equal quantities»). None of these is ψ-epistemic. grep finds no «epistemic», «ontic», «mere information».
- Watch 1: vision §3 «Consciousness = Quantum Field = Information = Zero-Point Energy = Light» and §10 «Information is Consciousness». As an identity (the field **is** information) this is reading (a) or (b), allowed. Read as «the state is the information a seer holds about the field», with preparations independent, it falls under PBR. Step 43 keeps «Consciousness = quantum field» as a postulate [P] with no observable; that is allowed.
- Watch 2: vision §5 «Articulation collapses the wave function of potential» and §13.1 «Quantum measurement stops being an anomaly and becomes the founding gesture». Step 47 already demoted «collapse» to [M] wording («no quantum state of an essence is defined»). PBR adds: if the chain ever reads collapse as a mere update of knowledge, it must give up preparation independence or the real-state assumption explicitly; if it reads collapse as real, PBR says that is a physical process (and then Donadi, I20, constrains the gravitational version).

**Which hole it touches.** HX and H8 (readings of the field of the act), the Grail field, the consciousness layer [O].

**Kind of link.** Known law, embedded as a guard (Pusey-Barrett-Rudolph 2012); S3.

**Register and tags.**
- [E] PBR theorem (cited), noise-tolerant form.
`kind THM · proof hand · data none · test post · confidence VH · source cited(Pusey Barrett Rudolph 2012) · circle clean` `deps: none (external)`
- [M] Guard G18 on readings of states and of the vision's «information» lines.
`kind DEF · proof hand · data none · test post · confidence H · source our-synthesis · circle clean` `deps: 43, 47, 82.2, 23, 74`

**Tautology check.** A guard; no constant. Input check: the theorem's two assumptions are stated; the guard binds only readings that hold both.

**Core [O] and «oscillation ≠ turn».** The core (L0, L1: the point relating to itself; §13.1 seer and seen born together) is not touched: it says nothing about whether a quantum state is knowledge about something underneath. Note: the core's «seer and seen in one act» fits reading (a) or (b) more naturally than the forbidden middle (our reading).

**Failure condition of the guard.** Not applicable. A future step fails G18 if it states, or needs, that ψ encodes an observer's partial knowledge of an underlying physical state while preparations stay independent.

**New seams.** S_state (state the chain's reading of the quantum state explicitly, (a) or (b), before any step uses «information» as a physical quantity).

## Шаг N. Запрет: волновая функция не просто «знание»
Есть соблазн сказать: квантовое состояние это не сама реальность, а только наше знание о ней, как прогноз погоды. Пьюзи, Барретт и Рудольф доказали: если под этим лежит настоящее состояние, и две независимо приготовленные системы независимы, то такое «знание» противоречит опыту квантовой механики. Остаются два пути: состояние реально само, или под ним вообще ничего нет. Для цепи это забор на прочтения: строку видения «сознание = поле = информация» можно читать как тождество, но нельзя как «информация наблюдателя о скрытом поле». Сейчас цепь забор соблюдает, слово «коллапс» у нас уже понижено до образа. Уверенность: запрет очень высокая.

---

## Draft I19. Discreteness gives a step but not its size (Rovelli and Smolin 1995; LOST 2006)

**What we take (verbatim, with page).** Abstract (p. 1): the volume operator «is constructed in the loop representation, via a regularization procedure; it is finite, background independent, and diffeomorphism-invariant … We find that the spectrum of the volume of any physical region is discrete. A family of eigenstates are in one to one correspondence with the spin networks, which were introduced by Penrose». Spectra (p. 4): eq. (1) V = (1/4) l_P³ Σ_i √(a_i b_i c_i + a_i b_i + a_i c_i + b_i c_i) over nodes, and eq. (2) A = (1/2) l_P² Σ_l √(p_l² + 2p_l) over links crossing the surface. The size problem, in their words (p. 32): «the Planck constant l_P appearing in the spectra (1) and (2) is a bare quantity, that may very well suffer finite renormalizations and thus not coincide with the macroscopic value of √(ħG_Newton/c³)»; and (p. 32): «we can make no claim that the spectra computed here are unavoidable consequences of just quantum theory and general relativity, since choices and assumptions are made in the construction of any specific quantum theory.» Introduction (p. 2): «under certain assumptions». LOST (abstract, p. 1): «there is only one cyclic representation invariant under spatial diffeomorphisms» of the holonomy-flux algebra (so the kinematics behind the spectra is not an arbitrary choice; full text not read here).

**Link to the act and the steps.** Step 190 found the size r of the lifted figure a free zero mode of every ratio-only functional (S_scalemode); Step 188 set the unit as the distance between two centres but left the step Δ free (S_delta); Step 73 uses causal-set counting, whose density is also a free scale. Loop gravity is the best-studied discrete geometry, and its own authors say the discreteness comes with a bare length that the theory does not fix. Same lesson: discreteness supplies a smallest step (area gap √3/2 in units of the bare l_P², j = 1/2) but not its size.

**Which hole it moves.** H10 (S_scalemode), as a narrowing only: «make the chain discrete» is not a route to the scale. It also links to I15: in Jacobson, G = 1/(4ħη); a discrete area law would fix η through the step size, so a free step size means a free G.

**Kind of link.** Known law, embedded as a narrowing (Rovelli-Smolin 1995); S3 within its kinematics, inside a contested programme (Step 59, row 16: «no experimental confirmation»).

**Register and tags.**
- [E] Theorem within loop quantization (cited): area and volume operators have discrete spectra in units of a bare length.
`kind THM · proof hand · data none · test post · confidence M · source cited(Rovelli Smolin 1995; LOST 2006) · circle clean` `deps: none (external)`
(M: VH − 1 for «under certain assumptions» of a quantization the authors call not unavoidable, − 1 for a programme with no data.)
- [M] Narrowing: discreteness alone does not fix the act's scale.
`kind CND · proof hand · data none · test post · confidence M · source our-synthesis · circle clean` `deps: 190, 188, 73`

**Tautology check.** No constant derived; the bare l_P is an input of their spectra. Input check: loop gravity starts from general relativity in connection variables; the chain does not have GR as input, so only the narrowing (a logical lesson) is embedded, not the spectra.

**Core [O] and «oscillation ≠ turn».** No core line touched. Spin-network labels are SU(2) spins (turn-type, L5 and S_spin); they must not be read as counts of oscillation. Known tension, not resolved here: loop gravity's spatial discreteness versus the chain's frame-free causal-set discreteness (Step 42: a lattice is excluded at linear order; whether area discreteness is Lorentz-compatible is argued in the literature, ⬜ not opened).

**Failure condition (written now).** The narrowing fails (is wrong) if a discrete model with no dimensionful input is shown to fix its own step size; it is misused if any future step takes the loop-gravity area gap as a source of the act's scale.

**New seams.** None new; it sharpens S_scalemode and links it to S_eta (I15).

## Шаг N. Дискретность даёт ступеньку, но не её высоту
Представь лестницу: у неё есть ступеньки, но из того, что они есть, не следует, какой они высоты. Ровелли и Смолин в петлевой гравитации показали, что площадь и объём бывают только порциями, как ступеньки. Но сами же честно написали: длина, в которой измерены эти порции, взята «голой» и теорией не задана. Наша цепь пришла к тому же: у нашей фигуры размер свободный, его ничто не фиксирует. Урок: сделать мир «зернистым» мало, чтобы получить масштаб; масштаб нужно получить из чего-то ещё. Уверенность: средняя.

---

## Draft I20. Guard: gravity-related collapse in its parameter-free form is ruled out (Donadi et al. 2021)

**What we take (verbatim, with page).** Abstract (p. 2): «Our result sets a lower bound on the effective size of the mass density of nuclei, which is about three orders of magnitude larger than previous bounds. This rules out the natural parameter-free version of the Diósi-Penrose model.» Bound, eq. (6) (p. 15): «R0 > 0.54 × 10⁻¹⁰ m … with probability 0.95.» Penrose's own value (Fig. 5 caption, p. 16): «According to Penrose, the value of R0 is estimated to be the size of the wave function of the nuclei of the system, which amounts to R0 = 0.05 × 10⁻¹⁰ m for the Ge crystal … this parameter-free version of the DP model is excluded.» Conclusion (pp. 16-17): «Penrose's proposal for a gravity-related collapse of the wave function, in the present formulation, is ruled out. Of course, alternatives are always possible. Following Diósi, one option is to let R0 completely free … Another option is to change the way the collapse is modeled … Our result indicates that the idea of gravity-related wave function collapse … will probably require a radically new approach.» Caveat stated earlier (p. 7): heating bounds «do not include the possibility of dissipative effects». The paper does not mention consciousness or Orch-OR; the link to Orch-OR is ours (Orch-OR uses Penrose's objective reduction, Hameroff and Penrose 2014, Step 59 row 23).

**The guard (constraint the chain must keep).** G20: no reading of the chain may rest consciousness, or the act's «self-observation», on Diósi-Penrose gravitational collapse with R0 equal to the nuclear wave-function size. A gravitational-collapse reading is allowed only with a free R0 (then it is a fit, not a derivation, and must be marked so) or with a new collapse dynamics stated in full.

**Does the chain keep it now.** Yes. grep finds no step that uses Diósi, Penrose's objective reduction or microtubules, except the status table of Step 59 (row 23: Orch-OR «contested», with Tegmark). Vision §5 «Articulation collapses the wave function of potential» and §13.1 («quantum measurement … the founding gesture») are not gravitational collapse; Step 47 keeps «collapse» as [M] wording only.

**Which hole it touches.** Consciousness layer [O]; HX (self-observation readings).

**Kind of link.** Known law, embedded as a guard (Donadi et al. 2021); S3 (measurement, 95% bound).

**Register and tags.**
- [E] Measurement (cited): R0 > 0.54 × 10⁻¹⁰ m at 95%, ten times Penrose's value.
`kind OBS · proof code · data refuted · test hit · confidence H · source cited(Donadi et al. 2021) · circle clean` `deps: none (external)`
(«data refuted» refers to the parameter-free DP model; «test hit» is the authors' test; H: one experiment, one 95% bound, not yet repeated by others.)
- [M] Guard G20 on consciousness readings.
`kind DEF · proof hand · data none · test post · confidence H · source our-synthesis · circle clean` `deps: 43, 47, 59`

**Tautology check.** A guard; no constant of ours. Input check: the bound is on a model with Newton's G, e and c as inputs; nothing from the chain enters.

**Core [O] and «oscillation ≠ turn».** No core line touched. The core says observer and observed are born in one act (§13.1); that is not a collapse model and is not constrained by this experiment.

**Failure condition of the guard.** Not applicable. A future step fails G20 if it derives or explains consciousness or measurement by DP collapse with R0 fixed at the nuclear size.

**New seams.** None.

## Шаг N. Запрет: сознание через гравитационный «коллапс» в простой форме закрыто
Пенроуз предлагал: квантовое «размытое» состояние само схлопывается из-за гравитации, и на этом может держаться сознание. У такой модели есть побочный эффект: вещество должно чуть-чуть светиться. Донади с коллегами под горой Гран-Сассо искали это свечение и не нашли: модель в её исходной форме, без подгоночных чисел, исключена. Для цепи это забор: нельзя объяснять сознание или «самонаблюдение» акта этим механизмом. Сейчас цепь его не использует, забор соблюдён. Уверенность: высокая.

---

## Draft I22. Guard: brain degrees of freedom decohere fast (Tegmark 2000)

**What we take (verbatim, with page).** Abstract (p. 1): «Based on a calculation of neural decoherence rates, we argue that the degrees of freedom of the human brain that relate to cognitive processes should be thought of as a classical rather than quantum system … We find that the decoherence timescales (∼ 10⁻¹³ − 10⁻²⁰ seconds) are typically much shorter than the relevant dynamical timescales (∼ 10⁻³ − 10⁻¹ seconds), both for regular neuron firing and for kink-like polarization excitations in microtubules.» Table (p. 8): neuron with colliding ion 10⁻²⁰ s, with colliding H₂O 10⁻²⁰ s; microtubule with distant ion 10⁻¹³ s. Robustness (p. 8): «it is clearly impossible to change the basic conclusion that τ_dec ≪ 10⁻³ s». The conditional about consciousness (p. 8): «if (as is commonly believed) different neuron firing patterns correspond in some way to different conscious perceptions, then consciousness itself cannot be of a quantum nature even if there is a yet undiscovered physical process in the brain with a very long decoherence time … as soon as such a quantum subsystem communicates with the constantly decohering neurons to create conscious experience, everything decoheres.» Outlook (p. 12): «the computations in the brain appear to be of a classical rather than quantum nature». Dispute (Hagan, Hameroff, Tuszyński 2002, abstract): after their corrections for the Orch-OR model the microtubule time lengthens «to 10⁻⁵ − 10⁻⁴ s»; still shorter than Tegmark's dynamical scale for neuron firing, and contested in turn (⬜ not followed further).

**The guard (constraint the chain must keep).** G22: no reading of the chain may place consciousness in **sustained quantum coherence of neural or microtubule degrees of freedom** over cognitive timescales (milliseconds and longer). Its scope is narrow: it says nothing about whether «consciousness» names a field, a property of the whole, or a vision-level category; it constrains only the brain-coherence mechanism. Its own conditional (p. 8) adds: if conscious perceptions correspond to firing patterns, any long-lived quantum subsystem that feeds them decoheres with them.

**Does the chain keep it now (checked against the layers about consciousness).**
- Step 43: «Consciousness = quantum field» kept as a postulate [P], «no experiment ties it to any field observable»; [O] «it cannot use "consciousness" as a physical quantity». Not a brain-coherence claim: keeps G22.
- Step 55 (level 4, consciousness spectrum): cites integrated information Φ and Butlin et al.; no quantum mechanism: keeps G22.
- Step 59, table: row 20 quantum cognition («makes no claim of quantum effects in the brain»), row 22 quantum biology (mixed), row 23 Orch-OR «contested … decoherence estimates argue against it» with Tegmark cited: keeps G22 and already cites it.
- Step 28: «a being is a field configuration» [P]: a field postulate, not neural coherence: keeps G22.
- Vision §3 (Unity Equation) and the table in «Inner Experiences as Empirical Data» (rows «Expanded Consciousness … Quantum Entanglement & Panpsychism», «Third Eye … Quantum Cognition», «Quantum Biology and Quantum Neuroscience»): these are [O] vision lines. As a cosmic identity they do not claim neural coherence; read as «the brain works as a quantum computer for consciousness» they would fail G22. Step 59 already gave «non-local information access» its limit (no-signalling). The chain keeps G22 now because no step adopts the neural reading.
Verdict: kept, with the vision's quantum-neuroscience row as the place a future step could break it.

**Which hole it touches.** Consciousness layer [O] (Wilber sense of the target: matter, life, consciousness in one chain); no physics hole.

**Kind of link.** Known law, embedded as a guard (Tegmark 2000); S2 (order-of-magnitude calculation, model-dependent, disputed).

**Register and tags.**
- [E] Calculation (cited): τ_dec ≈ 10⁻²⁰ to 10⁻¹³ s ≪ τ_dyn ≈ 10⁻³ to 10⁻¹ s for the modelled brain degrees of freedom.
`kind THM · proof sketch · data tension · test post · confidence L · source cited(Tegmark 2000; Hagan Hameroff Tuszyński 2002) · circle clean` `deps: none (external)`
(Start VH; − 1 proof is an order-of-magnitude sketch; − 1 two live readings (the 2002 dispute); − 1 data tension (no direct measurement of brain coherence times). L.)
- [M] Guard G22 on consciousness readings.
`kind DEF · proof hand · data none · test post · confidence M · source our-synthesis · circle clean` `deps: 43, 55, 59, 28`

**Tautology check.** A guard; no constant of ours. Input check: Tegmark's conclusion depends on the model of the degrees of freedom (soliton vs conformations, charge vs dipole, per the dispute), so the guard is kept at confidence M and stated narrowly (sustained coherence over cognitive times), which even the corrected 10⁻⁵ to 10⁻⁴ s does not reach for the slower cognitive scales.

**Core [O] and «oscillation ≠ turn».** No core line touched. The core's seer/seen (§13.1) is a statement about the first act, not about brains.

**Failure condition of the guard.** Not applicable. A future step fails G22 if it needs neural or microtubule quantum coherence lasting ≳ 10⁻³ s to carry consciousness, without a measured coherence time to support it.

**New seams.** S_mind (what the chain means by «consciousness» as an object, if anything beyond the [O] identity of §3; only then can any physical guard be checked against it positively).

## Шаг N. Запрет: мозг не держит квантовую «размытость» достаточно долго
Квантовое «и так, и так одновременно» очень хрупко: любое столкновение с соседней молекулой его разрушает. Тегмарк посчитал, что в нейронах такая хрупкость разрушается за триллионные доли триллионной секунды, а мысль живёт тысячные доли секунды. Значит, мысль идёт по обычной, неквантовой физике. Его оппоненты пересчитали и получили больше, но всё равно слишком мало. Для цепи это забор: нельзя говорить, что сознание держится на квантовой когерентности в мозге. Наша строка «сознание = квантовое поле» говорит о другом, о поле, а не о нейронах, и в цепи она честно стоит как постулат; забор соблюдён. Уверенность в самом расчёте низкая (он спорный), в заборе как узком запрете средняя.

---

## Summary of the batch

| Item | Holds? | What it moves, or the guard | Kept now? | Primary read |
|---|---|---|---|---|
| I15 Jacobson 1995 | yes, conditional | second route to Einstein (No. 8) without P83-grav; first law (No. 1) used as input; G tied to step size (H10) | n/a | full text |
| I16 Dakić-Brukner 2009 | yes, conditional | No. 15 route; H2 decides d = 1 (classical) or d = 3 (qubit); H6 side result | n/a | full text |
| I17 Distler-Garibaldi 2010 | yes | guard: no SM + gravity in one E8; chain must produce chirality | kept (no E8); chirality not yet derived | full text |
| I18 PBR 2012 | yes | guard: no «ψ = mere knowledge» with independent preparations | kept; watch vision §3, §5, §13.1 readings | full text |
| I19 Rovelli-Smolin 1995 | yes, as narrowing | discreteness fixes no scale (bare l_P, p. 32); meta-study's Immirzi line corrected | n/a | full text (LOST: abstract) |
| I20 Donadi 2021 | yes | guard: no consciousness via parameter-free DP collapse | kept | full text |
| I22 Tegmark 2000 | yes, narrow, disputed | guard: no consciousness via sustained neural quantum coherence | kept; watch vision quantum-neuroscience row | full text (dispute: abstract) |

New seams proposed (for «Open seams» when a step adopts them): S_area, S_eta, S_unruh (I15); S_bit, S_compose (I16); S_chiral (I17); S_state (I18); S_mind (I22).
