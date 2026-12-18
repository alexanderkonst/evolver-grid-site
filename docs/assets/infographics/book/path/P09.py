"""P09 · Take the next step from the flow, not the head. Photo figure: stepping stones across a moonlit stream. All text comes from P09.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((400, 660), 'step', 'steps', (-250, 40), 'center'), ((760, 300), 'flow', 'flows', (-60, -230), 'center')]


def build(spec):
    return pfig.build(spec, MARKS)
