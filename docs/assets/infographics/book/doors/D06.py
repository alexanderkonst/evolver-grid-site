"""D06 · Close the faucet only to kindergarten and peers. Photo figure: spring channels. All text comes from D06.card.yaml."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xfig  # noqa: E402

MARKS = [((512, 400), 'ready', None, (0, -250), 'center'), ((154, 700), 'kid', None, (0, 110), 'center'), ((900, 820), 'peer', None, (0, 70), 'center')]


def build(spec):
    return xfig.build(spec, MARKS)
