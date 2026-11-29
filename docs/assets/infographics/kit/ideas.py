"""The idea layer of the Book: claims in book/book.yaml, the idea-flow block of BOOK.md, and the lint for both.

Model (issue #580, W1; BOOK.md stays the single source of the Book's taxonomy, book.yaml is its manifest):
  Book      `claim:` at the top of book.yaml
  Chapter   `claim:` (the shift, one complete thought), `claim_status: draft | signed`, optional `relates:`
  Section   the same, inside a chapter's `sections:`
  Card      its section's claim IS its idea. A spec carries `ideas: ["<claim>", ...]` (main idea first) only when
            the card says something its section does not. Nothing else about a card changes.
  relates   [{to: "<chapter or section number>", kind: supports | contrasts | precedes | example-of}]
A node is addressed by its number ("3.2"); the number is already unique and stable in book.yaml.
`claim_status: draft` = not yet signed by Sasha. Only `signed` claims are his.

Pure functions, no I/O except `unpublished()` (reads the specs of folders that are not in book.yaml yet).
`strip_ideas()` lets a spec's `ideas:` lines (and the `modules:` version pins of kit/modules.py, issue #580 W0) stay out of
the lock fingerprint (they draw nothing), so adding or rewording an idea or a pin never marks a PNG stale.
"""
import glob
import os
import re

import yaml

KINDS = ("supports", "contrasts", "precedes", "example-of")
CLAIM_STATUSES = ("draft", "signed")
_IDEAS_KEY = re.compile(r"^(ideas|modules):")  # declarations that draw nothing (modules: kit/modules.py pins)


def norm(claim):
    """Claims compare equal when they differ only in case, spacing or closing punctuation."""
    return re.sub(r"\s+", " ", str(claim).strip().rstrip(".!?:;").strip()).casefold()


def strip_ideas(text):
    """Spec text without its top-level `ideas:` and `modules:` keys (and what is indented under them). Identical text if there are none."""
    lines, out, skipping, hit = text.split("\n"), [], False, False
    for line in lines:
        if _IDEAS_KEY.match(line):
            skipping = hit = True
            continue
        if skipping and (line[:1] in (" ", "\t") or line.startswith("- ")):
            continue
        skipping = False
        out.append(line)
    return "\n".join(out) if hit else text


def spec_bytes(path):
    """What the lock hashes of a spec file."""
    with open(path, encoding="utf-8", newline="") as f:
        return strip_ideas(f.read()).encode("utf-8")


# ------------------------------------------------------------------ reading
def book_claim(book_dir):
    """-> (claim, claim_status) from the top of book.yaml (None where absent)."""
    with open(os.path.join(book_dir, "book.yaml"), encoding="utf-8") as f:
        data = yaml.safe_load(f) or {}
    return data.get("claim"), data.get("claim_status")


def unpublished(book_dir, folders, listed=()):
    """Specs in book/<folder>/ that are not in book.yaml yet but declare `ideas:` -> [{id, chapter, ideas}].
    `listed` = ids already in book.yaml: those are read from the tree, not here (a card is never counted twice)."""
    out = []
    for folder in folders:
        for path in sorted(glob.glob(os.path.join(book_dir, folder.rstrip("/"), "*.card.yaml"))):
            with open(path, encoding="utf-8") as f:
                data = yaml.safe_load(f) or {}
            if data.get("ideas") and str(data.get("id", "")) not in listed:
                out.append(dict(id=str(data.get("id", os.path.basename(path))), chapter=str(data.get("chapter", "")),
                                ideas=data["ideas"]))
    return out


# ------------------------------------------------------------------ lint
def _claim_problems(where, claim, status):
    bad = []
    if not isinstance(claim, str) or not claim.strip():
        bad.append(f"{where}: claim is required (the shift, one complete thought)")
    elif "\n" in claim.strip():
        bad.append(f"{where}: claim must be one line")
    if status not in CLAIM_STATUSES:
        bad.append(f"{where}: claim_status {status!r} must be one of {', '.join(CLAIM_STATUSES)}")
    return bad


def _card_ideas(where, ideas):
    if not isinstance(ideas, list) or not all(isinstance(i, str) and i.strip() for i in ideas):
        return [f"{where}: ideas must be a list of claims (strings), main idea first"], []
    return [], ideas


def lint(book, chapters, extra=()):
    """The idea-layer rules. book = (claim, status); chapters as book_build.load() returns them; extra = unpublished().
    -> list of problem strings (empty = PASS). Rules:
      1 every Book/chapter/section has a claim and a claim_status (so every listed card has an idea: its section's)
      2 a card's `ideas:` is a list of strings and says something its section's claim does not
      3 a card sits inside the tree: an unpublished card's chapter exists in book.yaml
      4 no orphans: every `relates.to` is a node of the tree, not itself; kind is known
      5 no duplicate claims anywhere in the tree (Book, chapters, sections, card ideas)"""
    bad, seen, numbers = [], {}, {ch["number"] for ch in chapters}

    def see(who, claim):
        if isinstance(claim, str) and claim.strip():
            seen.setdefault(norm(claim), []).append(who)

    bad += _claim_problems("the Book", book[0], book[1])
    see("the Book", book[0])
    for ch in chapters:
        where = f"chapter {ch['number']}"
        probs = _claim_problems(where, ch.get("claim"), ch.get("claim_status"))
        if probs and any(not c["placeholder"] for c in ch["cards"]):
            probs[0] += f" ({sum(not c['placeholder'] for c in ch['cards'])} cards in it take it as their idea)"
        bad += probs
        see(where, ch.get("claim"))
        rel = ch.get("relates") or []
        if not isinstance(rel, list):
            bad.append(f"{where}: relates must be a list of {{to, kind}}")
            rel = []
        for r in rel:
            to, kind = (r.get("to"), r.get("kind")) if isinstance(r, dict) else (None, None)
            if str(to) == ch["number"]:
                bad.append(f"{where}: relates to itself")
            elif str(to) not in numbers:
                bad.append(f"{where}: relates to {to!r}, which is not a chapter or section number in book.yaml")
            if kind not in KINDS:
                bad.append(f"{where}: relates kind {kind!r} must be one of {', '.join(KINDS)}")
        for c in ch["cards"]:
            if c["placeholder"] or not c.get("ideas"):
                continue
            problems, ideas = _card_ideas(f"card {c['id']}", c["ideas"])
            bad += problems
            for i in ideas:
                if norm(i) == norm(ch.get("claim") or ""):
                    bad.append(f"card {c['id']}: ideas repeats the claim of section {ch['number']}; drop it (the section is its idea)")
                else:
                    see(f"card {c['id']}", i)
    for u in extra:
        problems, ideas = _card_ideas(f"card {u['id']}", u["ideas"])
        bad += problems
        if u["chapter"] not in numbers:
            bad.append(f"card {u['id']}: chapter {u['chapter']!r} is not in book.yaml (no parent for its ideas)")
        for i in ideas:
            see(f"card {u['id']}", i)
    for who in seen.values():
        if len(who) > 1:
            bad.append(f"duplicate claim in {' and '.join(who)}: one claim, one node")
    return bad


# ------------------------------------------------------------------ the generated block
def gen_ideas(book, chapters, extra=()):
    """The idea flow for BOOK.md: the holon tree of claims (Book > chapter > section > card idea) and relations."""
    names = {ch["number"]: ch["title"] for ch in chapters}

    def line(depth, text):
        return "  " * depth + "- " + text

    def claim_text(claim, status):
        return f"{claim} *({status})*" if status != "signed" else str(claim)

    out = [line(0, f"**The Book**: {claim_text(book[0], book[1])}")]
    by_chapter = {}
    for u in extra:
        by_chapter.setdefault(u["chapter"], []).append(u)
    for ch in chapters:
        d = ch["depth"]
        out.append(line(d, f"**{ch['number']}** {ch['title']}: {claim_text(ch.get('claim'), ch.get('claim_status'))}"))
        for r in ch.get("relates") or []:
            out.append(line(d + 1, f"{r['kind']} → {r['to']} {names.get(str(r['to']), '?')}"))
        for c in ch["cards"]:
            if not c["placeholder"] and c.get("ideas"):
                for i in c["ideas"]:
                    out.append(line(d + 1, f"idea of card {c['id']}: {i}"))
        for u in by_chapter.get(ch["number"], []):
            for i in u["ideas"]:
                out.append(line(d + 1, f"idea of card {u['id']} (not in the book yet): {i}"))
    return "\n".join(out)
