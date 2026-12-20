#!/usr/bin/env python3
"""Build the knowledge-graph import files for roadmap row 18.

Reads docs/core/synthesis/inventory-2026-12.md (the 495 concept rows whose
permalink is pinned to commit 88f8b11) plus docs/01-vision/toe_v1_glossary.md
and docs/core/project-map.md, and writes nodes.csv, anchors.csv, edges.csv
next to this file. Deterministic: same inputs, same output.

Run from the repo root:  python3 -I docs/core/synthesis/graph/build_graph.py
"""
import csv, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
INV = os.path.join(ROOT, 'docs/core/synthesis/inventory-2026-12.md')
GLOSS = os.path.join(ROOT, 'docs/01-vision/toe_v1_glossary.md')
PMAP = os.path.join(ROOT, 'docs/core/project-map.md')
SCOPE_COMMIT = '88f8b11'   # the 495: rows of the first inventory run

ROW = re.compile(r'^\| (\S+) \| (.*?) \| (\[`([^`]+)` (.*?)\]\(https://github\.com/alexanderkonst/evolver-grid-site/blob/([0-9a-f]+)/([^#)]+)#L(\d+)\)) \| (.*)$')
ID = re.compile(r'\b(?:HM|MT|GB|[MEHGNXUOPSATR])\d{2,3}\b')
ORDER = ['M', 'E', 'H', 'G', 'MT', 'HM', 'N', 'X', 'U', 'O', 'P', 'S', 'GB', 'A', 'T', 'R']  # inventory order


# Rows whose home changed after the inventory was written. The name stays as the
# inventory has it (so graph and inventory agree); the drift is recorded, not hidden.
DRIFT = {
    'X13': 'context.md no longer carries the heading «The 7-Artifact Canvas»: L250 now points to the canvas etalon (docs/templates/unique-business-canvas.md §3, six artifacts). Conflict C7 was closed as «six is current» (roadmap-through-map-2026-12.md §7c). The name is the 2026-12-15 reading; Sasha or the one-voice pass renames it.',
    'X14': 'same drift as X13: the heading «The 7-Artifact Canvas» in context.md is now «The Unique Business Canvas» (L248); the derivation-chain sentence is still at L252.',
}


def prefix(i):
    return re.match(r'[A-Z]+', i).group()


def rank(i):
    return (ORDER.index(prefix(i)), int(re.search(r'\d+', i).group()))


def parse_inventory():
    rows = []
    lines = open(INV, encoding='utf8').read().split('\n')
    for n, l in enumerate(lines, 1):
        m = ROW.match(l)
        if not m or m.group(6)[:7] != SCOPE_COMMIT:
            continue
        rest = m.group(9).rstrip()
        assert rest.endswith(' |'), n
        meaning, prim, layer, status = rest[:-2].rsplit(' | ', 3)
        rows.append(dict(id=m.group(1), name=m.group(2), doc=m.group(7), section=m.group(5),
                         line=int(m.group(8)), commit=m.group(6)[:7], meaning=meaning,
                         prim=prim, layer=layer, status=status, inv_line=n))
    return rows


def parse_map():
    """Sector and layer anchors from project-map.md."""
    sectors, layers = {}, {}
    for l in open(PMAP, encoding='utf8').read().split('\n'):
        m = re.match(r'^## (\d)\. (.+)$', l)
        if m:
            sectors[m.group(1)] = m.group(2).strip()
            continue
        m = re.match(r'^(\d)\.\s?(\d{1,2}) (.+)$', l)
        if m:
            layers['%s.%s' % (m.group(1), m.group(2))] = m.group(3).strip()
    return sectors, layers


def parse_conflicts():
    out = {}
    lines = open(INV, encoding='utf8').read().split('\n')
    start = next(i for i, l in enumerate(lines) if l.startswith('## Conflicts'))
    for l in lines[start:]:
        m = re.match(r'^- \*\*C(\d+) · (.+?)\*\*', l)
        if m:
            out['C' + m.group(1)] = m.group(2).strip()
    return out


def parse_toe():
    entries, order = {}, []
    cur = None
    for l in open(GLOSS, encoding='utf8').read().split('\n'):
        m = re.match(r'^### ([A-F]\d+) · (.+)$', l)
        if m:
            cur = m.group(1)
            entries[cur] = dict(name=m.group(2).strip(), text=[], links=set())
            order.append(cur)
            continue
        if l.startswith('## '):
            cur = None
        if cur:
            entries[cur]['text'].append(l)
            if l.startswith('- **Links (stated):**'):
                entries[cur]['links'] |= set(re.findall(r'\b[A-F]\d{1,2}\b', l)) - {cur}
    for e in entries.values():
        e['text'] = '\n'.join(e['text'])
    return entries, order


def norm(s):
    return re.sub(r'\s+', ' ', s.replace('…', ' ')).strip().lower()


def main():
    rows = parse_inventory()
    by_id = {r['id']: r for r in rows}
    assert len(rows) == 495 and len(by_id) == 495, (len(rows), len(by_id))
    sectors, layers = parse_map()
    conflicts = parse_conflicts()
    toe, toe_order = parse_toe()

    # ---- duplicate merge (union-find over resolvable duplicate statements) ----
    parent = {i: i for i in by_id}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    dup_evidence = {}
    for r in rows:
        if not r['status'].startswith('duplicate'):
            r['dup_resolved'] = ''
            continue
        text = re.split(r'[;]|see also', r['status'])[0]
        targets = [t for t in ID.findall(text) if t in by_id and t != r['id']]
        r['dup_resolved'] = ' '.join(targets)
        for t in targets:
            a, b = find(r['id']), find(t)
            if a != b:
                parent[max(a, b, key=rank)] = min(a, b, key=rank)
            dup_evidence[(r['id'], t)] = r['status']
    for r in rows:
        r['canonical'] = find(r['id'])
        r['merged_into'] = r['canonical'] if r['canonical'] != r['id'] else ''

    # ---- anchors ----
    anchors = []
    docs = sorted({r['doc'] for r in rows})
    for d in docs:
        anchors.append(('DOC:' + d, 'doc', os.path.basename(d), d))
    anchors.append(('MAP:top', 'map-top', 'Top line: МЕТА-ЭТАЛОН · ВХОДЫ (дверь) · Я (above the six sectors)', 'docs/core/project-map.md'))
    anchors.append(('MAP:unplaced', 'map-unplaced', 'Fits no map sector or layer (inventory status: no layer)', 'docs/core/synthesis/inventory-2026-12.md'))
    for k in sorted(sectors):
        anchors.append(('SEC:' + k, 'sector', '%s. %s' % (k, sectors[k]), 'docs/core/project-map.md'))
    for k in sorted(layers, key=lambda x: [int(p) for p in x.split('.')]):
        anchors.append(('LAY:' + k, 'layer', '%s %s' % (k, layers[k]), 'docs/core/project-map.md'))
    for k in toe_order:
        anchors.append(('TOE:' + k, 'toe-entry', toe[k]['name'], 'docs/01-vision/toe_v1_glossary.md'))
    used_c = set()
    for r in rows:
        for c in re.findall(r'(?<!HN )\bC(\d{1,3})\b', r['status']):
            if 'C' + c in conflicts:
                used_c.add('C' + c)
    for c in sorted(used_c, key=lambda x: int(x[1:])):
        anchors.append(('CON:' + c, 'conflict', conflicts[c], 'docs/core/synthesis/inventory-2026-12.md'))
    anchor_ids = {a[0] for a in anchors}

    # ---- edges ----
    edges = []

    def add(a, b, t, ev=''):
        edges.append((a, b, t, ev))
    for r in rows:
        i = r['id']
        add(i, 'DOC:' + r['doc'], 'homed_in', '%s L%d @%s' % (r['doc'], r['line'], r['commit']))
        # project-map placement
        cell = r['layer']
        t = 'lands_near' if cell.startswith('—') else 'lands_in'
        found = []
        for s, l in re.findall(r'(\d)\.\s?(\d{1,2})\b', cell):
            k = '%s.%s' % (s, l)
            if 'LAY:' + k in anchor_ids and k not in found:
                found.append(k)
        for k in found:
            add(i, 'LAY:' + k, t, cell)
        if not found:
            secs = []
            for s_ in re.findall(r'(?:«|\()\s*(?:closest\s*)?(\d)\.(?!\d)', cell):
                secs.append(s_)
            m_ = re.match(r'^(?:spans\s+|sector\s+)?(\d(?:\s*(?:,|·|\+|→)\s*\d)*)(?!\.\d)', cell)
            if m_:
                secs += re.findall(r'\d', m_.group(1))
            m_ = re.match(r'^— \((?:closest|nearest)\s+(\d)\)', cell)
            if m_:
                secs.append(m_.group(1))
            secs = [x for x in dict.fromkeys(secs) if 'SEC:' + x in anchor_ids]
            for x in secs:
                add(i, 'SEC:' + x, t, cell)
            if not secs:
                if re.search(r'top line|whole project|ВХОДЫ|МЕТА-ЭТАЛОН', cell):
                    add(i, 'MAP:top', 'lands_in', cell)
                else:
                    add(i, 'MAP:unplaced', 'unplaced_on_map', cell)
        # explicit references to other concept rows
        refs = set()
        if not r['status'].startswith('duplicate'):
            for src in (r['status'], r['meaning']):
                refs |= {x for x in ID.findall(src) if x in by_id and x != i}
        for x in sorted(refs, key=rank):
            add(i, x, 'refers_to', 'named in the inventory row')
        for x in r['dup_resolved'].split():
            add(i, x, 'duplicate_of', r['status'][:160])
        for c in re.findall(r'(?<!HN )\bC(\d{1,3})\b', r['status']):
            if 'CON:C' + c in anchor_ids:
                add(i, 'CON:C' + c, 'in_conflict', r['status'][:160])
    # ToE v1: stated links between entries
    for k in toe_order:
        for o in sorted(toe[k]['links']):
            if o in toe:
                add('TOE:' + k, 'TOE:' + o, 'toe_stated_link', 'Links (stated) in toe_v1_glossary.md')
    # ToE v1: a concept name shares two or more title terms with a glossary entry (a guess, marked)
    stop = set('the and of in is a to one with from all for that this its into as not are by on or first whole system dimensions types type light where being great every under'.split())

    def title_terms(title):
        title = re.sub(r'\(.*?\)', '', title)
        ws = re.findall(r'[A-Za-zА-Яа-яёЁ]{5,}', title)
        return sorted({w.lower()[:6] for w in ws if w.lower() not in stop})
    for k in toe_order:
        ks = title_terms(toe[k]['name'])
        for r in rows:
            h = [x for x in ks if x in r['name'].lower()]
            if len(h) >= 2:
                add(r['id'], 'TOE:' + k, 'toe_related_guess', 'name shares title terms %s (Evolver, guess)' % ','.join(h))
    # ToE v1: a concept row quotes text that a glossary entry also quotes
    toe_norm = {k: norm(toe[k]['text']) for k in toe_order}
    for r in rows:
        quotes = [norm(q) for q in re.findall(r'«([^»]{15,})»', r['meaning'])]
        hit = []
        for k in toe_order:
            if any(q in toe_norm[k] for q in quotes):
                hit.append(k)
        for k in hit:
            add(r['id'], 'TOE:' + k, 'quoted_in_toe_v1', 'same quoted passage')

    # ---- write ----
    def w(name, header, data):
        with open(os.path.join(HERE, name), 'w', encoding='utf8', newline='') as f:
            cw = csv.writer(f, lineterminator='\n')
            cw.writerow(header)
            cw.writerows(data)
    w('nodes.csv', ['id', 'name', 'home_path', 'home_line', 'home_section', 'home_commit', 'map_placement',
                    'primitive', 'inventory_status', 'merged_into', 'drift_note', 'meaning'],
      [[r['id'], r['name'], r['doc'], r['line'], r['section'], r['commit'], r['layer'], r['prim'],
        r['status'], r['merged_into'], DRIFT.get(r['id'], ''), r['meaning']] for r in sorted(rows, key=lambda r: r['inv_line'])])
    w('anchors.csv', ['id', 'kind', 'name', 'path'], anchors)
    seen, uniq = set(), []
    for e in edges:
        if e[:3] not in seen:
            seen.add(e[:3])
            uniq.append(e)
    w('edges.csv', ['from', 'to', 'type', 'evidence'], uniq)
    print('nodes', len(rows), 'anchors', len(anchors), 'edges', len(uniq),
          'merged', sum(1 for r in rows if r['merged_into']))


if __name__ == '__main__':
    sys.exit(main())
