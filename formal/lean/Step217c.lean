/-
  Step 217.2c · The first distinction and its one non-trivial symmetry
  (ToE, docs/01-vision/universal_ontology_formalization.md, 217.2c). Draft, Evolver, 2026-12-28.
  Template: lean-verification v0.1.

  Reading [M]: identity alone gives no «no»; a distinction (two sides) has exactly two
  self-bijections, the identity and the crossing, and the crossing is the only one that
  reverses the order of the two sides, has no fixed point and undoes itself.
  Proved here, on Bool (false < true) as the two sides of the first distinction:
  (a) the identity preserves order and fixes every state (no alternation from it);
  (b) every bijection of Bool is the identity or `not` (no free choice);
  (c) `not` reverses order, has no fixed point, and is an involution (period exactly 2).
-/
import Mathlib.Order.Monotone.Basic
import Mathlib.Data.Bool.Basic
import Mathlib.Logic.Function.Basic

namespace ToE.Step217c

/-- (a) identity: order-preserving, every state is fixed. -/
theorem id_monotone_fixed : Monotone (id : Bool → Bool) ∧ ∀ b : Bool, id b = b :=
  ⟨monotone_id, fun _ => rfl⟩

/-- (b) the two sides have exactly two self-bijections: identity and crossing. -/
theorem bijective_bool (f : Bool → Bool) (hf : Function.Bijective f) : f = id ∨ f = not := by
  have hne : f false ≠ f true := fun h => Bool.false_ne_true (hf.1 h)
  cases h0 : f false <;> cases h1 : f true <;> simp_all
  · left; funext b; cases b <;> simp [h0, h1]
  · right; funext b; cases b <;> simp [h0, h1]

/-- (c) crossing reverses order. -/
theorem not_antitone : Antitone (not : Bool → Bool) := by
  intro a b h; cases a <;> cases b <;> simp_all

/-- (c) crossing has no fixed point. -/
theorem not_no_fixed (b : Bool) : (!b) ≠ b := by cases b <;> simp

/-- (c) crossing twice is not crossing (Spencer-Brown's law of crossing): an involution. -/
theorem not_involutive : Function.Involutive (not : Bool → Bool) := Bool.not_not

/-- The only order-reversing self-bijection of the two sides is the crossing. -/
theorem antitone_bijective_is_not (f : Bool → Bool) (hf : Function.Bijective f)
    (ha : Antitone f) : f = not := by
  rcases bijective_bool f hf with h | h
  · exfalso; subst h
    have := ha (show false ≤ true by decide); exact absurd this (by decide)
  · exact h

end ToE.Step217c

#print axioms ToE.Step217c.bijective_bool
#print axioms ToE.Step217c.antitone_bijective_is_not
