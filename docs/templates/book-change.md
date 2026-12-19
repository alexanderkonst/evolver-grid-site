---
protocol: etalon/v1
id: book-change
button: "One change, the whole Book recomputed, in a version"
version: 1.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A Book where a change is a file: every card, language and page that uses it is recomputed in a new version"
calibration: "After a change, book_build --check prints in sync, lint PASS, and the change file holds the plan and the result"
attunement: "Plan the change as a dry run, then apply only what the plan said and rebuild"
input: "The ask verbatim, from Sasha's words or the issue, written as a change file with who, why and ask"
output: "The change replayed across every card, language and surface that uses it, in new versions, with a replayable history"
examples: []
feeds: []
shift: "Craft (nearest 115)"
summary: "One change to the Book of Psychoactive Infographics recomputed across its cards, languages and surfaces: a change file (`book/changes/`), `--plan` (the impact set, writes nothing), `--apply` (edit, re-render only what changed, bump versions, log), Wizard W1–W6"
status: "v1.0 (2026-11-28; issue #580 L2)"
when:
  - task: "A change to the Book that reaches several cards, languages or surfaces: a wording, a term, a claim, a card moved to another section (plan, apply, versions, history in `book/changes/`)"
    at: "v1.0 (engine `docs/assets/infographics/kit/book_change.py`)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Template · Book change · v1.1 (2026-12-02)

How one change to the *Book of Psychoactive Infographics* (a better wording, a card in a better place, a new term, a sharper claim) reaches every card, every language and every surface that uses it, fast, checked and in a version. The Book's contents stay in one place, [docs/assets/infographics/BOOK.md](../assets/infographics/BOOK.md); the change engine only edits what that page's manifest [book.yaml](../assets/infographics/book/book.yaml) and the card specs say, and then runs the build. Code and commands: [kit/README.md → Change engine](../assets/infographics/kit/README.md#change-engine-issue-580-w2); the card format it edits: [infographic.md](./infographic.md).

Source: Sasha, 2026-11-28 11:05 CST, dictated (paraphrased in issue #580): a Wizard, for him first and AI agents second, so that any change to the content or structure of the Book is recomputed across the whole Book fast and optimally: the individual cards change, each card lands where it belongs, and it all happens in versions. This template is the second layer of that epic (L2, W2). The first is the idea layer (claims in book.yaml, W1); the third is the Wizard screen: the read-only navigator (W3) and its propose path (W4, [The Wizard screen](#the-wizard-screen-propose-path-w4) below).

## Meta-description
- **Level / parent:** L2 · Content & Transmission · parent: [meta-template.md](./meta-template.md)
- **Lens:** Causal (one change, its whole consequence, named before anything is written) with Unity (a card, its caption, its claim and its languages say one thing)
- **Shift carried:** Craft: a Book where a change is a file, not a hunt. Today an edit means remembering which cards, which languages, which pages, which copies; here the plan lists them first and the apply does only what the plan said. **check:** after a change, `python3 kit/book_build.py --check` prints «in sync, lint PASS», and the change file holds the plan and the result.
- **What emerges:** a replayable history of the Book: `book/changes/*.yaml` in date order is every change, who asked, why, the ask in his words, what was affected and what happened.
- **As a part of the whole:** the change layer of the holonic Book: ideas (claims) above, cards below, languages beside; one change moves all three together.
- **Siblings:** [infographic.md](./infographic.md) (the card constructor; a change to a *module* follows its runbook "Changing a module", not this one), [course-update.md](./course-update.md) (a source in → new cards; the cards it adds are not changes of existing ones), [spec-handoff.md](./spec-handoff.md) (the issue that asks an agent for a change)
- **Status · last reviewed:** v1.1 · 2026-12-02

### Awakened holon: four fields (§6a)
- **Input:** The ask, verbatim, from Sasha's words or the issue: a claim, a card (title, caption), a term, or the place of a card; written as a change file `book/changes/YYYY-MM-DD-<slug>.yaml` with `who`, `why`, `ask` (Wizard W1).
- **Output:** The change replayed across every card, language and surface that uses it, in new versions; `book/changes/*.yaml` in date order is the replayable history of the Book.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** L2 · Content & Transmission, parent [meta-template.md](./meta-template.md); the change layer of the holonic Book (ideas above, cards below, languages beside); siblings [infographic.md](./infographic.md), [course-update.md](./course-update.md), [spec-handoff.md](./spec-handoff.md).

## 0 · Wizard (change the Book)
| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 | Name the object and its level: a claim (Book, chapter, section), a card (title, caption), a term, or the place of a card. Write the ask verbatim | Sasha's words or the issue; BOOK.md contents and idea flow | `book/changes/YYYY-MM-DD-<slug>.yaml` with `who`, `why`, `ask`, `changes:` | `python3 kit/book_change.py --check` has no line for it |
| W2 | Plan it (dry run) | the change file | the impact set on screen: ideas touched, cards to re-render, cards that move, sections whose order changes, courses and copies that use the cards, language variants that go stale, versions | `python3 kit/book_change.py --plan <file>` exits 0 and writes nothing; no `BLOCKED` line |
| W3 | Read the plan against the ask: is this the whole consequence, and is it what he meant? Where the plan lists stale variants, decide who translates | the plan, the ask | the plan accepted, or the change file corrected and W2 again | the requester's yes, or the ask itself covers it (a claim or an approved card is never changed on the agent's own word) |
| W4 | Apply | the accepted plan | edited YAML, re-rendered cards, regenerated reader data and BOOK.md blocks, versions bumped, one changelog line per change, the plan and result appended to the change file | `python3 kit/book_change.py --apply <file>` exits 0; on any failure it has put every file back |
| W5 | Do what the plan listed and the engine does not: translate the stale variants, copy re-rendered PNGs into the course folders, edit the lines of a course that quote the old wording | the `STALE` and `REFRESH` lines of W4 | the variants and copies current | `python3 kit/book_build.py --check` and `python3 -m unittest discover -s docs/assets/infographics/kit -p "test_*.py"` green; the PR names the cards whose PNG changed |
| W6 | Write the trace line and «Template change: …» in the PR; ask Sasha's yes before a card goes `approved` | the change file, the contact sheet | the PR | his yes is in the issue or the chat; never implied |

Branches: a change inside one claim → W1, W2, W4, W6 (no PNG moves). A move only → W1–W4, W6. A change that needs a kind the engine lacks (below) → do it by hand with the YAML recipes in the kit README, then still write the change file, `result:` by hand, so the history has it. Two questions at most, each with a default: "which cards?" (default: every card that contains the term; the plan lists them) and "does the claim change with the wording?" (default: no, it stays and is checked at W3). Short form: **a change to the Book, replayable, in a version = W1 → W2 → W3 → W4 → W5 → W6.**

## The change file
`book/changes/YYYY-MM-DD-<slug>.yaml`, the date is the day the change is asked for. Plain YAML, written by an agent or by the Wizard screen.

```yaml
who: Sasha                 # who asked
why: one line              # the reason
ask: "the ask, verbatim"   # his words, quoted, not summarised
changes:                   # applied in this order; each is one version step of the Book
  - kind: edit-caption
    card: B03
    to: "A battery runs out. …"
```
`--apply` appends, under a banner, `plan:` (the plan as it was approved) and `result:` (the date it was applied, the Book's new version, the cards re-rendered and whether their pixels changed, the stale variants, the surfaces to refresh, the files edited). A file with a `result:` is applied; it is never applied twice, and a later correction is a new file. Applying the files in name order to the Book as it stood before them gives the Book as it is now.

| kind | Fields | What it edits | Card version | Book version |
|---|---|---|---|---|
| `edit-claim` | `node` (`book`, a chapter or a section number), `to`, optional `signed: true` | the `claim:` line in book.yaml; the claim becomes `draft` unless the request says `signed: true` (his yes) | none | minor |
| `edit-title` | `card` (a Book card, or a variant such as `B01.es`), `to` | the spec's `title:`; an `ideas:` line that was the old title follows it; a law's `### ID · Title` line in BOOK.md follows | patch | minor |
| `edit-caption` | `card`, `to` | the spec's `caption:`; a law's `- Subtitle:` line follows | patch | minor |
| `rename-term` | `from`, `to`, optional `lang`, optional `in` (list of `title`, `caption`, `text`, `claims`) | whole-word, case-sensitive, in the title, caption and `text:` block of every card of the Book and of its language variants, and in the claims. `lang: es` limits it to that language | patch per card | minor |
| `move-card` | `card`, `to` (a section number), optional `before` or `after` (a card id) | the card's line in book.yaml; `chapter:` in its spec and its variants' specs | none | minor inside a chapter, **major** to another chapter (a restructure) |

Not supported yet: `split-idea`, `merge-ideas`, `add-idea`, `add-language`, `restructure`. The plan names them and stops; do them by hand and record them in a change file with the YAML recipes of the kit README.

**Versions.** A card's status in book.yaml (`draft v4`, `approved v3.4`) carries its version. Wording change = patch: `draft v4` → `draft v4.0.1`, `approved v3.4` → `approved v3.4.1`. A change of the figure or of the card's structure is a minor (`v3.4` → `v3.5`) and is made by hand today, with the card's script. The Book's version is in the first line of BOOK.md (`# … · v0.14.1 (2026-11-29)`): minor per change in the file (`v0.14.1` → `v0.15`), major for a restructure (`v0.14.1` → `v1.0`); each change adds one line under `## Changelog` in BOOK.md and one line in the header comment of each card spec it touched.

## The Wizard screen: propose path (W4)
`/book/wizard` (not linked from the game, intro, reveal, themes, quiz or map) walks the Book by holon level; **Change this** on any node is W1 and W2 done for a person who does not use a terminal:

1. **The short form.** What kind of change (the claim, a card's title or caption, a card's place, a word everywhere), the new wording, the ask in his words (kept verbatim), why, who. A card with language variants shows them as one card with it (below).
2. **The plan.** The impact set of the table below, computed in the browser from the reader data by `src/lib/bookWizardPlan.ts`, the same rules as `--plan`. It writes nothing and calls no AI.
3. **Approve.** Opens a prefilled GitHub new-issue link for `@claude` carrying the request as `book/changes/YYYY-MM-DD-<slug>.yaml` and the plan the screen showed; a person presses Submit there. `@claude` then runs the engine's own `--plan` (the authority; if it is `BLOCKED` or reaches more than the preview said, it stops and says so), applies, does the W5 steps and opens the PR. No direct write from the browser.

What the preview cannot see (it says so on screen, under "Not checked here"): a card's `text:` block, the Book's lint (manifest, idea layer, module rules, card word count and margins) and the exact files edited. A `rename-term` is therefore previewed on titles, captions and claims only.

**Languages (L4).** A card's language variants (`B01.es`, `B01.ru`) are one card with `B01`. A wording change to `B01` lists every variant as STALE in the plan; translation is a step of the plan, never silent. The form lets the requester write a variant's wording in the same request (it becomes its own `edit-title` / `edit-caption` change on `B01.es`, which renders it); left empty, the variant stays stale and translating it is the next change.

## What the plan shows (the impact set)
| Line | Meaning |
|---|---|
| `idea:` | the claim that changes, and the cards that take it as their idea (a card's idea is its section's claim) |
| `cards to re-render` | the cards whose spec changed in a way that matters to the build (a claim edit moves none). The build re-renders only these |
| `sections whose order changes` | each section's cards before and after |
| `language variants now STALE` | the variants of every card whose wording changed, unless the same file changes them too. The plan says translation is a step; the engine never translates |
| `other surfaces` | the course data (`src/data/courses/*.ts`) that names the card's image and the copies the courses serve (`public/infographics/courses/**`); these are refreshed by hand (W5) |
| `versions` | the Book and each card, before → after |
| `warnings` | an approved card is being reworded; a section would be left empty; the eyebrow names the old section; a term also appears in specs outside the Book (left alone) |
| `BLOCKED` | something would break: an unknown card, a section to-make as a target, a duplicate claim, a lint rule of the Book that would fail, text that cannot be edited safely. Nothing is written |

`--plan` and `--apply` run the same simulation on an in-memory copy of the files, so the plan cannot promise what the apply will not do. The result is checked with the rules of `book_build.py --check` (manifest, idea layer, module rules) before anything is written; only problems the change would add count. The lint on the drawn card (word count, margins, footer) runs at `--apply`, when the card is rendered; if it fails, every file is put back and the run says so.

## Rules
1. **A change is a file.** Nothing is edited first and written up after; the file is the request, the plan and the history.
2. **Plan before apply, every time.** The apply refuses a file with a `BLOCKED` plan.
3. **The engine edits text, not pictures.** It never changes a card's script. A change of the figure is a change of the script, a minor version of the card, by hand.
4. **Claims need Sasha's signature.** A changed claim is `draft` unless the request carries `signed: true`. An approved card reworded by an agent is a warning in the plan and a yes at W6.
5. **No silent translation.** An English change lists the variants as stale. The variant is changed by its own change (`edit-title` on `B01.es`), which renders it.
6. **Nothing outside the Book moves by itself.** Course copies, course data and the PR are listed and done as steps.
7. **Applied files are history.** Never edit a file with a `result:`; write the next change.

## Anti-patterns
- Editing book.yaml and specs by hand for a wording change that touches several cards. The plan exists so that none is forgotten.
- Rewording a claim to fit a caption. The claim is the shift; the caption says how or why.
- `rename-term` for a word that is also an ordinary word in a card ("mirror" in a mirror image). Plan it first and read the card list; `in:` narrows it.
- Applying a plan with stale variants and leaving them: the Book then says two things in two languages.

## Worked example (2026-11-28, the shipped example `kit/fixtures/change-example.yaml`)
Ask (an example, not a request): «B03: shorter caption, the same thought.» The file:

```yaml
who: Sasha
why: Example for the runbook. Shorter second sentence, same thought.
ask: "B03: shorter caption, the same thought"
changes:
  - kind: edit-caption
    card: B03
    to: "A battery runs out. A river stays full while it flows. Tired means blocked: clear the blocks first."
```
`python3 kit/book_change.py --plan kit/fixtures/change-example.yaml` prints, on the Book of 2026-11-28:
```
change change-example · asked by Sasha
  1. edit-caption: caption of B03: …
       was: A battery runs out. A river stays full while it flows. Tired means blocked: remove before you add.
       now: A battery runs out. A river stays full while it flows. Tired means blocked: clear the blocks first.
warnings:
  - change 1: B03 is approved: the new caption is not approved until Sasha says so (the request carries his ask)
cards to re-render (1): B03
sections whose order changes: none
language variants stale: none
other surfaces that use the affected cards:
  B03: src/data/courses/activateYourDormantPotential.ts:120
  B03: public/infographics/courses/activate-your-dormant-potential/B03.png
versions: Book v0.11.1 -> v0.12; B03 approved v1 -> approved v1.0.1
files edited: BOOK.md, book/adp/B03.card.yaml, book/book.yaml
```
Read at W3: one card, no language variant, the course names the image and holds a copy. Had the card been B01, the plan would also list `B01.es` and `B01.ru` as STALE. At W4 the apply edits those three files, re-renders B03 only, regenerates the reader data and the BOOK.md blocks, writes `v0.11` and one changelog line, and appends `plan:` and `result:` to the file. At W5 the PNG is copied over the course copy. The example file is not applied: it lives in `kit/fixtures/`, not in `book/changes/`.

## Trace line and genealogy
`Template: book-change v1.0 · Version: <the Book's version after the change, e.g. Book v0.12> · Shift check: <yes / no / unknown: --check green and the change file holds plan and result>` goes in every PR that applies a change.

| Source | Date | What it contributed |
|---|---|---|
| Sasha, issue #580 (the Holonic Book Wizard epic) | 2026-11-28 11:05 CST | the ask: any change recomputed across the whole Book, in versions, for him first and agents second |
| `kit/book_build.py` and the idea layer (`kit/ideas.py`) | 2026-11-25 / 28 | what the engine calls to re-render and check; the claims it edits |
| [infographic.md](./infographic.md) "Changing a module" | 2026-11-28 | the runbook for module changes, which this one leaves to it |

## Changelog
- v1.1 (2026-12-02): the Wizard screen's propose path and languages: Change this → plan (client-side, same rules as `--plan`) → Approve opens a prefilled issue for `@claude` (issue #648, W4).
- v1.0 (2026-11-28): first version. Change file format, five kinds (`edit-claim`, `edit-title`, `edit-caption`, `rename-term`, `move-card`), `--plan` / `--apply`, versions, history (issue #580, W2).

---
Template: book-change v1.1 · Version: docs v1.1 · Shift check: the plan names every card, language and surface before a file is written
Template change: book-change v1.1 (the Wizard screen's propose path and languages, issue #648 W4; v1.0 was new: issue #580 W2 (restart of #600 on main, issue #628): engine `kit/book_change.py`, history `book/changes/`, linked from infographic.md and kit/README.md)

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
