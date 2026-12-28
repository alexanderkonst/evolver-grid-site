# Claim Status Taxonomy: integral synthesis for the Unified Research Project formalization

Status: draft v0.1, Evolver, 2026-12-24 17:10 CST. Asked by Sasha 2026-12-24 16:59 CST: «Берем категории принятые в ТОП исследовательских проектах. Сделай интегральный глубокий синтез их подходов. Начни с таксономии, сделай скрупулезно… И потом сделай план внедрения интегрированного подхода из самых мощных и полезных примитивов в наш проект.»
Sources: general knowledge of the named schemes (not re-fetched in this draft; links in §6). Facts marked (verify) to be checked against the source before the etalon change.

## 1. Why

Our registers [E]/[M]/[P]/[O] mix four different questions in one letter: what kind of claim it is, how strongly it is supported, how it was checked, and whose it is. Top research programmes keep these apart. One letter is not enough once the autopilot writes a step every hour.

## 2. The schemes studied (what each one labels)

| # | Scheme | Field | What it labels | Scale |
|---|---|---|---|---|
| S1 | Mathematical practice | Math | Logical status of a statement | definition, axiom, lemma, theorem, corollary, conditional theorem («assuming RH»), conjecture, heuristic, counterexample |
| S2 | Lean blueprint (Massot; used in Tao's PFR project 2023, FLT project) | Formal math | Each node of a dependency graph | statement written → statement formalized → proof formalized (green) → all ancestors green; colours on the graph |
| S3 | Erdős problems database / Clay list | Math | Problem state | open, proved, disproved, partially solved, falsifiable |
| S4 | Particle physics significance | HEP | Strength of an empirical signal | 3σ «evidence», 5σ «discovery»; look-elsewhere effect; blind analysis before unblinding |
| S5 | Particle Data Group (PDG) | HEP | Existence of a particle state | **** certain, *** very likely, ** fair, * poor; «needs confirmation»; omitted from summary table (verify wording) |
| S6 | IPCC uncertainty guidance (AR5/AR6) | Climate | Two calibrated axes | Confidence = evidence (limited/medium/robust) × agreement (low/medium/high) → very low … very high. Likelihood: virtually certain 99–100%, very likely 90–100%, likely 66–100%, about as likely as not 33–66%, unlikely 0–33%, very unlikely 0–10% |
| S7 | GRADE (Cochrane, WHO) | Medicine | Certainty of a body of evidence | high, moderate, low, very low; start by design, downgrade for risk of bias, inconsistency, indirectness, imprecision, publication bias; upgrade for large effect, dose response |
| S8 | Oxford CEBM levels | Medicine | Study design rung | 1 systematic review … 5 mechanism-based reasoning / expert opinion |
| S9 | Registered Reports / pre-registration (OSF, CERN blind, DESI blind) | Psych, cosmology | When the test was fixed | confirmatory (pre-registered) vs exploratory; deviations listed |
| S10 | Replication ladder | All | Who has checked | unchecked → internally reproduced → independently reproduced → replicated with new data |
| S11 | Lakatos (1970) | Philosophy of science | Role in a programme | hard core, protective belt, positive heuristic; programme progressive (predicts novel facts) or degenerating (ad hoc patches) |
| S12 | Popper | Philosophy of science | Testability | falsifiable / not; corroborated / refuted |
| S13 | Dawid, non-empirical theory assessment (2013) | Physics (string theory) | Support without data | no-alternatives argument, unexpected explanatory coherence, meta-inductive argument |
| S14 | NASA Technology Readiness Level | Engineering | Maturity | TRL 1 principles observed … TRL 9 proven in operation |
| S15 | CODATA / metrology | Physics | A number | value, standard uncertainty, relative uncertainty, adjustment year |
| S16 | Provenance (Wikipedia «no original research», citation practice) | All | Whose idea | cited prior result, rediscovery, original synthesis, original result |

## 3. Taxonomy: the axes under all sixteen schemes

Every scheme above answers one or more of these nine questions. These are the axes; a claim gets one value on each axis that applies.

| Axis | Question | Values (ours) | From |
|---|---|---|---|
| A. Kind | What sort of statement is it? | DEF definition · AX postulate · THM derived · CND conditional («if M, then») · CNJ conjecture · INT reading/interpretation · OBS measured fact · VIS vision core | S1, S11 |
| B. Proof | Is the step from premises closed? | open · sketched · hand-checked · computer-checked (sympy/numerics) · formally verified (Lean) | S1, S2, S10 |
| C. Dependencies | What does it stand on? | list of step ids; a claim is only as solid as its weakest ancestor (green only if all ancestors green) | S2 |
| D. Evidence | How strongly does data support it? | none · consistent · tension · evidence (≥3σ) · established (≥5σ or textbook) · refuted | S4, S5, S7, S12 |
| E. Test timing | Was the test fixed before the look? | postdiction · pre-registered prediction (commit hash, date) · tested-confirmed · tested-refuted | S9, S4 blind |
| F. Confidence | How sure are we, in words with a range? | IPCC words: very low … very high (evidence × agreement); likelihood words with % | S6, S7 |
| G. Role | Where in the programme? | core [O] (only Sasha) · belt [M] (mine, revisable) · heuristic (how to look next) | S11 |
| H. Provenance | Whose is it? | cited (author, year) · rediscovered (we found it, then found the author) · synthesis new to our knowledge · result new to our knowledge | S16, our novelty rule |
| I. Circularity | Did the output already sit in the input? | passed · tautology (restatement) · fitted (free parameter used) | S13, our rule 6 |

Two derived readings, not separate tags:
- **Readiness (S14 adapted):** R1 idea in vision · R2 translated to math · R3 derived · R4 number produced · R5 number pre-registered · R6 number matched data · R7 independently reproduced · R8 expert review · R9 used by others.
- **Programme health (S11):** progressive if the last N steps produced a pre-registered number or closed a hole without new free parameters; degenerating if they only patched failures.

## 4. How our current registers map

| Now | Mixes | In the taxonomy |
|---|---|---|
| [E] | proven math or measured fact or textbook physics | Kind THM or OBS + Proof ≥ hand-checked or Evidence established + Provenance cited |
| [M] | our model choice, often a reading | Kind INT or CND + Role belt |
| [P] | prediction | Kind THM/CND + Test timing pre-registered |
| [O] | Sasha's vision | Kind VIS + Role core |
| «доказано» / «наше прочтение» (plain layer) | same mix | Confidence word + Kind in plain Russian |

The letters stay (back-compatible, readable); the extra axes go into a short tag line.

## 5. The most powerful primitives, ranked by use to us

1. **Dependency graph with colours (Lean blueprint).** Every step is a node; it turns green only when its own proof is checked and all ancestors are green. Shows at a glance where the chain is weak. We already have deps103.json; extend it to all steps.
2. **Two-axis confidence (IPCC).** Evidence × agreement → one calibrated word. Stops «доказано» covering both a theorem and a measurement.
3. **Pre-registration ledger (Registered Reports, blind analysis).** Every number gets: rule, mechanism, failure condition, commit hash, date, then the comparison. Step 173 already does this; make it a file.
4. **Kind of statement (math practice).** DEF/AX/THM/CND/CNJ/INT/OBS/VIS. The most frequent confusion today is THM vs CND vs INT.
5. **Downgrade rules (GRADE).** Start from the kind, downgrade for: indirectness (analogy only), imprecision (number from memory), inconsistency (two readings live), circularity. Makes the confidence word mechanical, not a mood.
6. **Significance words (HEP).** Reserve «evidence» and «discovery» for ≥3σ and ≥5σ; never call a coincidence a result.
7. **Core and belt (Lakatos)**: already rule 12. Add the progressive/degenerating check to every autopilot report.
8. **Provenance tag**: already our novelty rule; make it a field.
9. **Readiness level (TRL adapted)**: one number for the whole theory and for each hole; good for the landing and for Sasha.
10. **Star rating (PDG)** for each named object of the theory (cell, inversion point, breathing mode…): **** derived and checked, * suggestive only.

Not adopted: Dawid's non-empirical assessment (risk of self-justification; keep only as a named warning), CEBM levels (medical study designs do not map), CODATA uncertainty budgets (until we have a number).

## 6. Implementation plan

| Phase | What | Where | Done when |
|---|---|---|---|
| 0 | This taxonomy reviewed by Sasha | this file | his yes or edits |
| 1 | Etalon v2.0 via template-creation.md: rule «every claim line carries register letter + tag line `kind · proof · evidence · test · confidence · provenance · circularity`»; plain layer uses the confidence word instead of «доказано / наше прочтение» | docs/templates/theory-formalization.md | committed |
| 2 | Codebook: one table of allowed values and the downgrade rules | docs/templates/claim-status-codebook.md | committed |
| 3 | Pre-registration ledger: one row per number (rule, mechanism, failure, hash, date, result) | docs/01-vision/toe_preregistration.md | Step 173 entered as row 1 |
| 4 | Blueprint graph: every step a node with colour by axis B + C; regenerate from the record | docs/01-vision/toe_blueprint.json (+ one drawn graph when a layer closes) | Steps 154–173 in |
| 5 | Hole map gains readiness level per hole and the programme-health line | docs/01-vision/toe_hole_map.md | committed |
| 6 | Autopilot pass writes the tag line for every new step and reports «progressive / degenerating» | task a9ebea32 prompt | next pass after phase 1 |
| 7 | Backfill tags for Steps 1–153, newest first, a batch per autopilot pass when no hole moves | record | all steps tagged |
| 8 | Landing /theory shows readiness level and the colour graph | after Sasha's yes to publish | — |

Sources to verify before phase 1: IPCC AR5 guidance note (Mastrandrea et al. 2010); GRADE handbook; PDG «Status of particles» section of the Review of Particle Physics; leanblueprint (Massot) and the PFR project page (Tao 2023); NASA TRL definitions; Lakatos 1970 «Falsification and the methodology of scientific research programmes»; Dawid 2013 «String Theory and the Scientific Method».
