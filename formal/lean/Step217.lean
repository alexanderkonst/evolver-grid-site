/-
  Step 217 · The period-2 lemma (ToE, docs/01-vision/universal_ontology_formalization.md, 217.1)
  Formal statement and machine-checked proof. Template: lean-verification v0.1.
  Draft, Evolver, 2026-12-28.

  Prose (217.1): Let g : [a, b] → [a, b] be continuous and decreasing (order-reversing).
  Then g has exactly one fixed point, g∘g is increasing, and every orbit converges to that
  fixed point or to a 2-cycle. If g is an involution (g∘g = id), every non-fixed state
  alternates with period exactly 2 forever. Example: g(x) = 1 − x.

  Formal reading used here: "decreasing" = `AntitoneOn` (weakly order-reversing; covers the
  strict case). "g : [a,b] → [a,b]" = a function `ℝ → ℝ` with `MapsTo g (Icc a b) (Icc a b)`,
  `a ≤ b`. "Converges to the fixed point or to a 2-cycle" = the even and odd subsequences of
  the orbit converge to p and g p with g (g p) = p (p = g p is the fixed-point case).
-/
import Mathlib.Topology.Instances.Real.Lemmas
import Mathlib.Topology.Order.IntermediateValue
import Mathlib.Topology.Order.MonotoneConvergence
import Mathlib.Dynamics.PeriodicPts.Lemmas
import Mathlib.Data.Nat.Prime.Defs
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum

open Set Filter Topology Function

namespace ToE.Step217

variable {a b : ℝ} {g : ℝ → ℝ}

/-- 217.1 (i): a continuous order-reversing self-map of `[a, b]` has exactly one fixed point. -/
theorem existsUnique_fixedPoint (hab : a ≤ b) (hmap : MapsTo g (Icc a b) (Icc a b))
    (hanti : AntitoneOn g (Icc a b)) (hcont : ContinuousOn g (Icc a b)) :
    ∃! c, c ∈ Icc a b ∧ g c = c := by
  have hfc : ContinuousOn (fun x => g x - x) (Icc a b) := hcont.sub continuousOn_id
  have ha : 0 ≤ g a - a := by have := (hmap ⟨le_rfl, hab⟩).1; linarith
  have hb : g b - b ≤ 0 := by have := (hmap ⟨hab, le_rfl⟩).2; linarith
  obtain ⟨c, hc, hc0⟩ := intermediate_value_Icc' hab hfc ⟨hb, ha⟩
  have hgc : g c = c := by simp only at hc0; linarith
  refine ⟨c, ⟨hc, hgc⟩, ?_⟩
  rintro y ⟨hy, hgy⟩
  rcases lt_trichotomy y c with h | h | h
  · have := hanti hy hc h.le; exfalso; linarith
  · exact h
  · have := hanti hc hy h.le; exfalso; linarith

/-- 217.1 (ii): `g ∘ g` is order-preserving. -/
theorem comp_monotoneOn (hmap : MapsTo g (Icc a b) (Icc a b))
    (hanti : AntitoneOn g (Icc a b)) : MonotoneOn (g ∘ g) (Icc a b) := by
  intro x hx y hy hxy
  exact hanti (hmap hy) (hmap hx) (hanti hx hy hxy)

/-- The orbit of an order-preserving self-map of a set is a monotone or antitone sequence. -/
theorem orbit_monotone_or_antitone {s : Set ℝ} {h : ℝ → ℝ} (hmap : MapsTo h s s)
    (hmono : MonotoneOn h s) {x : ℝ} (hx : x ∈ s) :
    Monotone (fun n => h^[n] x) ∨ Antitone (fun n => h^[n] x) := by
  have mem : ∀ n, h^[n] x ∈ s := fun n => hmap.iterate n hx
  rcases le_total x (h x) with hle | hle
  · left
    apply monotone_nat_of_le_succ
    intro n
    induction n with
    | zero => simpa using hle
    | succ n ih =>
      show h^[n + 1] x ≤ h^[n + 1 + 1] x
      calc h^[n + 1] x = h (h^[n] x) := iterate_succ_apply' h n x
        _ ≤ h (h^[n + 1] x) := hmono (mem n) (mem (n + 1)) ih
        _ = h^[n + 1 + 1] x := (iterate_succ_apply' h (n + 1) x).symm
  · right
    apply antitone_nat_of_succ_le
    intro n
    induction n with
    | zero => simpa using hle
    | succ n ih =>
      show h^[n + 1 + 1] x ≤ h^[n + 1] x
      calc h^[n + 1 + 1] x = h (h^[n + 1] x) := iterate_succ_apply' h (n + 1) x
        _ ≤ h (h^[n] x) := hmono (mem (n + 1)) (mem n) ih
        _ = h^[n + 1] x := (iterate_succ_apply' h n x).symm

lemma iterate_two_mul (n : ℕ) (x : ℝ) : g^[2 * n] x = (g ∘ g)^[n] x := by
  rw [iterate_mul]; rfl

/-- 217.1 (iii): every orbit converges to the fixed point or to a 2-cycle: the even terms
tend to some `p` with `g (g p) = p`, the odd terms tend to `g p`. -/
theorem orbit_tendsto_period_two (hmap : MapsTo g (Icc a b) (Icc a b))
    (hanti : AntitoneOn g (Icc a b)) (hcont : ContinuousOn g (Icc a b))
    {x : ℝ} (hx : x ∈ Icc a b) :
    ∃ p ∈ Icc a b, g (g p) = p ∧
      Tendsto (fun n => g^[2 * n] x) atTop (𝓝 p) ∧
      Tendsto (fun n => g^[2 * n + 1] x) atTop (𝓝 (g p)) := by
  set h : ℝ → ℝ := g ∘ g with hh
  have hmap2 : MapsTo h (Icc a b) (Icc a b) := hmap.comp hmap
  have hmono : MonotoneOn h (Icc a b) := comp_monotoneOn hmap hanti
  have hcont2 : ContinuousOn h (Icc a b) := hcont.comp hcont hmap
  set u : ℕ → ℝ := fun n => h^[n] x with hu
  have mem : ∀ n, u n ∈ Icc a b := fun n => hmap2.iterate n hx
  have hbdd_above : BddAbove (range u) := ⟨b, by rintro _ ⟨n, rfl⟩; exact (mem n).2⟩
  have hbdd_below : BddBelow (range u) := ⟨a, by rintro _ ⟨n, rfl⟩; exact (mem n).1⟩
  have hconv : ∃ p, Tendsto u atTop (𝓝 p) := by
    rcases orbit_monotone_or_antitone hmap2 hmono hx with hm | hm
    · exact ⟨_, tendsto_atTop_ciSup hm hbdd_above⟩
    · exact ⟨_, tendsto_atTop_ciInf hm hbdd_below⟩
  obtain ⟨p, hp⟩ := hconv
  have hpI : p ∈ Icc a b := isClosed_Icc.mem_of_tendsto hp (Eventually.of_forall mem)
  have hpw : Tendsto u atTop (𝓝[Icc a b] p) :=
    tendsto_nhdsWithin_iff.mpr ⟨hp, Eventually.of_forall mem⟩
  -- u (n+1) = h (u n) tends both to p and to h p
  have h1 : Tendsto (fun n => u (n + 1)) atTop (𝓝 p) := hp.comp (tendsto_add_atTop_nat 1)
  have h2 : Tendsto (fun n => h (u n)) atTop (𝓝 (h p)) := ((hcont2 p hpI).tendsto).comp hpw
  have h12 : (fun n => u (n + 1)) = fun n => h (u n) := by
    funext n; simp only [hu]; rw [iterate_succ_apply']
  rw [h12] at h1
  have hfix : h p = p := tendsto_nhds_unique h2 h1
  refine ⟨p, hpI, hfix, ?_, ?_⟩
  · have : (fun n => g^[2 * n] x) = u := by funext n; exact iterate_two_mul n x
    rw [this]; exact hp
  · have h3 : Tendsto (fun n => g (u n)) atTop (𝓝 (g p)) := ((hcont p hpI).tendsto).comp hpw
    have : (fun n => g^[2 * n + 1] x) = fun n => g (u n) := by
      funext n; rw [iterate_succ_apply', iterate_two_mul]
    rw [this]; exact h3

/-- 217.1 (iv): if `g` is moreover an involution on `[a, b]`, every state other than the unique
balanced point has minimal period exactly 2. -/
theorem involution_period_two (hab : a ≤ b) (hmap : MapsTo g (Icc a b) (Icc a b))
    (hanti : AntitoneOn g (Icc a b)) (hcont : ContinuousOn g (Icc a b))
    (hinv : ∀ x ∈ Icc a b, g (g x) = x) :
    ∃ c ∈ Icc a b, g c = c ∧ ∀ x ∈ Icc a b, x ≠ c → minimalPeriod g x = 2 := by
  obtain ⟨c, ⟨hc, hgc⟩, huniq⟩ := existsUnique_fixedPoint hab hmap hanti hcont
  refine ⟨c, hc, hgc, fun x hx hxc => ?_⟩
  have hper : IsPeriodicPt g 2 x := by
    show g^[2] x = x
    exact hinv x hx
  have hnfix : ¬ IsFixedPt g x := fun hfx => hxc (huniq x ⟨hx, hfx⟩)
  exact minimalPeriod_eq_prime hper hnfix

/-- The full lemma 217.1 in one statement. -/
theorem period_two_lemma (hab : a ≤ b) (hmap : MapsTo g (Icc a b) (Icc a b))
    (hanti : AntitoneOn g (Icc a b)) (hcont : ContinuousOn g (Icc a b)) :
    (∃! c, c ∈ Icc a b ∧ g c = c) ∧
    MonotoneOn (g ∘ g) (Icc a b) ∧
    (∀ x ∈ Icc a b, ∃ p ∈ Icc a b, g (g p) = p ∧
      Tendsto (fun n => g^[2 * n] x) atTop (𝓝 p) ∧
      Tendsto (fun n => g^[2 * n + 1] x) atTop (𝓝 (g p))) ∧
    ((∀ x ∈ Icc a b, g (g x) = x) →
      ∃ c ∈ Icc a b, g c = c ∧ ∀ x ∈ Icc a b, x ≠ c → minimalPeriod g x = 2) :=
  ⟨existsUnique_fixedPoint hab hmap hanti hcont, comp_monotoneOn hmap hanti,
    fun _ hx => orbit_tendsto_period_two hmap hanti hcont hx,
    involution_period_two hab hmap hanti hcont⟩

/-- Example in 217.1: `g x = 1 - x` on `[0, 1]`; every `x ≠ 1/2` has period exactly 2. -/
example (x : ℝ) (hx : x ≠ 1 / 2) : minimalPeriod (fun y : ℝ => 1 - y) x = 2 := by
  apply minimalPeriod_eq_prime
  · show (fun y : ℝ => 1 - y)^[2] x = x
    simp
  · intro h
    apply hx
    have : 1 - x = x := h
    linarith

/-! ### Boundary results used to mark gaps between prose and formal statement -/

/-- 217.3 (a), the "no 2-cycle" half: an order-preserving self-map has no point of
minimal period 2 (no continuity needed). -/
theorem monotone_no_two_cycle {s : Set ℝ} {f : ℝ → ℝ} (hmono : MonotoneOn f s)
    (hmap : MapsTo f s s) {x : ℝ} (hx : x ∈ s) (h2 : f (f x) = x) : f x = x := by
  rcases le_total x (f x) with h | h
  · have := hmono hx (hmap hx) h
    rw [h2] at this; exact le_antisymm this h
  · have := hmono (hmap hx) hx h
    rw [h2] at this; exact le_antisymm h this

/-- Gap marker for 217.2 ("the balanced point does not attract"): this is NOT a consequence of
217.1. `g x = (1 - x) / 2` is continuous and order-reversing on `[0, 1]`, maps it into itself,
has no 2-cycle at all, and every orbit is pulled to the fixed point `1/3` (distance halves). -/
theorem contraction_counterexample :
    let g : ℝ → ℝ := fun x => (1 - x) / 2
    MapsTo g (Icc 0 1) (Icc 0 1) ∧ AntitoneOn g (Icc 0 1) ∧ g (1 / 3) = 1 / 3 ∧
    (∀ x, g (g x) = x → x = 1 / 3) ∧ (∀ x, |g x - 1 / 3| = |x - 1 / 3| / 2) := by
  intro g
  refine ⟨?_, ?_, ?_, ?_, ?_⟩
  · intro x hx; simp only [g, mem_Icc] at hx ⊢; constructor <;> linarith [hx.1, hx.2]
  · intro x _ y _ hxy; simp only [g]; linarith
  · simp only [g]; norm_num
  · intro x hx; simp only [g] at hx; linarith
  · intro x
    have : (1 - x) / 2 - 1 / 3 = -((x - 1 / 3) / 2) := by ring
    simp only [g]; rw [this, abs_neg, abs_div]; norm_num

end ToE.Step217

#print axioms ToE.Step217.period_two_lemma
#print axioms ToE.Step217.contraction_counterexample

