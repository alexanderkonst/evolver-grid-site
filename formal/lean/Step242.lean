/-
  Step 242 · One hump: novelty and balancing in one self-relation
  (ToE, docs/01-vision/universal_ontology_formalization.md, 242.2; ledger row 37, commit d89efe9).
  Template: lean-verification v0.1. Draft, Evolver, 2026-12-28.

  Logistic map f r x = r·x·(1 − x). Proved here:
  (C1) balanced point x* = 1 − 1/r, derivative r(1 − 2x), slope 2 − r at x*, negative iff r > 2;
  (C3) |slope| < 1 iff 1 < r < 3 (the balanced point attracts linearly), > 1 for r > 3;
  (C4) for r > 3 the 2-cycle p, q in closed form, p ≠ q, multiplier 4 + 2r − r²,
       |multiplier| < 1 iff 3 < r < 1 + √6;
  (C2) for 2 < r ≤ 1 + √5 the interval J = [f(r/4), r/4] lies in the falling branch [1/2, 1],
       f is order-reversing on J and maps J into J; hence Step 217's period-2 lemma applies on J.
  Not formalized: the cascade, δ, chaos (C5, C6, C7): code only (q242.py).
-/
import Step217
import Mathlib.Analysis.SpecialFunctions.Pow.Real
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Calculus.Deriv.Mul
import Mathlib.Analysis.Calculus.Deriv.Add
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.Positivity
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.FunProp

open Set Filter Topology Function

namespace ToE.Step242

/-- The logistic map, canonical one-hump self-relation. -/
def f (r x : ℝ) : ℝ := r * x * (1 - x)

/-- (C1) the balanced point. -/
theorem fixedPoint (r : ℝ) (hr : r ≠ 0) : f r (1 - 1 / r) = 1 - 1 / r := by
  unfold f; field_simp; ring

/-- (C1) the derivative. -/
theorem hasDerivAt_f (r x : ℝ) : HasDerivAt (f r) (r * (1 - 2 * x)) x := by
  have h1 : HasDerivAt (fun y : ℝ => r * y) r x := by
    simpa using (hasDerivAt_id x).const_mul r
  have h2 : HasDerivAt (fun y : ℝ => r * y ^ 2) (r * (2 * x)) x := by
    simpa using (hasDerivAt_pow 2 x).const_mul r
  have h3 : HasDerivAt (fun y => r * y - r * y ^ 2) (r - r * (2 * x)) x := HasDerivAt.sub h1 h2
  have e : f r = fun y => r * y - r * y ^ 2 := by funext y; unfold f; ring
  rw [e]; convert h3 using 1; ring

/-- (C1) slope at the balanced point is 2 − r. -/
theorem slope_at_fixedPoint (r : ℝ) (hr : r ≠ 0) : r * (1 - 2 * (1 - 1 / r)) = 2 - r := by
  field_simp; ring

/-- (C1) order reversal at the balanced point iff r > 2. -/
theorem slope_neg_iff (r : ℝ) : 2 - r < 0 ↔ 2 < r := by constructor <;> intro h <;> linarith

/-- (C3) the balanced point attracts (|slope| < 1) iff 1 < r < 3. -/
theorem attracts_iff (r : ℝ) : |2 - r| < 1 ↔ 1 < r ∧ r < 3 := by
  rw [abs_lt]; constructor <;> rintro ⟨h1, h2⟩ <;> constructor <;> linarith

/-- (C3) for r > 3 the balanced point repels: |slope| > 1. -/
theorem repels_of_gt (r : ℝ) (hr : 3 < r) : 1 < |2 - r| := by
  rw [abs_of_neg (by linarith)]; linarith

/-- (C4) the breath: for r > 3 a genuine 2-cycle, with its multiplier. -/
theorem two_cycle (r : ℝ) (hr : 3 < r) :
    f r ((r + 1 + √((r - 3) * (r + 1))) / (2 * r)) = (r + 1 - √((r - 3) * (r + 1))) / (2 * r) ∧
    f r ((r + 1 - √((r - 3) * (r + 1))) / (2 * r)) = (r + 1 + √((r - 3) * (r + 1))) / (2 * r) ∧
    (r + 1 + √((r - 3) * (r + 1))) / (2 * r) ≠ (r + 1 - √((r - 3) * (r + 1))) / (2 * r) ∧
    (r * (1 - 2 * ((r + 1 + √((r - 3) * (r + 1))) / (2 * r)))) *
      (r * (1 - 2 * ((r + 1 - √((r - 3) * (r + 1))) / (2 * r)))) = 4 + 2 * r - r ^ 2 := by
  set s := √((r - 3) * (r + 1)) with hsdef
  have hpos : 0 < (r - 3) * (r + 1) := by nlinarith
  have hs : s ^ 2 = (r - 3) * (r + 1) := Real.sq_sqrt hpos.le
  have hs0 : 0 < s := Real.sqrt_pos.mpr hpos
  have hr0 : r ≠ 0 := by linarith
  refine ⟨?_, ?_, ?_, ?_⟩
  · unfold f; field_simp; linear_combination (-(1:ℝ)) * hs
  · unfold f; field_simp; linear_combination (-(1:ℝ)) * hs
  · intro h
    field_simp at h
    nlinarith
  · field_simp; linear_combination (-(1:ℝ)) * hs

/-- (C4) the 2-cycle attracts (|multiplier| < 1) iff 3 < r < 1 + √6 (for r > 3). -/
theorem two_cycle_attracts_iff (r : ℝ) (hr : 3 < r) :
    |4 + 2 * r - r ^ 2| < 1 ↔ r < 1 + √6 := by
  have h6 : (√6) ^ 2 = 6 := Real.sq_sqrt (by norm_num)
  have h6p : 0 ≤ √6 := Real.sqrt_nonneg 6
  rw [abs_lt]
  constructor
  · rintro ⟨h1, _⟩; nlinarith
  · intro h; constructor <;> nlinarith

/-- (C2) the falling branch: f is order-reversing on [1/2, 1] for r ≥ 0. -/
theorem antitone_falling (r : ℝ) (hr : 0 ≤ r) : AntitoneOn (f r) (Icc (1 / 2) 1) := by
  intro x hx y hy hxy
  simp only [f, mem_Icc] at *
  nlinarith [mul_nonneg hr (mul_nonneg (sub_nonneg.mpr hxy) (by linarith : (0:ℝ) ≤ x + y - 1))]

/-- the hump: f r x ≤ r/4 for r ≥ 0. -/
theorem le_top (r x : ℝ) (hr : 0 ≤ r) : f r x ≤ r / 4 := by
  unfold f; nlinarith [mul_nonneg hr (sq_nonneg (x - 1 / 2))]

/-- (C2) window: for 2 < r ≤ 1 + √5, J = [f(r/4), r/4] sits inside [1/2, 1]. -/
theorem window (r : ℝ) (h2 : 2 < r) (h5 : r ≤ 1 + √5) : 1 / 2 ≤ f r (r / 4) ∧ r / 4 ≤ 1 := by
  have e5 : (√5) ^ 2 = 5 := Real.sq_sqrt (by norm_num)
  have p5 : 0 ≤ √5 := Real.sqrt_nonneg 5
  have hq : r ^ 2 - 2 * r - 4 ≤ 0 := by nlinarith
  have l5 : √5 < 3 := by nlinarith
  constructor
  · unfold f; nlinarith [mul_nonpos_of_nonneg_of_nonpos (by linarith : (0:ℝ) ≤ r - 2) hq]
  · linarith

/-- (C2) on J the logistic map is order-reversing and maps J into J; with continuity, Step 217's
lemma applies: exactly one balanced point in J, and every orbit in J tends to it or to a 2-cycle. -/
theorem period_two_on_window (r : ℝ) (h2 : 2 < r) (h5 : r ≤ 1 + √5) :
    (∃! c, c ∈ Icc (f r (r / 4)) (r / 4) ∧ f r c = c) ∧
    (∀ x ∈ Icc (f r (r / 4)) (r / 4), ∃ p ∈ Icc (f r (r / 4)) (r / 4), f r (f r p) = p ∧
      Tendsto (fun n => (f r)^[2 * n] x) atTop (𝓝 p) ∧
      Tendsto (fun n => (f r)^[2 * n + 1] x) atTop (𝓝 (f r p))) := by
  obtain ⟨hlo, hhi⟩ := window r h2 h5
  have hr : (0:ℝ) ≤ r := by linarith
  have hsub : Icc (f r (r / 4)) (r / 4) ⊆ Icc (1 / 2) 1 :=
    Icc_subset_Icc hlo hhi
  have hanti : AntitoneOn (f r) (Icc (f r (r / 4)) (r / 4)) :=
    (antitone_falling r hr).mono hsub
  have hab : f r (r / 4) ≤ r / 4 := le_top r _ hr
  have hmap : MapsTo (f r) (Icc (f r (r / 4)) (r / 4)) (Icc (f r (r / 4)) (r / 4)) := by
    intro x hx
    refine ⟨?_, le_top r x hr⟩
    exact hanti hx (right_mem_Icc.mpr hab) hx.2
  have hcont : ContinuousOn (f r) (Icc (f r (r / 4)) (r / 4)) := by
    unfold f; fun_prop
  obtain ⟨A, _, C, _⟩ := ToE.Step217.period_two_lemma hab hmap hanti hcont
  exact ⟨A, C⟩

end ToE.Step242

#print axioms ToE.Step242.hasDerivAt_f
#print axioms ToE.Step242.two_cycle
#print axioms ToE.Step242.two_cycle_attracts_iff
#print axioms ToE.Step242.period_two_on_window
