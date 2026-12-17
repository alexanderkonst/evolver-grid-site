"""E05 · Excalibur: you step onto your own original path. Photo figure (E05-footprints.jpg). All text comes from the card spec."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import efig  # noqa: E402

POINTS = [((260, 880), 'quo', 'down', 120), ((780, 360), 'path', 'up', 150)]   # (photo px, text key, label side)


def build(spec):
    return efig.build(spec, POINTS)
