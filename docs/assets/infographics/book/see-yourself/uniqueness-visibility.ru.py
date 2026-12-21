"""uniqueness-visibility in another language: the same card, layout and photo as uniqueness-visibility.py; every string comes from this card's spec (`lang` field)."""
import importlib.util
import os
import sys

_here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, _here)
_m = importlib.util.spec_from_file_location("see_yourself_uniqueness_visibility", os.path.join(_here, "uniqueness-visibility.py"))
_base = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_base)


def build(spec):
    return _base.build(spec)
