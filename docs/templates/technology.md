---
protocol: etalon/v1
id: technology
button: "An insight, named and kept"
version: 0.2.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "An insight said once in conversation becomes a named, reusable seeing instrument in the library, with one home"
calibration: "Gates: no section empty, every quote has date, time and zone, every non-Sasha sentence is marked, and the entry is the one home"
attunement: "Run W1 to W7: kind, home, words, formula, name and facet, links, status and report"
input: "An insight Sasha said in conversation, with his words, date, time and zone"
output: "One finished entry in the Phase Shift Technology library, with Sasha's words verbatim, the formula, status and cross-references"
shift: "115 Articulation Is the Mechanism of Growth"
examples: []
feeds: []
summary: "One insight of Sasha's as a Phase Shift Technology in the library: entry template (Facet, Essence verbatim, formula, why strong, one line, proof, links) + Wizard W1–W7, each step tied to a documentation-etalon rule; one home, the library"
status: "draft v0.1 (2026-12-16; first run: Technology 207)"
when:
  - task: "Write or revise a Phase Shift Technology from Sasha's insight (Facet, Essence in his words, formula, why strong, in one line, cross-references)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Phase Shift Technology: Template + Wizard (v0.2, working)

*Created 2026-12-16 on Sasha's request (20:17 MST: «Давай сделаем технологию! Задокументируй, используй эталон документации… Ожидаю что ты обновишь как визард, так и шаблон новый получишь»). First run: Technology 207 «One Step, Two Harvests». Status: working; four runs (207, 209, 210, 211). v0.2 coherence pass 2026-12-16 22:05 MST after Sasha: «посмотри что у тебя по факту получилось. как там с когерентностью?»*

**Shift carried:** an insight said once in conversation becomes a named, reusable seeing instrument in the library, with one home. Candidate Technology 115 (Articulation Is the Mechanism of Growth).

**Neighbours:** `docs/core/documentation_etalon.md` (the seven rules every step obeys), `meta-template.md` (what any etalon is), `holonic-prism.md` (facet), `linguistic-etalon.md` (the name). Home of every technology: `docs/01-vision/phase_shift_technology_library.md`.

## Template: the finished entry
```
## Technology N: English Name (русское имя: подзаголовок) (oral, Mon D, YYYY)

> **Facet: Form | Growth | Path.** *Reach for it when* …

> *Oral · date · who said what, with time and zone; who named the kind. Written by technology.md vX. Status: hypothesis | probable | proven.*

### 🫀 Essence — in Sasha's words
> «verbatim» (YYYY-MM-DD HH:MM zone)

### The common denominator   (optional, Evolver, interpretation: when several sayings or cases feed one technology)
### The formula
### Why it is strong   (Evolver, interpretation, if not his words)
### In one line
### How it is proven   (the first live test)
### Risk               (optional)
### Cross-references — Connects to
```
Gates: no section empty; every quote has date, time and zone; every sentence not his is marked *(Evolver, interpretation)*; the entry is the one home (no separate core doc holding the same content).

## Wizard W1–W7
| Step | Do | Documentation-etalon rule | Gate |
|---|---|---|---|
| W1 Kind | Ask or confirm: is this a technology (an instrument that shifts a person), a law for the theory of everything, an application, or an idea? The author decides; my guess is marked. | 5 | Author's word on the kind, quoted |
| W2 Home | Search the library for an existing entry or a near one (grep the name, the key image). Extend before adding. New number = last + 1. | 3 | One home found or created; no second document |
| W3 Words | Copy Sasha's words verbatim with ISO date, time, zone into Essence. | 1 | Quotes match the chat |
| W4 Formula | Write the formula in plain words: the steps, the test. Mark my wording. | 1, 2 | Readable by an outsider in one minute |
| W5 Name and facet | Name passes the linguistic etalon in RU and EN; facet chosen by the holonic prism; one line. | 4 | Name says the function |
| W6 Links | Cross-references in the entry; every place that pointed elsewhere now points here; delete duplicates. | 3, 4 | `grep` finds no stale address |
| W7 Status and report | Status + what would prove it; commit; report «written» only after the commit; add the case to the etalon's library. | 2, 6 | Commit hash in the report |

Template change line after each run: «Template change: …» (meta-template §5).

## Template changes
- v0.2 (2026-12-16 22:05 MST): runs 209, 210, 211 used a "Common denominator" section the template lacked (210 on Sasha's words «найдем общий знаменатель»); added as optional. Status moved from draft to working. Lesson: W7 was skipped three times; the template did not learn while it was used. From now on every run ends with a line here, even «no change».
- v0.2, run 213 (2026-12-17): «Risk» used to name the honest edge of Sasha's claim (the cryptography asymmetry is weaker than stated) with its fix. Kind marked as my guess (W1). Template change: none.
- v0.2, runs 215 and 216 (2026-12-28): two entries from one exchange, cross-linked; 215 used «Common denominator» as a table of worked cases and an «Observed effect» section (Sasha's felt report, marked observed, not measured, with a possible measure); 216 recorded the author's tentative kind word («возможно») as such. Template change: none (candidate for v0.3: optional «Observed effect» section).
