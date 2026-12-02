#!/usr/bin/env python3
"""Resolve every relative markdown link that touches docs/etalons/ (or the old
docs/templates/ stub) and exit 1 if any target is missing.

Checked: links written in any tracked .md file whose target lies in
docs/etalons/ or docs/templates/, plus every relative link written inside
docs/etalons/ itself. Usage: python3 scripts/check_etalon_links.py
"""
import os, re, subprocess, sys

ROOT = subprocess.check_output(["git", "rev-parse", "--show-toplevel"], text=True).strip()
LINK = re.compile(r"\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
touch = ("docs/etalons/", "docs/templates/")

files = subprocess.check_output(["git", "ls-files", "*.md"], cwd=ROOT, text=True).split("\n")
checked = bad = 0
for f in filter(None, files):
    path = os.path.join(ROOT, f)
    if not os.path.isfile(path):
        continue
    inside = f.startswith("docs/etalons/")
    for n, line in enumerate(open(path, encoding="utf-8", errors="replace"), 1):
        for m in LINK.finditer(line):
            href = m.group(1).split("#")[0]
            if not href or re.match(r"^[a-z][a-z0-9+.-]*:", href, re.I) or href.startswith(("/", "<")):
                continue
            rel = os.path.normpath(os.path.join(os.path.dirname(f), href)).replace(os.sep, "/")
            if not (inside or (rel + "/").startswith(touch) or rel.startswith(touch)):
                continue
            checked += 1
            if not os.path.exists(os.path.join(ROOT, rel)):
                bad += 1
                print(f"BROKEN {f}:{n} -> {href} (resolves to {rel})")
print(f"checked {checked} relative links touching docs/etalons or docs/templates; broken: {bad}")
sys.exit(1 if bad else 0)
