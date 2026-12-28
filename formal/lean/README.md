# formal/lean: machine-checked claims of the theory

Lean 4 proofs of mathematical claims from `docs/01-vision/universal_ontology_formalization.md`.
Etalon: [docs/templates/lean-verification.md](../../docs/templates/lean-verification.md) (draft v0.1).
Draft, Evolver. A claim tag `proof lean` in the record points to a file here and a commit.

| File | Step | Status |
|---|---|---|
| [Step217.lean](./Step217.lean) | 217.1, the period-2 lemma | compiles, no `sorry`, axioms: propext, Classical.choice, Quot.sound |
| [Step242.lean](./Step242.lean) | 242, one hump: balanced point, slope, 2-cycle, window where 217.1 applies (C1 to C4) | compiles, no `sorry`, axioms: standard three |
| [Step217c.lean](./Step217c.lean) | 217.2c, the first distinction: identity gives no «no», crossing is the only order-reversing bijection of two sides | compiles, no `sorry`, axioms: standard three (`bijective_bool`: propext, Quot.sound) |
| [Step180.lean](./Step180.lean) | 180, hexagram mismatch V(h) at φ = 60° | compiles, no `sorry`, axioms: standard three |
| [Step81.lean](./Step81.lean) | 81.2, Pauli identity and waves only on the light cone | compiles, no `sorry`, axioms: standard three |

Toolchain: Lean 4 v4.37.1, Mathlib v4.37.1 (pinned in `lakefile.toml`, exact revisions in `lake-manifest.json`).

Check:
```
cd formal/lean
lake update        # or use the committed lake-manifest.json as is
lake exe cache get # compiled Mathlib, do not build it
lake env lean Step217.lean   # exit 0; prints only the #print axioms lines
lake env lean Step242.lean
lake env lean Step217c.lean
lake env lean Step180.lean
lake env lean Step81.lean
```
