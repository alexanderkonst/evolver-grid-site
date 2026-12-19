"""E06 · Your shifts in mastery become etalons others run. Photo figure (E06-dandelion.jpg). All text comes from the card spec."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import efig  # noqa: E402

POINTS = [((330, 470), 'etalon', 'down', 190), ((760, 210), 'seeds', 'left'), ((860, 900), 'sprout', 'left')]   # (photo px, text key, label side)


def build(spec):
    return efig.build(spec, POINTS)
