"""B01 in another language: the same card, layout and photo as B01.py; every string comes from this card's spec (`lang` field)."""
import importlib.util
import os
import sys

_here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, _here)
_m = importlib.util.spec_from_file_location("adp_B01", os.path.join(_here, "B01.py"))
_B01 = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_B01)


def build(spec):
    return _B01.build(spec)
