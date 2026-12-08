#!/usr/bin/env python3
"""Resolve every relative markdown link that touches docs/etalons or docs/templates.
Exit 0 when all resolve, 1 otherwise. Run: python3 scripts/check_etalon_links.py"""
import re, subprocess, sys
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
LINK = re.compile(r'\]\(([^)\s]+)(?:\s+"[^"]*")?\)')
files = subprocess.run(["git", "ls-files", "*.md"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split("\n")
checked = broken = 0
for rel in filter(None, files):
    p = ROOT / rel
    if not p.is_file():
        continue
    for ln, line in enumerate(p.read_text(encoding="utf-8", errors="ignore").splitlines(), 1):
        for m in LINK.finditer(line):
            t = m.group(1)
            if re.match(r"^[a-z]+:|^#|^/", t):
                continue
            path = unquote(t.split("#")[0])
            if not path:
                continue
            tgt = (p.parent / path).resolve()
            try:
                tr = tgt.relative_to(ROOT).as_posix()
            except ValueError:
                tr = ""
            touches = rel.startswith(("docs/etalons/", "docs/templates/")) or tr.startswith(("docs/etalons", "docs/templates")) or "etalons" in path or "/templates" in "/" + path
            if not touches:
                continue
            checked += 1
            if not tgt.exists():
                broken += 1
                print(f"BROKEN {rel}:{ln} -> {t}")
print(f"checked {checked} relative links touching docs/etalons or docs/templates; broken: {broken}")
sys.exit(1 if broken else 0)
