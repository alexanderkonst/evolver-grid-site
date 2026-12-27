---
id: meta-study-constants-2026-12-26
status: "draft, Evolver"
date: Sat 2026-12-26 CST (UTC-06:00)
template: "meta-study v0.1 (docs/templates/meta-study.md, parent integral-synthesis), applied to the question: when has a formula or argument for a fundamental constant really predicted something, and when was it numerology; same layout as toe_meta_study_mystics.md"
basis: "evolver-grid-site main (2026-12-26): docs/templates/meta-study.md; docs/01-vision/toe_meta_study_scale.md (Dirac E3, Dicke E4, Eddington E5, Koide E24, Wyler E25 already read there, not repeated); docs/01-vision/toe_meta_study_mystics.md (Heim, Mills already read there, not repeated); sources as cited per row (arXiv abstracts, PDG)"
quote: "Sasha, 2026-12-25 23:18 CST: «Наверное можно еще расширить наши мета исследования?? И По той же схеме пройти?»"
---
# Meta-study: formulas for the constants, what really predicted, what was numerology, and what our journal should demand

Template: meta-study v0.1 (parent integral-synthesis) · Version: v0.1 · Shift check: unknown (not run cold)

> Sasha, 2026-12-25 23:18 CST (verbatim): «Наверное можно еще расширить наши мета исследования?? И По той же схеме пройти?»
>
> *Translation:* "Maybe we can widen our meta-studies further?? And go through by the same scheme?"

Reading tags: 🟢 read in full, 🟡 read by abstract or a reliable summary, 🔴 from memory, to verify. As far as we know, every number below is as given by the cited source; nothing here is written into the chain.

## 0. The question and what is already in the chain

Question: our theory will at some point output numbers (ratios, couplings). How do we tell, before computing, whether a match would mean anything? History offers a clean natural experiment: many people produced formulas for constants; a few were real predictions, most were coincidences. Already read elsewhere and only linked here: Dirac large numbers (E3), Dicke anthropic reading (E4), Eddington 1/α = 136 then 137 (E5), Koide (E24), Wyler (E25) in toe_meta_study_scale.md; Heim mass formula and Mills GUTCP in toe_meta_study_mystics.md.

## 1. Corpus (first pass)

| # | Who, year | Claim | Outcome | Tag |
|---|---|---|---|---|
| C1 | Shaposhnikov, Wetterich 2010, arXiv:0912.0208 (PLB 683:196) | Asymptotic safety of gravity fixes m_H = 126 GeV, theory error ±2.2 GeV, stated before discovery | Measured ~125 GeV in 2012. Review arXiv:2212.07456 calls it a genuine prediction; arXiv:1907.12521 notes sensitivity to the top mass | 🟡 |
| C2 | Froggatt, Nielsen 1996, hep-ph/9511371 (PLB 368:96) | Multiple point principle: top 173±5 GeV, Higgs 135±9 GeV | Top hit; Higgs ~1.1σ high, near miss in the right region | 🟡 |
| C3 | Koide 1981/1983 (see scale study E24) | Q = (m_e+m_μ+m_τ)/(√m_e+√m_μ+√m_τ)² = 2/3 | Q = 0.66666446(508) with PDG 2026 masses (arXiv:2608.19277); the 1992 tau mass remeasurement moved toward 2/3 (Koide arXiv:1809.00425). Extensions fail: neutrinos 0.33 to 0.57, up quarks ~0.89, down quarks ~0.74 (hep-ph/0602134, arXiv:1512.06349) | 🟡 |
| C4 | Friedrich Lenz 1951, Phys. Rev. 82, 554 | m_p/m_e = 6π⁵ = 1836.118 | Today 1836.15267; the gap is now far outside the measurement error. A one-paragraph letter, no mechanism | 🟡 |
| C5 | Atiyah 2018 | A pure-number derivation of 1/α via the Todd function (value as recorded in our collected notes: 137.025999) | Miss: the construction was judged internally inconsistent, and α runs with energy, so a pure number for "α" must say at which scale (see §2.1). Exact value to re-check against the preprint | 🟡 |
| C6 | I. J. Good 1990, on numerology | Bayesian test of numerological claims; Bode's law estimated likelihood ratio in the hundreds (300 to 700 range) | Method, not a constant: the only honest way to weigh a match is against the size of the formula space | 🟡 |
| C7 | Amir, Lemeshko, Tokieda 2016, arXiv:1603.00299 | Null model of "surprising" numerical coincidences | Shows how many matches a small alphabet produces by chance | 🟡 |

| C8 | Weinberg 1987, PRL 59, 2607 | Anthropic bound: if Λ scans across universes, observers see Λ just small enough for galaxies to form, so Λ should be small but nonzero | Λ > 0 found in 1998 (supernovae), at a value of the order he bounded. A real, falsifiable statistical prediction, but of an order of magnitude, not a digit string | 🔴 |
| C9 | Susskind 2003, hep-th/0302219 | String landscape: a huge number of vacua makes the anthropic reading of Λ natural | A frame, not a number; it explains away rather than predicts, and is not testable as stated | 🔴 |
| C10 | Gell-Mann 1962, Ω⁻ seen by Barnes et al. 1964 (PRL 12, 204) | The SU(3) decuplet has an empty slot: a strangeness −3 baryon near 1680 MeV, with the equal-spacing rule | Found at ~1672 MeV. Model for what a prediction is: a structure with a hole, the hole named before the search | 🔴 |
| C11 | Dirac 1928 to 1931, Anderson 1932 (Phys. Rev. 43, 491, 1933) | Relativistic electron equation forces negative-energy states, read as an anti-electron | Positron found in cosmic rays. Again: the structure forced the object; no fitting | 🔴 |
| C12 | Running α, PDG | 1/α(0) = 137.036; 1/α(M_Z) ≈ 127.9 (MS-bar) | Any formula "for α" is a formula for one scale; quark masses likewise differ between pole and MS-bar values. A match without the scale named is not a match | 🟡 |

## 2. Hard check: how many formulas hit a random target

The question behind every claim in §1 is the look-elsewhere effect: how large was the space of formulas the author could have tried? We counted it.

Alphabet: factors b^k with b in {2, ..., 10, π, e, φ} and k in {±1, ±2, ±3}; products of 1 to 3 factors; optionally times an integer prefactor 1 to 10. Targets: 1000 random numbers, log-uniform in [1, 1000]. We count distinct values within relative tolerance.

| Space | Distinct values (in [1,1000]) | Within 1% | Within 1e-3 | Within 1e-6 |
|---|---|---|---|---|
| With integer prefactor 1 to 10 | 121,128 (41,619) | every target hit, ~120 matches each | every target hit, ~12 each | 0.9% of targets hit |
| Products only, no prefactor | 26,423 (9,031) | every target hit, ~26 each | 96% hit, ~2.7 each | 0.1% of targets hit |

Reading: with a three-factor alphabet of this size, a 1% match is guaranteed and worth nothing; 1e-3 is still expected; only at 1e-6 does chance become rare (about one target in a hundred to a thousand). Lenz's 6π⁵ (agreement ~2e-5, one factor of this alphabet) and most of the graveyard below sit in the zone where the null model already predicts hits. Koide sits differently: a single fixed rational (2/3) on a formula of fixed shape, holding to ~1e-5 with a 1992 data shift toward it; that is the one entry where the null model does not explain it away, though the failed extensions say it is not (yet) a law.

Script (python, numpy):

```python
import itertools, math, numpy as np
B=[2,3,4,5,6,7,8,9,10,math.pi,math.e,(1+5**.5)/2]; K=[-3,-2,-1,1,2,3]
F=[(b,k) for b in B for k in K]; vals=set()
for n in (1,2,3):
    for combo in itertools.combinations_with_replacement(range(len(F)),n):
        v=1.0
        for i in combo: v*=F[i][0]**F[i][1]
        for c in range(1,11): vals.add(round(math.log(c*v),12))  # (1,) for no prefactor
L=np.sort(np.array(list(vals)))
T=np.log(10**np.random.default_rng(1).uniform(0,3,1000))
for tol in (1e-2,1e-3,1e-6):
    d=math.log1p(tol); c=np.searchsorted(L,T+d,'right')-np.searchsorted(L,T-d,'left')
    print(tol, np.mean(c>0), c.mean())
```

## 3. What held

1. **Structure with a named hole** (Ω⁻, positron): the theory's own structure demanded an object before anyone looked. No free formula space at all.
2. **Dynamics plus a boundary condition, with an error bar given in advance** (Shaposhnikov, Wetterich; Froggatt, Nielsen for the top): one number out, stated with its theory error, before the measurement. Caveat: the result leans on the measured top mass.
3. **Statistical prediction of order** (Weinberg Λ): falsifiable, came true, but only says "about this size".
4. **Koide, partially**: a precise fixed-shape relation that survived new data for the charged leptons and fails everywhere else. Status: open puzzle, not explanation.

Common primitive: the number of possible outputs was fixed before the comparison, and was small (one slot, one number with error bar, one rational).

## 4. Graveyard, with lessons

| Who | What | Lesson |
|---|---|---|
| Eddington (scale study E5) | 1/α = 136, then 137 | Moving the integer when data move is retrofitting |
| Lenz 1951 | m_p/m_e = 6π⁵ | A one-factor hit at ~2e-5 is inside the null model; later precision killed it |
| Wyler (scale study E25) | α from volumes of symmetric domains | A clever geometric space is still a large formula space |
| Atiyah 2018 | 1/α from Todd function | Name the scale; α(0) and α(M_Z) differ by 7% |
| Heim, Mills (mystics study) | Mass and constant tables | Many outputs, many tuned inputs; see that study |
| Gilson | 1/α from trigonometric expressions in 137 and 29 | Integers chosen after the fact; extra integers are hidden parameters 🔴 |
| Betteridge | Numerical constant relations 🔴 (not identified in a primary source; to verify) | An unsourced claim stays outside the chain |
| Nottale | Scale relativity, claims on α and planetary orbit spacing | Broad framework, outputs fitted after the fact; no clean pre-stated number we could confirm 🔴 |
| Koide extensions | Same Q for neutrinos, quarks | One success does not license a family |

## 5. Facets, best-of, primitive core

- What it is: a constant is a meaningful output only relative to the space of outputs the method could have produced.
- What it does: a real prediction shrinks that space to one slot before the data.
- How to check: count the space, set the threshold after correcting for it, name the scale (energy, scheme), write it down before computing.

## Proposed integrations

(a) **Journal rule for toe_preregistration.md** (proposal, not written in): before any computation of a number, the entry records (1) the size of the formula space the method can reach (alphabet, depth, free integers), with an estimate of how many values it yields in the target range; (2) the match threshold after a look-elsewhere correction, using the §2 table as a floor: 1% and 1e-3 count as zero evidence for spaces of this size; (3) the comparison scale: α(0) or α(M_Z), pole or MS-bar masses, and the PDG year. An entry missing any of the three cannot claim a match.

(b) **Koide as a test task**: if our structure yields a ratio for the charged leptons, it must derive Q = 2/3 (or say why not) from its own primitives, with no extra integer chosen afterwards. Failure condition, written now: the derivation needs a free choice that is not fixed by the structure before the comparison, or it predicts the same 2/3 for neutrinos or quarks (which the data contradict).

## 6. Gaps

- C8 to C11 and Gilson, Betteridge, Nottale are from memory (🔴); the primary papers were not opened in this pass.
- Atiyah's exact claimed digits to re-check against the 2018 preprint.
- The null model counts distinct values, not the human search path; real authors also choose among targets, which makes chance hits even easier.
- No cold Shift check run.
