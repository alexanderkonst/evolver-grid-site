"""collective-01 · NEW card: a collective of unique businesses grows on collaborations. Photo figure (excalibur/xfig look)."""
import os as _os
_BOOK = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
import sys
REPO = _BOOK
sys.path.insert(0, REPO + "/excalibur"); sys.path.insert(0, REPO + "/adp")
import xfig  # noqa: E402
# keep excalibur/ off sys.path afterwards: its pfig.py would shadow path/pfig.py for later cards in the same build
sys.path[:] = [x for x in sys.path if _os.path.basename(x.rstrip("/")) != "excalibur"]

MARKS = [((210, 490), 'prod', 'prods', (-20, -230), 'center'), ((810, 490), 'comm', 'comms', (20, -230), 'center'),
         ((512, 760), 'share', 'shares', (230, 60), 'left')]


def build(spec):
    return xfig.build(spec, MARKS)
