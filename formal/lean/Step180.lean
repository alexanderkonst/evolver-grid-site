/-
  Step 180 · The flat hexagram is frustrated; the lift relaxes it
  (ToE, docs/01-vision/universal_ontology_formalization.md, 180.2–180.8)
  Formal statement and machine-checked proof of the geometric core along the height h at φ = 60°.
  Template: lean-verification v0.1. Draft, Evolver, 2026-12-28.

  Prose (180.3, rule): «Mismatch function V = (variance of the twelve link lengths) / (mean
  length)², scale-free. Family: triangle T at radius 1, angles 90° + 120°k, height +h; triangle U
  at radius 1, angles 90° + φ + 120°k, height −h; φ = 60° is the hexagram (U = ℐT). The twelve
  links: the six sides, plus the six smallest of the nine T–U distances taken by the three
  symmetry classes (two nearest classes).»
  Prose (180.7 / 180.8, results checked here): V(60°, 0) = 0.071797; along h the only zero is
  h = 1/√2 (the octahedron); V falls as h leaves 0 (the flat figure is a local maximum along h).

  Formal reading used here (φ = 60° only):
  * vertices written as coordinates: T = (0, 1), (−√3/2, −1/2), (√3/2, −1/2) at height h
    (angles 90°, 210°, 330°); U = (−√3/2, 1/2), (0, −1), (√3/2, 1/2) at height −h
    (angles 150°, 270°, 30°, i.e. 90° + 60° + 120°k);
  * «length²» = squared Euclidean distance in ℝ³;
  * the nine T–U squared distances are computed (`tu_dist2`): six equal 1 + 4h², three equal
    4 + 4h², so «the six smallest of the nine» are the six with 1 + 4h², for every h;
  * «variance / mean²» of six lengths a and six lengths b is computed (`mismatch_eq`) and equals
    ((a − b)/(a + b))²; with a = √3, b = s(h) = √(1 + 4h²) this is the function `V`.
-/
import Mathlib.Analysis.Real.Sqrt
import Mathlib.Data.Fin.VecNotation
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.FinCases
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.Positivity

open Set Real

namespace ToE.Step180

/-! ### The figure: coordinates of the hexagram at φ = 60° -/

/-- x, y of the triangle T (angles 90°, 210°, 330°). -/
noncomputable def tx : Fin 3 → ℝ := ![0, -(√3 / 2), √3 / 2]
noncomputable def ty : Fin 3 → ℝ := ![1, -(1 / 2), -(1 / 2)]
/-- x, y of the triangle U (angles 150°, 270°, 30°). -/
noncomputable def ux : Fin 3 → ℝ := ![-(√3 / 2), 0, √3 / 2]
noncomputable def uy : Fin 3 → ℝ := ![1 / 2, -1, 1 / 2]

/-- Squared side of T (both at height h). -/
noncomputable def side2 (j k : Fin 3) : ℝ := (tx j - tx k) ^ 2 + (ty j - ty k) ^ 2

/-- Squared distance from vertex j of T (height h) to vertex k of U (height −h). -/
noncomputable def tu2 (h : ℝ) (j k : Fin 3) : ℝ :=
  (tx j - ux k) ^ 2 + (ty j - uy k) ^ 2 + (h - (-h)) ^ 2

lemma s3 : √3 ^ 2 = 3 := sq_sqrt (by norm_num)

/-- The three sides of each triangle have squared length 3 (length √3). -/
theorem side2_eq (j k : Fin 3) (hjk : j ≠ k) : side2 j k = 3 := by
  have := s3
  fin_cases j <;> fin_cases k <;> simp_all [side2, tx, ty] <;> ring_nf <;> linarith [s3]

/-- The nine T–U squared distances: 4 + 4h² when k = j + 1 (mod 3), else 1 + 4h². -/
theorem tu_dist2 (h : ℝ) (j k : Fin 3) :
    tu2 h j k = (if k = j + 1 then 4 else 1) + 4 * h ^ 2 := by
  have := s3
  fin_cases j <;> fin_cases k <;> simp [tu2, tx, ty, ux, uy] <;> ring_nf <;> nlinarith

/-- «The six smallest of the nine» are exactly the six with k ≠ j + 1: each of them is strictly
shorter than each of the other three, for every h. -/
theorem six_smallest (h : ℝ) (j k j' k' : Fin 3) (hk : k ≠ j + 1) (hk' : k' = j' + 1) :
    tu2 h j k < tu2 h j' k' := by
  rw [tu_dist2, tu_dist2]; simp only [hk, hk', ↓reduceIte]; linarith

/-! ### The mismatch functional -/

/-- variance / mean² of twelve lengths: six equal to `a`, six equal to `b`. -/
noncomputable def mismatch (a b : ℝ) : ℝ :=
  let m := (6 * a + 6 * b) / 12
  ((6 * (a - m) ^ 2 + 6 * (b - m) ^ 2) / 12) / m ^ 2

theorem mismatch_eq (a b : ℝ) (hab : a + b ≠ 0) :
    mismatch a b = ((a - b) / (a + b)) ^ 2 := by
  simp only [mismatch]
  field_simp
  ring

/-- Link length between the triangles: s(h) = √(1 + 4h²). -/
noncomputable def s (h : ℝ) : ℝ := √(1 + 4 * h ^ 2)

/-- The mismatch along the height, sides √3 against links s(h). -/
noncomputable def V (h : ℝ) : ℝ := ((√3 - s h) / (√3 + s h)) ^ 2

lemma s_pos (h : ℝ) : 0 < s h := sqrt_pos.2 (by positivity)
lemma sqrt3_pos : 0 < √3 := sqrt_pos.2 (by norm_num)
lemma den_pos (h : ℝ) : 0 < √3 + s h := add_pos sqrt3_pos (s_pos h)

/-- The six chosen links have length s(h) and the sides length √3, so the rule of 180.3 gives
exactly `V`. -/
theorem V_is_rule (h : ℝ) : V h = mismatch (√3) (s h) := by
  rw [mismatch_eq _ _ (den_pos h).ne']; rfl

theorem link_length (h : ℝ) (j k : Fin 3) (hk : k ≠ j + 1) : √(tu2 h j k) = s h := by
  rw [tu_dist2]; simp only [hk, ↓reduceIte]; rfl

theorem side_length (j k : Fin 3) (hjk : j ≠ k) : √(side2 j k) = √3 := by
  rw [side2_eq j k hjk]

/-! ### 180.7 (i): the flat value -/

/-- V(0) = 7 − 4√3 (= 0.0717968…). -/
theorem V_zero : V 0 = 7 - 4 * √3 := by
  have h3 := s3
  have hs : s 0 = 1 := by simp [s]
  have hd : (√3 + 1) ≠ 0 := by linarith [sqrt3_pos]
  rw [V, hs, div_pow, div_eq_iff (pow_ne_zero 2 hd)]
  nlinarith

/-- 0.0717 < V(0) < 0.0718, matching 0.071797 of 180.7 (i). -/
theorem V_zero_bounds : 0.0717 < V 0 ∧ V 0 < 0.0718 := by
  rw [V_zero]
  have h3 := s3
  have hp := sqrt3_pos
  constructor <;> nlinarith [sq_nonneg (√3 - 1.7320508)]

/-! ### 180.7 (ii) / (iv) along h: the only zero is the octahedron -/

lemma inv_sqrt_two_sq : (1 / √2) ^ 2 = 1 / 2 := by
  rw [div_pow, sq_sqrt (by norm_num : (0:ℝ) ≤ 2)]; norm_num

/-- For h ≥ 0: V h = 0 ↔ h = 1/√2. -/
theorem V_eq_zero_iff {h : ℝ} (hh : 0 ≤ h) : V h = 0 ↔ h = 1 / √2 := by
  have hd := den_pos h
  have hc : 0 < 1 / √2 := by positivity
  have hc2 := inv_sqrt_two_sq
  constructor
  · intro hV
    have h1 : √3 - s h = 0 := by
      have := pow_eq_zero_iff (n := 2) (by norm_num) |>.1 hV
      rwa [div_eq_zero_iff, or_iff_left hd.ne'] at this
    have h2 : √(1 + 4 * h ^ 2) = √3 := by unfold s at h1; linarith
    rw [sqrt_inj (by positivity) (by norm_num)] at h2
    have h4 : h ^ 2 = (1 / √2) ^ 2 := by rw [hc2]; linarith
    have h5 : (h - 1 / √2) * (h + 1 / √2) = 0 := by ring_nf; ring_nf at h4; linarith
    rcases mul_eq_zero.1 h5 with h6 | h6
    · linarith
    · linarith
  · intro hh'
    have h2 : s h = √3 := by
      unfold s; congr 1; rw [hh', hc2]; norm_num
    simp [V, h2]

/-! ### 180.4 (a), sharpened: V strictly decreasing on [0, 1/√2] -/

lemma s_le_sqrt3 {h : ℝ} (hh : 0 ≤ h) (h1 : h ≤ 1 / √2) : s h ≤ √3 := by
  apply sqrt_le_sqrt
  have : h ^ 2 ≤ (1 / √2) ^ 2 := pow_le_pow_left₀ hh h1 2
  rw [inv_sqrt_two_sq] at this; linarith

theorem V_strictAntiOn : StrictAntiOn V (Icc 0 (1 / √2)) := by
  intro x hx y hy hxy
  have hsx := s_pos x
  have hsy := s_pos y
  have h3 := sqrt3_pos
  have hlt : s x < s y := by
    apply sqrt_lt_sqrt (by positivity)
    nlinarith [hx.1]
  have hyle : s y ≤ √3 := s_le_sqrt3 hy.1 hy.2
  have f_nonneg : 0 ≤ (√3 - s y) / (√3 + s y) := div_nonneg (by linarith) (by linarith)
  have f_lt : (√3 - s y) / (√3 + s y) < (√3 - s x) / (√3 + s x) := by
    rw [div_lt_div_iff₀ (by linarith) (by linarith)]
    nlinarith
  exact pow_lt_pow_left₀ f_lt f_nonneg (by norm_num)

/-- Consequence: on [0, 1/√2] the flat figure is the strict maximum of V, and V > 0 before the
octahedron. -/
theorem V_lt_V_zero {h : ℝ} (h0 : 0 < h) (h1 : h ≤ 1 / √2) : V h < V 0 :=
  V_strictAntiOn ⟨le_rfl, by positivity⟩ ⟨h0.le, h1⟩ h0

/-- Bundled statement of what is machine-checked for Step 180. -/
theorem step180_core :
    (∀ j k, j ≠ k → side2 j k = 3) ∧
    (∀ h j k, tu2 h j k = (if k = j + 1 then 4 else 1) + 4 * h ^ 2) ∧
    (∀ h, V h = mismatch (√3) (s h)) ∧
    V 0 = 7 - 4 * √3 ∧
    (∀ h, 0 ≤ h → (V h = 0 ↔ h = 1 / √2)) ∧
    StrictAntiOn V (Icc 0 (1 / √2)) :=
  ⟨side2_eq, tu_dist2, V_is_rule, V_zero, fun _ hh => V_eq_zero_iff hh, V_strictAntiOn⟩

end ToE.Step180

#print axioms ToE.Step180.step180_core
#print axioms ToE.Step180.V_zero_bounds
