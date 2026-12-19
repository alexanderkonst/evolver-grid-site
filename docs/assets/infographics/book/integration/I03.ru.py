"""I03 in Russian: the same card, layout and photo as I03.py; every string comes from I03.ru.card.yaml (`lang: ru`)."""
import importlib.util
import os
import sys

_here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, _here)
_m = importlib.util.spec_from_file_location("integration_I03", os.path.join(_here, "I03.py"))
_base = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_base)


def build(spec):
    return _base.build(spec)
