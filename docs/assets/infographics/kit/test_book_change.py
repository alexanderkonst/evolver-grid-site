"""The change engine (kit/book_change.py, issue #580 W2): --plan writes nothing and names the impact set; --apply edits the
YAML, re-renders only the changed cards, bumps versions, appends changelog lines and keeps the change file as history.
Run: python3 -m unittest discover -s docs/assets/infographics/kit -p "test_*.py" -v"""
import hashlib
import os
import re
import shutil
import sys
import tempfile
import unittest

import yaml

HERE = os.path.dirname(os.path.abspath(__file__))
INF = os.path.dirname(HERE)
sys.path.insert(0, INF)
from kit import book_build, book_change as bc  # noqa: E402

MANIFEST = """title: T
claim: The whole is one story.
claim_status: draft
chapters:
  - number: "1"
    title: Opening
    claim: It opens.
    claim_status: draft
    status: to-make
  - number: "2"
    title: Part
    claim: A part holds sections.
    claim_status: signed
    sections:
      - number: "2.1"
        title: First
        claim: The first section says one thing.   # quoted from the prose
        claim_status: signed
        cards:
          - {id: ideal-client-02, spec: adp/ideal-client-02.card.yaml, status: draft v1}   # the triangle
          - {id: III.01, spec: adp/III.01.card.yaml, status: approved v2.3}
      - number: "2.2"
        title: Second
        claim: The second section says another.
        claim_status: draft
        cards:
          - {id: laws-v4-l3, spec: adp/laws-v4-l3.card.yaml, status: draft v1}
      - number: "2.3"
        title: Later
        claim: The later section says a third thing.
        claim_status: draft
        status: to-make
"""
BOOKMD = """# The Test Book · v0.3 (2026-11-01)

Prose stays.

<!-- book:begin toc (generated) -->
old
<!-- book:end toc -->

<!-- book:begin cards-adp (generated) -->
old
<!-- book:end cards-adp -->

## Content

### III.01 · Seen Value Restores the Exchange
- Subtitle: When people see what they received, they balance the exchange themselves. Unseen value distorts it.
- Prism: 3 · three parts

## Changelog
- v0.3 (2026-11-01): first.
"""
ES = """# Spanish variant of ideal-client-02 (a language variant: not in book.yaml).
id: ideal-client-02.es
lang: es
chapter: "2.1"
number: 2
of: 9
title: Similares y diferentes
caption: Dos esquinas los hacen como tú. Una esquina los hace querer comprar.
skin: v4
max_words: 35
text:
  eyebrow: "Cliente ideal · El triángulo"
  nodes:
    top:   {title: Identidad,  sub: similar}
    right: {title: Mito,       sub: similar}
    left:  {title: Umbral,     sub: la diferencia}
  quote: "La diferencia: están donde tú estuviste."
sources:
  - ideal-client-02.card.yaml
"""
COURSE = 'export const c = { infographic: "/infographics/courses/demo/ideal-client-02.png" };\n'


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def _sha(path):
    with open(path, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()


def digest(root):
    """path -> sha of every file under root (a whole tree compared before and after)."""
    out = {}
    for d, _, files in os.walk(root):
        for n in files:
            p = os.path.join(d, n)
            with open(p, "rb") as f:
                out[os.path.relpath(p, root)] = hashlib.sha256(f.read()).hexdigest()
    return out


def change(*entries, **head):
    doc = dict(who="Sasha", why="a better wording", ask="«make it so»", changes=list(entries))
    doc.update(head)
    return yaml.safe_dump(doc, allow_unicode=True, sort_keys=False)


class Pure(unittest.TestCase):
    def test_card_version_bumps(self):
        self.assertEqual(bc.bump_status("draft v4", "patch"), "draft v4.0.1")
        self.assertEqual(bc.bump_status("approved v3.4", "patch"), "approved v3.4.1")
        self.assertEqual(bc.bump_status("approved v3.4.1", "patch"), "approved v3.4.2")
        self.assertEqual(bc.bump_status("approved v3.4.1", "minor"), "approved v3.5")
        self.assertEqual(bc.bump_status("draft v4", "minor"), "draft v4.1")
        self.assertEqual(bc.bump_status("draft", "patch"), "draft v1.0.1")  # no version yet: it was v1

    def test_book_version_bumps(self):
        self.assertEqual(bc.bump_header("# The Book · v0.10 (2026-11-28)", "minor", "2026-12-01"), "# The Book · v0.11 (2026-12-01)")
        self.assertEqual(bc.bump_header("# The Book · v0.10 (2026-11-28)", "major", "2026-12-01"), "# The Book · v1.0 (2026-12-01)")
        self.assertEqual(bc.bump_header("# The Book · v1.4 (2026-11-28)", "major", "2026-12-01"), "# The Book · v2.0 (2026-12-01)")

    def test_scalar_edits_keep_comments_and_quoting_safe(self):
        self.assertEqual(bc.set_value('    claim: "old one"   # source: prose', 'new "one"', note="x"), '    claim: "new \\"one\\""   # x')
        self.assertEqual(bc.set_value("title: Two Humans", "Three Humans"), 'title: "Three Humans"')
        self.assertEqual(bc.set_value("title: 'a # b'  # c", "z"), 'title: "z"  # c')

    def test_whole_word_replace_only(self):
        self.assertEqual(bc.replace_term("Myth and mythology, Myth.", "Myth", "Story"), "Story and mythology, Story.")
        self.assertEqual(bc.replace_term("Миф и мифы", "Миф", "Сказ"), "Сказ и мифы")


class Fixture(unittest.TestCase):
    """A temp Book with three proof cards in sections 2.1 and 2.2, a Spanish variant of the first, one law entry, a course that
    uses a card. Built once; each test works on its own copy."""

    @classmethod
    def setUpClass(cls):
        cls.base = tempfile.TemporaryDirectory()
        r = cls.base.name
        os.makedirs(os.path.join(r, "book", "adp"))
        for n, new in (("ideal-client-02", "ideal-client-02"), ("laws-v4-l3", "III.01"), ("laws-v4-l3", "laws-v4-l3")):
            t = read(os.path.join(INF, "kit", "proof", n + ".card.yaml"))
            if new == "III.01":
                t = t.replace("id: laws-v4-l3", "id: III.01")
            chapter = {"ideal-client-02": "2.1", "III.01": "2.1", "laws-v4-l3": "2.2"}[new]
            t = t.replace('chapter: "3.2"', f'chapter: "{chapter}"').replace('chapter: "3.3"', f'chapter: "{chapter}"')
            write(os.path.join(r, "book", "adp", new + ".card.yaml"), t)
            shutil.copy(os.path.join(INF, "kit", "proof", n + ".py"), os.path.join(r, "book", "adp", new + ".py"))
        write(os.path.join(r, "book", "adp", "ideal-client-02.es.card.yaml"), ES)
        shutil.copy(os.path.join(INF, "kit", "proof", "ideal-client-02.py"), os.path.join(r, "book", "adp", "ideal-client-02.es.py"))
        write(os.path.join(r, "book", "book.yaml"), MANIFEST)
        write(os.path.join(r, "BOOK.md"), BOOKMD)
        write(os.path.join(r, "src", "data", "courses", "demo.ts"), COURSE)
        write(os.path.join(r, "public", "infographics", "courses", "demo", "ideal-client-02.png"), "png")
        out = []
        paths = cls.paths_in(r)
        assert book_build.build(paths, say=out.append) == 0, out
        assert book_build.check(paths, skip_lint=True, say=out.append) == 0, out

    @classmethod
    def tearDownClass(cls):
        cls.base.cleanup()

    @staticmethod
    def paths_in(r):
        return book_build.Paths(book=os.path.join(r, "book"), public=os.path.join(r, "public", "infographics", "book"),
                                ts=os.path.join(r, "infographicBook.ts"), md=os.path.join(r, "BOOK.md"))

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.r = os.path.join(self.tmp.name, "w")
        shutil.copytree(self.base.name, self.r)
        self.paths = self.paths_in(self.r)
        self.env = bc.Env(self.paths, courses_src=os.path.join(self.r, "src", "data", "courses"),
                          courses_public=os.path.join(self.r, "public", "infographics", "courses"))

    def tearDown(self):
        self.tmp.cleanup()

    def card_title(self, name="ideal-client-02"):
        """The title the proof card carries today (it follows the Book, so a test never hard-codes it)."""
        return yaml.safe_load(read(os.path.join(self.paths.book, "adp", name + ".card.yaml")))["title"]

    def cfile(self, *entries, name="2026-11-28-test.yaml", **head):
        p = os.path.join(self.paths.book, "changes", name)
        write(p, change(*entries, **head))
        return p

    def plan(self, *entries, **head):
        return bc.plan(self.cfile(*entries, **head), self.env)

    def apply(self, *entries, **head):
        out = []
        rc = bc.apply(self.cfile(*entries, **head), self.env, say=out.append)
        return rc, "\n".join(out)


class Plan(Fixture):
    def test_plan_writes_nothing(self):
        p = self.cfile({"kind": "edit-caption", "card": "ideal-client-02", "to": "Two corners make them like you."})
        before = digest(self.r)
        plan = bc.plan(p, self.env)
        self.assertEqual(plan["blockers"], [])
        self.assertEqual(digest(self.r), before)

    def test_caption_edit_names_the_whole_impact_set(self):
        plan = self.plan({"kind": "edit-caption", "card": "ideal-client-02", "to": "Two corners make them like you."})
        self.assertEqual(plan["rerender"], ["ideal-client-02"])
        self.assertEqual([v["variant"] for v in plan["stale_variants"]], ["ideal-client-02.es"])
        self.assertIn("translat", plan["stale_variants"][0]["step"])
        self.assertEqual(plan["versions"]["cards"], {"ideal-client-02": ["draft v1", "draft v1.0.1"]})
        self.assertEqual(plan["versions"]["book"], ["v0.3", "v0.4"])
        where = [s["where"] for s in plan["surfaces"] if s["card"] == "ideal-client-02"]
        self.assertTrue(any(w.endswith("demo.ts:1") for w in where), where)
        self.assertTrue(any(w.endswith(os.path.join("demo", "ideal-client-02.png")) for w in where), where)
        text = bc.render_plan(plan)
        self.assertIn("ideal-client-02.es", text)
        self.assertIn("STALE", text)

    def test_claim_edit_re_renders_nothing_and_drafts_the_claim(self):
        plan = self.plan({"kind": "edit-claim", "node": "2.1", "to": "The first section says a better thing."})
        self.assertEqual(plan["rerender"], [])
        info = plan["changes"][0]
        self.assertTrue(any("ideal-client-02" in i and "III.01" in i for i in info["ideas"]), info["ideas"])
        self.assertTrue(any("draft" in n for n in info["notes"]), info["notes"])
        self.assertEqual(plan["stale_variants"], [])

    def test_a_duplicate_claim_blocks(self):
        plan = self.plan({"kind": "edit-claim", "node": "2.2", "to": "The first section says one thing"})
        self.assertTrue(any("duplicate claim" in b for b in plan["blockers"]), plan["blockers"])

    def test_rename_term_reaches_every_spec_and_every_language(self):
        plan = self.plan({"kind": "rename-term", "from": "Myth", "to": "Story"},
                         {"kind": "rename-term", "from": "Mito", "to": "Relato", "lang": "es"})
        self.assertEqual(plan["blockers"], [])
        self.assertEqual(plan["rerender"], ["ideal-client-02"])
        info = plan["changes"]
        self.assertIn("ideal-client-02", info[0]["cards"])
        self.assertIn("ideal-client-02.es", info[1]["cards"])
        self.assertEqual(plan["stale_variants"], [])  # the Spanish card was changed by the same file: no silent gap

    def test_rename_of_an_english_term_alone_leaves_the_variant_stale(self):
        plan = self.plan({"kind": "rename-term", "from": "Myth", "to": "Story"})
        self.assertEqual([v["variant"] for v in plan["stale_variants"]], ["ideal-client-02.es"])

    def test_rename_without_a_hit_blocks(self):
        plan = self.plan({"kind": "rename-term", "from": "Nonexistent", "to": "X"})
        self.assertTrue(any("not found" in b for b in plan["blockers"]), plan["blockers"])

    def test_move_card_shows_both_sections_and_the_spec_change(self):
        plan = self.plan({"kind": "move-card", "card": "III.01", "to": "2.2", "before": "laws-v4-l3"})
        self.assertEqual(plan["blockers"], [])
        self.assertEqual(plan["reshuffle"], [
            {"section": "2.1", "before": ["ideal-client-02", "III.01"], "after": ["ideal-client-02"]},
            {"section": "2.2", "before": ["laws-v4-l3"], "after": ["III.01", "laws-v4-l3"]}])
        self.assertEqual(plan["rerender"], ["III.01"])  # its spec's `chapter` changes; the spec is the fingerprint
        self.assertEqual(plan["versions"]["book"], ["v0.3", "v0.4"])  # same chapter: minor

    def test_a_move_across_chapters_is_a_restructure_a_move_inside_one_is_not(self):
        self.assertEqual(bc.move_kind("2.1", "2.2"), "minor")
        self.assertEqual(bc.move_kind("2.1", "2.1"), "minor")
        self.assertEqual(bc.move_kind("2.1", "3.4"), "major")
        self.assertEqual(bc.move_kind("1", "2.1"), "major")

    def test_move_blockers(self):
        for entry, word in (({"kind": "move-card", "card": "III.01", "to": "2.3"}, "to-make"),
                            ({"kind": "move-card", "card": "III.01", "to": "9"}, "no section"),
                            ({"kind": "move-card", "card": "nope", "to": "2.2"}, "not a card"),
                            ({"kind": "move-card", "card": "III.01", "to": "2.2", "before": "ideal-client-02"}, "not in section 2.2")):
            plan = self.plan(entry)
            self.assertTrue(any(word in b for b in plan["blockers"]), (entry, plan["blockers"]))

    def test_a_move_that_empties_a_section_warns(self):
        plan = self.plan({"kind": "move-card", "card": "laws-v4-l3", "to": "2.1"})
        self.assertTrue(any("2.2" in w and "empty" in w for w in plan["warnings"]), plan["warnings"])

    def test_bad_requests_block(self):
        for entry, word in (({"kind": "edit-title", "card": "ideal-client-02", "to": self.card_title()}, "no change"),
                            ({"kind": "edit-title", "card": "ghost", "to": "x"}, "not a card"),
                            ({"kind": "edit-claim", "node": "9", "to": "x"}, "no node"),
                            ({"kind": "split-idea", "node": "2.1"}, "not supported"),
                            ({"kind": "edit-caption", "card": "ideal-client-02"}, "needs `to`")):
            plan = self.plan(entry)
            self.assertTrue(any(word in b for b in plan["blockers"]), (entry, plan["blockers"]))

    def test_the_change_file_itself_is_checked(self):
        p = os.path.join(self.paths.book, "changes", "2026-11-28-x.yaml")
        write(p, "changes: []\n")
        plan = bc.plan(p, self.env)
        joined = " ".join(plan["blockers"])
        self.assertIn("who", joined)
        self.assertIn("ask", joined)
        self.assertIn("changes", joined)

    def test_approved_card_warns(self):
        plan = self.plan({"kind": "edit-title", "card": "III.01", "to": "Seen Value Restores Exchange"})
        self.assertTrue(any("approved" in w for w in plan["warnings"]), plan["warnings"])


class Apply(Fixture):
    def test_placeholder_image_is_book_only(self):
        image = "proof/later.png"
        write(os.path.join(self.paths.book, image), "png")
        entry = "          - {id: later, title: Later, status: to-make, image: proof/later.png}"
        write(os.path.join(self.paths.book, "book.yaml"), MANIFEST.replace("        cards:", "        cards:\n" + entry, 1))
        out = []
        self.assertEqual(book_build.build(self.paths, say=out.append), 0, out)
        self.assertFalse(any("WARNING" in line and image in line for line in out), out)
        self.assertEqual(book_build.check(self.paths, skip_lint=True, say=out.append), 0, out)
        self.assertFalse(os.path.exists(os.path.join(self.paths.public, image)))
        self.assertNotIn('id: "later"', read(self.paths.ts))

        write(os.path.join(self.paths.public, image), "png")
        self.assertNotEqual(book_build.check(self.paths, skip_lint=True, say=out.append), 0)
        self.assertIn("public/infographics/book/" + image, "\n".join(out))

    def test_caption_edit_end_to_end(self):
        to = "Two corners make them like you."
        rc, out = self.apply({"kind": "edit-caption", "card": "ideal-client-02", "to": to})
        self.assertEqual(rc, 0, out)
        self.assertIn("rendered 1 of 3 card(s)", out)  # only the changed card
        self.assertEqual(book_build.check(self.paths, skip_lint=True, say=lambda *_: None), 0)  # in sync, reader data too
        spec = read(os.path.join(self.paths.book, "adp", "ideal-client-02.card.yaml"))
        self.assertIn(f'caption: "{to}"', spec)
        self.assertRegex(spec, r"(?m)^# v1\.0\.1 \(2026-11-28\): caption .*2026-11-28-test")
        self.assertIn("status: draft v1.0.1}", read(os.path.join(self.paths.book, "book.yaml")))
        self.assertIn("# the triangle", read(os.path.join(self.paths.book, "book.yaml")))  # comments survive
        md = read(self.paths.md)
        self.assertTrue(md.startswith("# The Test Book · v0.4 (2026-11-28)\n"), md[:80])
        self.assertRegex(md, r"## Changelog\n- v0\.4 \(2026-11-28\): .*ideal-client-02.*\n- v0\.3 \(2026-11-01\): first\.")
        doc = yaml.safe_load(read(os.path.join(self.paths.book, "changes", "2026-11-28-test.yaml")))
        self.assertEqual(doc["result"]["book_version"], "v0.4")
        self.assertEqual(doc["result"]["rerendered"], ["ideal-client-02"])
        self.assertEqual(doc["result"]["stale_variants"], ["ideal-client-02.es"])
        self.assertEqual(doc["plan"]["rerender"], ["ideal-client-02"])
        self.assertEqual(doc["ask"], "«make it so»")  # the request is kept verbatim
        self.assertIn("translat", out)  # the stale variant is said, not silent

    def test_a_law_entry_in_book_md_follows_its_card(self):
        rc, out = self.apply({"kind": "edit-title", "card": "III.01", "to": "Seen Value Restores Exchange"},
                             {"kind": "edit-caption", "card": "III.01", "to": "When people see what they got, the exchange balances."})
        self.assertEqual(rc, 0, out)
        md = read(self.paths.md)
        self.assertIn("### III.01 · Seen Value Restores Exchange\n- Subtitle: When people see what they got, the exchange balances.\n", md)
        self.assertEqual(book_build.check(self.paths, skip_lint=True, say=lambda *_: None), 0)  # book_sync agrees
        self.assertTrue(md.startswith("# The Test Book · v0.5 "), md[:60])  # one minor per change
        self.assertIn("status: approved v2.3.2}", read(os.path.join(self.paths.book, "book.yaml")))  # patch per change

    def test_title_edit_keeps_an_idea_that_was_the_title(self):
        path = os.path.join(self.paths.book, "adp", "ideal-client-02.card.yaml")
        old = self.card_title()
        write(path, read(path).replace("skin: v4\n", f'skin: v4\nideas:\n  - "{old}"   # the card\'s own idea\n'))
        rc, out = self.apply({"kind": "edit-title", "card": "ideal-client-02", "to": "Alike, and Apart"})
        self.assertEqual(rc, 0, out)
        spec = yaml.safe_load(read(path))
        self.assertEqual(spec["title"], "Alike, and Apart")
        self.assertEqual(spec["ideas"], ["Alike, and Apart"])
        self.assertIn("# the card's own idea", read(path))

    def test_claim_edit_moves_no_pixel(self):
        png = os.path.join(self.paths.book, "adp", "ideal-client-02.png")
        before = digest(os.path.dirname(png))
        rc, out = self.apply({"kind": "edit-claim", "node": "2.2", "to": "The second section says something better."})
        self.assertEqual(rc, 0, out)
        self.assertIn("rendered 0 of 3 card(s)", out)
        self.assertEqual({k: v for k, v in digest(os.path.dirname(png)).items() if k.endswith(".png")},
                         {k: v for k, v in before.items() if k.endswith(".png")})
        by = read(os.path.join(self.paths.book, "book.yaml"))
        self.assertIn('claim: "The second section says something better."', by)
        self.assertEqual(book_build.check(self.paths, skip_lint=True, say=lambda *_: None), 0)
        self.assertIn("The second section says something better.", read(self.paths.md))  # the idea flow follows

    def test_signed_claim_goes_back_to_draft_unless_signed_in_the_request(self):
        self.apply({"kind": "edit-claim", "node": "2.1", "to": "The first section says it better."})
        self.assertRegex(read(os.path.join(self.paths.book, "book.yaml")),
                         r'claim: "The first section says it better\."[^\n]*\n\s+claim_status: draft')
        self.apply({"kind": "edit-claim", "node": "2", "to": "A part holds three sections.", "signed": True}, name="2026-11-29-two.yaml")
        self.assertRegex(read(os.path.join(self.paths.book, "book.yaml")),
                         r'claim: "A part holds three sections\."[^\n]*\n\s+claim_status: signed')

    def test_move_card_end_to_end(self):
        rc, out = self.apply({"kind": "move-card", "card": "III.01", "to": "2.2", "before": "laws-v4-l3"})
        self.assertEqual(rc, 0, out)
        _, chapters, errors = book_build.load(self.paths)
        self.assertEqual(errors, [])
        self.assertEqual({c["number"]: [x["id"] for x in c["cards"]] for c in chapters if c["number"] in ("2.1", "2.2")},
                         {"2.1": ["ideal-client-02"], "2.2": ["III.01", "laws-v4-l3"]})
        self.assertIn('chapter: "2.2"', read(os.path.join(self.paths.book, "adp", "III.01.card.yaml")))
        self.assertEqual(book_build.check(self.paths, say=lambda *_: None), 0)
        self.assertIn("# the triangle", read(os.path.join(self.paths.book, "book.yaml")))

    def test_move_updates_the_variants_chapter_too(self):
        rc, out = self.apply({"kind": "move-card", "card": "ideal-client-02", "to": "2.2"})
        self.assertEqual(rc, 0, out)
        es = yaml.safe_load(read(os.path.join(self.paths.book, "adp", "ideal-client-02.es.card.yaml")))
        self.assertEqual(es["chapter"], "2.2")  # a variant is the same card (rule `language`)
        self.assertEqual(book_build.check(self.paths, say=lambda *_: None), 0)

    def test_rename_term_end_to_end_in_two_languages(self):
        rc, out = self.apply({"kind": "rename-term", "from": "Myth", "to": "Story"},
                             {"kind": "rename-term", "from": "Mito", "to": "Relato", "lang": "es"})
        self.assertEqual(rc, 0, out)
        en = yaml.safe_load(read(os.path.join(self.paths.book, "adp", "ideal-client-02.card.yaml")))
        es = yaml.safe_load(read(os.path.join(self.paths.book, "adp", "ideal-client-02.es.card.yaml")))
        self.assertEqual(en["text"]["nodes"]["right"]["title"], "Story")
        self.assertEqual(es["text"]["nodes"]["right"]["title"], "Relato")
        self.assertEqual(en["text"]["nodes"]["top"]["title"], "Identity")  # untouched
        self.assertTrue(os.path.getsize(os.path.join(self.paths.book, "adp", "ideal-client-02.es.png")) > 1000)  # re-rendered
        self.assertEqual(book_build.check(self.paths, say=lambda *_: None), 0)

    def test_editing_a_variant_renders_it(self):
        rc, out = self.apply({"kind": "edit-caption", "card": "ideal-client-02.es", "to": "Dos esquinas los hacen como tú."})
        self.assertEqual(rc, 0, out)
        self.assertIn("ideal-client-02.es", out)
        self.assertIn("rendered 0 of 3 card(s)", out)  # the Book's own cards did not move
        self.assertTrue(os.path.getsize(os.path.join(self.paths.book, "adp", "ideal-client-02.es.png")) > 1000)
        self.assertEqual(book_build.check(self.paths, say=lambda *_: None), 0)

    def test_blockers_write_nothing(self):
        before = digest(self.r)
        p = self.cfile({"kind": "edit-claim", "node": "2.2", "to": "The first section says one thing"})
        out = []
        self.assertEqual(bc.apply(p, self.env, say=out.append), 1)
        after = digest(self.r)
        self.assertEqual({k: v for k, v in after.items() if not k.startswith("book" + os.sep + "changes")},
                         {k: v for k, v in before.items() if not k.startswith("book" + os.sep + "changes")})
        self.assertNotIn("result", yaml.safe_load(read(p)))

    def test_a_failed_build_restores_everything(self):
        too_long = " ".join(["word"] * 60)  # past the card's word limit: lint FAILs at render
        path = os.path.join(self.paths.book, "adp", "ideal-client-02.card.yaml")
        spec = re.sub(r"^waive:.*\n(?:[ \t]+.*\n)*", "", read(path), flags=re.M)  # the proof card waives its word limit (issue #604);
        write(path, spec.replace("max_words: 35", "max_words: 50"))                 # this test needs a limit that bites: 50 words
        self.assertNotIn("waive:", read(path))
        self.assertEqual(book_build.build(self.paths, say=lambda *_: None), 0)    # re-render under the new limit, lock in step
        p = self.cfile({"kind": "edit-caption", "card": "ideal-client-02", "to": too_long})
        before = digest(self.r)
        out = []
        self.assertEqual(bc.apply(p, self.env, say=out.append), 1)
        text = "\n".join(out)
        self.assertIn("restored", text)
        after = digest(self.r)
        self.assertEqual({k: v for k, v in after.items() if not k.startswith("book" + os.sep + "changes")},
                         {k: v for k, v in before.items() if not k.startswith("book" + os.sep + "changes")})
        self.assertEqual(book_build.check(self.paths, skip_lint=True, say=lambda *_: None), 0)  # still in sync
        self.assertNotIn("result", yaml.safe_load(read(p)))

    def test_an_applied_file_is_not_applied_twice_and_must_live_in_changes(self):
        entry = {"kind": "edit-caption", "card": "ideal-client-02", "to": "Two corners make them like you."}
        self.assertEqual(self.apply(entry)[0], 0)
        p = os.path.join(self.paths.book, "changes", "2026-11-28-test.yaml")
        out = []
        self.assertEqual(bc.apply(p, self.env, say=out.append), 1)
        self.assertIn("already applied", "\n".join(out))
        stray = os.path.join(self.tmp.name, "2026-11-28-stray.yaml")
        write(stray, change(entry))
        out = []
        self.assertEqual(bc.apply(stray, self.env, say=out.append), 1)
        self.assertIn("book/changes/", "\n".join(out))

    def test_history_is_replayable_in_name_order(self):
        self.assertEqual(self.apply({"kind": "edit-caption", "card": "ideal-client-02", "to": "One."})[0], 0)
        self.assertEqual(self.apply({"kind": "edit-caption", "card": "ideal-client-02", "to": "Two."}, name="2026-11-29-next.yaml")[0], 0)
        self.assertEqual(bc.history_problems(self.paths.book), [])
        self.assertEqual([n for n, _ in bc.history(self.paths.book)], ["2026-11-28-test.yaml", "2026-11-29-next.yaml"])
        self.assertTrue(read(self.paths.md).startswith("# The Test Book · v0.5 (2026-11-29)"))


class History(Fixture):
    def test_history_lint(self):
        d = os.path.join(self.paths.book, "changes")
        self.assertEqual(bc.history_problems(self.paths.book), [])  # no directory yet: fine
        write(os.path.join(d, "bad-name.yaml"), change({"kind": "edit-claim", "node": "2", "to": "x"}))
        write(os.path.join(d, "2026-11-28-nokind.yaml"), change({"kind": "wish"}))
        write(os.path.join(d, "2026-11-28-nowho.yaml"), "changes: []\n")
        write(os.path.join(d, "2026-11-28-half.yaml"), change({"kind": "edit-claim", "node": "2", "to": "x"}, result={"applied": "2026-11-28"}))
        joined = "\n".join(bc.history_problems(self.paths.book))
        self.assertIn("bad-name.yaml: name must be YYYY-MM-DD-<slug>.yaml", joined)
        self.assertIn("2026-11-28-nokind.yaml", joined)
        self.assertIn("wish", joined)
        self.assertIn("2026-11-28-nowho.yaml", joined)
        self.assertIn("2026-11-28-half.yaml: result needs book_version", joined)

    def test_book_check_runs_the_history_lint(self):
        write(os.path.join(self.paths.book, "changes", "oops.yaml"), "x: 1\n")
        out = []
        self.assertNotEqual(book_build.check(self.paths, skip_lint=True, say=out.append), 0)
        self.assertIn("changes: oops.yaml", "\n".join(out))


class RealBook(unittest.TestCase):
    """The shipped Book: the worked example of the runbook plans cleanly and writes nothing."""
    EXAMPLE = os.path.join(HERE, "fixtures", "change-example.yaml")

    def test_example_plan_on_the_real_book_names_the_cards_and_writes_nothing(self):
        watched = [os.path.join(INF, "book", "book.yaml"), os.path.join(INF, "BOOK.md"), os.path.join(INF, "book", "book.lock.json"),
                   os.path.join(INF, "book", "adp", "B03.card.yaml"), os.path.join(INF, "book", "adp", "B03.png")]
        before = [_sha(p) for p in watched]
        plan = bc.plan(self.EXAMPLE)
        after = [_sha(p) for p in watched]
        self.assertEqual(before, after)
        self.assertEqual(plan["blockers"], [], plan["blockers"])
        self.assertEqual(plan["rerender"], ["B03"])
        self.assertTrue(any(s["card"] == "B03" and "activateYourDormantPotential.ts" in s["where"] for s in plan["surfaces"]), plan["surfaces"])
        self.assertTrue(any(s["card"] == "B03" and s["where"].endswith("B03.png") for s in plan["surfaces"]), plan["surfaces"])
        self.assertEqual(plan["stale_variants"], [])

    def test_real_english_card_with_variants_lists_them_stale(self):
        p = os.path.join(tempfile.mkdtemp(), "2026-11-28-b01.yaml")
        write(p, change({"kind": "edit-caption", "card": "B01", "to": "Follow it all the way, and enjoy the ride."}))
        try:
            plan = bc.plan(p)
        finally:
            shutil.rmtree(os.path.dirname(p))
        self.assertEqual(sorted(v["variant"] for v in plan["stale_variants"]), ["B01.es", "B01.ru"])
        self.assertEqual(plan["rerender"], ["B01"])

    def test_the_real_history_lint_is_green(self):
        self.assertEqual(bc.history_problems(os.path.join(INF, "book")), [])


if __name__ == "__main__":
    unittest.main()
