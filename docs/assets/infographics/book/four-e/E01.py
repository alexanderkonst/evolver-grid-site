"""E01 · Each turn of the four E takes you deeper. Photo figure (E01-dogwood.jpg). All text comes from the card spec."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import efig  # noqa: E402

POINTS = [((512, 55), 's1', 'up'), ((955, 500), 's2', 'up'), ((512, 965), 's3', 'down'), ((70, 500), 's4', 'up')]   # (photo px, text key, label side)


def build(spec):
    return efig.build(spec, POINTS)
