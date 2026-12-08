"""P03 · A business needs a product, marketing and distribution, all three. Photo figure: three leg stool. All text comes from P03.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((300, 720), 'l1', None, (-110, 60), 'right'), ((512, 880), 'l2', None, (0, 70), 'center'), ((770, 720), 'l3', None, (60, 60), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
