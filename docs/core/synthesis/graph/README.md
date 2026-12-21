# Knowledge graph import: the 495 concepts (roadmap row 18)

`Template: conceptual-architecture + source-integration (router Rule 1a) · Status: draft, Evolver · Docs/data only`

> **Contract (row 18):** Когда игрок или агент ищет связь между понятиями Теории Всего · Было: 495 понятий лежат списком в inventory, без связей · Стало: каждое понятие — узел графа с одной ссылкой на свой дом в корпусе и связями из ToE v1.
> **Issue:** [#774](https://github.com/alexanderkonst/evolver-grid-site/issues/774). The builder does not mark the row done; a separate judge does.

## Blocker: the graph repo (still open, 2026-12-20)

`alexanderkonst/knowledgegraph` exists (the judge reached it, private, last commit 2026-12-16), but the job that builds this still gets «Not Found» from GitHub with its token (rechecked 2026-12-20 02:30 UTC: API 404, `git ls-remote` asks for a login). So the import is staged here as three flat files plus a builder and a checker, and **the row's «present in the graph» is still not true**. Loading is one mechanical step for whoever has access (see "Load it"). The judge's fix list asks for it in its own folder or branch of the graph, so existing notes and ToE nodes stay untouched; the "Load it" steps say so.

## What is in this folder

| File | What it holds |
|---|---|
| `nodes.csv` | 495 concept nodes, one per inventory row: `id`, `name` (verbatim from the inventory), `home_path` + `home_line` + `home_section` (its one home in the corpus), `map_placement`, `primitive`, `inventory_status`, `merged_into`, `drift_note`, `meaning` |
| `anchors.csv` | 156 anchor nodes the concepts hang on: 25 source docs, the project map (top line, 6 sectors, 49 layers, "unplaced"), the 51 ToE v1 glossary entries, the conflicts the rows cite |
| `edges.csv` | 1,566 typed edges with evidence |
| `build_graph.py` | Reads the inventory, the ToE v1 glossary and the project map; writes the three files. Deterministic |
| `check_graph.py` | The link check. Exit 0 = pass |

## Scope: which 495

The inventory table now has **2,274 rows**, not 495. The 495 are the rows whose permalink is pinned to commit `88f8b11`: the first run (issue #695), sources M, E, H, G, MT, HM, N, X, U, S, GB, A plus the first rows of O, P, T, R. The other 1,779 rows were added later by #701 and #702 (formalization steps O19–O1544, technologies P37–P189, T, R) and pinned to `bcce373`. They are **not** imported here: the row says 495, and [roadmap-through-map §7d](../roadmap-through-map-2026-12.md) says new concepts join "after the 495". If Sasha wants all 2,274, run the builder with `SCOPE_COMMIT` widened; the checker's `495` is the one line to change.

## Duplicates: merged how (decision, judge 2026-12-19)

**Reading chosen: logical merge. All 495 records stay; duplicates are merged by `merged_into`, not deleted.** This is the reading the judge recommended, because «495 nodes» and «duplicates merged» cannot both be literal. It is written into the row text in the roadmap and into the row contract.

73 of the 495 rows are marked `duplicate` in the inventory. The builder reads the row ids each one names and merges them with union-find, the earliest row in inventory order becoming the canonical node.

- 47 rows carry `merged_into` (their canonical node), in 33 clusters, and a `duplicate_of` edge. **Distinct concepts after the merge: 448.** Count them as `nodes.csv` rows with empty `merged_into`.
- No id is lost, so every inventory row still resolves to a node.
- 18 rows are marked `duplicate` but name nothing inside the 495 (the twin is a PST technology, a playbook part, or «HN L169»): G28, G30, MT35, MT36, HM44, HM55, N01, N06, N19, N20, N23, N24, X05, X12, S05, S20, S27, S35. They stay unmerged. Not guessed.

## Edge types

| Type | Meaning | Count |
|---|---|---|
| `homed_in` | concept → its source doc (exactly one per node; the line and heading are on the node) | 495 |
| `lands_in` / `lands_near` | concept → project-map layer or sector, from the inventory's own column | 562 / 7 |
| `unplaced_on_map` | the inventory says the concept fits no sector or layer; it points to the anchor `MAP:unplaced` | 45 |
| `refers_to` | the inventory row names another row's id | 73 |
| `duplicate_of` | the inventory says the row repeats another | 61 |
| `in_conflict` | the row cites conflict Cn; the conflict is an anchor | 121 |
| `toe_stated_link` | between ToE v1 glossary entries, copied from their "Links (stated)" | 164 |
| `toe_related_guess` | a concept name shares two or more title terms with a glossary entry. **Evolver's guess**, not stated by any source | 36 |
| `quoted_in_toe_v1` | the row and the glossary entry quote the same passage | 2 |

## Result of the check

`python3 -I docs/core/synthesis/graph/check_graph.py`:

```
nodes 495 | anchors 156 | edges 1566
merged duplicate rows 47 -> distinct concepts 448
known drift (home heading renamed, recorded in nodes.csv): X13, X14
orphans (no edge at all): 0
nodes with a concept-to-concept or ToE link: 182 of 495
PASS
```

It checks: 495 unique nodes; each name equals the inventory cell, character for character; each home file exists, the line is inside it, and the home heading is still in it; every edge ends at a real node or anchor; exactly one home per node; no node without an edge; every merge points to a live canonical node. I broke the data on purpose (renamed a node, dropped a node, dropped a home edge) and the check failed each time.

## What is thin or open (not hidden)

1. **ToE links are weak.** The ToE v1 glossary does not cite inventory ids, so the join is by evidence I could check: 164 entry-to-entry links the glossary itself states, 2 shared quotes, 36 title-term guesses. Only 182 of 495 nodes have any concept-to-concept or ToE link; the rest hang on their doc and map layer. A real concept-to-ToE mapping needs a pass by someone who reads both, or Sasha's «записано» on v1 (2027-01-05 or later).
2. **"No orphans" means no node without an edge.** 45 nodes are map orphans by the inventory's own count (they fit no sector or layer); the graph says so with an edge to `MAP:unplaced` rather than leaving them loose.
3. **Names vs corpus: 493 exact, 2 drifted.** X13 and X14 are named after the heading «The 7-Artifact Canvas» in `docs/00-master/context.md`. The corpus has since moved to six artifacts (conflict C7, closed in [roadmap-through-map §7c](../roadmap-through-map-2026-12.md)). I kept the inventory name so the graph agrees with the inventory, and wrote the drift into `drift_note`. Renaming is for the one-voice pass; I did not edit `context.md`.
4. **Line numbers are as of the inventory commit.** The checker confirms each line is in range and each heading still exists, not that the line still holds the same sentence. Files edited since may have drifted lines.
5. The 1,779 later rows and the ~660 not-yet-inventoried docs (row 16 batches) are not in the graph.

## Load it

1. In `alexanderkonst/knowledgegraph`, work in **its own folder or branch** (for example `row-18-concepts/`). Do not edit existing notes or the ToE nodes.
2. Create one graph node per `nodes.csv` row (key `id`, label `name`, property `home_path#home_line`, property `merged_into`), one per `anchors.csv` row.
3. Create one edge per `edges.csv` row (`from`, `to`, `type`).
4. Dump the graph's own nodes, anchors and edges back to three CSVs with the same columns (`nodes.csv`, `anchors.csv`, `edges.csv`) into an empty directory and run:
   `python3 -I docs/core/synthesis/graph/check_graph.py --export <that directory>`
   It checks the export against this repo's inventory and corpus (names, homes, edges, orphans, merges). Exit 0 = the graph and the corpus agree.

To rebuild after the inventory changes: `python3 -I docs/core/synthesis/graph/build_graph.py`, then the checker.
