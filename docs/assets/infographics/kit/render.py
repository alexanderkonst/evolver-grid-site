"""Render a card spec: import its script beside it, call build(spec), save the PNG beside it.

Usage: python3 kit/render.py <card>.card.yaml [...]      (writes <card>.png)
A card script is a module with `build(spec) -> KitCard`; all on-card text comes from `spec.text`.
"""
import importlib.util
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from kit import spec as specmod  # noqa: E402


def _forget_card_helpers():
    """Card folders (path, integration, excalibur, results) each ship their own `pfig.py` with a different `build()`.
    One process renders many cards, and Python keeps the first `pfig` it imported, so a later card would get the wrong one.
    Drop every helper module imported from a card folder so the next card imports its own."""
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    kit = os.path.join(root, "kit") + os.sep
    for name, mod in list(sys.modules.items()):
        path = getattr(mod, "__file__", None)
        if path and os.path.abspath(path).startswith(root + os.sep) and not os.path.abspath(path).startswith(kit):
            del sys.modules[name]


def build(spec):
    _forget_card_helpers()
    name = "cardscript_" + os.path.basename(spec.stem).replace("-", "_").replace(".", "_")
    m = importlib.util.spec_from_file_location(name, spec.script)
    mod = importlib.util.module_from_spec(m)
    m.loader.exec_module(mod)
    return mod.build(spec)


def render(spec, png=None):
    """Draw the card and save it. Returns the card (with its `.log`) and the PNG path."""
    card = build(spec)
    png = png or spec.png
    card.save(png)
    return card, png


if __name__ == "__main__":
    for p in sys.argv[1:]:
        print(render(specmod.load(p))[1])
