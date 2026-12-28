---
protocol: etalon/v1
id: lean-verification
button: "A step of the theory, checked by a machine, not by trust (candidate label)"
version: 0.2.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: theory-formalization
etalon: "A mathematical claim of the theory stated as a Lean 4 theorem, proved with no `sorry`, compiled on a pinned toolchain, with every gap between the prose and the formal statement written down"
calibration: "A fresh agent with this file and one [E] claim of the record produces a compiling file under formal/lean/, a gap list, and a claim tag `proof lean (file, commit)`, asking nothing a source holds"
attunement: "Pick a claim that is pure mathematics, state it so a machine can read it, let the machine check every inference, record where the statement and the prose differ"
input: "One numbered claim of docs/01-vision/universal_ontology_formalization.md tagged THM (or a CND whose mathematical core is a THM), with proof hand or code"
output: "formal/lean/StepN.lean (compiles, no sorry, no new axiom), a gap list in the step, the claim tag upgraded to proof lean with file and commit, one plain answer"
examples: ["Step 217.1, the period-2 lemma (2026-12-28): compiled, Lean 4.37.1 + Mathlib v4.37.1, commit f48c342, two gaps recorded", "Step 180, hexagram mismatch along h (2026-12-28): compiled, commit 6ed8cea, reduction assumptions listed", "Step 81.2, Pauli identity and waves only on the light cone (2026-12-28): compiled, commit 6ed8cea, representation theory marked library gap"]
feeds: [theory-formalization]
shift: "Craft (nearest 115)"
when:
  - task: "Machine-check a mathematical claim of the theory in Lean 4 (formal verification): choose it, state it, prove it, compile it, record the gaps, upgrade the claim tag"
    at: "(**DRAFT v0.1**, Evolver, 2026-12-28; Sasha's go 11:19 CST)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Lean verification: a step checked by a machine

> **DRAFT v0.2, written by Evolver, awaiting Sasha's approval.** Button (= the result), candidate: **A step of the theory, checked by a machine, not by trust.** Source: Sasha, 2026-12-28 11:19 CST, verbatim: «Да! И по мере работы создавай эталон соотвествующий.» (yes to the Lean 4 pilot on Step 217, and to writing this etalon while doing it). Built by [template-creation.md](./template-creation.md) (W1–W5). Parent: [theory-formalization.md](./theory-formalization.md) (its claim tag codebook already has the value `proof lean` = «formally verified»; this file says what earns it). Router Rule 1a: no combo covers machine-checking; theory-formalization covers the step, not the proof check.

## Meta-description
- **Level / parent:** L2 · Theory (proposed; a level call is Sasha's) · parent: [theory-formalization.md](./theory-formalization.md)
- **Lens(es):** Causal (choose → state → prove → compile → record) with Blueprint (one file per step under `formal/lean/`, one tag in the record)
- **Shift carried:** **Craft** · **before:** the strongest proof level in the record was `hand` or `code` (a person or a numeric script says it holds) · **after:** for pure-mathematics claims, a proof checked line by line by the Lean kernel, reproducible by anyone with one command · **check:** `lake env lean formal/lean/StepN.lean` exits 0 with no `sorry` warning on a clean checkout
- **What emerges:** claims whose truth no longer rests on trusting the author; and an honest list of where the prose says more (or less) than what was proved
- **Siblings / repeats:** [theory-formalization.md](./theory-formalization.md) (parent; rule 14 codebook), [meta-study.md](./meta-study.md), [honest-judge.md](./honest-judge.md), `docs/01-vision/toe_claim_status_taxonomy.md` (the Lean-blueprint row)
- **Version:** draft v0.2 · 2026-12-28 · change log: v0.1 = first pilot (Step 217) and this file; v0.2 = Steps 180 and 81.2, rules for figures and reductions, two tactic quirks
- **Status · applied in · last reviewed:** **DRAFT** (not run cold, not approved) · applied in: Steps 217.1, 180, 81.2 · 2026-12-28

### Awakened holon: four fields
- **Input:** one claim of the formal record tagged `kind THM` (or the mathematical core of a CND), with `proof hand` or `proof code`.
- **Output:** `formal/lean/StepN.lean` compiling with no `sorry`; a gap list (sub-item N.F in the step); the claim tag `proof lean (Lean 4 vX + Mathlib vY, formal/lean/StepN.lean, commit abc1234)`.
- **Examples:** Step 217.1 (§8).
- **Place:** L2 Theory, child of theory-formalization; feeds its rule 14 (green = proof ≥ checked and deps green).

## 1. When a claim qualifies
A claim goes to Lean only if **all** hold:
1. **It is mathematics.** Its objects are defined mathematical objects (sets, maps, orders, groups, manifolds, numbers). A reading («the act is a self-negation») does not qualify; the theorem it leans on may.
2. **Its kind is THM**, or it is the «then» part of a CND (prove «if premises then conclusion»; the premises stay [M] and are named in the gap list).
3. **Mathlib reaches it.** The needed library exists (real analysis, order, topology, linear algebra, group theory, basic dynamics are there; Lorentzian geometry, QFT, causal sets mostly are not). If more than ~30 % of the proof would be new library, mark it «Lean: library gap» and stop.
4. **It is load-bearing.** Prefer claims many steps depend on (high fan-out in the dependency graph) or claims with confidence below VH.
Priority: load-bearing THM with proof `code` (numerics only) first; then `hand`.

## 2. How to state it (the formal statement)
1. Copy the prose claim verbatim into the file header.
2. Write the **formal reading**: each word of the prose mapped to a Lean notion («decreasing» → `AntitoneOn g (Icc a b)`; «g : [a,b] → [a,b]» → `MapsTo g (Icc a b) (Icc a b)`, `a ≤ b`; «converges to a 2-cycle» → even and odd subsequences converge to p and g p with g (g p) = p).
3. Choose the **weakest hypotheses** that still prove it (weak monotonicity covers strict; no differentiability unless used).
4. One theorem per clause, then one bundled theorem that restates the whole claim.
5. Add **boundary results** where the prose risks being over-read: a counterexample showing what does *not* follow, or the converse that fails. They live in the same file under «Boundary results».
6. **Figures and reductions.** When the prose works on a figure (a hexagram, a cell), write its vertices as explicit coordinates and prove every derived length and every selection rule («the six smallest of nine») at those coordinates, rather than starting from the reduced formula. Whatever the reduction still takes on trust (which figure, which functional, which parameter values) goes into the header and into N.F under «What the reduction assumes» (Step 180).
7. **Older steps without claim tags.** If the step has no claim tag line (older format), N.F carries its own tag and says so; nothing else in the step is retagged (Step 81).

## 3. Toolchain
- **Lean 4** via `elan`; **Mathlib** pinned to a release tag (never `master`); the Lean version in `lean-toolchain` must be the one that tag names.
- Project: `formal/lean/lakefile.toml` (requires mathlib at the tag), `formal/lean/lean-toolchain`, one `.lean` per step.
- Get compiled Mathlib from the cache, never build it: `lake update` then `lake exe cache get` (about 9 200 files, ~5 GB unpacked).
- Check: `lake env lean StepN.lean` (exit 0, no output). Then `#print axioms` on the bundled theorem: only `propext`, `Classical.choice`, `Quot.sound` are allowed.
- **Targeted imports, not `import Mathlib`.** Import only the modules the proof needs (Step 217: seven modules, ~1 700 files, ~1.3 GB in memory instead of the whole library). It loads in seconds and names the library the claim rests on.
- Sandbox quirks (Hark, 2026-12-28): (1) the linker fails with «Bus error» on the network disk; point `.lake/packages/mathlib/.lake/build/bin` at local `/tmp` before `cache get`. (2) The root disk is ~6 GB, so `.lake` stays on `/workspace`. (3) Lean memory-maps its library files, and memory-mapping over the network disk is ~1.5 MB/s, so a check from there takes tens of minutes; copy the import closure (each module's `.olean*` and `.ir*` files, all of them, or the interpreter fails with «unknown declaration … initFn») to `/dev/shm` and point `LEAN_PATH` at it; then the check takes ~2 s. Scripts: `setup_local.sh`, `closure.py` (kept in the working folder, not in the repo). (4) A sandbox reset wipes `$HOME`, `/tmp`, `/dev/shm`; rerun the setup script. (5) A new file with new imports needs its closure added to `/dev/shm` (script `add_closure.sh`); parallel `cp --parents` can race on a shared directory and skip files, so rerun until it reports 0 missing.
- **Tactic quirks (Mathlib v4.37.1).** (1) `ring` does not fail when it cannot close a goal (it falls back to `ring_nf` with a hint), so inside `first | … | …` use `ring1` or `linear_combination`. (2) Identities over ℂ with i² = −1: `linear_combination (c) * Complex.I_sq`, the coefficient c found by polynomial division by i² + 1 (sympy). (3) `if_pos` / `if_neg` are deprecated; use `simp only [h, ↓reduceIte]`.

## 4. File layout
```
formal/lean/
  lakefile.toml      -- mathlib pinned to a tag
  lean-toolchain     -- leanprover/lean4:vX.Y.Z (= the tag's)
  StepN.lean         -- header: prose verbatim, formal reading, template line; namespace ToE.StepN
```
Names: theorem names say what they prove (`existsUnique_fixedPoint`, `orbit_tendsto_period_two`), not step numbers. `.lake/` is never committed.

## 5. What «formally verified» means in the claim tag (proof level)
`proof lean` means exactly: **the Lean 4 kernel accepted the formal statement as written in the file, from Mathlib and the three standard axioms, with no `sorry`, at the named commit.** It does **not** mean:
- that the formal statement says what the prose says (that is the gap list, §6, read by a person);
- that the premises hold in the world or follow from the act (those stay [M] or [P]);
- that a sibling claim in the same step is verified (each sub-item carries its own tag).
Tag form: `proof lean (Lean 4 vX + Mathlib vY, formal/lean/StepN.lean, commit abc1234)`. The confidence for a THM with `proof lean` and a clean gap list stays VH; with a gap the claim is restated to match the proof, or the gap is written next to it.

## 6. How to record gaps between prose and formal statement
Every pilot ends with a sub-item **N.F (formal check)** in the step:
1. **Proved as stated:** clauses that compiled exactly as the prose says.
2. **Proved in a sharper or weaker form:** where the formal reading had to choose (strict/weak, «converges» read as subsequences), say which.
3. **Not a consequence:** prose elsewhere in the step that the theorem does not give, with the boundary result that shows it (theorem name).
4. **Trivial parts:** clauses that hold for reasons unrelated to the stated premises (say so; it guards against over-reading).
Corrections are new sub-items, never silent edits (theory-formalization, «What a step is»).

## 7. Wizard
| Step | Do | Input | Output | Gate |
|---|---|---|---|---|
| L1 | **Choose** the claim by §1 | the record, dependency graph | step id and clause | all four §1 conditions written in one line each |
| L2 | **State** it by §2, with targeted imports | prose | file header + formal statements with `sorry` | the file compiles with `sorry` warnings only (statements typecheck) |
| L3 | **Prove** | statements | proofs | no `sorry`; `#print axioms` shows only the three standard axioms |
| L4 | **Compile clean** on the pinned toolchain | file | exit 0 log | the command and versions are written in the commit message |
| L5 | **Record**: commit `formal/lean/`; write N.F; upgrade the tag only if L4 passed; trace line | log, gaps | commit, N.F, new tag | the commit hash in the tag resolves to a tree containing the file |

Trace line on every result: `Template: lean-verification draft v0.1 · Version: v0.1 · Shift check: yes / no / unknown`.

## 8. Worked example: Step 217.1 (2026-12-28)
- **Claim.** Continuous order-reversing g on [a, b]: one fixed point; g∘g order-preserving; orbits go to the fixed point or a 2-cycle; an involution alternates with period exactly 2 off the fixed point.
- **Result.** Compiled, no `sorry`, axioms standard, Lean 4.37.1, Mathlib v4.37.1, `formal/lean/Step217.lean`, commit f48c342.
- **Gaps found.** (a) 217.2's «the balanced point does not attract» is not a consequence of 217.1: `contraction_counterexample` (g(x) = (1 − x)/2 is order-reversing and every orbit is pulled to 1/3; no 2-cycle at all). So alternation is one of two outcomes, not the generic one, unless a no-contraction premise (Step 219) is added. (b) The involution clause holds for any involution; order reversal adds only that the balanced point is unique. (c) «Converges to a 2-cycle» is read as: even and odd subsequences converge to p and g p. (d) 217.3 (a) «an increasing map gives no 2-cycle» proved as `monotone_no_two_cycle`.

### Further examples (2026-12-28)
- **Step 180** (flat hexagram, V along h). Compiled, commit 6ed8cea. Reduction assumptions listed (φ = 60° only, coordinates by hand, the functional is a modelling choice); proved the link lengths and the «six smallest of nine» selection at φ = 60°, V(0) = 7 − 4√3, the zero exactly at 1/√2, strict decrease on [0, 1/√2]. Planar twist and uniqueness over φ left as `proof code`.
- **Step 81.2** (Maxwell from the Pauli identity). Compiled, commit 6ed8cea. Proved the identity, the equivalence with the four Maxwell equations in Fourier form, and «waves only on the light cone». Representation-theory clauses marked library gap. Step 81 had no tag line, so 81.F carries its own (§2 rule 7).
- **217.2 belt fix** (same day): the no-contraction premise written into 217.2, and found to be necessary but not sufficient (g(x) = √(1 − x), code check).

## 9. Checklist
- [ ] Claim passes §1 (mathematics, THM, Mathlib reaches it, load-bearing)
- [ ] Prose copied verbatim into the header; formal reading written
- [ ] Weakest hypotheses; one theorem per clause + bundled theorem
- [ ] Boundary results for every likely over-reading
- [ ] Mathlib pinned to a tag; `lean-toolchain` matches
- [ ] `lake env lean` exits 0; no `sorry`; axioms standard
- [ ] Committed under `formal/lean/`, `.lake/` excluded
- [ ] N.F gap list in the step; tag upgraded only after a clean compile, with file and commit
- [ ] Plain answer to Sasha; trace line

## 10. Open questions for Sasha
| # | Question | Default if no answer |
|---|---|---|
| Q1 | Level L2 · Theory, child of theory-formalization? | yes, proposed |
| Q2 | Add a CI job that compiles `formal/lean/` on each push? | not yet (costs CI minutes; run by hand per pilot) |
| Q3 | Name and button through the linguistic etalon | after approval |

## Library of results
| Date | Result (link) | Why it entered | What it changed |
|---|---|---|---|
| 2026-12-28 | Step 217.1, `formal/lean/Step217.lean` | novelty: first machine-checked claim of the record | §3 sandbox quirks, §6 «trivial parts» |
| 2026-12-28 | Step 180, `formal/lean/Step180.lean` | first claim with a geometric reduction | §2 rule 6 (figures, «what the reduction assumes») |
| 2026-12-28 | Step 81.2, `formal/lean/Step81.lean` | first physics law core (Maxwell) | §2 rule 7 (older steps without tags), §3 tactic quirks, library-gap marking |

## Changes
- 2026-12-28 · draft v0.1 · Evolver · first version, from the Step 217 pilot.
- 2026-12-28 · draft v0.2 · Evolver · added §2 rules 6–7, §3 quirk (5) and tactic quirks, examples Steps 180 and 81.2 (enrichment from use; no meaning change).
