---
id: meta-study-selfref-2026-12-26
status: "draft, Evolver"
date: Sat 2026-12-26 06:55 PM CST (UTC-06:00)
template: "meta-study v0.1 (docs/templates/meta-study.md, parent integral-synthesis), applied to one question (the mathematics of self-relation) rather than to a corpus of people; same layout as toe_meta_study_mystics.md"
basis: "evolver-grid-site main (2026-12-26): docs/templates/meta-study.md; docs/01-vision/toe_meta_study_mystics.md (format; Spencer-Brown, Varela, Kleene three-valued logic already read there); docs/01-vision/toe_hole_map.md (H2, H10, queue 4c); docs/01-vision/universal_ontology_formalization.md (Steps 58, 170, 195, 196, 214 referenced, not re-derived)"
quote: "Sasha, 2026-12-25 23:18 CST: «Наверное можно еще расширить наши мета исследования?? И По той же схеме пройти?»"
---
# Meta-study: the mathematics of self-relation, what is proved, and what it says about why the act oscillates

Template: meta-study v0.1 (parent integral-synthesis) · Version: v0.1 · Shift check: unknown (not run cold)

> Sasha, 2026-12-25 23:18 CST (verbatim): «Наверное можно еще расширить наши мета исследования?? И По той же схеме пройти?»
>
> *Translation:* "Maybe we can widen our meta-studies further?? And go through them by the same scheme?"

**What this file is.** A meta-study of one question: what mathematics proves about a thing that relates to itself (fixed points, diagonal arguments, self-membership, self-reference in computation, closure in biology). For each result: the exact statement with its source, a reading tag (✅ statement checked against the source text or an authoritative summary; 🟡 statement from memory or secondary text only), which hole of [toe_hole_map.md](./toe_hole_map.md) it touches, and a label: **known law, embeddable in the chain** (only proved theorems), **precursor** (meaning, not proof), or **not embedded**. Nothing is computed here and nothing is written into the chain.

## 0. The question and what is already in the chain

**Question.** The act relates to itself (L2: self-relation → oscillation). Why must that self-relation alternate rather than settle (H2)? Is there a theorem that forces the fork?

**Already in the repo, referenced, not repeated:** Lawvere's fixed point theorem and Gödel (Step 58); Tarski's undefinability (Step 214); Kauffman iterants, i = εη (Step 195); Hardy's continuity axiom (Step 196); Spencer-Brown re-entry, Varela's self-indication, Kleene's strong three-valued logic ([toe_meta_study_mystics.md](./toe_meta_study_mystics.md)).

**Working hypothesis (to be checked, not assumed).** H2 "why the act oscillates" is a fork forced by theorems. If self-relation acts as negation on two values, there is no fixed point (Lawvere, Yanofsky 2003: Cantor's move). Exactly three ways out are known to us:
1. **Go one level up**: Tarski's hierarchy (truth for level n lives at level n+1). This feeds H10 (nesting), not H2.
2. **Period 2**: for a continuous decreasing self-map of an interval, f∘f is increasing, so every orbit converges to a fixed point of f or to a 2-cycle. The alternation is the generic non-settling outcome.
3. **Continuum**: Brouwer gives a fixed point of any continuous self-map of [0,1]; for negation 1 − x it is x = 1/2, a third value (Kleene's "undefined").

For "the point and the whole" (a thing that contains itself): Aczel's AFA (Ω = {Ω}, 1988), eigenforms (von Foerster, Kauffman 2003), final coalgebras (Rutten 2000). Hutchinson 1981 only as a guard on H10 (it does not derive a scale). Also: Kleene's recursion theorem (1938), Banach's contraction theorem (1922), Rosen's (M,R) systems and the dispute on their non-computability (Mossio, Longo, Stewart 2009), autopoiesis (Varela, Maturana, Uribe 1974). Traps: Lucas–Penrose, Hofstadter as an idea rather than a result.

## 1. Corpus: 18 results, what is proved, what is claimed

Tags: ✅ statement checked against the source text, its abstract, or an authoritative summary (SEP, journal page) opened on 2026-12-26; 🟡 standard statement written from memory or a secondary text only.

| # | Result | Exact statement (source) | Tag | Hole | Label |
|---|---|---|---|---|---|
| S1 | Lawvere 1969, Yanofsky 2003 (diagonal scheme) | If a point-surjective map A → Y^A exists, every endomap of Y has a fixed point. Contrapositive: if Y has a fixed-point-free endomap (negation on 2 = {0, 1}), no such surjection exists; this one scheme yields Cantor, Russell, the Liar, Gödel, Tarski, Turing (Yanofsky, Bull. Symb. Logic 9 (2003) 362–386, arXiv math/0305282). Already in the chain as Step 58. | ✅ | H2 (premise of the fork) | known law, already in the chain (Step 58); referenced only |
| S2 | Tarski 1933 (hierarchy) | Truth for a language cannot be defined in that language; it can be defined in a richer metalanguage, giving a hierarchy of levels. Already Step 214. | ✅ (via Step 214) | H10 (exit 1), H2 | known law, already in the chain (Step 214) |
| S3 | Decreasing self-map of an interval (period 2) | Let f : [a, b] → [a, b] be continuous and decreasing. Then f∘f is increasing, so the even iterates f^{2n}(x) form a monotone bounded sequence and converge to a fixed point of f∘f; hence every orbit converges to the unique fixed point of f or to a 2-cycle. More generally (Coppel, Sharkovsky): a continuous self-map of a compact interval has all orbits convergent if and only if it has no 2-cycle (Elaydi-type statement, "Basin of attraction of periodic orbits of maps on the real line", Trinity Univ., Thm 2.3, https://digitalcommons.trinity.edu/cgi/viewcontent.cgi?article=1050&context=math_faculty; Kahan, "No period two implies convergence"; Math StackExchange 3577312 for the f∘f monotone step). | ✅ | H2 (exit 2) | known law, embeddable (proved, elementary) |
| S4 | Brouwer, dimension 1 (intermediate value theorem) | Every continuous g : [a, b] → [a, b] has a fixed point (WPI handout, Thm 1, https://users.wpi.edu/~walker/MA3257/HANDOUTS/fixed_point_thms.pdf). For g(x) = 1 − x the fixed point is x = 1/2. Brouwer in dimension n: every continuous self-map of the closed n-ball has a fixed point. | ✅ (dim 1); 🟡 (dim n, standard) | H2 (exit 3) | known law, embeddable |
| S5 | No fixed point on the circle (topological guard) | The half-turn x ↦ x + π on the circle S¹ is continuous, has no fixed point, and every point has period exactly 2. Brouwer needs a ball (contractible space); on S¹, and on any sphere S^n via the antipodal map, a fixed-point-free involution exists (Lefschetz: the antipodal map has degree (−1)^{n+1}, so its Lefschetz number is 0). | ✅ (circle, elementary); 🟡 (S^n via Lefschetz, standard) | H2, S_sphere (Step 196) | known law, embeddable |
| S6 | Kleene 1938, recursion theorem | For every total computable f there is n with φ_n ≃ φ_{f(n)}: every program transformation has a program that behaves the same after it (SEP "Recursive Functions" §3.4, Thm 3.5). SEP notes it gives no extensional fixed point (f(x) = x + 1 has none); the fixed point exists because programs may be partial (undefined is allowed). | ✅ | H2 (exit 3 in computation), HX | known law; precursor for the chain (the act is not a program), not embedded as a step |
| S7 | Kleene strong three-valued logic | Already read in [toe_meta_study_mystics.md](./toe_meta_study_mystics.md): the Liar takes the value "undefined", the fixed point of negation on {0, ½, 1}. | ✅ (there) | H2 (exit 3) | referenced only |
| S8 | Banach 1922, contraction principle | A contraction T on a non-empty complete metric space (d(Tx, Ty) ≤ λ d(x, y), λ < 1) has exactly one fixed point, and every orbit converges to it (WPI handout Thm 3; Falconer, Fractal Geometry, ch. 9). | ✅ | H2 (as a guard), H10 | known law, embeddable only as a guard: a contracting self-relation settles, so an act that oscillates cannot be a contraction |
| S9 | Aczel 1988, AFA (Forti–Honsell 1983) | "Every graph has a unique decoration"; the loop graph gives Ω = {Ω}, a set whose only member is itself. AFA is equivalent to (V, j) being a final coalgebra of the powerset functor on classes (SEP "Non-wellfounded Set Theory" §2.3, §4.4). AFA is an axiom, consistent relative to ZFC without Foundation (Aczel 1988), not a theorem of ZFC. | ✅ | §15.6 point and whole, HX | known law as a consistent framework; precursor for the chain, not embedded (it permits self-containing wholes, it does not force them) |
| S10 | Rutten 2000, universal coalgebra | Systems as coalgebras; behaviour lives in the final coalgebra; equality of behaviour is bisimulation, proved by coinduction (Rutten, TCS 249 (2000) 3–80, abstract, https://ir.cwi.nl/pub/48). | ✅ | §15.6, HX | precursor (a language for "the whole is the behaviour of the part"); not embedded |
| S11 | von Foerster 1976, Kauffman 2003 / 2005, eigenforms | An eigenform is a fixed point O(A) = A of an operator, read as the arising of an object in a recursion; "at the abstract level every recursion has a fixed point (by infinite iteration or by the Church–Curry method)" (Kauffman, Cybernetics & Human Knowing 10 (3–4) 2003, 73–90; Kauffman, ISSS 2007 abstract). | ✅ (abstract) | H2, §15.6 | precursor; the mathematical content is S1, S6, S9, not new |
| S12 | Hutchinson 1981, self-similar sets | For any finite family of contractions S_1 … S_N on a complete metric space there is exactly one non-empty compact K with K = ⋃ S_i(K) (Indiana Univ. Math. J. 30 (1981) 713–747; proof by Banach on the Hausdorff metric). The ratios of the S_i are inputs. | ✅ | H10 | known law, embeddable only as a guard: self-similarity takes the scale as input, it does not output it |
| S13 | Rosen 1958 / 1991, (M,R) systems | Claim: an organism is "closed to efficient causation", and such a system has no computable model. | 🟡 (Rosen's claim through the papers below) | HX, life | not embedded (disputed) |
| S14 | Mossio, Longo, Stewart 2009 | A λ-calculus expression of closure to efficient causation; "no conceptual or principled problems in realizing a computer simulation" (J. Theor. Biol. 257 (2009) 489–498, abstract, PubMed 19168079). Contested by Cárdenas, Letelier, Gutierrez, Cornish-Bowden, Soto-Andrade 2010 (J. Theor. Biol., doi 10.1016/j.jtbi.2009.11.010), and again in a 2026 Frontiers review arguing that requiring termination restores non-computability. | ✅ (abstracts) | HX | not embedded: open dispute, and it turns on definitions of computability, not on our act |
| S15 | Varela, Maturana, Uribe 1974, autopoiesis | A characterization of the class of autopoietic (self-producing) systems with a minimal computer-simulated model (BioSystems 5 (1974) 187–196, abstract). A definition plus a simulation, no theorem. | ✅ (abstract) | HX, life | precursor |
| S16 | Spencer-Brown, Varela 1975 self-indication | Already read in [toe_meta_study_mystics.md](./toe_meta_study_mystics.md). | ✅ (there) | H2 | referenced only |
| S17 | Lucas 1961, Penrose 1989 / 1994 | Claim: Gödel shows minds are not machines. Rejected by most logicians (the argument assumes the mind knows its own consistency). | 🟡 | none | not embedded (trap) |
| S18 | Hofstadter 1979 / 2007, strange loop | An idea about self-reference and the self, no theorem beyond Gödel. | 🟡 | none | not embedded as a result; precursor in meaning at most |

## 2. Does the hypothesis on H2 hold

**Short answer: it holds as a fork, with one correction, and it does not by itself close H2.**

1. **No fixed point on two values (S1).** Proved. If the act's self-relation acts as negation on a pair, the act cannot settle on either pole. This is Cantor's move.
2. **The three exits are real, but exits 2 and 3 are not separate.** For the continuous negation g(x) = 1 − x on [0, 1] the two coexist in one map: x = 1/2 is the only fixed point (S4), and every other start alternates with period 2 forever (g∘g is the identity, S3). So the correct form is: **a continuous self-negation on an interval has exactly one balanced point and everything else oscillates with period 2.** The balanced point is not attracting (g is not a contraction, S8), so nothing pulls the act into it.
3. **The topology decides whether the third value exists at all (S5).** On an interval (a ball) Brouwer forces a balanced point. On a circle or sphere a self-negation can have no fixed point at all, and then pure period 2 is the only option. This links H2 to the open S_sphere of Step 196 (Hardy: a sphere of pure states is needed), as far as we know for the first time in our corpus.
4. **Exit 1 (Tarski, level up) feeds H10, not H2.** It explains why there are levels, not why a level alternates.

**What does not hold.** The fork is forced only after two premises that are not derived: (a) that self-relation acts as negation (an opposite pair, L1 → pair), and (b) that the act is not at the balanced point (or that its state space has no balanced point). Without (a) a self-map may simply settle (Banach). So H2 moves from "why does the act alternate" to "why is self-relation a negation, and why is the act off balance (or on a circle)". That is narrowing, not closing.

## Proposed integrations

None is written into the chain; each awaits the normal route (rule and failure condition first, then Sasha's yes where the approval rules ask for it).

**P1. Period-2 lemma for H2 (S3 + S4).** Statement: if the act's self-relation is a continuous decreasing map g of an interval of states, then every state is the balanced fixed point or tends to a 2-cycle; if g is an involution (g∘g = id) every non-balanced state alternates exactly. *Failure condition, written before any counting:* P1 fails as a derivation of oscillation if the chain cannot give, from the act alone, a reason why self-relation is decreasing (order-reversing) rather than increasing; an increasing self-map has only fixed points and convergence (no 2-cycle), so in that case P1 explains nothing and is dropped.

**P2. Topological guard on the third value (S4 + S5).** Statement: a balanced third value is forced if the act's state space is an interval or ball, and is not forced on a circle or sphere. *Failure condition:* if the chain's state space for one act is shown to be a ball (contractible), the balanced point exists and the chain must explain why the act is not in it; if the chain later fixes the state space as a sphere (S_sphere, Step 196) and still needs a balanced point, P2 contradicts it and one of the two is wrong.

**P3. Banach guard (S8).** Statement: an oscillating act cannot be a contraction of its state space. *Failure condition:* any proposed rule in which the act's self-relation is a contraction and the act still oscillates is refuted on its face.

**P4. Hutchinson guard on H10 (S12).** Statement: self-similarity (K = ⋃ S_i K) gives existence and uniqueness of a nested whole for any given ratios; it never outputs the ratio. *Failure condition:* any H10 rule that claims the step size q from self-similarity alone, without naming where q enters, fails this guard.

Ranked by holes moved × strictness: P1 (H2, proved, but premise open), P2 (H2 and S_sphere, proved), P3 (guard, proved), P4 (guard on H10, proved).

## 3. Precursors in meaning (name in /theory and the book, do not embed)

Kleene's recursion theorem (S6: self-reference has a fixed point once "undefined" is allowed, the computational twin of exit 3); Aczel's Ω = {Ω} (S9: a whole that is its own only member, a precise model of the point that contains the whole, §15.6); Rutten's final coalgebra (S10: the whole as the behaviour of the part); eigenforms (S11: object as the fixed point of a recursion); autopoiesis (S15: self-production as a definition).

## 4. What we do not embed, and why

- Rosen's non-computability of life (S13) and its rebuttal (S14): an open dispute about definitions of computability; neither side is a theorem about our act.
- Lucas–Penrose (S17): the argument is widely judged invalid; using it would import a known error.
- Hofstadter's strange loop (S18): an idea, not a result.
- Eigenforms (S11) as a separate law: their mathematics is already S1, S6, S9; embedding them would double count.
- Hutchinson (S12) as a source of scale: it takes the scale as input.

## 5. Gaps of this study

- Lawvere 1969 and Tarski were not re-read (already in the chain, Steps 58 and 214).
- Rosen's own texts (1958, 1991) were not opened; his claim is given through the 2009 and 2010 papers.
- Brouwer in dimension n and the Lefschetz statement for spheres are standard but tagged 🟡 (not opened today).
- Banach's 1922 paper (Fund. Math. 3) was not opened; the statement is checked against two textbook sources.
- Not covered, as far as we know relevant: Smullyan's fixed-point combinators, Lawvere–Tierney toposes with non-Boolean truth values, paraconsistent (dialetheist) treatments of the Liar (Priest), Kripke's 1975 fixed-point theory of truth. Kripke 1975 is the strongest candidate for a next pass: it builds a least fixed point of truth with gaps, a rigorous version of exit 3.
