"""clients-real-estate in Russian: same card, layout and photo as clients-real-estate.py; strings from clients-real-estate.ru.card.yaml; Cyrillic sans via adp/localize.py."""
import os as _os
_BOOK = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))
import importlib.util, sys
sys.path.insert(0, _os.path.join(_BOOK, "adp"))
import localize as L  # noqa: E402
_m = importlib.util.spec_from_file_location("base_clients_real_estate", _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "clients-real-estate.py"))
_base = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_base)


def build(spec):
    restore = L.use("ru")
    try:
        c = _base.build(spec)
    except BaseException:
        restore(); raise
    save = c.save
    def _s(*a, **k):
        try:
            return save(*a, **k)
        finally:
            restore()
    c.save = _s
    return c
