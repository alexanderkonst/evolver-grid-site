"""E02 · The etalon you see leads you into balance. Photo figure (E02-seedling.jpg). All text comes from the card spec."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import efig  # noqa: E402

POINTS = [((830, 175), 'etalon', 'left'), ((430, 530), 'you', 'right')]   # (photo px, text key, label side)


def build(spec):
    return efig.build(spec, POINTS)
