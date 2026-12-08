"""I06 · Understanding you lived, seen again as a picture, lands in the body. Photo figure: drop into water. All text comes from I06.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "path"))
import pfig  # noqa: E402

MARKS = [((510, 300), 'seen', None, (170, -40), 'left'), ((520, 850), 'body', 'bodys', (170, 0), 'left')]


def build(spec):
    return pfig.build(spec, MARKS)
