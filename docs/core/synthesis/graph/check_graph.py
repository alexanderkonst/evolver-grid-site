#!/usr/bin/env python3
"""Link check for the row-18 graph files. Exit 0 = pass, 1 = fail.

Run from the repo root:  python3 -I docs/core/synthesis/graph/check_graph.py
Against the graph's own export (nodes.csv, anchors.csv, edges.csv in the same
columns, dumped from alexanderkonst/knowledgegraph into an empty directory):
  python3 -I docs/core/synthesis/graph/check_graph.py --export <dir>
The export is checked against this repo's inventory and corpus files.
Checks: 495 nodes; ids unique; names equal the inventory cell; each home file
exists, the home line is inside the file and the home heading is still in it;
every edge ends at a real node or anchor; no node without an edge; merges point
to a live node.
"""
import csv, os, re, sys, collections

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
INV = os.path.join(ROOT, 'docs/core/synthesis/inventory-2026-12.md')
TYPES = {'homed_in', 'lands_in', 'lands_near', 'unplaced_on_map', 'refers_to', 'duplicate_of', 'in_conflict',
         'toe_stated_link', 'toe_related_guess', 'quoted_in_toe_v1'}
fails = []
drift = []


def fail(msg):
    fails.append(msg)


DATA = HERE
if len(sys.argv) == 3 and sys.argv[1] == '--export':
    DATA = os.path.abspath(sys.argv[2])
    print('checking the graph export in %s' % DATA)
elif len(sys.argv) != 1:
    sys.exit('usage: check_graph.py [--export <dir>]')


def rd(name):
    with open(os.path.join(DATA, name), encoding='utf8', newline='') as f:
        return list(csv.DictReader(f))


nodes, anchors, edges = rd('nodes.csv'), rd('anchors.csv'), rd('edges.csv')
ids = [n['id'] for n in nodes]
aids = [a['id'] for a in anchors]
if len(nodes) != 495:
    fail('node count %d, expected 495' % len(nodes))
if len(set(ids)) != len(ids):
    fail('duplicate node ids')
if len(set(aids)) != len(aids) or set(aids) & set(ids):
    fail('anchor ids not unique or clash with node ids')

# names agree with the corpus (the inventory table, verbatim)
inv = open(INV, encoding='utf8').read().split('\n')
for n in nodes:
    pre = '| %s | %s | ' % (n['id'], n['name'])
    if not any(l.startswith(pre) for l in inv):
        fail('name differs from inventory: %s %r' % (n['id'], n['name'][:60]))

# home: file exists, line in range, heading still present
cache = {}
for n in nodes:
    p = os.path.join(ROOT, n['home_path'])
    if not os.path.isfile(p):
        fail('home file missing: %s (%s)' % (n['home_path'], n['id']))
        continue
    if p not in cache:
        cache[p] = open(p, encoding='utf8', errors='replace').read().split('\n')
    lines = cache[p]
    if not 1 <= int(n['home_line']) <= len(lines):
        fail('home line out of range: %s L%s > %d' % (n['id'], n['home_line'], len(lines)))
    head = re.sub(r'^§\s*', '', n['home_section'])
    head = re.sub(r'\s*·\s*L\d+$', '', head).strip()
    head = head.rstrip('…').strip()
    # the heading may have a part cut by « … » in the inventory: test the first 18 chars
    key = head[:18].strip()
    if key and not any(key in l for l in lines):
        if n['drift_note']:
            drift.append(n['id'])
            continue
        fail('home heading not found: %s %r in %s' % (n['id'], key, n['home_path']))

# edges
node_set, anchor_set = set(ids), set(aids)
seen = set()
degree = collections.Counter()
for e in edges:
    if e['type'] not in TYPES:
        fail('unknown edge type %s' % e['type'])
    for end in (e['from'], e['to']):
        if end not in node_set and end not in anchor_set:
            fail('dangling edge end %s (%s)' % (end, e['type']))
    k = (e['from'], e['to'], e['type'])
    if k in seen:
        fail('duplicate edge %s' % (k,))
    seen.add(k)
    degree[e['from']] += 1
    degree[e['to']] += 1
orph = [i for i in ids if degree[i] == 0]
if orph:
    fail('orphan nodes: %s' % orph[:10])

# each node has exactly one home edge
homes = collections.Counter(e['from'] for e in edges if e['type'] == 'homed_in')
bad = [i for i in ids if homes[i] != 1]
if bad:
    fail('nodes without exactly one home: %s' % bad[:10])

# merges
for n in nodes:
    t = n['merged_into']
    if t:
        tn = next((m for m in nodes if m['id'] == t), None)
        if tn is None or tn['merged_into']:
            fail('merge target invalid: %s -> %s' % (n['id'], t))

merged = sum(1 for n in nodes if n['merged_into'])
rich = sum(1 for i in ids if any(e['type'] in ('refers_to', 'duplicate_of', 'toe_related_guess', 'quoted_in_toe_v1')
                                 for e in edges if e['from'] == i or e['to'] == i))
print('nodes %d | anchors %d | edges %d' % (len(nodes), len(anchors), len(edges)))
print('merged duplicate rows %d -> distinct concepts %d' % (merged, len(nodes) - merged))
print('known drift (home heading renamed, recorded in nodes.csv): %s' % (', '.join(drift) or 'none'))
print('orphans (no edge at all): %d' % len(orph))
print('nodes with a concept-to-concept or ToE link: %d of %d' % (rich, len(nodes)))
if fails:
    print('FAIL: %d problem(s)' % len(fails))
    for f in fails[:60]:
        print(' -', f)
    sys.exit(1)
print('PASS')
