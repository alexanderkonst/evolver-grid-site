"""I02 · Flow and structure are being and doing; balance both. Photo figure: water crystal. All text comes from I02.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "path"))
import pfig  # noqa: E402

MARKS = [((150, 420), 'flow', 'flows', (0, -130), 'center'), ((690, 250), 'struct', 'structs', (150, -40), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
