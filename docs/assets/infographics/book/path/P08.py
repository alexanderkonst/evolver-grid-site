"""P08 · Tend today's business while you build the next. Photo figure: one strawberry plant with a ripe berry and a new flower. All text comes from P08.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pfig  # noqa: E402

MARKS = [((274, 524), 'today', 'todays', (-10, 230), 'center'), ((752, 504), 'next', 'nexts', (40, -220), 'center')]


def build(spec):
    return pfig.build(spec, MARKS)
