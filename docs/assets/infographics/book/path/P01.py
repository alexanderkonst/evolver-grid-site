"""P01 · You live across a few stages, not on one step. Photo figure: spiral stair. All text comes from P01.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((540, 625), 'center', 'centers', (230, -60), 'left'), ((585, 770), 'back', 'backs', (220, 90), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
