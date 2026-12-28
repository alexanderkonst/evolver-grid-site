# formal/lean: machine-checked claims of the theory

Lean 4 proofs of mathematical claims from `docs/01-vision/universal_ontology_formalization.md`.
Etalon: [docs/templates/lean-verification.md](../../docs/templates/lean-verification.md) (draft v0.1).
Draft, Evolver. A claim tag `proof lean` in the record points to a file here and a commit.

| File | Step | Status |
|---|---|---|
| [Step217.lean](./Step217.lean) | 217.1, the period-2 lemma | compiles, no `sorry`, axioms: propext, Classical.choice, Quot.sound |

Toolchain: Lean 4 v4.37.1, Mathlib v4.37.1 (pinned in `lakefile.toml`, exact revisions in `lake-manifest.json`).

Check:
```
cd formal/lean
lake update        # or use the committed lake-manifest.json as is
lake exe cache get # compiled Mathlib, do not build it
lake env lean Step217.lean   # exit 0; prints only the two #print axioms lines
```
