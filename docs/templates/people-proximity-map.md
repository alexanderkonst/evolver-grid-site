---
protocol: etalon/v1
id: people-proximity-map
button: "Who stands closest to our thesis, scored, sourced and ranked"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
when: "Map the people (living and historical) whose work is closest to a thesis of ours, to know prior art, find referees and possible peers, and sharpen what is ours"
etalon: "Every person in the map is the right person (no namesake), scored on the thesis's own axes 0–2 with a source per cell, rigor and reachability kept apart from closeness, ranked, with one next step each and every gap named"
calibration: "Sasha corrects no misattributed person, no score without a source, no private contact detail, no claim read from an abstract presented as read in full; the map says plainly how many new close people were found and why not more"
attunement: "Define the axes from the thesis before reading anyone; read the closest work in full; score only what was opened"
input: "A thesis chain (steps of the formalization record) and a start set of names, works or DOIs"
output: "A reading file for the closest work, a ranked table with notes per person, a list of what could not be verified; no commits and no contact unless Sasha asks"
examples: ["One Act thesis, 2026-12-24: 25 people on 5 axes; Pretorius read in full (Treatises I, II, VI); PRETOS-10 found to be Preece & Batenin, not Pretorius"]
feeds: ["theory-formalization"]
summary: "How to build a proximity map of people to a thesis: axes first, identity check, 0–2 scores with sources, rigor and reachability separate, rank, next step per person, gaps named"
status: "draft, Evolver (2026-12-24); meaning not yet approved by Sasha"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# People proximity map: who stands closest to our thesis

> Button (= the result): **Who stands closest to our thesis, scored, sourced and ranked.** Built from the One Act map of 2026-12-24 (`work/proximity_map/`). Template: meta-template. Feeds theory-formalization (rule 4: name prior art).

## The cycle (what worked, 2026-12-24)
1. **Axes first, from the thesis.** Write the thesis as a chain and cut it into 4–6 axes before reading anyone (One Act: self-relation, triad, 90° from triangles, centre, light). For each axis write what earns 2, 1 and 0. The 2 must name the *specific* move that is ours (e.g. «orthogonality derived from triangles», not «uses three axes»). Axes are fixed for the run; a new axis is a new version of the map.
2. **Start set, then widen.** Take the names Sasha or the record already holds; then search for more, by the thesis's own words and by each axis's technical term (knotted light, hopfion, re-entry, self-reference + dimension, octahedron + axes). Look for living people of the last ten years first.
3. **Verify identity before scoring.** Confirm each person by ORCID, institution page, or the work's own metadata. Watch for namesakes and index mis-merges (Eugene Pretorius ≠ Eugene B. Pretorius; an aggregator merged them). Check authorship of every attributed work on its own record page (PRETOS-10 was Preece & Batenin, not Pretorius). Check DOIs: concept DOI vs version DOI.
4. **Read the closest in full.** The top candidate(s) get a separate reading file: exact claims, short exact quotes with URLs, whether there is real mathematics (theorems proved, derivations, numbers and where they come from) or prose only, and overlap/difference on every axis. Try several mirrors (Zenodo files, PhilArchive, SSRN, arXiv) when one blocks.
5. **Score only what was opened.** Each cell 0/1/2 rests on a source line in the notes. A cell scored from an abstract or a search excerpt says so. When unsure, score lower and name the doubt.
6. **Rigor and reachability are separate columns.** Rigor 0 prose · 1 some math · 2 peer-reviewed math/physics; note when only one paper of a corpus is peer-reviewed. Alive and reachable: yes/no, public channel only (an address printed in the person's own paper or an institutional page). Never search for private contacts. Neither column enters the total.
7. **Rank.** Total of the axes, ties broken by rigor. Say that ±1 per cell is plausible for anyone not read in full.
8. **Next step per person.** One line each: cite as prior art (which step), read in full, compare a specific construction, use as referee, foil only. Contact is never a next step without Sasha's explicit yes (warm-contact and outbound rules).
9. **Count honestly against the ask.** If the brief asked for N new close people and fewer were found, say how many, which searches were run, and why the rest fell short (e.g. domain experts score on one axis only).
10. **Corrections travel.** Any misattribution or wrong DOI found goes back to the formalization record as a correction line (theory-formalization rule 8), not only into the map.
11. **No commits, no contact by default.** The map lives in the project workspace until Sasha asks to publish it; private matters stay out of the public repo.

## File layout
- `<thesis>_reading.md` per closest work (rule 4).
- `proximity_map.md`: axes and scale, ranked table, short list (living, ≥ 3 axes), notes per person (claim · evidence · unverified · next), what could not be verified.
- This etalon, enriched after each run.

## Changes
- v0.1.0 · 2026-12-24 · created from the One Act proximity map (25 people, 5 axes); draft, Evolver, awaiting Sasha's reading.
