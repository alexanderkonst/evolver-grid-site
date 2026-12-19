"""E04 · Your etalon of self is your essence. Photo figure (E04-nautilus.jpg). All text comes from the card spec."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import efig  # noqa: E402

POINTS = [((512, 520), 'essence', 'down', 360), ((700, 130), 'etalon', 'up')]   # (photo px, text key, label side)


def build(spec):
    return efig.build(spec, POINTS)
