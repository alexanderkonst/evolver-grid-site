---
protocol: etalon/v1
id: linguistic-etalon
button: "The word whose function still lives"
version: 1.0.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A word is chosen by the work it does that survived every change of its form, held in RU, EN and ES"
calibration: "Sasha's three-second test on the card: the word resonates or not, threshold 4 of 5"
attunement: "Trace the word's chain of forms and keep the forms that still carry its work"
input: "A word as Sasha said it, its function in use, and dictionary or etymology pages"
output: "The word's function in one line, its chain of forms with sources, a verdict per language (RU, EN, ES) and the three-second test"
examples: []
feeds: []
shift: "Craft (nearest 115)"
when:
  - task: "Choose or check a name, a term, a tagline; find the living code of a word in RU / EN / ES"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Linguistic ETALON: the functional-evolutionary etalon of a word

## Meta-description
- Name: Linguistic ETALON (word etalon) · Version: v1.0 · last changed: 2026-11-28 · change log: v1.0 born from evolutionary holonic linguistics v0.2 §4; first run on 5 words passed Sasha's three-second test 5 of 5 (2026-11-28 15:38 MST: «все! ГЕНИАЛЬНО!»).
- Essence: find the work a word does that survived every change of its form, and choose the forms that still carry that work (living code).
- Invariant of adaptation: **form changes in order to keep the function** ([evolutionary-holonic-linguistics.md](../core/evolutionary-holonic-linguistics.md) §4).
- Shift carried: before: a name or term is chosen by how it sounds in one language · after: it is chosen by the function its whole chain still carries, in RU, EN and ES · check: Sasha's three-second test on the card (resonates or not), threshold 4 of 5.
- Naming rule (Sasha, 2026-11-28 15:37 MST): the system's own word is **ETALON**, untranslated, on the site and in the corpus. Gloss (Sasha, 2026-11-28 15:43 MST): ETALON = RU **мерило** · EN **reference** · ES **referente**.
- Applies to: every template, wizard, product, module and canon term (Meta-Template v3.2, cycle step 2a).

### Awakened holon: four fields (§6a)
- **Input:** a word as Sasha said it (a canon term, product name, template name or tagline), its function in use (canon, site, his words), and Wiktionary or dictionary etymology pages.
- **Output:** the word's function in one line, its chain of forms with a source per step, held/lost marks, a status per claim, a verdict per language (RU, EN, ES), and Sasha's three-second test.
- **Examples:** one real completed run in the repo (words only, no personal data): Run 1, [linguistic-etalon-run-1.md](../02-strategy/research/linguistics/linguistic-etalon-run-1.md) (5 words, passed 5 of 5); the second is pending (anonymous by default)
- **Place:** applies to every template, wizard, product, module and canon term (Meta-Template v3.2, cycle step 2a); rule of [evolutionary-holonic-linguistics.md](../core/evolutionary-holonic-linguistics.md) §4. The word ETALON itself is untranslated (RU мерило, EN reference, ES referente).

## 0. Wizard
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 | Name the word and its level (canon term, product name, template name, tagline) | the word as Sasha said it | §1 filled, RU / EN / ES forms | word written exactly as he said it |
| W2 | Name its function in one line | the word in use (canon, site, his words) | §2 | one line, plain words |
| W3 | Trace the forms, oldest first | Wiktionary etymology pages (fetch), dictionaries | §3 chain, a source per step | every step has a URL or «from memory, not fetched» |
| W4 | Mark where the function held and where it was lost | §3 | §4 | each branch marked held / lost |
| W5 | Give each claim one of three statuses | §3, §4, Sasha's hypotheses in his words | §5 | no claim without a status; a refutation only if useful (hits what was said, at the depth of the data, changes the next step) |
| W6 | Verdict per language, then Sasha's three-second test | §4, §5 | §6, his yes / no per card | his answer recorded |
| W7 | Trace line + «Template change: …» | the run | trace line | line written |

Button: `the living code of a word = W1 → W2 → W3 → W4 → W5 → W6 → W7`

## Template
## 1. Word
- RU:
- EN:
- ES:
- (other forms in the chain, if useful):

## 2. Function (one line)
What the word does for the person who uses it. One line, plain words.

## 3. Chain of forms (oldest first)
One step per line. Every step has a source.

| # | Form | Language / stage | Meaning at this step | Source (URL) |
|---|------|------------------|----------------------|--------------|
| 1 |      |                  |                      |              |
| 2 |      |                  |                      |              |

Source rules:
- Wiktionary page fetched: give the URL.
- Not fetched: write «from memory, not fetched».

## 4. Where the function held / where it was lost
- Held: which branch, which form, and the evidence (a sense, an idiom, a derived word).
- Lost: which branch, which form, what replaced the function (rank, money, slang, a new meaning).
- Form lost but function kept (the étalon pattern):
- Form kept but function lost (the code is gone):

## 5. Claims and statuses
One line per claim. Mark whose claim it is (Sasha / fact layer / Hark reading).

| Claim | Whose | Status | Why / instrument |
|-------|-------|--------|------------------|
|       |       | confirmed / refuted / out of range | |

Statuses:
- **confirmed**: the sources above support it.
- **refuted**: the sources above contradict it. Include only if useful: it hits what was claimed, at the depth where data exists, and it changes the next step.
- **out of range**: the current method cannot reach it. Name the instrument that could measure it.

Layer labels: Sasha's hypothesis stays in his words and is never rewritten. The fact layer sits next to it, labelled as fact layer.

## 6. Verdict (which form in each language carries the living code)
- RU:
- EN:
- ES:

## 7. Next step (one line)

## Worked example
Run 1 (2026-11-28): ETALON, дух + duke, талант, гений, дар / gift / don. Passed 5 of 5. Cards: [linguistic-etalon-run-1.md](../02-strategy/research/linguistics/linguistic-etalon-run-1.md).

## Anti-patterns
- Rewriting Sasha's hypothesis or adding a «limiter» section to it.
- A refutation by authority, a refutation of a claim he did not make, or a method's horizon read as «no».
- A verdict stated as a measurement: verdicts are a reading of the data.

## Genealogy
Evolutionary holonic linguistics v0.2 (Sasha, 2026-11-28) → invariant of adaptation → distinction of rebuttals (three statuses: confirmed / refuted / out of range) → this template.

`Template: linguistic-etalon v1 · Version: v1.0 · Shift check: yes (5 of 5, 2026-11-28)`

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
