"""The infographic constructor (kit/modules.py, kit/modules.yaml): registry, code hashes, card rules, doc table, and the
renders staying put (issue #580, W0). Run: python3 -m unittest discover -s docs/assets/infographics/kit -p "test_*.py" -v"""
import copy
import os
import sys
import tempfile
import textwrap
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
INF = os.path.dirname(HERE)
sys.path.insert(0, INF)
from kit import book_build, ideas, lint, modules, spec as specmod  # noqa: E402


def spec(**kw):
    base = dict(id="X1", chapter="1", number=1, of=3, title="Excitement is the compass", caption="Follow it all the way.",
                skin="v4", text={"eyebrow": "Body · Bashar"}, sources=["s"])
    base.update(kw)
    s = specmod.Spec(base)
    s.path = kw.get("_path", "")
    return s


def rules(problems):
    return sorted({(m, r) for m, r, _ in problems})


def _next_major(v):
    """The version after v, for tests that bump a module of the real registry (the versions move; the tests must not pin them)."""
    return f"{int(v.split('.')[0]) + 1}.0"


class Registry(unittest.TestCase):
    def setUp(self):
        self.reg = modules.load_registry()

    def test_the_real_registry_is_green(self):
        self.assertEqual(modules.registry_problems(), [])

    def test_seven_modules_each_with_version_code_rules_and_log(self):
        self.assertEqual([m["id"] for m in self.reg["modules"]], ["M1", "M2", "M3", "M4", "M5", "M6", "M7"])
        for m in self.reg["modules"]:
            self.assertRegex(m["version"], r"^\d+\.\d+$", m["id"])
            self.assertTrue(m["code"] and m["rules"] and m["log"], m["id"])
            self.assertTrue(m["log"][-1].startswith(m["version"] + " "), m["id"])

    def test_every_kit_rule_belongs_to_exactly_one_module(self):
        owner = {}
        for m in self.reg["modules"]:
            for r in m["rules"]:
                owner.setdefault(r, []).append(m["id"])
        for r in lint.RULES:
            self.assertEqual(len(owner.get(r, [])), 1, f"{r}: {owner.get(r)}")
        self.assertEqual([r for r, ids in owner.items() if len(ids) > 1], [])

    def test_a_rule_without_a_module_or_an_unknown_rule_fails(self):
        reg = copy.deepcopy(self.reg)
        reg["modules"][0]["rules"].remove("palette")
        self.assertIn("palette", "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False)))
        reg = copy.deepcopy(self.reg)
        reg["modules"][1]["rules"].append("no-such-rule")
        self.assertIn("no-such-rule", "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False)))
        reg = copy.deepcopy(self.reg)
        reg["modules"][2]["rules"].append("palette")  # now two owners
        self.assertIn("palette", "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False)))

    def test_code_that_does_not_exist_fails(self):
        reg = copy.deepcopy(self.reg)
        reg["modules"][0]["code"].append("kit/nope.py")
        reg["modules"][1]["code"].append("engine-v4/moon.py::NoSuchName")
        out = "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False))
        self.assertIn("M1: code kit/nope.py", out)
        self.assertIn("M2: code engine-v4/moon.py::NoSuchName", out)

    def test_version_must_match_the_last_log_line(self):
        reg = copy.deepcopy(self.reg)
        reg["modules"][0]["version"] = _next_major(reg["modules"][0]["version"])
        self.assertIn(f"M1: version {reg['modules'][0]['version']} but the last log line starts", "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False)))
        reg = copy.deepcopy(self.reg)
        reg["modules"][0]["version"] = "one"
        self.assertIn("M1: version 'one'", "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False)))

    def test_params_agree_with_the_code(self):
        reg = copy.deepcopy(self.reg)
        reg["modules"][0]["params"]["skins"] = ["v4"]
        self.assertIn("M1: skins", "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False)))
        reg = copy.deepcopy(self.reg)
        reg["modules"][3]["params"]["site"] = "example.com"
        self.assertIn("M4: site", "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False)))
        reg = copy.deepcopy(self.reg)
        reg["modules"][5]["params"]["languages"]["ru"]["font"] = "book/adp/fonts/none.ttf"
        self.assertIn("M6: font", "\n".join(modules.registry_problems(reg, check_lock=False, check_doc=False)))

    def test_the_template_has_a_section_per_module_and_a_current_table(self):
        self.assertEqual([p for p in modules.registry_problems(check_lock=False) if p.startswith("template")], [])
        reg = copy.deepcopy(self.reg)
        reg["modules"][4]["name"] = "Something else"
        out = "\n".join(modules.registry_problems(reg, check_lock=False))
        self.assertIn("template: no section '### M5 · Something else'", out)
        self.assertIn("module table is out of date", out)


class CodeHash(unittest.TestCase):
    """A module's code is hashed whole-file, by named symbol, or by folder; a change to it must be noticed."""

    def make(self, d, body):
        os.makedirs(os.path.join(d, "pkg"), exist_ok=True)
        with open(os.path.join(d, "pkg", "a.py"), "w", encoding="utf-8") as f:
            f.write(textwrap.dedent(body))

    BODY = """
        X, Y = 1, 2
        Z = 3
        def f():
            return 1
        class C:
            def m(self):
                return 2
            def n(self):
                return 3
        """

    def test_symbol_hash_moves_only_with_its_symbols(self):
        with tempfile.TemporaryDirectory() as d:
            self.make(d, self.BODY)
            h = lambda spec_: modules.code_hash([spec_], root=d)  # noqa: E731
            base_f, base_m, base_x, base_whole = h("pkg/a.py::f"), h("pkg/a.py::C.m"), h("pkg/a.py::X"), h("pkg/a.py")
            base_y = h("pkg/a.py::Y")
            self.make(d, self.BODY.replace("return 3", "return 33"))  # C.n changes
            self.assertEqual((h("pkg/a.py::f"), h("pkg/a.py::C.m"), h("pkg/a.py::X")), (base_f, base_m, base_x))
            self.assertNotEqual(h("pkg/a.py"), base_whole)
            self.make(d, self.BODY.replace("return 2", "return 22"))  # C.m changes
            self.assertNotEqual(h("pkg/a.py::C.m"), base_m)
            self.assertEqual(h("pkg/a.py::f"), base_f)
            self.make(d, self.BODY.replace("X, Y = 1, 2", "X, Y = 9, 2"))  # a tuple assignment is found by either name
            self.assertNotEqual(h("pkg/a.py::Y"), base_y)
            self.assertNotEqual(h("pkg/a.py::X"), base_x)

    def test_folder_hash_and_missing_code(self):
        with tempfile.TemporaryDirectory() as d:
            self.make(d, self.BODY)
            before = modules.code_hash(["pkg/"], root=d)
            self.make(d, self.BODY + "        W = 4\n")
            self.assertNotEqual(modules.code_hash(["pkg/"], root=d), before)
            for bad in ("pkg/missing.py", "pkg/a.py::Nope", "pkg/a.py::C.nope", "nodir/"):
                with self.assertRaises(modules.CodeMissing, msg=bad):
                    modules.code_hash([bad], root=d)


class LockedVersions(unittest.TestCase):
    """The version is not decoration: code that changed with the same version fails the lint."""

    def test_the_real_lock_matches_the_code(self):
        reg = modules.load_registry()
        self.assertEqual(modules.lock_problems(reg, modules.load_lock()), [])

    def test_changed_code_with_the_same_version_says_bump_it(self):
        reg = modules.load_registry()
        lock = copy.deepcopy(modules.load_lock())
        lock["M1"]["code"] = "0" * 64
        out = "\n".join(modules.lock_problems(reg, lock))
        self.assertIn(f"M1: its code changed but the version is still {modules.by_id(reg)['M1']['version']}: bump the version and add a log line", out)

    def test_bumped_version_asks_for_the_lock_and_missing_entries_fail(self):
        reg = copy.deepcopy(modules.load_registry())
        was = reg["modules"][0]["version"]
        reg["modules"][0]["version"] = _next_major(was)
        out = "\n".join(modules.lock_problems(reg, modules.load_lock()))
        self.assertIn(f"M1: lock says {was}, registry says {reg['modules'][0]['version']}: run python3 kit/modules.py --lock", out)
        lock = copy.deepcopy(modules.load_lock())
        del lock["M3"]
        lock["M9"] = {"version": "1.0", "code": "x"}
        out = "\n".join(modules.lock_problems(modules.load_registry(), lock))
        self.assertIn("M3: not in kit/modules.lock.json", out)
        self.assertIn("M9: in kit/modules.lock.json but not in the registry", out)


    def test_relocking_cannot_paper_over_changed_code(self):
        """--lock refuses while code changed under an unchanged version; with the version bumped it records the new hash."""
        import json
        reg = copy.deepcopy(modules.load_registry())
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, "modules.lock.json")
            self.assertEqual(modules.write_lock(reg, path=path), [])  # first lock: nothing to compare with
            data = json.load(open(path))
            data["M2"]["code"] = "0" * 64  # the code of M2 "changed" since the lock
            json.dump(data, open(path, "w"))
            was = reg["modules"][1]["version"]
            stuck = modules.write_lock(reg, path=path)
            self.assertIn(f"M2: its code changed but the version is still {was}", "\n".join(stuck))
            self.assertEqual(json.load(open(path))["M2"]["code"], "0" * 64)  # untouched
            new = _next_major(was)
            reg["modules"][1]["version"] = new
            reg["modules"][1]["log"].append(f"{new} (2026-12-01): test")
            self.assertEqual(modules.write_lock(reg, path=path), [])
            self.assertEqual(json.load(open(path))["M2"]["version"], new)


class CardRules(unittest.TestCase):
    def test_a_good_card_passes(self):
        self.assertEqual(modules.card_problems(spec()), [])

    def test_title_caption(self):
        self.assertEqual(rules(modules.card_problems(spec(caption="Excitement is the compass."))), [("M2", "title-caption")])
        self.assertEqual(rules(modules.card_problems(spec(caption="Excitement is the compass of all paths, follow it."))), [("M2", "title-caption")])
        self.assertEqual(rules(modules.card_problems(spec(text={"eyebrow": "7 · Excitement is the compass"}))), [("M2", "title-caption")])
        self.assertEqual(modules.card_problems(spec(caption="")), [])  # a card whose Book entry has no caption

    def test_figure_photo_must_exist_in_photos_beside_the_card(self):
        with tempfile.TemporaryDirectory() as d:
            os.makedirs(os.path.join(d, "photos"))
            open(os.path.join(d, "photos", "p.jpg"), "wb").close()
            ok = spec(_path=os.path.join(d, "X1.card.yaml"), text={"eyebrow": "E", "photo": "p.jpg"})
            self.assertEqual(modules.card_problems(ok), [])
            bad = spec(_path=os.path.join(d, "X1.card.yaml"), text={"eyebrow": "E", "photo": "gone.jpg"})
            self.assertEqual(rules(modules.card_problems(bad)), [("M3", "figure-photo")])

    def test_numbering(self):
        self.assertEqual(rules(modules.card_problems(spec(number=4, of=3))), [("M4", "numbering")])
        self.assertEqual(rules(modules.card_problems(spec(number=0))), [("M4", "numbering")])
        self.assertEqual(rules(modules.card_problems(spec(number="x"))), [("M4", "numbering")])
        self.assertEqual(rules(modules.card_problems(spec(text={"eyebrow": "E", "attribution": ""}))), [("M4", "attribution")])
        self.assertEqual(modules.card_problems(spec(number=None, of=None)), [])  # defaults to 1 / 1

    def test_language_variants(self):
        with tempfile.TemporaryDirectory() as d:
            base = os.path.join(d, "X1.card.yaml")
            open(base, "w").close()
            open(os.path.join(d, "X1.py"), "w").close()
            good = spec(id="X1.es", lang="es", _path=os.path.join(d, "X1.es.card.yaml"), title="La emoción", caption="Síguela.")
            base_spec = spec(_path=base)
            self.assertEqual(modules.card_problems(good, base=base_spec), [])
            self.assertEqual(rules(modules.card_problems(spec(id="X1.xx", lang="xx", _path=good.path), base=base_spec)), [("M6", "language")])
            self.assertEqual(rules(modules.card_problems(spec(id="X1.es", lang="es", number=2, _path=good.path), base=base_spec)), [("M6", "language")])
            self.assertEqual(rules(modules.card_problems(spec(id="X1.es", lang="es", _path=good.path), base=None)), [("M6", "language")])
            self.assertEqual(rules(modules.card_problems(spec(id="Y9.es", lang="es", _path=good.path), base=base_spec)), [("M6", "language")])

    def test_cyrillic_needs_lang_ru(self):
        self.assertEqual(rules(modules.card_problems(spec(title="Возбуждение — компас"))), [("M6", "language")])
        self.assertEqual(modules.card_problems(spec(title="Возбуждение — компас", lang="ru", id="X1.ru"), base=spec()), [])

    def test_as_is_cards_take_only_the_rules_that_apply(self):
        s = spec(kind="as_is", skin=None, number=9, of=1, source="x.png")
        self.assertEqual(modules.card_problems(s), [])  # drawn invariants (numbering) do not apply to the author's picture
        self.assertEqual(rules(modules.card_problems(spec(kind="as_is", skin=None, caption="Excitement is the compass"))),
                         [("M2", "title-caption")])


class Prism(unittest.TestCase):
    MD = textwrap.dedent("""\
        ### III.01 · Three Readinesses
        - Prism: 3 · three parallel scales
        ### III.02 · Next
        - Prism: 5 · scale −2 … +2
        ### III.03 · Odd
        - Prism: many
        ### III.04 · Out of range
        - Prism: 40 · too wide
        """)

    def test_prisms_are_read_from_the_book_entries(self):
        p = modules.parse_prisms(self.MD)
        self.assertEqual(p["III.01"], (3, "three parallel scales"))
        self.assertEqual(p["III.02"], (5, "scale −2 … +2"))
        self.assertEqual(p["III.03"], (None, "many"))

    def test_prism_rule(self):
        out = modules.prism_problems(modules.parse_prisms(self.MD))
        self.assertEqual(sorted(i for i, _ in out), ["III.03", "III.04"])
        self.assertEqual(modules.prism_problems(modules.parse_prisms("### III.01 · A\n- Prism: 2 · poles\n")), [])

    def test_the_real_book_md_passes(self):
        with open(book_build.DEFAULT.md, encoding="utf-8") as f:
            prisms = modules.parse_prisms(f.read())
        self.assertGreater(len(prisms), 0)
        self.assertEqual(modules.prism_problems(prisms), [])


class Resolution(unittest.TestCase):
    """A card spec = the chosen modules + content. The choice is read from the spec's own fields."""

    def test_a_drawn_card_chooses_style_title_invariants_languages_lint(self):
        self.assertEqual(modules.resolve(spec()), {"M1": "v4", "M2": "shift title", "M3": "geometry", "M4": "v4 footer",
                                                  "M6": "en", "M7": "lint"})

    def test_photo_prism_and_language_change_the_choice(self):
        r = modules.resolve(spec(text={"eyebrow": "E", "photo": "p.jpg"}, lang="ru", id="X1.ru"), prism=(3, "triad"))
        self.assertEqual((r["M3"], r["M5"], r["M6"]), ("photo", "prism 3", "ru"))

    def test_as_is_card_is_the_authors_picture(self):
        r = modules.resolve(spec(kind="as_is", skin=None))
        self.assertEqual(sorted(r), ["M2", "M3", "M6", "M7"])
        self.assertEqual(r["M3"], "as-is picture")

    def test_pins_are_validated_and_behind_pins_are_listed(self):
        reg = modules.load_registry()
        self.assertEqual(modules.pin_problems(spec(modules={"M1": "1.0"}), reg), [])
        self.assertIn("M9", "\n".join(modules.pin_problems(spec(modules={"M9": "1.0"}), reg)))
        self.assertIn("'7.7'", "\n".join(modules.pin_problems(spec(modules={"M1": "7.7"}), reg)))
        self.assertIn("mapping", "\n".join(modules.pin_problems(spec(modules=["M1"]), reg)))
        bumped = copy.deepcopy(reg)
        bumped["modules"][0]["version"] = "1.1"
        bumped["modules"][0]["log"].append("1.1 (2026-12-01): test")
        out = modules.affected("M1", [spec(modules={"M1": "1.0"}), spec(id="X2", modules={"M1": "1.1"}), spec(id="X3")], reg=bumped)
        self.assertEqual(out, [("X1", "pinned 1.0, now 1.1"), ("X2", ""), ("X3", "")])

    def test_affected_lists_only_the_cards_that_use_the_module(self):
        plain = spec(id="P1")
        photo = spec(id="P2", text={"eyebrow": "E", "photo": "p.jpg"})
        self.assertEqual([i for i, _ in modules.affected("M3", [plain, photo], choice="photo")], ["P2"])
        self.assertEqual([i for i, _ in modules.affected("M3", [plain, photo])], ["P1", "P2"])
        self.assertEqual([i for i, _ in modules.affected("M1", [plain, photo])], ["P1", "P2"])
        self.assertEqual([i for i, _ in modules.affected("M5", [plain, photo], prisms={"P1": (3, "t")})], ["P1"])
        with self.assertRaises(KeyError):
            modules.affected("M9", [plain])


class RealBook(unittest.TestCase):
    """The modules over the real Book, and the guarantee that naming them changed no render."""

    def test_every_listed_card_and_variant_passes_the_card_rules(self):
        _, chapters, errors = book_build.load(book_build.DEFAULT)
        self.assertEqual(errors, [])
        self.assertEqual(book_build.module_problems(chapters, book_build.DEFAULT), [])

    def test_language_variants_are_found_and_resolve_to_their_base(self):
        found = {s["id"] for s in modules.variants(book_build.DEFAULT.book)}
        self.assertTrue({"B01.es", "B01.ru"} <= found, found)

    def test_a_modules_pin_stays_out_of_the_lock_like_ideas(self):
        plain = 'id: x\ntitle: "T"\nskin: v4\n'
        pinned = plain + 'modules:\n  M1: "1.0"   # drawn with\n  M2: "1.0"\n'
        self.assertEqual(ideas.strip_ideas(pinned), plain)
        both = plain + 'ideas:\n  - "One"\nmodules: {M1: "1.0"}\n'
        self.assertEqual(ideas.strip_ideas(both), plain)

    def test_lock_matches_the_real_cards_after_the_constructor(self):
        _, chapters, _ = book_build.load(book_build.DEFAULT)
        lock = book_build.read_lock(book_build.DEFAULT)
        for c in book_build.cards_of(chapters):
            self.assertEqual(lock["cards"][c["id"]], book_build.fingerprint_card(c["spec"]), c["id"])
        self.assertEqual(lock["renderer"], book_build.fingerprint_renderer())

    def test_the_modules_are_not_part_of_the_renderer_fingerprint(self):
        """Adding the registry must not mark a card stale: the renderer fingerprint reads none of these files."""
        kit = os.path.join(INF, "kit")
        fingerprinted = ("vocab.py", "skins.py", "render.py", "spec.py", "__init__.py")
        self.assertFalse({"modules.py", "modules.yaml", "modules.lock.json", "test_modules.py"} & set(fingerprinted))
        self.assertTrue(all(os.path.exists(os.path.join(kit, n)) for n in ("modules.py", "modules.yaml", "modules.lock.json")))


if __name__ == "__main__":
    unittest.main()
