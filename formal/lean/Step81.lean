/-
  Step 81 · Light is the law of the turn (ToE, docs/01-vision/universal_ontology_formalization.md,
  Theorem 81.2, the clause «It is Maxwell» and the plane-wave clause «waves, null k only»)
  Formal statement and machine-checked proof of the algebraic core. Template: lean-verification v0.1.
  Draft, Evolver, 2026-12-28.

  Prose (81.2, «It is Maxwell»): «With D := ∂_t + σ·∇, the identity
  D(F·σ) = (∇·F)·1 + (∂_tF + i∇ × F)·σ holds exactly. So Dφ = 0 (4 complex = 8 real equations)
  is ∇·F = 0 and i∂_tF = ∇ × F.»
  Prose (81.2, table): for Maxwell, plane waves exist for null k only (none for non-null k).

  Formal reading used here (Fourier form, constant coefficients):
  * a plane wave F̂ e^{…} turns ∂_t into a number k₀ and ∇ into a vector k (the factor i of the
    Fourier transform is absorbed into k₀, k; the identity is polynomial, so k₀, k may be any
    complex numbers);
  * vectors are `Fin 3 → ℂ`; `dot` is the bilinear (not Hermitian) product, `cross` the cross
    product; σ·v = v₀σ₁ + v₁σ₂ + v₂σ₃ = !![v₂, v₀ − i v₁; v₀ + i v₁, −v₂] (standard Pauli matrices);
  * identity: (k₀·1 + σ·k)(σ·F) = (k·F)·1 + σ·(k₀F + i k × F) as 2 × 2 complex matrices;
  * waves: if k·F = 0 and k₀F + i k × F = 0 with F ≠ 0, then k₀² = k·k (for real k: k₀ = ±|k|,
    the light cone).
  Not formalized here: the representation-theory clauses of 81.2 ((½,½) ⊗ (1,0) = 4 + 8, Schur
  «no mass», the twistor companion law, polynomial solution counts) — no finite-dimensional
  sl(2,ℂ) irreps in Mathlib for this; and the dimension count «1 complex wave per null k».
-/
import Mathlib.Analysis.Complex.Basic
import Mathlib.LinearAlgebra.Matrix.Notation
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.FinCases
import Mathlib.Tactic.Ring

open Complex Matrix

namespace ToE.Step81

/-- Bilinear dot product on ℂ³. -/
def dot (u v : Fin 3 → ℂ) : ℂ := u 0 * v 0 + u 1 * v 1 + u 2 * v 2

/-- Cross product on ℂ³. -/
def cross (u v : Fin 3 → ℂ) : Fin 3 → ℂ :=
  ![u 1 * v 2 - u 2 * v 1, u 2 * v 0 - u 0 * v 2, u 0 * v 1 - u 1 * v 0]

/-- σ·v with the standard Pauli matrices. -/
def sig (v : Fin 3 → ℂ) : Matrix (Fin 2) (Fin 2) ℂ :=
  !![v 2, v 0 - I * v 1; v 0 + I * v 1, -v 2]

/-- 81.2, «It is Maxwell», in Fourier form:
(k₀ + σ·k)(F·σ) = (k·F)·1 + (k₀F + i k × F)·σ. -/
theorem pauli_identity (k₀ : ℂ) (k F : Fin 3 → ℂ) :
    (k₀ • (1 : Matrix (Fin 2) (Fin 2) ℂ) + sig k) * sig F =
      dot k F • (1 : Matrix (Fin 2) (Fin 2) ℂ) + sig (k₀ • F + I • cross k F) := by
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp [sig, dot, cross, Matrix.mul_apply, Fin.sum_univ_two, Matrix.one_apply] <;>
    ring_nf <;> simp only [I_sq] <;> ring

/-- Hence the 2 × 2 equation (k₀ + σ·k)(F·σ) = 0 is exactly the four equations
k·F = 0 and k₀F + i k × F = 0 (the Fourier form of ∇·F = 0, ∂_tF + i∇×F = 0). -/
theorem law_iff (k₀ : ℂ) (k F : Fin 3 → ℂ) :
    (k₀ • (1 : Matrix (Fin 2) (Fin 2) ℂ) + sig k) * sig F = 0 ↔
      dot k F = 0 ∧ k₀ • F + I • cross k F = 0 := by
  rw [pauli_identity]
  constructor
  · intro h
    have e00 := congrFun (congrFun h 0) 0
    have e01 := congrFun (congrFun h 0) 1
    have e10 := congrFun (congrFun h 1) 0
    have e11 := congrFun (congrFun h 1) 1
    simp [sig] at e00 e01 e10 e11
    have hd : dot k F = 0 := by linear_combination (e00 + e11) / 2
    have g2 : k₀ * F 2 + I * cross k F 2 = 0 := by linear_combination (e00 - e11) / 2
    have g0 : k₀ * F 0 + I * cross k F 0 = 0 := by linear_combination (e01 + e10) / 2
    have g1 : k₀ * F 1 + I * cross k F 1 = 0 := by
      have : I * (k₀ * F 1 + I * cross k F 1) = 0 := by linear_combination (e10 - e01) / 2
      simpa [I_ne_zero] using this
    refine ⟨hd, ?_⟩
    ext m; fin_cases m
    · simpa using g0
    · simpa using g1
    · simpa using g2
  · rintro ⟨h1, h2⟩
    rw [h1, h2]; ext i j; fin_cases i <;> fin_cases j <;> simp [sig]

/-- 81.2, plane waves: a nonzero solution of k·F = 0, k₀F + i k × F = 0 forces k₀² = k·k
(only null k carry waves). -/
theorem waves_only_null (k₀ : ℂ) (k F : Fin 3 → ℂ) (hD : dot k F = 0)
    (hE : k₀ • F + I • cross k F = 0) (hF : F ≠ 0) :
    k₀ ^ 2 = dot k k := by
  have e0 := congrFun hE 0
  have e1 := congrFun hE 1
  have e2 := congrFun hE 2
  simp [cross] at e0 e1 e2
  simp only [dot] at hD ⊢
  set a := k 0; set b := k 1; set c := k 2
  set f1 := F 0; set f2 := F 1; set f3 := F 2
  have q0 : f1 * (k₀ ^ 2 - (a * a + b * b + c * c)) = 0 := by
    linear_combination (-I) * (b * e2 - c * e1) + k₀ * e0 - a * hD
      + (a * b * f2 + a * c * f3 - b ^ 2 * f1 - c ^ 2 * f1) * I_sq
  have q1 : f2 * (k₀ ^ 2 - (a * a + b * b + c * c)) = 0 := by
    linear_combination (-I) * (c * e0 - a * e2) + k₀ * e1 - b * hD
      + (-a ^ 2 * f2 + a * b * f1 + b * c * f3 - c ^ 2 * f2) * I_sq
  have q2 : f3 * (k₀ ^ 2 - (a * a + b * b + c * c)) = 0 := by
    linear_combination (-I) * (a * e1 - b * e0) + k₀ * e2 - c * hD
      + (-a ^ 2 * f3 + a * c * f1 - b ^ 2 * f3 + b * c * f2) * I_sq
  by_contra hne
  have hx : k₀ ^ 2 - (a * a + b * b + c * c) ≠ 0 := sub_ne_zero.2 hne
  apply hF
  ext m; fin_cases m
  · exact (mul_eq_zero.1 q0).resolve_right hx
  · exact (mul_eq_zero.1 q1).resolve_right hx
  · exact (mul_eq_zero.1 q2).resolve_right hx

/-- Existence on the cone: k = (0, 0, κ), k₀ = −κ, F = (1, i, 0) solves both equations, so the
light cone does carry waves (one example; the count «exactly one per null k» is not formalized). -/
theorem wave_on_cone (κ : ℂ) :
    dot ![0, 0, κ] ![1, I, 0] = 0 ∧
      (-κ) • (![1, I, 0] : Fin 3 → ℂ) + I • cross ![0, 0, κ] ![1, I, 0] = 0 := by
  refine ⟨by simp [dot], ?_⟩
  ext m; fin_cases m <;> simp [cross]
  all_goals first | linear_combination (-κ) * I_sq | linear_combination κ * I_sq | ring1

/-- Bundled statement of what is machine-checked for Step 81.2. -/
theorem step81_core :
    (∀ (k₀ : ℂ) (k F : Fin 3 → ℂ),
      (k₀ • (1 : Matrix (Fin 2) (Fin 2) ℂ) + sig k) * sig F = 0 ↔
        dot k F = 0 ∧ k₀ • F + I • cross k F = 0) ∧
    (∀ (k₀ : ℂ) (k F : Fin 3 → ℂ),
      (k₀ • (1 : Matrix (Fin 2) (Fin 2) ℂ) + sig k) * sig F =
        dot k F • (1 : Matrix (Fin 2) (Fin 2) ℂ) + sig (k₀ • F + I • cross k F)) ∧
    (∀ (k₀ : ℂ) (k F : Fin 3 → ℂ),
      dot k F = 0 → k₀ • F + I • cross k F = 0 → F ≠ 0 → k₀ ^ 2 = dot k k) :=
  ⟨law_iff, pauli_identity, waves_only_null⟩

end ToE.Step81

#print axioms ToE.Step81.step81_core
#print axioms ToE.Step81.law_iff
#print axioms ToE.Step81.wave_on_cone
