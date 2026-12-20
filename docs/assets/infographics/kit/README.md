# Infographic kit v1

Drawing vocabulary + skins + card spec + lint + contact sheet, harvested from [engine-v4](../engine-v4/README.md). No new renderer, no layout templates. Hark writes a spec and reads lint output; Sasha looks at one contact sheet per batch.

Needs `pip install pillow numpy pyyaml` (matplotlib + scipy only for the old `fyt_style.py` scripts). Run commands from `docs/assets/infographics/`.

| File | What |
|---|---|
| `vocab.py` | the vocabulary: engine-v4's `V4` card, re-exported and instrumented (see its docstring for the call list). Every call is recorded in `card.log`. Pixel output is identical to engine-v4 |
| `skins.py` | skins as token sets: `v4` (default), `grayscale`, `moonworld` |
| `spec.py`, `render.py` | load `<card>.card.yaml`; import `<card>.py`, call `build(spec)`, save `<card>.png` |
| `lint.py` | 8 rules on a rendered card, read from `card.log` (not image recognition) |
| `book_build.py` | the Book from one manifest: `book/book.yaml` → render, lint, PNGs, reader data, BOOK.md blocks, `book/sheet.png`; `--check` for CI (see Book below) |
| `asis.py` | as-is cards (`kind: as_is`): the author's picture converted to PNG, never drawn or restyled; its two lint rules (see Recipe: add a card the author drew) |
| `modules.py`, `modules.yaml`, `modules.lock.json` | the infographic constructor: the seven modules of [infographic.md](../../../templates/infographic.md) v2.0 (version, code, lint rules each), their lint and the card rules that belong to them (see Modules below) |
| `book_change.py`, `test_book_change.py` | the change engine: a change file in `book/changes/` → `--plan` (impact set, writes nothing) / `--apply` (edit YAML, re-render only the changed cards, bump versions, log); see Change engine below and [book-change.md](../../../templates/book-change.md) |
| `book_sync.py` | `--check`: spec title/caption equal `BOOK.md` and `src/data/infographicBook.ts` |
| `sheet.py` | one contact sheet PNG per batch: grid, each card with id + title |
| `compare.py` | mean abs pixel diff of a ported card against the engine-v4 render it came from |
| `ci.py`, `infographics.workflow.yml` | what the PR workflow runs (see CI below) |
| `icon.py` | the app-icon canvas (1024×1024, before / after, no text, no footer) on the same V4 primitives; see App icons below |
| `mpl.py` | matplotlib side of the `grayscale` skin; `../fyt_style.py` is a shim onto it |
| `proof/`, `fixtures/` | two ported cards + contact sheet; a deliberately broken card lint must FAIL |

## Skins

Tokens only; the PIL vocabulary (`vocab.py`) draws `v4`. `grayscale` is consumed by the matplotlib shim. `moonworld` has no renderer in v1: its tokens drive lint, and `KitCard` raises `SkinHasNoRenderer` for it.

| | `v4` (default) | `grayscale` | `moonworld` |
|---|---|---|---|
| source | engine-v4 `moon.py`, `v4lib.py`, `primitives2.py` (imported, not retyped) | `fyt_style.py`, `speedrun-matching/make.py` | README "Moon world" table |
| canvas, margin | 1080×1350, 80 | 1080×1080, 64 (borrowed) | 1080×1080, 64 |
| palette | INK SILVER QUIET LAV AQUA BLUSH CHAMP PEARL · MOON BRIGHT DEEP GLOW · BG_TOP BG_BOT · DARK (text on a light orb) | white + four grays | night sky ×3, ink, silver, quiet, moon |
| single accent | NEON (title; NEON_HI/LO count as the same) | none | teal `#5ec8bd` (+ core `#8fe3d9`) |
| type | Cormorant Garamond + Space Grotesk | Space Grotesk, lowercase | Cormorant Garamond Light + IBM Plex Mono Light |
| min font, max words | 16 px, 25 | 16 px, 25 | 16 px, 25 |

## Invariants

Fixed elements of the `v4` skin: the same on every card, in the same place, never restyled per card.

| Element | Where | Source |
|---|---|---|
| site | footer, left: `findyourtoptalent.com` | drawn by the footer (`engine-v4/v4lib.py`; lint rule `footer`) |
| header centre line | the eyebrow line (number, dot, eyebrow text) and the Moon share one vertical centre line: Moon centre y = the eyebrow's capital-height centre (`HEADER_CY` = 89, 1× px; the Moon was at 74 before #595). Moon size and right margin unchanged | `engine-v4/moon.py` (`HEADER_CY`, `MOON_CENTER`, `y_for_cap_center`); the eyebrow is placed by `NCard._header` (`engine-v4/primitives2.py`). Test `CentreLines` |
| footer centre line | logo, site, credit ("After ...") and `NN / TT` share one exact vertical centre line (`FOOTER_CY` = 1281): the logo's own centre, the capital-height centre of each text. A card script never places any of them: `V4.footer` draws all four, the credit comes from `text.attribution` through `c.credit` | `engine-v4/moon.py` (`FOOTER_CY`, `y_for_cap_center`), `engine-v4/v4lib.py` (`V4.footer`). Test `CentreLines` |
| logo | footer, left of the site: the star mark, always the green iridescent one (Sasha, 2026-11-28, issue #591): a thin-film star (circle + 15 chords) drawn into the iridescent mask by `star()` in the footer | `engine-v4/v4lib.py` (`V4.footer`, `star`). `_center()` must re-point `self._md` at the shifted mask, or the star is lost on every card whose body is centred and only its grey core shows (test `FooterLogo`) |
| moon | top right, the full Moon (not a crescent), same centre (990, 74) and outer size (52 px across, x 964-1016, y 48-100 at 1080 wide) as the drawn disc it replaced: circular soft mask, screen-blended (the black sky adds nothing, so no square halo), over the soft glow | `engine-v4/moon-full.jpg`, public domain. Credit: NASA/GSFC/Arizona State University (LRO, LROC WAC), Wikimedia Commons `File:Moon_nearside_LRO.jpg`. Placed by `engine-v4/moon.py` (`MOON_CENTER`, `MOON_R`, `_moon_sprite`). It replaced the drawn crescent (issue #582); the photo is part of the renderer fingerprint, so changing it marks every card stale |

## Modules (the constructor, issue #580 W0)

[infographic.md](../../../templates/infographic.md) v2.0 is one template built from seven modules: M1 Style, M2 Title, M3 Visual harmony, M4 Invariants, M5 Numeric prism, M6 Languages, M7 Lint and DoD. `kit/modules.yaml` is their registry: per module its `version` (`major.minor`), the `code` that implements it, the lint `rules` that check it, `params` (what it offers), and a `log` (one line per version, newest last). `kit/modules.py` reads it:

| Command (from `docs/assets/infographics/`) | |
|---|---|
| `python3 kit/modules.py` | check the registry and the card rules over the Book's cards and language variants (also run by `book_build.py` and `--check`) |
| `python3 kit/modules.py --list` | the modules, versions and rules |
| `python3 kit/modules.py --affected M3 [--choice photo]` | the cards that use a module (a module change lists these for re-render); a spec's `modules:` pin that is behind is marked |
| `python3 kit/modules.py --write` | regenerate the module table in `docs/templates/infographic.md` |
| `python3 kit/modules.py --lock` | record each module's code hash in `modules.lock.json`; refuses while code changed under an unchanged version |

**A card spec = the modules it chooses + its content.** The choice is read from the spec's own fields: `skin` (M1), `text.photo` (M3: photo or geometry), `number` / `of` (M4), the `- Prism: <number> · <form>` line of its BOOK.md entry (M5), `lang` (M6). An optional `modules: {M1: "1.0"}` pins the module versions the card was drawn with. It draws nothing, so, like `ideas:`, its lines are left out of the lock fingerprint (`ideas.strip_ideas`): adding a pin never marks a PNG stale.

Code is named in the registry as `file.py` (whole file), `file.py::A,B.c` (only those top-level names or `Class.method`, hashed from the source text) or `dir/`. Because the lock holds those hashes, a change to a module's code under an unchanged version fails the lint ("bump the version and add a log line"); the bump is then recorded with `--lock`. Module rules, in addition to the kit's `lint.py` rules (each rule belongs to exactly one module, checked by the registry lint):

| Rule | Module | Fails when |
|---|---|---|
| `title-caption` | M2 | the caption repeats the title (equal, or starts with it), or the title is the eyebrow's topic |
| `figure-photo` | M3 | `text.photo` names a file that is not in `photos/` beside the card |
| `numbering` | M4 | `number` / `of` are not integers with 1 ≤ number ≤ of |
| `attribution` | M4 | `text.attribution` is present and empty |
| `assets` | M4 | the logo or Moon file is missing, or the Moon credit is not written in Invariants above |
| `prism` | M5 | a BOOK.md `- Prism:` line does not read `<number> · <form>`, or the number is outside the module's list |
| `language` | M6 | `lang` is not registered; a variant is not `<base id>.<lang>` of an existing card with the same chapter, number, of and skin; Cyrillic text without `lang: ru`; a registered font file is missing |
| `registry` | M7 | a version is not `major.minor` or does not match its last log line; code, a rule or a template section is missing; the template's module table is stale; the lock disagrees; a `modules:` pin names no real module or version |

The module rules apply to every card listed in `book/book.yaml` and to the language variants in `book/*/` (not to the unpublished `adp/` cards A01–A10 or `nature/` until they are listed). They are spec-level: they read fields and files, never pixels, and they draw nothing, so no PNG depends on them. Change a module: see "Changing a module" in the template.

## Card spec

One file per card, beside its script and PNG: `<card>.card.yaml`, `<card>.py`, `<card>.png`. The spec is the single source of the card's text: the script reads `spec.text`, never literals.

| Field | Required | |
|---|---|---|
| `id` | yes | Book id: `ideal-client-02`, `primitives-07`, `III.01` |
| `chapter` | yes | Book chapter number as a string, `"3.2"` |
| `title` | yes | the shift, one complete thought, largest type (rule: [Title = the shift](../../../templates/infographic.md#title--the-shift-first-principle-sasha-2026-11-27-1625-mst)); the neon title on the card; equals the Book title. Topic or series name goes to `text.eyebrow`. Format is the standard card, no deviation (rules 8–9 in the same page) |
| `caption` | yes | the one line under the title; equals the Book caption (`""` only if the Book has none, then the script draws its own line from `text`) |
| `skin` | yes | `v4` \| `grayscale` \| `moonworld` |
| `text` | yes | every other on-card string, any shape your script wants. `eyebrow` is read by `vocab.card()` |
| `sources` | yes | list of where it came from: files, calls, sessions |
| `number`, `of` | no | footer `NN / TT` (default 1 / 1) |
| `caption_size` | no | px size of the line under the title (default: the engine's 26). ADP cards use 30, the body size of the ideal-client cards |
| `max_words` | no | waiver above the skin's 25. Only for ported legacy cards; shows up in the lint line |
| `waive` | no | `{rule: reason}`: a rule a ported legacy card fails by its original layout (`fit`, `margins`, `min-font`, ...). The lint line says `WAIVED (reason)` and keeps the detail. Never for `spec-fields` |
| `parity` | no | `{module, fn, index}`: the engine-v4 call `compare.py` diffs against |

Full example, `proof/ideal-client-02.card.yaml`:

```yaml
id: ideal-client-02
chapter: "3.2"
number: 2
of: 9
title: "Two corners make them like you, one corner makes them want to buy"
caption: "Identity and myth are similar. Threshold is the difference."
skin: v4
max_words: 35
parity: {module: ideal_client, fn: k2, index: 2}
waive:   # issue #604: reasons, not silent limits
  words: "Title promoted to the card's own claim and the caption says how or why (issue #604, Wizard W3): prose is 41 words, over the 35 this card was drawn with."
text:
  eyebrow: "Ideal client · The triangle"
  nodes:
    top:   {title: Identity,  sub: similar}
    right: {title: Myth,      sub: similar}
    left:  {title: Threshold, sub: the difference}
  quote: "The difference: they stand where you once stood."
sources:
  - docs/assets/infographics/engine-v4/ideal_client.py (k2)
  - docs/assets/infographics/BOOK.md (Find Your Ideal Client, card 02)
```

and its script `proof/ideal-client-02.py`:

```python
from kit import vocab as K

def build(spec):
    t = spec.text
    c = K.card(spec)                       # canvas, background, eyebrow, neon title, caption
    cx, cy = 540, c.body_top + 300
    top, right, left = c.tri_split(cx, cy, 210)
    c.orb(top[0], top[1], 22, glow=40); c.orb(right[0], right[1], 22, glow=40); c.iri_disc(left[0], left[1], 26, 190)
    n = t["nodes"]
    K.tag(c, cx, top[1] - 88, n["top"]["title"], n["top"]["sub"], align="center", maxw=300)
    ...
    c.quote(80, cy + 300, 920, t["quote"], 30)
    return c                               # the footer is drawn on save()
```

Make a card: write the two files, then `python3 kit/render.py <card>.card.yaml` and `python3 kit/lint.py <card>.card.yaml`.

## Lint

`python3 kit/lint.py <card>.card.yaml ...`: one line per rule per card, `PASS|FAIL  <id>  <rule>  <detail>`, exit 1 on any FAIL. Failing lines name the offending text or element.

| Rule | Fails when |
|---|---|
| `fit` | a text line is wider than its `maxw` (measured with the real font), or text leaves the box it sits in |
| `words` | more than 25 on-card prose words (title, caption, eyebrow without its number, body; footer excluded), unless the spec waives. Figure labels drawn with `K.name` / `K.note` (logged `part="label"`) do not count toward the 25; instead each label may have at most 3 words (`label_words` in the skin) |
| `palette` | a colour outside the skin palette |
| `accent` | the skin accent (v4: NEON) used by more than one element. The neon title already is one |
| `margins` | a non-footer element outside the skin margin (±2 px) |
| `min-font` | text under 16 px at 1080 wide |
| `footer` | no star mark or no `findyourtoptalent.com` |
| `spec-fields` | a required spec field missing or empty, or an unknown skin |

TODO (proposed, not implemented): rule `title-claim` ([Title = the shift](../../../templates/infographic.md#title--the-shift-first-principle-sasha-2026-11-27-1625-mst), points 1 and 3). Fails when the title has no verb, or when it equals the eyebrow. Whether a title is the whole insight stays the author's self-check (point 6); lint only catches the two mechanical failures. Needs a verb test that works for EN titles first; open question: RU titles.

What lint sees: everything drawn through the vocabulary (`card.log`). Raw `c.d.*` / `c.gd.*` PIL calls inside a card script are invisible to it; use the vocabulary.

## Book sync

`python3 kit/book_sync.py --check [specs]` (no args: all specs). For a spec whose `id` is a Book id, `title` and `caption` must match `BOOK.md` and `src/data/infographicBook.ts` exactly. A spec whose id is not in the Book is `SKIP`ped. So is a spec in another `book/<dir>/` than the Book card with the same id (Nature `D01`/`D02` vs Doors `D01`/`D02`). Change the spec first, then BOOK.md and the .ts in the same PR.

## Contact sheet

`python3 kit/sheet.py kit/proof` writes `kit/proof/contact-sheet.png` (3 columns, id + title under each card). `--render` draws the cards first, `--out` and `--cols` as named.

## Book

`book/book.yaml` is the single source for the Book: chapters → sections → cards, in reading order. Each card entry is `{id, spec, status}`; title and caption come from the card's spec, never from the manifest. Status: `draft | approved | to-make` plus an optional version (`draft v4`). A chapter with `status: to-make` is a placeholder row ("coming" in the reader). Run from `docs/assets/infographics/`:

| Command | |
|---|---|
| `python3 kit/book_build.py` | render the cards whose spec, script or renderer changed, lint them, write PNGs to `book/**` and `public/infographics/book/**`, regenerate `src/data/infographicBook.ts`, the generated blocks of `BOOK.md` (contents, card lists) and `book/sheet.png`. A card whose pixels did not change keeps its file |
| `python3 kit/book_build.py --check` | write nothing; exit 1 if anything is out of sync: stale PNG, stale public copy, hand-edited generated file, card not in the manifest, lint FAIL, spec vs BOOK.md prose. Compares fingerprints (`book/book.lock.json`), not pixels, so it is machine-independent |
| `python3 kit/book_build.py --list` | the Book in manifest order |

Generated: `infographicBook.ts` (since #646 it also carries the idea layer: `BOOK_CLAIM`, each chapter's `claim`, `claimStatus`, `relates`, and a card's own `ideas`; the read-only navigator at `/book/wizard` reads them), the `<!-- book:begin … -->` blocks of `BOOK.md` (contents, idea flow, card lists), `book/sheet.png`, `book/book.lock.json`, and every PNG. Everything else in `BOOK.md` is hand-written prose.

### Idea layer (holon tree of claims, issue #580 W1)

BOOK.md is the Book's taxonomy and `book/book.yaml` its manifest, so the ideas live there, not in a second file. The Book, every chapter and every section carries:

| Field | |
|---|---|
| `claim:` | the shift, one complete thought, one line (top of the file for the Book itself) |
| `claim_status:` | `draft` (not yet signed by Sasha) or `signed`. New and seeded claims are `draft`; only Sasha's signature makes one `signed` |
| `relates:` | optional `[{to: "<chapter or section number>", kind: supports \| contrasts \| precedes \| example-of}]`; a node is addressed by its number |

A card's idea is its section's claim: a card spec gets `ideas: ["<claim>", ...]` (main idea first) only when it says something its section does not (today: the unpublished ADP cards `book/adp/B01` to `B03`, whose chapter 1 has no cards yet). `ideas:` lines are left out of the lock fingerprint (`ideas.strip_ideas`), so adding or rewording one never marks a PNG stale.

`kit/ideas.py` holds the rules and the generator; `book_build.py` runs them. `python3 kit/book_build.py --check` (and the build) fails when:
1. the Book, a chapter or a section has no `claim` or a `claim_status` outside `draft | signed` (every listed card takes its section's claim as its idea, so this is "every card has an idea");
2. a card's `ideas:` is not a list of strings, or repeats its section's claim (then the section is its idea; drop the line);
3. an unpublished card's `ideas:` names a `chapter` that is not in `book.yaml` (nowhere to sit in the tree);
4. a `relates.to` is not a number in `book.yaml`, points at itself, or has an unknown `kind` (no orphan links);
5. two nodes (Book, chapter, section, card idea) carry the same claim, ignoring case, spacing and closing punctuation.

The build writes the idea flow (the holon tree: Book > chapter > section > card idea, with relations and draft markers) into the `<!-- book:begin ideas … -->` block of `BOOK.md`; the prose around it is hand-written. A new chapter or section needs its `claim` and `claim_status` in the same edit as its title; quote BOOK.md prose or a card's own words, and mark the rest `draft`.

### Change engine (issue #580, W2)

One change to the Book, recomputed across its cards, languages and surfaces, in a version. Runbook (Wizard W1–W6, change-file format, worked example): [book-change.md](../../../templates/book-change.md). A change is a file `book/changes/YYYY-MM-DD-<slug>.yaml` (`who`, `why`, `ask` verbatim, `changes:`); `kit/book_change.py` reads it:

| Command (from `docs/assets/infographics/`) | |
|---|---|
| `python3 kit/book_change.py --plan <file>` | the impact set, writes nothing: ideas touched, cards to re-render, sections whose order changes, courses and copies that use the cards, language variants that go stale, the versions. `--json` prints it as JSON. Exit 1 and a `BLOCKED` line where the change cannot be made |

The same plan, as a preview, is computed in the browser by `src/lib/bookWizardPlan.ts` for the propose path of `/book/wizard` (issue #648, W4): **Change this** → plan → **Approve** opens a prefilled GitHub issue for `@claude` with the change file. Keep the two in step: a rule changed here changes there, and `src/lib/__tests__/bookWizardPlan.test.ts` pins the rules (including language variants listed as stale). The preview does not see a card's `text:` block or the Book's lint; the engine's `--plan` stays the authority.
| `python3 kit/book_change.py --apply <file>` | the same simulation, then: write the YAML, `book_build.py` (only the cards whose spec changed re-render), `--check`, bump versions, one changelog line per change in BOOK.md and in each touched card's header comment, and `plan:` / `result:` appended to the file. Any failure puts every file back. The file must live in `book/changes/` and have no `result:` yet |
| `python3 kit/book_change.py --history` | the changes in date order, applied or pending |
| `python3 kit/book_change.py --check` | lint of `book/changes/` (name, fields, a `result:` carries its plan and a Book version); also run by `book_build.py --check` |

Kinds: `edit-claim`, `edit-title`, `edit-caption`, `rename-term` (whole-word, in every card and every language variant), `move-card` (to another section or a new place in its own). Not yet: `split-idea`, `merge-ideas`, `add-idea`, `add-language`, `restructure`; the plan names them and stops. A wording change bumps the card's patch version (`draft v4` → `draft v4.0.1`); the Book gets a minor per change, a major when a card changes chapter. A changed claim becomes `draft` unless the request says `signed: true`.

It edits lines, so the comments in `book.yaml` and the specs stay, and it reads every edit back before it writes. It never translates (an English change lists `B01.es` and `B01.ru` as stale), never copies into the course folders, never changes a card's script and never calls an AI. The render fingerprint is unchanged: no PNG depends on the engine, and `book_change.py` is not part of any fingerprint.

### Recipe: reorder
1. Move the card's line (or a whole section) in `book/book.yaml`. Chapter numbers stay as written; a card moved into another section needs its spec's `chapter` changed to that number.
2. `python3 kit/book_build.py`.
3. Commit the manifest and the regenerated files. No PNG is re-rendered; the reader, `BOOK.md` and the sheet follow.

### Recipe: add a card
1. Write `book/<folder>/<id>.card.yaml` and `<id>.py` (see Card spec; `<id>` is the file name and the spec's `id`; `chapter` = the section number).
2. Add `- {id: <id>, spec: <folder>/<id>.card.yaml, status: draft}` where it belongs in `book/book.yaml`. A new `<folder>` needs a `<!-- book:begin cards-<folder> -->` / `<!-- book:end cards-<folder> -->` pair in `BOOK.md` if you want its list there.
3. `python3 kit/book_build.py`: it renders, lints, copies to `public/`, regenerates everything. Fix any lint FAIL it prints.

### Recipe: update a card
1. Edit the card's `*.card.yaml` (text, title, caption) or `*.py` (drawing).
2. `python3 kit/book_build.py`: only that card re-renders; it prints the mean pixel diff against the previous PNG. A title or caption change also moves the reader data and the `BOOK.md` list.
3. If the card is a law (`III.01` ...), also edit its hand-written `### III.01` section in `BOOK.md` (title, Subtitle); `--check` fails until they agree.

### Recipe: add a card the author drew (as is)
A hand drawing, a photo or any finished picture goes into the Book untouched. It is never rendered, restyled, resized, cropped or given a footer; the build only converts it to PNG (`kit/asis.py`).
1. Put the picture beside the spec: `book/<folder>/<id>.source.<ext>` (jpeg, png ...).
2. Write `book/<folder>/<id>.card.yaml` with `kind: as_is`, `source: <that file name>`, `id`, `chapter`, `title`, `caption` (`text`, `author`, `sources` are for the record). No `skin`, no `<id>.py`.
3. List it in `book/book.yaml` like any card, then `python3 kit/book_build.py`: it converts the source to `book/<folder>/<id>.png` and `public/infographics/book/<folder>/<id>.png`, records spec + source in `book.lock.json` and regenerates the rest. Changing the source file marks the card stale (`--check` fails until you rebuild).
Lint checks two things only: `spec-fields` (id, chapter, title, caption, source present) and `source-file` (the file exists). No footer, margin, palette or word rules apply. Example: `book/integrated-marketing/`.

## App icons

> Current icons are v6, see "Icons v6" below. The v1 → v3 paragraphs that follow describe the drawn formats and their rules (`ICON_RULES`, `ICON_V2_RULES`), kept for the rules tables; their `<id>.py` scripts, PNGs and `icon_shapes.py` were removed with #559.

Square icons for the course-apps (Potential, Crossing, Vision, Nature, My AI) live in [`apps/`](../apps/): `<id>.card.yaml` (`kind: icon`) and `apps/v6/` (see below). v1 drew each as before → after with a script per icon; `sheet.png` (v1), `sheet-v2.png` and `sheet-v3.png` stay as history.

Each icon is one idea as before → after: before on the left in QUIET / silver, after on the right with the one NEON accent, a bold chevron and a dawn bloom between. No text. A script builds `K`-style: `c = icon.card(spec)`, then `with c.side("before"): ...` / `with c.side("after"): ...` using `orb`, `dot`, `ring`, `path`, `fill`, `iri_fill`, `chevron` (call list in `icon.py`). The spec's `title` is the tile's **Name**, `caption` its tagline, `text.before` / `text.after` say the idea in words.

Every icon spec carries `shift:`, one phrase naming the shift the icon shows: the "after" side is the shift, the same rule as for cards ([Title = the shift](../../../templates/infographic.md#title--the-shift-first-principle-sasha-2026-11-27-1625-mst), point 7). Example: `shift: "a seed opens into a bud"`. Lint does not check it yet; new and edited icon specs add it, existing ones when next edited.

`python3 kit/lint.py apps/<id>.card.yaml` runs the icon rules instead of the card rules:

| Rule | Fails when |
|---|---|
| `palette` | a colour outside the v4 palette |
| `accent` | NEON is used by anything other than exactly one element, or that element is not on the after side |
| `margins` | an element outside the 80 px margin of the 1024 canvas |
| `stroke` | a shape under 6 px at 128 px (48 px at 1024): a line or ring by its width, a dot or orb by its diameter, a fill by `min_dim`, its narrowest span (the script states it; lint trusts it) |
| `elements` | more than 7 elements on one side, or more than 1 between them |
| `no-text` | any text drawn |
| `spec-fields` | as for cards |

`kit/ci.py` and `book_sync` pick the icon specs up like any other (`book_sync` SKIPs them: not Book ids).

### Icons v6 (issue #559, approved by Sasha 2026-11-27; the current icons)

Five apps (`potential`, `crossing`, `vision`, `nature`, `my-ai`; the id `your-ai` became `my-ai`) x four themes (`lunar`, `lapis`, `aurum`, `grayscale`). The files are finished rasters in `apps/v6/`: `<app>-<theme>.png` (1024) and `<app>-<theme>@128.png`, plus `sheet-v6.png`. Vision and Nature are code-drawn by `apps/v6/render6.py`; the other three are art. The kit does not draw v6. **Leadership** (Inspirited Leadership, 2026-12-11) is the sixth app, code-drawn by `apps/v6/render-leadership.py` with the same primitives (breath helix narrowing into one golden ray; grayscale = luminance of lunar).

The spec carries `icon_version: 6` and a `themes:` map, `<theme>: {png: v6/<app>-<theme>.png, png128: v6/<app>-<theme>@128.png}`, paths relative to the spec; `caption` is the tagline, `text.shape` says the sign in words. `python3 kit/lint.py apps/<id>.card.yaml` runs `ICON_V6_RULES`:

| Rule | Fails when |
|---|---|
| `themes` | one of the four themes is missing, or a file it names does not exist |
| `size` | a `png` is not 1024 x 1024, or a `png128` is not 128 x 128 |
| `no-text` | title, caption or `text.shape` is missing (the icons carry no words) |
| `spec-fields` | as for cards |

`kit/ci.py` skips the render step for v6 and counts a change to any of the named PNGs as touching the spec; `spec.png` is the lunar PNG (the contact sheet uses it).

On the site the same 128 and 1024 PNGs are copied to `public/apps/icons/` and shown by `src/components/AppIcon.tsx`, which picks the file by the active skin (`SkinContext`; lunar, lapis, aurum, grayscale; any other skin falls back to lunar) and masks it to a rounded square in CSS, no frame, no dial.

### Icons v3 (issue #533; replaced v1 #506 and v2 #528, itself replaced by v6)

One icon per app, files `apps/<id>.card.yaml`, `<id>.py`, `<id>.png` (1024), `<id>@128.png` (removed with #559). One simple silhouette of the result ("after" only): no arrow, no before / after, no text. A v3 spec carries `icon_version: 3` and `halo: LAV|AQUA|BLUSH|CHAMP|PEARL` (the app's own pastel). The tile is lunar ink with that pastel rising as a gradient from the bottom edge (visible at 64 px). Scripts draw everything inside `with c.side("after")`, with shapes from `apps/icon_shapes.py`.

Family rules: every line and ring is `I.WEIGHT` wide (48 px at 1024 = 6 px at 128, the lint floor, 1.5 px at 32; v2 was 64); one NEON per icon, a smaller area than the white; the iridescent sphere (`orb`, "you / the seed": Book `ideal-client-01`, `-04`, ADP `A01`, `A02`) only in Potential and My AI; the sign's longest side ~70% of the tile; `group="name"` makes repeated identical parts (ticks) count as one shape. `ring(..., soft=alpha)` adds a glow round a line.

| App | Sign |
|---|---|
| Potential | open bud: two white petals, a neon middle petal, the sphere |
| Crossing | two overlapping circles, the lens open: left a precise line with tick marks (science), right a soft glowing line (consciousness), one neon dot at the centre of the crossing |
| Vision | an eye, a neon four-point star as the pupil |
| Nature | one continuous line: a wave curling up into a crescent, the tip lit |
| My AI | the sphere, a thin tilted orbit (far half behind the sphere, near half in front), one neon satellite |

For the removed v2 / v3 icons, `icon_version: 2` and `3` shared one rule set (`ICON_V2_RULES`):

| Rule | Fails when |
|---|---|
| `elements` | more than 4 shapes (same-`group` parts count once), or anything on the `before` / `mid` side |
| `fill` | the sign's longest side is outside 62-78% of the tile (~70%) |
| `weight` | a line or ring is not exactly `I.WEIGHT` wide |

The 32 px test: `card.silhouette(32)` redraws the sign as a filled black shape. `apps/sheet-v3.png` (per app: 256, 64, 32 px and the tile mock, a shelf at 32 px) stays as history with `sheet.png` (v1) and `sheet-v2.png`; `make_sheet_v3.py` went with the v3 files.

## Figures: full-colour photos (from 2026-11-27)

Rules 8 and 9 of [Title = the shift](../../../templates/infographic.md#title--the-shift-first-principle-sasha-2026-11-27-1625-mst) (Sasha, 16:37 MST). The card stays the standard `K.card(spec)` in the v4 skin: eyebrow, neon title, caption, footer, fonts, sizes and margins do not change. Only the figure area changes: a full-colour photoreal image of a natural form replaces plain geometric shapes, and the idea's structure is placed on the form (five steps at the five ribs of a five-ribbed flower, a cycle as a circle, "You" at the centre). Lighting may carry mood. The photo is not recoloured or tinted; a soft fade of its edges into the card background is fine. Photos sit next to the cards in `photos/` (ADP: `book/adp/photos/`, e.g. `B01-flower-moon.jpg`). Labels still use `K.tag` / `K.name` / `K.note` and the 3-word label limit. Worked example: ADP Body B01–B03 (#569).

TODO (not implemented): the vocabulary has no photo call yet, so a photo is pasted with raw PIL in the card script and lint does not see it (see "What lint sees"). A `K.photo(path, fade=...)` call that logs the image is the proposed fix; until then, a card that is edited keeps the standard format and uses the photo as its figure. Cards drawn with geometric figures stay as they are until edited.

## Old scripts

`fyt_style.py` stays at its path and API (`import fyt_style`, `fyt_style.footer(a)`); it forwards to `kit/mpl.py`. `speedrun-matching/make.py` renders byte-identical PNGs.

## CI

`infographics.workflow.yml` runs on PRs touching `docs/assets/infographics/**`: kit self-test (`python3 -m unittest discover -s docs/assets/infographics/kit -p "test_*.py"`), then `kit/ci.py` (render the touched cards, lint, `book_sync --check`, contact sheet), then uploads `kit/out/contact-sheet.png`. It must be moved to `.github/workflows/infographics.yml` (the Claude GitHub App cannot write there). The staged copy also runs `book_build.py --check` and uploads `book/sheet.png`; it triggers on `src/data/infographicBook.ts` and `public/infographics/book/**` too.

## Migrating a card

Only when it is edited. Copy the engine-v4 function into `<card>.py`, swap `V4(...)` for `K.card(spec)`, move every string into the spec, add `parity`, run `compare.py` (expect 0.0000), then lint. Legacy cards will need `max_words`.

---
Template: infographic v2.0 · Version: docs patch · Shift check: the title names the shift
Template change: infographic v1.1 → v2.0: Modules section added to the kit README (registry, `modules.py` commands, card spec = chosen modules + content, module rules); `modules.py` row in the file table (issue #580, L0)
