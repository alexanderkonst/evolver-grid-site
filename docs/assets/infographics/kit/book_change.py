"""The change engine of the Book: one change in, the whole Book recomputed, in a version (issue #580, W2 / L2).

Usage (from docs/assets/infographics/):
  python3 kit/book_change.py --plan  book/changes/2026-11-28-<slug>.yaml   the impact set; writes NOTHING
  python3 kit/book_change.py --apply book/changes/2026-11-28-<slug>.yaml   edit the YAML, re-render the changed cards, bump
                                                                           versions, log the change, keep the file as history
  python3 kit/book_change.py --plan <file> --json                          the same plan as JSON (for the Wizard, other agents)
  python3 kit/book_change.py --history                                     the Book's changes in order, applied or pending
  python3 kit/book_change.py --check                                       lint of book/changes/ (also run by book_build.py --check)

A change is a file `book/changes/YYYY-MM-DD-<slug>.yaml`: who asked, why, the ask verbatim, and `changes:`, a list of
  - {kind: edit-claim,   node: "2.1" | book, to: "...", [signed: true]}   the shift of the Book, a chapter or a section
  - {kind: edit-title,   card: B01, to: "..."}                           a card's title (the card id may be a language variant: B01.es)
  - {kind: edit-caption, card: B01, to: "..."}
  - {kind: rename-term,  from: "Myth", to: "Story", [lang: es], [in: [title, caption, text, claims]]}
                                                                          whole-word, in every card of the Book and its variants
  - {kind: move-card,    card: B03, to: "3.1", [before: <id> | after: <id>]}   to another section, or a new place in its own
Not supported yet (the plan says so and stops): split-idea, merge-ideas, add-idea, add-language, restructure. Do those by hand
with the runbook, docs/templates/book-change.md.

--plan and --apply run the SAME simulation: every edit is made on an in-memory copy of the files, the result is validated
(manifest, idea layer, module rules: the rules of book_build.py --check) and diffed. --plan prints the diff as an impact set;
--apply writes the same text, runs book_build.py (only the cards whose spec changed re-render), checks the Book is in sync, and
on any failure puts every file back. Then it appends the plan and the result to the change file.

What it never does: translate (an English change lists the variants as stale; translation is a step of the plan), copy to the
course folders (listed as surfaces to refresh), change a card's drawing (kit/<card>.py), sign (a changed claim is `draft`
until `signed: true` is in the request, which is Sasha's yes), push or open a PR.
Versions: a card's wording change = patch (draft v4 -> v4.0.1); the Book = minor per change (v0.10 -> v0.11), major when a
card moves to another chapter. Pure text edits, no AI call, no network.
"""
import datetime
import glob
import json
import os
import re
import sys
import tempfile

import yaml

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import ideas  # noqa: E402

SUPPORTED = {
    "edit-claim": ("node", "to"),
    "edit-title": ("card", "to"),
    "edit-caption": ("card", "to"),
    "rename-term": ("from", "to"),
    "move-card": ("card", "to"),
}
PLANNED = ("split-idea", "merge-ideas", "add-idea", "add-language", "restructure")
RENAME_FIELDS = ("title", "caption", "text", "claims")
NAME = re.compile(r"^(\d{4}-\d\d-\d\d)-[a-z0-9][a-z0-9-]*\.yaml$")
HEAD_VERSION = re.compile(r"^(?P<pre>#.*? · )v(?P<a>\d+)\.(?P<b>\d+)(?P<rest>(?:\.\d+)?) \((?P<date>\d{4}-\d\d-\d\d)\)\s*$")
STATUS = re.compile(r"^(?P<word>\S+)(?:\s+v(?P<a>\d+)(?:\.(?P<b>\d+))?(?:\.(?P<c>\d+))?)?\s*$")
LANG_FILE = re.compile(r"^.+\.[a-z]{2}\.card\.yaml$")
BANNER = "# --- written by kit/book_change.py --apply: the plan as it was approved, and what happened ---"


# ------------------------------------------------------------------ environment: where the Book and its surfaces live
class Env:
    """The Book's paths (book_build.Paths) and the two places a card is used outside it."""

    def __init__(self, paths=None, courses_src=None, courses_public=None):
        from kit import book_build
        self.paths = paths or book_build.DEFAULT
        self.root = book_build.REPO
        self.courses_src = courses_src or os.path.join(self.root, "src", "data", "courses")
        self.courses_public = courses_public or os.path.join(self.root, "public", "infographics", "courses")

    @property
    def yaml(self):
        return os.path.join(self.paths.book, "book.yaml")

    @property
    def changes(self):
        return os.path.join(self.paths.book, "changes")

    def rel(self, path):
        return os.path.relpath(path, os.path.dirname(self.paths.book)).replace(os.sep, "/")


class Work:
    """The files of the Book as text: reads fall through to disk, writes stay in memory until --apply writes them."""

    def __init__(self):
        self.files, self.orig = {}, {}

    def read(self, path):
        if path in self.files:
            return self.files[path]
        if path not in self.orig:
            with open(path, encoding="utf-8", newline="") as f:
                self.orig[path] = f.read()
        return self.orig[path]

    def write(self, path, text):
        self.read(path) if os.path.exists(path) else self.orig.setdefault(path, None)
        self.files[path] = text

    def changed(self):
        return sorted(p for p, t in self.files.items() if t != self.orig.get(p))


# ------------------------------------------------------------------ text editing that keeps comments
_LINE = re.compile(r'''^(?P<prefix>\s*(?:-\s+)?[\w.-]+:[ \t]*)(?P<value>"(?:[^"\\]|\\.)*"|'(?:[^']|'')*'|[^#]*?)(?P<ws>[ \t]*)(?P<comment>#.*)?$''')


def set_value(line, value, note=None, quote=True):
    """One `key: value  # comment` line with a new value. The comment stays unless `note` replaces it."""
    m = _LINE.match(line)
    if not m:
        raise ValueError(f"cannot edit line: {line!r}")
    new = json.dumps(value, ensure_ascii=False) if quote else str(value)
    ws, comment = m.group("ws"), m.group("comment")
    if note is not None:
        comment, ws = f"# {note}", ws or "   "
    return f"{m.group('prefix')}{new}{ws if comment else ''}{comment or ''}"


def value_of(line):
    """The parsed value of a `key: value` line."""
    m = _LINE.match(line)
    return yaml.safe_load(m.group("value")) if m else None


def replace_term(text, term, to):
    """Whole-word, case-sensitive replace."""
    return re.sub(r"(?<!\w)" + re.escape(term) + r"(?!\w)", lambda _: to, text)


def has_term(text, term):
    return re.search(r"(?<!\w)" + re.escape(term) + r"(?!\w)", text) is not None


def short(s, n=70):
    s = " ".join(str(s).split())
    return s if len(s) <= n else s[: n - 1] + "…"


def _indent(line):
    return len(line) - len(line.lstrip(" "))


def _blank(line):
    return not line.strip() or line.lstrip().startswith("#")


def find_node(lines, number):
    """-> (index of its `- number:` line, indent of the dash), or None."""
    pat = re.compile(r'^(\s*)- number:\s*"?' + re.escape(str(number)) + r'"?\s*(?:#.*)?$')
    for i, line in enumerate(lines):
        m = pat.match(line)
        if m:
            return i, len(m.group(1))
    return None


def node_key(lines, start, dash, key):
    """Index of `key:` among the direct keys of the node whose dash is at `dash` (its sub-nodes' keys sit deeper)."""
    ki = dash + 2
    for j in range(start + 1, len(lines)):
        line = lines[j]
        if _blank(line):
            continue
        ind = _indent(line)
        if ind < ki:
            return None
        if ind == ki and re.match(re.escape(key) + r":", line.strip()):
            return j
    return None


def claim_lines(lines, node):
    """-> (claim line index, claim_status line index or None) of 'book' or a chapter / section number."""
    if node == "book":
        start, dash = -1, -2
    else:
        found = find_node(lines, node)
        if not found:
            return None
        start, dash = found
    c, s = node_key(lines, start, dash, "claim"), node_key(lines, start, dash, "claim_status")
    return None if c is None else (c, s)


# ------------------------------------------------------------------ versions
def bump_status(status, kind):
    """A card's status word + version. patch: v4 -> v4.0.1, v3.4 -> v3.4.1; minor: v3.4 -> v3.5. No version = it was v1."""
    m = STATUS.match(str(status).strip())
    if not m:
        raise ValueError(f"cannot read status {status!r}")
    a, b, c = (int(m.group(k) or d) for k, d in (("a", 1), ("b", 0), ("c", 0)))
    word = m.group("word")
    return f"{word} v{a}.{b}.{c + 1}" if kind == "patch" else f"{word} v{a}.{b + 1}"


def bump_header(line, kind, date):
    """The Book's header line `# Title · v0.10 (2026-11-28)`. minor: v0.10 -> v0.11; major: v0.10 -> v1.0."""
    m = HEAD_VERSION.match(line)
    if not m:
        raise ValueError("BOOK.md's first line must read `# <title> · v<major>.<minor> (<date>)`")
    a, b = int(m.group("a")), int(m.group("b"))
    a, b = (a + 1, 0) if kind == "major" else (a, b + 1)
    return f"{m.group('pre')}v{a}.{b} ({date})"


def chapter_of(number):
    return str(number).split(".")[0]


def move_kind(src, dst):
    """A card moving inside one chapter is a minor change of the Book; to another chapter it restructures it (major)."""
    return "minor" if chapter_of(src) == chapter_of(dst) else "major"


# ------------------------------------------------------------------ the Book as the YAML says it
class Model:
    """book.yaml and the specs it names, parsed from the working copy: nodes, cards in order, language variants."""

    def __init__(self, env, work):
        self.env, self.work = env, work
        self.data = yaml.safe_load(work.read(env.yaml)) or {}
        self.nodes, self.cards, self.order = {}, {}, []

        def walk(node, top):
            num = str(node.get("number"))
            self.nodes[num] = dict(number=num, title=node.get("title", ""), claim=node.get("claim"), status=node.get("status"),
                                   claim_status=node.get("claim_status"), top=top, cards=[], sections=[str(s.get("number")) for s in node.get("sections") or []])
            for e in node.get("cards") or []:
                cid = str(e.get("id", ""))
                self.nodes[num]["cards"].append(cid)
                self.cards[cid] = dict(id=cid, entry=e, section=num, placeholder=not e.get("spec"),
                                       path=os.path.join(env.paths.book, str(e["spec"])) if e.get("spec") else None)
                self.order.append(cid)
            for s in node.get("sections") or []:
                walk(s, top)

        for ch in self.data.get("chapters") or []:
            walk(ch, str(ch.get("number")))
        self.variants = {}
        names = set(glob.glob(os.path.join(env.paths.book, "*", "*.card.yaml"))) | {p for p in work.files if p.endswith(".card.yaml")}
        for p in sorted(names):
            if LANG_FILE.match(os.path.basename(p)):
                s = self.spec_at(p)
                if s and s.get("lang"):
                    cid = str(s.get("id"))
                    self.variants[cid] = dict(id=cid, path=p, lang=s["lang"], base=cid.rsplit(".", 1)[0])

    def spec_at(self, path):
        try:
            d = yaml.safe_load(self.work.read(path))
        except (OSError, yaml.YAMLError):
            return None
        return d if isinstance(d, dict) else None

    def spec(self, cid):
        c = self.cards.get(cid) or self.variants.get(cid)
        return self.spec_at(c["path"]) if c and c.get("path") else None

    def path(self, cid):
        c = self.cards.get(cid) or self.variants.get(cid)
        return c["path"] if c else None

    def variants_of(self, cid):
        return [v for v in self.variants.values() if v["base"] == cid]

    def subtree_cards(self, node):
        if node == "book":
            return list(self.order)
        out = list(self.nodes[node]["cards"])
        for s in self.nodes[node]["sections"]:
            out += self.subtree_cards(s)
        return out

    def claim(self, node):
        return self.data.get("claim") if node == "book" else (self.nodes.get(node) or {}).get("claim")

    def section_cards(self, number):
        return list(self.nodes[number]["cards"])


# ------------------------------------------------------------------ the change file
def load_change(path):
    """-> (doc, problems). Reads the request; the shape is checked by schema_problems."""
    try:
        with open(path, encoding="utf-8") as f:
            doc = yaml.safe_load(f)
    except (OSError, yaml.YAMLError) as e:
        return None, [f"{os.path.basename(path)}: cannot read: {e}"]
    return doc, schema_problems(doc)


def schema_problems(doc):
    if not isinstance(doc, dict):
        return ["a change file is a YAML mapping"]
    bad = [f"{k} is required ({d})" for k, d in (("who", "who asked"), ("why", "the reason"), ("ask", "the ask, verbatim"))
           if not (isinstance(doc.get(k), str) and doc[k].strip())]
    entries = doc.get("changes")
    if not isinstance(entries, list) or not entries:
        return bad + ["changes is required: a list with at least one change"]
    for i, e in enumerate(entries, 1):
        where = f"change {i}"
        if not isinstance(e, dict):
            bad.append(f"{where}: must be a mapping with `kind`")
            continue
        kind = e.get("kind")
        if kind in PLANNED:
            bad.append(f"{where}: kind {kind!r} is not supported yet (supported: {', '.join(SUPPORTED)}); do it by hand with docs/templates/book-change.md")
        elif kind not in SUPPORTED:
            bad.append(f"{where}: kind {kind!r} is not one of {', '.join(SUPPORTED)}")
        else:
            for k in SUPPORTED[kind]:
                if not isinstance(e.get(k), str) or not e[k].strip():
                    bad.append(f"{where}: {kind} needs `{k}`")
            if kind == "rename-term" and e.get("in") is not None and not (isinstance(e["in"], list) and set(e["in"]) <= set(RENAME_FIELDS)):
                bad.append(f"{where}: rename-term `in` must be a list from {', '.join(RENAME_FIELDS)}")
            if kind == "move-card" and e.get("before") and e.get("after"):
                bad.append(f"{where}: move-card takes `before` or `after`, not both")
    return bad


def date_of(path, doc):
    m = NAME.match(os.path.basename(path))
    return m.group(1) if m else str((doc or {}).get("date") or datetime.date.today())


def change_id(path):
    return os.path.basename(path)[: -len(".yaml")]


# ------------------------------------------------------------------ what one change edits
class Entry:
    """The state of one change while it is simulated."""

    def __init__(self, env, work, doc, path, n, e):
        self.env, self.work, self.doc, self.n, self.e = env, work, doc, n, e
        self.cid, self.date = change_id(path), date_of(path, doc)
        self.blockers, self.warnings = [], []
        self.summary, self.ideas, self.notes, self.cards, self.detail = "", [], [], [], []
        self.wording, self.touched, self.reshuffle, self.book_bump, self.card_note = [], [], [], "minor", None

    def block(self, msg):
        self.blockers.append(f"change {self.n}: {msg}")

    def warn(self, msg):
        self.warnings.append(f"change {self.n}: {msg}")


def _verify(entry, what, ok):
    if not ok:
        entry.block(f"{what}: the edit does not read back as intended; this text cannot be edited safely, do it by hand")
    return ok


def _spec_key_line(lines, key):
    for i, line in enumerate(lines):
        if re.match(re.escape(key) + r":", line):
            return i
    return None


def _norm(s):
    return ideas.norm(s)


def update_ideas(text, old_title, new_title):
    """`ideas:` entries that were the card's own title follow the title (they are the idea the card carries). -> (text, changed)."""
    lines, changed, inside = text.split("\n"), False, False
    for i, line in enumerate(lines):
        if re.match(r"ideas:\s*$", line):
            inside = True
            continue
        if inside and re.match(r"\s+-\s", line):
            m = re.match(r"^(\s+-\s+)(.*)$", line)
            cand = _LINE.match("x: " + m.group(2))
            if cand and _norm(yaml.safe_load(cand.group("value")) or "") == _norm(old_title):
                lines[i] = m.group(1) + set_value("x: " + m.group(2), new_title)[3:]
                changed = True
        elif inside and line.strip() and not line.startswith((" ", "-")):
            inside = False
    return "\n".join(lines), changed


# --- edit-claim
def _set_claim(entry, model, node, new, note, signed=False):
    work, env = entry.work, entry.env
    lines = work.read(env.yaml).split("\n")
    at = claim_lines(lines, node)
    if not at:
        entry.block(f"no node {node!r} in book.yaml (use `book` or a chapter or section number)")
        return False
    ci, si = at
    lines[ci] = set_value(lines[ci], new, note=note)
    if si is not None:
        lines[si] = set_value(lines[si], "signed" if signed else "draft", quote=False)
    work.write(env.yaml, "\n".join(lines))
    return True


def do_edit_claim(entry, model):
    e, node = entry.e, str(entry.e["node"])
    if node != "book" and node not in model.nodes:
        return entry.block(f"no node {node!r} in book.yaml (use `book` or a chapter or section number)")
    old, new = model.claim(node), str(e["to"])
    if old == new:
        return entry.block(f"no change: claim {node} already reads {short(new)!r}")
    title = "the Book" if node == "book" else model.nodes[node]["title"]
    signed = bool(e.get("signed"))
    if not _set_claim(entry, model, node, new, f"{entry.cid} (was: {short(old, 60)})", signed):
        return
    _verify(entry, f"claim {node}", Model(entry.env, entry.work).claim(node) == new)
    cards = model.subtree_cards(node)
    entry.summary = f"claim {node}: {short(old, 50)!r} -> {short(new, 50)!r}"
    entry.ideas = [f"claim {node} ({title}): {old!r} -> {new!r}",
                   f"cards whose idea this is: {', '.join(cards) if cards else 'none'} ({len(cards)})"]
    entry.notes.append(f"claim_status becomes {'signed (the request says so)' if signed else 'draft: a changed claim needs Sasha’s signature'}")
    entry.card_note = None
    entry.book_bump = "minor"


# --- edit-title / edit-caption
def _resolve_card(entry, model, cid):
    if cid in model.cards:
        c = model.cards[cid]
        if c["placeholder"]:
            entry.block(f"{cid}: a to-make placeholder has no spec to edit")
            return None
        return c
    if cid in model.variants:
        return model.variants[cid]
    entry.block(f"{cid}: not a card in book.yaml and not a language variant of one")
    return None


def do_edit_text(entry, model, field):
    cid = str(entry.e["card"])
    c = _resolve_card(entry, model, cid)
    if not c:
        return
    path, work = c["path"], entry.work
    text = work.read(path)
    spec = model.spec_at(path) or {}
    old, new = spec.get(field), str(entry.e["to"])
    if old == new:
        return entry.block(f"no change: {cid} {field} already reads {short(new)!r}")
    lines = text.split("\n")
    i = _spec_key_line(lines, field)
    if i is None:
        return entry.block(f"{cid}: no top-level `{field}:` line in its spec")
    lines[i] = set_value(lines[i], new)
    text = "\n".join(lines)
    note = None
    if field == "title":
        text, moved = update_ideas(text, old, new)
        note = "its `ideas:` line followed the title" if moved else None
    if not _verify(entry, f"{cid} {field}", (yaml.safe_load(text) or {}).get(field) == new):
        return
    work.write(path, text)
    entry.summary = f"{field} of {cid}: {short(old, 45)!r} -> {short(new, 45)!r}"
    entry.cards, entry.wording = [cid], [cid]
    entry.detail = [f"was: {old}", f"now: {new}"]
    if note:
        entry.notes.append(note)
    if cid in model.cards and _word(model.cards[cid]["entry"].get("status")) == "approved":
        entry.warn(f"{cid} is approved: the new {field} is not approved until Sasha says so (the request carries his ask)")
    entry.card_note = entry.summary
    entry.book_bump = "minor"


def _word(status):
    return str(status or "").split()[0] if status else ""


# --- rename-term
def _rename_obj(obj, term, to):
    if isinstance(obj, str):
        return replace_term(obj, term, to)
    if isinstance(obj, dict):
        return {k: _rename_obj(v, term, to) for k, v in obj.items()}
    if isinstance(obj, list):
        return [_rename_obj(v, term, to) for v in obj]
    return obj


def _text_block(lines):
    """Indexes of the lines under the top-level `text:` key."""
    out, inside = [], False
    for i, line in enumerate(lines):
        if re.match(r"text:", line):
            inside = True
            continue
        if inside:
            if line.strip() and not line.startswith((" ", "\t", "#")) and not line.startswith("- "):
                break
            out.append(i)
    return out


def do_rename_term(entry, model):
    e = entry.e
    term, to, lang = str(e["from"]), str(e["to"]), e.get("lang")
    fields = list(e.get("in") or RENAME_FIELDS)
    if term == to:
        return entry.block(f"no change: `from` and `to` are the same ({term!r})")
    work, hits, unlisted = entry.work, [], []
    targets = [c["id"] for c in model.cards.values() if not c["placeholder"]] + list(model.variants)
    for cid in targets:
        path = model.path(cid)
        spec = model.spec_at(path) or {}
        if lang and (spec.get("lang") or "en") != lang:
            continue
        text = work.read(path)
        lines = text.split("\n")
        idx = []
        for f in ("title", "caption"):
            i = _spec_key_line(lines, f)
            if f in fields and i is not None:
                idx.append(i)
        if "text" in fields:
            idx += _text_block(lines)
        if not any(has_term(lines[i], term) for i in idx):
            continue
        old_title = spec.get("title")
        for i in idx:
            lines[i] = replace_term(lines[i], term, to)
        new = "\n".join(lines)
        want = {k: _rename_obj(spec.get(k), term, to) for k in ("title", "caption", "text") if k in fields and spec.get(k) is not None}
        got = yaml.safe_load(new) or {}
        if not _verify(entry, f"{cid}", all(got.get(k) == v for k, v in want.items())):
            return
        if "title" in fields and spec.get("title") != got.get("title"):
            new, _ = update_ideas(new, old_title, got["title"])
        work.write(path, new)
        hits.append(cid)
    claims = []
    if "claims" in fields and lang in (None, "en"):
        for node in ["book"] + list(model.nodes):
            old = model.claim(node)
            if isinstance(old, str) and has_term(old, term):
                new = replace_term(old, term, to)
                if not _set_claim(entry, model, node, new, f"{entry.cid} (was: {short(old, 60)})"):
                    return
                if not _verify(entry, f"claim {node}", Model(entry.env, entry.work).claim(node) == new):
                    return
                claims.append(node)
    listed = {c["id"] for c in model.cards.values()}
    for p in glob.glob(os.path.join(entry.env.paths.book, "*", "*.card.yaml")):
        sid = os.path.basename(p)[: -len(".card.yaml")]
        if sid not in listed and sid not in model.variants and has_term(work.read(p), term):
            unlisted.append(sid)
    if not hits and not claims:
        return entry.block(f"{term!r} not found in any title, caption or text of the Book's cards{f' in lang {lang}' if lang else ''}"
                           f"{' or in a claim' if 'claims' in fields else ''}")
    entry.cards = hits
    entry.wording = hits
    entry.ideas = [f"claim {n} reworded ({model.claim(n)!r})" for n in claims]
    if claims:
        entry.notes.append(f"claims {', '.join(claims)} become draft (reworded; Sasha signs)")
    if unlisted:
        entry.warn(f"{term!r} also appears in specs outside the Book, left alone: {', '.join(sorted(unlisted))}")
    entry.summary = f"rename {term!r} -> {to!r}{f' ({lang})' if lang else ''} in {len(hits)} card(s)" + (f" and {len(claims)} claim(s)" if claims else "")
    entry.card_note = entry.summary
    entry.book_bump = "minor"


# --- move-card
def _entry_lines(lines, ci, dash_indent):
    """Indexes of the card entries under the `cards:` line at ci."""
    out, ind = [], None
    for j in range(ci + 1, len(lines)):
        line = lines[j]
        if _blank(line):
            continue
        if re.match(r"^\s*- \{id:", line) and (ind is None or _indent(line) == ind):
            ind = _indent(line)
            out.append(j)
        else:
            break
    return out


def do_move_card(entry, model):
    e = entry.e
    cid, to = str(e["card"]), str(e["to"])
    c = _resolve_card(entry, model, cid)
    if not c:
        return
    if cid not in model.cards:
        return entry.block(f"{cid}: a language variant is not in book.yaml; move its English card")
    if to not in model.nodes:
        return entry.block(f"no section {to!r} in book.yaml")
    tgt, src = model.nodes[to], c["section"]
    if tgt["sections"]:
        return entry.block(f"{to} holds sections; name one of them ({', '.join(tgt['sections'])})")
    if _word(tgt.get("status")) == "to-make":
        return entry.block(f"target section {to} is to-make and lists no cards: change its status in book.yaml first")
    anchor = e.get("before") or e.get("after")
    if anchor and (str(anchor) not in tgt["cards"] or str(anchor) == cid):
        return entry.block(f"{anchor} is not in section {to} (its cards: {', '.join(x for x in tgt['cards'] if x != cid) or 'none'})")
    lines = entry.work.read(entry.env.yaml).split("\n")
    pat = re.compile(r"^(\s*)- \{id: " + re.escape(cid) + r",")
    at = [i for i, l in enumerate(lines) if pat.match(l)]
    if len(at) != 1:
        return entry.block(f"{cid}: its entry line in book.yaml is not a one-line `- {{id: …}}` entry; move it by hand")
    moved = lines.pop(at[0]).strip()
    found = find_node(lines, to)
    ci = node_key(lines, found[0], found[1], "cards") if found else None
    if ci is None:
        return entry.block(f"section {to} has no `cards:` list in book.yaml")
    entries = _entry_lines(lines, ci, found[1])
    ind = _indent(lines[entries[0]]) if entries else found[1] + 4
    if anchor:
        pos = next(j for j in entries if re.match(r"^\s*- \{id: " + re.escape(str(anchor)) + r",", lines[j]))
        pos = pos if e.get("before") else pos + 1
    else:
        pos = (entries[-1] + 1) if entries else ci + 1
    lines.insert(pos, " " * ind + moved)
    after_src = [x for x in model.section_cards(src) if x != cid]
    after_tgt = list(tgt["cards"]) if src != to else after_src
    base = [x for x in after_tgt if x != cid]
    k = (base.index(str(anchor)) + (0 if e.get("before") else 1)) if anchor else len(base)
    after_tgt = base[:k] + [cid] + base[k:]
    if src == to and after_tgt == model.section_cards(src):
        return entry.block(f"no change: {cid} already sits there in section {to}")
    entry.work.write(entry.env.yaml, "\n".join(lines))
    if not _verify(entry, f"{cid} move", Model(entry.env, entry.work).section_cards(to) == after_tgt):
        return
    chapter_edits = [model.path(cid)] + [v["path"] for v in model.variants_of(cid)]
    for p in chapter_edits:
        ls = entry.work.read(p).split("\n")
        i = _spec_key_line(ls, "chapter")
        if i is None:
            return entry.block(f"{os.path.basename(p)}: no top-level `chapter:` line")
        ls[i] = set_value(ls[i], to)
        entry.work.write(p, "\n".join(ls))
    entry.cards = [cid] + [v["id"] for v in model.variants_of(cid)]
    entry.touched = list(entry.cards)
    entry.reshuffle = [dict(section=s, before=model.section_cards(s), after=a) for s, a in
                       ([(src, after_src), (to, after_tgt)] if src != to else [(to, after_tgt)])]
    spec = model.spec(cid) or {}
    old_title = model.nodes[src]["title"]
    if _norm(((spec.get("text") or {}).get("eyebrow") or "").split("·")[0]) == _norm(old_title) and src != to:
        entry.warn(f"{cid}: its eyebrow names the old section ({old_title!r}); check it still fits")
    if src != to and not after_src:
        entry.warn(f"section {src} is left empty: set `status: to-make` in book.yaml or give it a card (the contents would show it bare)")
    entry.summary = f"move {cid} from {src} to {to}" + (f" before {anchor}" if e.get("before") else f" after {anchor}" if anchor else "")
    entry.card_note = f"moved from {src} to {to}" if src != to else f"moved inside {to}"
    entry.book_bump = move_kind(src, to)
    if entry.book_bump == "major":
        entry.notes.append(f"restructure: the card changes chapter ({chapter_of(src)} -> {chapter_of(to)}), the Book's version goes up by a major")


HANDLERS = {"edit-claim": do_edit_claim,
            "edit-title": lambda en, m: do_edit_text(en, m, "title"),
            "edit-caption": lambda en, m: do_edit_text(en, m, "caption"),
            "rename-term": do_rename_term,
            "move-card": do_move_card}


# ------------------------------------------------------------------ after each change: versions, logs, the law entries of BOOK.md
def _bump_card(entry, model, cid, versions):
    c = model.cards.get(cid)
    if not c:
        return None
    lines = entry.work.read(entry.env.yaml).split("\n")
    pat = re.compile(r"^(\s*- \{id: " + re.escape(cid) + r",.*?status:\s*)([^,}#]+?)(\s*[,}].*)$")
    for i, line in enumerate(lines):
        m = pat.match(line)
        if m:
            new = bump_status(m.group(2), "patch")
            lines[i] = m.group(1) + new + m.group(3)
            entry.work.write(entry.env.yaml, "\n".join(lines))
            versions.setdefault(cid, [m.group(2), new])[1] = new
            return new
    entry.block(f"{cid}: cannot find its status in book.yaml")
    return None


def _header(entry, path, text):
    lines = entry.work.read(path).split("\n")
    i = 0
    while i < len(lines) and lines[i].startswith("#"):
        i += 1
    lines.insert(i, f"# {text} (change {entry.cid})")
    entry.work.write(path, "\n".join(lines))


def _sync_law_entries(entry, model_before, ids):
    """`### III.01 · Title` and its `- Subtitle:` line in BOOK.md carry the card's title and caption (book_sync checks them)."""
    md = entry.env.paths.md
    if not os.path.exists(md):
        return
    text = entry.work.read(md)
    now = Model(entry.env, entry.work)
    for cid in ids:
        spec = now.spec(cid) or {}
        head = re.search(r"^### " + re.escape(cid) + r" · .*$", text, re.M)
        if not head or not spec:
            continue
        text = text[: head.start()] + f"### {cid} · {spec.get('title', '')}" + text[head.end():]
        nxt = re.search(r"^### ", text[head.start() + 1:], re.M)
        end = head.start() + 1 + nxt.start() if nxt else len(text)
        block = text[head.start():end]
        block = re.sub(r"^- Subtitle: .*$", lambda _: f"- Subtitle: {spec.get('caption', '')}", block, count=1, flags=re.M)
        text = text[: head.start()] + block + text[end:]
    entry.work.write(md, text)


def _log_book(entry, versions):
    md = entry.env.paths.md
    if not os.path.exists(md):
        return
    lines = entry.work.read(md).split("\n")
    try:
        lines[0] = bump_header(lines[0], entry.book_bump, entry.date)
    except ValueError as e:
        return entry.block(str(e))
    version = re.search(r" · (v\d+\.\d+(?:\.\d+)?)", lines[0]).group(1)
    versions.setdefault("book", [re.search(r" · (v\d+\.\d+(?:\.\d+)?)", entry.work.read(md).split("\n")[0]).group(1), version])[1] = version
    for i, line in enumerate(lines):
        if line.strip() == "## Changelog":
            lines.insert(i + 1, f"- {version} ({entry.date}): {entry.summary} (change {entry.cid}, asked by {entry.doc['who']}).")
            break
    else:
        entry.warn("BOOK.md has no `## Changelog`: the line was not logged there")
    entry.work.write(md, "\n".join(lines))


# ------------------------------------------------------------------ the plan
def _mirror(env, work, dest):
    """A temp copy of the Book's files in which the working copy's edits are real files and everything else is a symlink."""
    book = env.paths.book
    for d, dirs, files in os.walk(book):
        dirs[:] = [x for x in dirs if x != "changes"]
        out = os.path.join(dest, "book", os.path.relpath(d, book))
        os.makedirs(out, exist_ok=True)
        for f in files:
            src, dst = os.path.join(d, f), os.path.join(out, f)
            if src in work.files:
                continue
            os.symlink(src, dst)
    for p, text in work.files.items():
        if p.startswith(book + os.sep):
            q = os.path.join(dest, "book", os.path.relpath(p, book))
            os.makedirs(os.path.dirname(q), exist_ok=True)
            with open(q, "w", encoding="utf-8", newline="") as f:
                f.write(text)
    md = os.path.join(dest, "BOOK.md")
    if os.path.exists(env.paths.md):
        with open(md, "w", encoding="utf-8", newline="") as f:
            f.write(work.files.get(env.paths.md, work.read(env.paths.md)))
    from kit import book_build
    return book_build.Paths(book=os.path.join(dest, "book"), public=os.path.join(dest, "public"),
                            ts=os.path.join(dest, "infographicBook.ts"), md=md)


def validate(env, work):
    """The Book's own rules (manifest, idea layer, module rules) on the working copy -> [problem]."""
    from kit import book_build
    with tempfile.TemporaryDirectory() as tmp:
        paths = _mirror(env, work, tmp)
        _, chapters, errors = book_build.load(paths)
        bad = [f"manifest: {e}" for e in errors]
        if not errors:
            bad += [f"ideas: {e}" for e in book_build.idea_problems(chapters, paths)]
            bad += [f"modules: {e}" for e in book_build.module_problems(chapters, paths)]
        return bad


def _orig_spec(work, path):
    text = work.orig.get(path)
    return yaml.safe_load(text) if text else None


def _wording_signature(spec):
    spec = spec or {}
    return json.dumps([spec.get("title"), spec.get("caption"), spec.get("text")], sort_keys=True, default=str)


def surfaces(env, ids):
    """Where cards are used outside the Book: course data that names the image, and the copies the courses serve."""
    out = []
    for cid in ids:
        pat = re.compile(r"/" + re.escape(cid) + r"(?:\.[a-z]{2})?\.png")
        for p in sorted(glob.glob(os.path.join(env.courses_src, "*.ts"))):
            with open(p, encoding="utf-8") as f:
                for n, line in enumerate(f, 1):
                    if pat.search(line):
                        out.append(dict(card=cid, where=f"{os.path.relpath(p, env.root)}:{n}", what="the course names this card's image; the text around it may quote the card"))
        for p in sorted(glob.glob(os.path.join(env.courses_public, "**", cid + ".png"), recursive=True) +
                        glob.glob(os.path.join(env.courses_public, "**", cid + ".[a-z][a-z].png"), recursive=True)):
            out.append(dict(card=cid, where=os.path.relpath(p, env.root), what="the copy the course serves: copy the re-rendered PNG over it (a manual step, as in #587)"))
    return out


def plan(path, env=None):
    return _plan(path, env or Env())[0]


def _plan(path, env):
    doc, problems = load_change(path)
    result = dict(id=change_id(path), who=(doc or {}).get("who") if isinstance(doc, dict) else None, date=date_of(path, doc),
                  changes=[], rerender=[], rerender_variants=[], reshuffle=[], stale_variants=[], surfaces=[], files=[],
                  versions=dict(book=[], cards={}), warnings=[], blockers=list(problems))
    if problems:
        return result, None
    work = Work()
    pre = validate(env, work)
    versions, wording, wording_variants, touched = {}, [], [], []
    for n, e in enumerate(doc["changes"], 1):
        entry = Entry(env, work, doc, path, n, e)
        model = Model(env, work)
        HANDLERS[e["kind"]](entry, model)
        if entry.blockers:
            result["blockers"] += entry.blockers
            result["warnings"] += entry.warnings
            break
        for cid in entry.wording:
            if cid in model.cards:
                new = _bump_card(entry, model, cid, versions)
                if new is None:
                    break
                _header(entry, model.path(cid), f"v{new.split(' v', 1)[1]} ({entry.date}): {entry.card_note}")
                wording.append(cid)
            else:
                _header(entry, model.path(cid), f"{entry.date}: {entry.card_note}")
                wording_variants.append(cid)
        for cid in entry.touched:
            if cid not in entry.wording:
                _header(entry, model.path(cid), f"{entry.date}: {entry.card_note}")
        if entry.wording:
            _sync_law_entries(entry, model, [c for c in entry.wording if c in model.cards])
        _log_book(entry, versions)
        result["blockers"] += entry.blockers
        result["warnings"] += entry.warnings
        result["changes"].append(dict(kind=e["kind"], summary=entry.summary, detail=entry.detail, ideas=entry.ideas, cards=entry.cards, notes=entry.notes,
                                      book_bump=entry.book_bump))
        result["reshuffle"] += entry.reshuffle
        touched += entry.touched
        if entry.blockers:
            break
    if result["blockers"]:
        return result, None
    final = Model(env, work)
    result["rerender"] = [cid for cid in final.order if not final.cards[cid]["placeholder"] and _fingerprint_moved(work, final.path(cid))]
    result["rerender_variants"] = [v for v in sorted(set(wording_variants))
                                   if _wording_signature(_orig_spec(work, final.path(v))) != _wording_signature(final.spec(v))]
    changed_variants = set(wording_variants)
    for cid in sorted(set(wording)):
        for v in final.variants_of(cid):
            if v["id"] not in changed_variants:
                result["stale_variants"].append(dict(variant=v["id"], base=cid, lang=v["lang"],
                                                     step=f"translate the new wording of {cid} into {v['lang']}, then render it; this change does not touch {v['id']}"))
    result["reshuffle"] = _merge_reshuffle(result["reshuffle"])
    result["surfaces"] = surfaces(env, sorted(set(wording) | {final.variants[v]["base"] for v in changed_variants if v in final.variants}))
    result["versions"] = dict(book=versions.get("book", []),
                              cards={k: v for k, v in versions.items() if k != "book"})
    result["files"] = [env.rel(p) for p in work.changed()]
    post = validate(env, work)
    new = [p for p in post if p not in pre]
    if new:
        result["blockers"] += [f"the Book would not pass its own checks: {p}" for p in new]
    result["warnings"] = list(dict.fromkeys(result["warnings"]))
    return result, work


def _fingerprint_moved(work, path):
    """The render fingerprint of a spec is its text without `ideas:` / `modules:` (book_build.fingerprint_card)."""
    if path not in work.files:
        return False
    return ideas.strip_ideas(work.orig[path]) != ideas.strip_ideas(work.files[path])


def _merge_reshuffle(items):
    """One row per section: its order before the first change and after the last."""
    out = {}
    for r in items:
        if r["section"] in out:
            out[r["section"]]["after"] = r["after"]
        else:
            out[r["section"]] = dict(r)
    return [r for r in out.values() if r["before"] != r["after"]]


def render_plan(p):
    L = [f"change {p['id']}" + (f" · asked by {p['who']}" if p.get("who") else "") + f" · {p['date']}"]
    for i, c in enumerate(p["changes"], 1):
        L.append(f"  {i}. {c['kind']}: {c['summary']}")
        L += [f"       {x}" for x in c["detail"]]
        L += [f"       idea: {x}" for x in c["ideas"]]
        L += [f"       note: {x}" for x in c["notes"]]
    if p["blockers"]:
        L.append("BLOCKED:")
        L += [f"  - {b}" for b in p["blockers"]]
    if p["warnings"]:
        L.append("warnings:")
        L += [f"  - {w}" for w in p["warnings"]]
    if p["blockers"]:
        L.append("nothing was written.")
        return "\n".join(L)
    L.append(f"cards to re-render ({len(p['rerender'])}): {', '.join(p['rerender']) or 'none'}")
    if p["rerender_variants"]:
        L.append(f"language variants to render ({len(p['rerender_variants'])}): {', '.join(p['rerender_variants'])}")
    if p["reshuffle"]:
        L.append("sections whose order changes:")
        L += [f"  {r['section']}: {', '.join(r['before']) or '-'}  ->  {', '.join(r['after']) or '-'}" for r in p["reshuffle"]]
    else:
        L.append("sections whose order changes: none")
    if p["stale_variants"]:
        L.append(f"language variants now STALE ({len(p['stale_variants'])}), translation is a step, never silent:")
        L += [f"  {v['variant']}: {v['step']}" for v in p["stale_variants"]]
    else:
        L.append("language variants stale: none")
    if p["surfaces"]:
        L.append("other surfaces that use the affected cards:")
        L += [f"  {s['card']}: {s['where']}  ({s['what']})" for s in p["surfaces"]]
    else:
        L.append("other surfaces that use the affected cards: none")
    v = p["versions"]
    L.append("versions: " + (f"Book {v['book'][0]} -> {v['book'][1]}" if v["book"] else "Book unchanged")
             + "".join(f"; {k} {a} -> {b}" for k, (a, b) in v["cards"].items()))
    L.append("files edited: " + ", ".join(p["files"]))
    L.append("(--plan: nothing was written)")
    return "\n".join(L)


# ------------------------------------------------------------------ apply
class Snapshot:
    """The bytes of every file --apply may touch, so a failure puts the Book back exactly."""

    def __init__(self, paths):
        self.saved = {}
        for p in paths:
            self.saved[p] = None
            if os.path.exists(p):
                with open(p, "rb") as f:
                    self.saved[p] = f.read()

    def restore(self):
        for p, data in self.saved.items():
            if data is None:
                if os.path.exists(p):
                    os.remove(p)
            else:
                os.makedirs(os.path.dirname(p), exist_ok=True)
                with open(p, "wb") as f:
                    f.write(data)


def _write_text(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(text)


def apply(path, env=None, say=print):
    """Apply one change file. -> 0 done, 1 refused or rolled back (the Book is as it was)."""
    from kit import book_build, spec as specmod
    env = env or Env()
    path = os.path.abspath(path)
    if os.path.dirname(path) != os.path.abspath(env.changes) or not NAME.match(os.path.basename(path)):
        say(f"REFUSED  a change is applied from book/changes/YYYY-MM-DD-<slug>.yaml, not from {path}")
        return 1
    doc, _ = load_change(path)
    if isinstance(doc, dict) and "result" in doc:
        say(f"REFUSED  {os.path.basename(path)} is already applied (it has a `result:`); a new change is a new file")
        return 1
    p, work = _plan(path, env)
    if p["blockers"]:
        say(render_plan(p))
        return 1
    paths = env.paths
    final = Model(env, work)
    watch = list(work.files) + [paths.ts, paths.md, os.path.join(paths.book, "sheet.png"), os.path.join(paths.book, "book.lock.json")]
    for cid in p["rerender"]:
        img = final.cards[cid]["entry"]
        watch += [os.path.join(paths.book, os.path.dirname(str(img["spec"])), cid + ".png"), os.path.join(paths.public, os.path.dirname(str(img["spec"])), cid + ".png")]
    for v in p["rerender_variants"]:
        watch.append(final.path(v)[: -len(".card.yaml")] + ".png")
    snap = Snapshot(dict.fromkeys(watch))

    def fail(why):
        snap.restore()
        say(f"FAILED   {why}")
        say("restored every file the change touched; the Book is as it was. Fix the request and --plan again.")
        return 1

    for f, text in work.files.items():
        _write_text(f, text)
    out = []
    if book_build.build(paths, say=out.append) != 0:
        say("\n".join(out))
        return fail("book_build.py did not pass")
    renders = {}
    for line in out:
        m = re.match(r"^(same|CHANGED|NEW)\s+(\S+)", line)
        if m:
            renders[os.path.basename(m.group(2))[:-4]] = {"same": "same pixels", "CHANGED": "pixels changed", "NEW": "new"}[m.group(1)]
    say("\n".join(out))
    with tempfile_dir() as tmp:
        for v in p["rerender_variants"]:
            s = specmod.load(final.path(v))
            fails = book_build.render_card(dict(id=v, spec=s), paths, os.path.join(tmp, "v.png"))
            if fails:
                say("\n".join(fails))
                return fail(f"language variant {v} does not pass lint")
            with open(os.path.join(tmp, "v.png"), "rb") as src, open(s.png, "wb") as dst:
                dst.write(src.read())
            renders[v] = "rendered"
            say(f"variant  {v} rendered")
    checks = []
    if book_build.check(paths, skip_lint=True, say=checks.append) != 0:
        say("\n".join(checks))
        return fail("book_build.py --check is not green after the change")
    result = dict(applied=p["date"], book_version=p["versions"]["book"][1] if p["versions"]["book"] else "",
                  rerendered=p["rerender"], renders=renders, variants_rendered=p["rerender_variants"],
                  stale_variants=[v["variant"] for v in p["stale_variants"]],
                  surfaces_to_refresh=[s["where"] for s in p["surfaces"]], files=p["files"])
    plan_doc = {k: p[k] for k in ("changes", "rerender", "rerender_variants", "reshuffle", "stale_variants", "surfaces", "versions", "warnings")}
    with open(path, encoding="utf-8", newline="") as f:
        text = f.read()
    _write_text(path, text.rstrip("\n") + "\n\n" + BANNER + "\n" + yaml.safe_dump(dict(plan=plan_doc, result=result), sort_keys=False, allow_unicode=True, width=120))
    say(render_plan(p).replace("(--plan: nothing was written)", "(applied)"))
    for v in p["stale_variants"]:
        say(f"STALE    {v['variant']}: {v['step']}")
    for s in p["surfaces"]:
        say(f"REFRESH  {s['where']}  ({s['what']})")
    say(f"book_change: applied {os.path.basename(path)}; Book now {result['book_version'] or 'unchanged'}")
    return 0


def tempfile_dir():
    return tempfile.TemporaryDirectory()


# ------------------------------------------------------------------ history
def history(book_dir):
    """-> [(file name, parsed doc)] of book/changes/*.yaml in name (= date) order; the replayable history of the Book."""
    out = []
    for p in sorted(glob.glob(os.path.join(book_dir, "changes", "*.yaml"))):
        try:
            with open(p, encoding="utf-8") as f:
                out.append((os.path.basename(p), yaml.safe_load(f)))
        except (OSError, yaml.YAMLError):
            out.append((os.path.basename(p), None))
    return out


def history_problems(book_dir):
    bad = []
    for name, doc in history(book_dir):
        if not NAME.match(name):
            bad.append(f"{name}: name must be YYYY-MM-DD-<slug>.yaml")
        if doc is None:
            bad.append(f"{name}: not readable YAML")
            continue
        bad += [f"{name}: {p}" for p in schema_problems(doc)]
        if isinstance(doc, dict) and "result" in doc:
            r = doc["result"]
            if not isinstance(r, dict):
                bad.append(f"{name}: result must be a mapping")
            else:
                bad += [f"{name}: result needs {k}" for k in ("applied", "book_version") if not r.get(k)]
            if "plan" not in doc:
                bad.append(f"{name}: result without the plan that was approved")
    return bad


# ------------------------------------------------------------------ CLI
def main(argv=None):
    import argparse
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("change", nargs="?", help="book/changes/YYYY-MM-DD-<slug>.yaml")
    ap.add_argument("--plan", action="store_true", help="the impact set, writes nothing")
    ap.add_argument("--apply", action="store_true", help="edit, re-render the changed cards, bump versions, log")
    ap.add_argument("--json", action="store_true", help="with --plan: the plan as JSON")
    ap.add_argument("--history", action="store_true"); ap.add_argument("--check", action="store_true")
    a = ap.parse_args(argv)
    env = Env()
    if a.check:
        bad = history_problems(env.paths.book)
        for b in bad:
            print(f"FAIL {b}")
        print(f"book_change --check: {len(history(env.paths.book))} change file(s), " + (f"{len(bad)} problem(s)" if bad else "lint PASS"))
        return 1 if bad else 0
    if a.history:
        for name, doc in history(env.paths.book):
            r = (doc or {}).get("result") if isinstance(doc, dict) else None
            first = ((doc or {}).get("changes") or [{}])[0] if isinstance(doc, dict) else {}
            print(f"{name:<44} {'applied ' + str(r.get('book_version')) if isinstance(r, dict) else 'pending':<16} {(doc or {}).get('who', '?')}: {first.get('kind', '?')}")
        return 0
    if not a.change or a.plan == a.apply:
        ap.error("give one change file and exactly one of --plan or --apply (nothing is written without --apply)")
    if a.apply:
        return apply(a.change, env)
    p = plan(a.change, env)
    print(json.dumps(p, indent=1, ensure_ascii=False) if a.json else render_plan(p))
    return 1 if p["blockers"] else 0


if __name__ == "__main__":
    sys.exit(main())
