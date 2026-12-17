"""E03 · Without your etalon, no way back to balance. Photo figure (E03-thread.jpg). All text comes from the card spec."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import efig  # noqa: E402

POINTS = [((900, 150), 'truer', 'left'), ((570, 500), 'you', 'right'), ((300, 740), 'thread', 'right')]   # (photo px, text key, label side)


def build(spec):
    return efig.build(spec, POINTS)
