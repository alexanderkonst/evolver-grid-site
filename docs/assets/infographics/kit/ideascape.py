"""The idea-scape of the Book: one tree of ideas (book > chapter > section > idea) in book/ideascape.yaml.

Usage (from docs/assets/infographics/):
  python3 kit/ideascape.py            lint the idea-scape against book.yaml and the card specs; exit 1 on any problem
  python3 kit/ideascape.py --tree     print the tree, with the cards that point at each idea

Also run by `python3 kit/book_build.py --check` (every problem is printed as `ideascape: ...`).

Lint, in the order of the issue (#580, layer L1):
  1  every listed card has an idea       a card entry of book.yaml has `ideas: [<id>, ...]` in its spec, every id exists
  2  card in the right section           the card's main idea (the first) lies in the idea subtree of the chapter or
                                         section that lists the card
  3  no orphan ideas                     every node but the one root has a parent; the tree is connected and has no cycle
  4  no duplicate claims                 two nodes never say the same thing (case, spacing and end punctuation ignored)
Structure it stands on: unique slug ids; level (book|chapter|section|idea) fits the parent's; `children` and `parent`
agree; `relates` points at real ideas with a known kind; status draft|approved; every chapter and section of book.yaml
has `idea:` and the tree nests the way book.yaml nests. A spec outside book.yaml (ADP B01-B03) that has `ideas:` is
checked too: its ids must exist.

Kept out of vocab/skins/render/spec on purpose: those files are the renderer fingerprint in book.lock.json.
`ideas:` draws nothing, so `strip_ideas` takes its line out of the spec bytes before they are fingerprinted
(book_build.fingerprint_card): linking a card to an idea never marks its PNG stale.
"""
import os
import re
import sys

import yaml

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

FILE = "ideascape.yaml"
LEVELS = ("book", "chapter", "section", "idea")
KINDS = ("supports", "contrasts", "precedes", "example-of")
STATUSES = ("draft", "approved")
SLUG = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
IDEAS_LINE = re.compile(rb"^ideas:[^\n]*(\n|$)", re.M)
IDEAS_FLOW = re.compile(r"^ideas:[ \t]*\[[^\]\n]*\][ \t]*(#.*)?$", re.M)


def strip_ideas(raw):
    """Spec bytes without the top-level `ideas:` line: what the card is drawn from. (`ideas:` must be one line: lint rule `ideas-line`.)"""
    return IDEAS_LINE.sub(b"", raw)


def _norm(claim):
    return re.sub(r"\s+", " ", str(claim)).strip().rstrip(".!?…:;,").strip().casefold()


def load(paths_book):
    """-> (nodes by id, errors). Reads <book dir>/ideascape.yaml."""
    path = os.path.join(paths_book, FILE)
    if not os.path.isfile(path):
        return {}, [f"book/{FILE} is missing"]
    with open(path, encoding="utf-8") as f:
        data = yaml.safe_load(f)
    if not isinstance(data, dict) or not isinstance(data.get("nodes"), list):
        return {}, [f"book/{FILE}: a mapping with a `nodes:` list is expected"]
    errors, nodes = [], {}
    for i, n in enumerate(data["nodes"]):
        nid = n.get("id") if isinstance(n, dict) else None
        where = f"idea {nid!r}" if nid else f"node #{i + 1}"
        if not isinstance(n, dict):
            errors.append(f"{where}: a node is a mapping")
            continue
        if not isinstance(nid, str) or not SLUG.match(nid):
            errors.append(f"{where}: id must be a slug (a-z, 0-9, dashes)")
            continue
        if nid in nodes:
            errors.append(f"{where}: id used twice")
            continue
        nodes[nid] = n
    return nodes, errors


def check_tree(nodes):
    """Rules 3 and 4 plus the shape of every node. -> [problem]."""
    bad = []
    roots = []
    claims = {}
    for nid, n in nodes.items():
        w = f"idea {nid}"
        if not isinstance(n.get("claim"), str) or not n["claim"].strip():
            bad.append(f"{w}: claim is missing (one complete thought, a string)")
        else:
            claims.setdefault(_norm(n["claim"]), []).append(nid)
        if n.get("level") not in LEVELS:
            bad.append(f"{w}: level {n.get('level')!r} must be one of {', '.join(LEVELS)}")
        if n.get("status") not in STATUSES:
            bad.append(f"{w}: status {n.get('status')!r} must be one of {', '.join(STATUSES)}")
        if not n.get("version"):
            bad.append(f"{w}: version is missing")
        if not isinstance(n.get("sources", []), list):
            bad.append(f"{w}: sources must be a list")
        children = n.get("children") or []
        if not isinstance(children, list):
            bad.append(f"{w}: children must be a list")
            children = []
        for c in children:
            if c not in nodes:
                bad.append(f"{w}: child {c!r} does not exist")
            elif nodes[c].get("parent") != nid:
                bad.append(f"{w}: lists child {c}, but {c} says parent {nodes[c].get('parent')!r}")
        if len(set(children)) != len(children):
            bad.append(f"{w}: a child is listed twice")
        rel = n.get("relates") or []
        if not isinstance(rel, list):
            bad.append(f"{w}: relates must be a list")
            rel = []
        for r in rel:
            to, kind = (r.get("to"), r.get("kind")) if isinstance(r, dict) else (None, None)
            if to not in nodes:
                bad.append(f"{w}: relates to {to!r}, which does not exist")
            elif to == nid:
                bad.append(f"{w}: relates to itself")
            if kind not in KINDS:
                bad.append(f"{w}: relation kind {kind!r} must be one of {', '.join(KINDS)}")
        parent = n.get("parent")
        if parent is None:
            roots.append(nid)
            continue
        if parent not in nodes:
            bad.append(f"{w}: orphan, parent {parent!r} does not exist")
        else:
            if nid not in (nodes[parent].get("children") or []):
                bad.append(f"{w}: parent {parent} does not list it as a child")
            pl, nl = nodes[parent].get("level"), n.get("level")
            if pl in LEVELS and nl in LEVELS:
                ok = (nl == "idea" and pl in ("section", "chapter", "idea")) or LEVELS.index(nl) == LEVELS.index(pl) + 1
                if not ok:
                    bad.append(f"{w}: a {nl} cannot sit under a {pl} ({parent})")
    for claim, ids in claims.items():
        if len(ids) > 1:
            bad.append(f"duplicate claim in {', '.join(ids)}: {nodes[ids[0]]['claim']!r}")
    if len(roots) != 1:
        bad.append(f"the tree needs exactly one root (no parent), found {len(roots)}: {', '.join(roots) or 'none'}")
    elif nodes[roots[0]].get("level") != "book":
        bad.append(f"the root {roots[0]} must have level book")
    if any(n.get("level") == "book" and nid not in roots for nid, n in nodes.items()):
        bad.append("only the root may have level book")
    seen = _reach(nodes, roots[0]) if len(roots) == 1 else set()
    for nid in nodes:
        if len(roots) == 1 and nid not in seen and nodes[nid].get("parent") in nodes:
            bad.append(f"idea {nid}: not reachable from the root (a cycle or a detached branch)")
    return bad


def _reach(nodes, root):
    seen, todo = set(), [root]
    while todo:
        x = todo.pop()
        if x in seen:
            continue
        seen.add(x)
        todo += [c for c in (nodes[x].get("children") or []) if c in nodes]
    return seen


def subtree(nodes, nid):
    return _reach(nodes, nid) if nid in nodes else set()


def spec_ideas(spec):
    """-> (list of ids, problem or ''). `ideas:` is a list of non-empty strings."""
    v = spec.get("ideas")
    if v is None:
        return [], "has no `ideas:`"
    if not isinstance(v, list) or not v or not all(isinstance(i, str) and i for i in v):
        return [], "`ideas:` must be a non-empty list of idea ids"
    if len(set(v)) != len(v):
        return list(v), "`ideas:` lists an idea twice"
    return list(v), ""


def _spec_line_ok(spec):
    with open(spec.path, encoding="utf-8") as f:
        return bool(IDEAS_FLOW.search(f.read()))


def check(paths_book, chapters, title_root=None, extra_specs=()):
    """The whole lint. chapters: book_build.load()'s flat list, each with number, depth, idea, cards.
    extra_specs: loaded Specs outside book.yaml that carry `ideas:`. -> [problem], printed by the caller."""
    nodes, bad = load(paths_book)
    if not nodes:
        return bad
    bad += check_tree(nodes)
    root = title_root
    if root is None or root not in nodes:
        bad.append(f"book.yaml: `idea:` of the book is {root!r}, no such idea" if root else "book.yaml: the book has no top-level `idea:`")
    elif nodes[root].get("parent") is not None:
        bad.append(f"book.yaml: the book's idea {root} must be the root of the tree")
    parents = {}  # chapter number -> idea id
    used = {}
    for ch in chapters:
        w = f"chapter {ch['number']}"
        iid = ch.get("idea")
        if not iid:
            bad.append(f"{w}: no `idea:` in book.yaml")
            continue
        if iid not in nodes:
            bad.append(f"{w}: idea {iid!r} does not exist")
            continue
        if iid in used:
            bad.append(f"{w}: idea {iid} is already the idea of chapter {used[iid]}")
        used[iid] = ch["number"]
        parents[ch["number"]] = iid
        want = "chapter" if ch["depth"] == 1 else "section"
        if nodes[iid].get("level") != want:
            bad.append(f"{w}: idea {iid} has level {nodes[iid].get('level')}, a {'part' if ch['depth'] == 1 else 'section'} needs {want}")
        up = parents.get(ch["number"].rsplit(".", 1)[0]) if ch["depth"] == 2 else root
        if up and nodes[iid].get("parent") != up:
            bad.append(f"{w}: idea {iid} sits under {nodes[iid].get('parent')!r}, book.yaml nests it under {up!r}")
    for ch in chapters:  # rules 1 and 2
        sub = subtree(nodes, parents.get(ch["number"], ""))
        for c in ch["cards"]:
            if c["placeholder"] or c["spec"] is None:
                continue
            w = f"card {c['id']}"
            ids, why = spec_ideas(c["spec"])
            if why:
                bad.append(f"{w}: {why}")
            if ids and not _spec_line_ok(c["spec"]):
                bad.append(f"{w}: `ideas:` must be one line, `ideas: [a, b]`, so the build can ignore it")
            for i in ids:
                if i not in nodes:
                    bad.append(f"{w}: idea {i!r} does not exist")
            if ids and ids[0] in nodes and ch["number"] in parents and ids[0] not in sub:
                bad.append(f"{w}: main idea {ids[0]} is not inside the idea of section {ch['number']} ({parents[ch['number']]})")
    for spec in extra_specs:  # cards outside book.yaml (ADP B01-B03): ids must exist
        ids, why = spec_ideas(spec)
        w = f"card {spec.get('id')} ({os.path.relpath(spec.path, paths_book)})"
        if why:
            bad.append(f"{w}: {why}")
        bad += [f"{w}: idea {i!r} does not exist" for i in ids if i not in nodes]
    return bad


def unlisted_specs(paths_book, listed):
    """Loaded specs under book/ that carry `ideas:` but are not listed in book.yaml (ADP B01-B03)."""
    from kit import spec as specmod
    out = []
    listed = {os.path.abspath(p) for p in listed}
    for d, _, files in os.walk(paths_book):
        for f in sorted(files):
            p = os.path.join(d, f)
            if f.endswith(".card.yaml") and os.path.abspath(p) not in listed:
                s = specmod.load(p)
                if "ideas" in s:
                    out.append(s)
    return out


def run(paths, say=print):
    """Lint for a book dir given as a book_build.Paths. -> list of problems (also printed via say)."""
    from kit import book_build
    import yaml as _y
    _, chapters, errors = book_build.load(paths)
    if errors:
        return [f"book.yaml: {e}" for e in errors]
    with open(os.path.join(paths.book, "book.yaml"), encoding="utf-8") as f:
        root = (_y.safe_load(f) or {}).get("idea")
    listed = [c["spec"].path for ch in chapters for c in ch["cards"] if c["spec"] is not None]
    return check(paths.book, chapters, root, unlisted_specs(paths.book, listed))


def tree(paths, say=print):
    from kit import book_build
    nodes, errs = load(paths.book)
    _, chapters, _ = book_build.load(paths)
    cards = {}
    for ch in chapters:
        for c in ch["cards"]:
            if c["spec"] is not None and isinstance(c["spec"].get("ideas"), list) and c["spec"]["ideas"]:
                cards.setdefault(c["spec"]["ideas"][0], []).append(c["id"])
    roots = [i for i, n in nodes.items() if n.get("parent") is None]

    def walk(i, depth):
        n = nodes[i]
        c = f"  <- {', '.join(cards[i])}" if i in cards else ""
        say(f"{'  ' * depth}{i} [{n.get('level')}, {n.get('status')}] {n.get('claim')}{c}")
        for k in n.get("children") or []:
            if k in nodes:
                walk(k, depth + 1)
    for r in roots:
        walk(r, 0)
    for e in errs:
        say(f"ERROR {e}")


if __name__ == "__main__":
    from kit import book_build
    if "--tree" in sys.argv:
        tree(book_build.DEFAULT)
        sys.exit(0)
    problems = run(book_build.DEFAULT)
    for p in problems:
        print(f"FAIL ideascape: {p}")
    nodes, _ = load(book_build.DEFAULT.book)
    print(f"ideascape: {len(nodes)} idea(s), {len(problems)} problem(s)" if problems else f"ideascape: {len(nodes)} idea(s), lint PASS")
    sys.exit(1 if problems else 0)
