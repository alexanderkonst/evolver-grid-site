# Brand element change: change one modular brand element across the whole site, nothing left behind

**DRAFT — awaiting Sasha's approval**

> Button (= the result), candidate: **One brand element changed everywhere it lives, nothing left pointing at the old one.** Source: Sasha, 2026-12-08 21:28 MST, issue #678 (tagline `YOU` / `be original.` → `the original` / `ME`; he asked for the recipe to be recorded as the work happens). Base: `docs/05-reference/brandbook.md` §Logo Change SOP (Day 121, the earlier logo recipe) and [site-routing-change.md](./site-routing-change.md) (same shape for places and routes). Not yet in [template-router.md](./template-router.md) or [README.md](./README.md): per the router's rule 4 it is not live until it has a row in both, added on approval.
>
> *Nothing here is new doctrine. Every step comes from a source named in §9 or from the first run (issue #678, phase 1). The worked example is that run. Where the text says «not yet run», it has only been run to the end of the spec step.*

## Meta-description
- **Level / parent:** L2 · Ops & Agents · parent: [spec-handoff.md](./spec-handoff.md)
- **Lens:** Blueprint (where one element lives: text, pixels, tags, tests, docs) with Causal (one decision, every place it reaches)
- **Shift carried:** Craft (nearest 115). The brand stays one thing while it changes.
- **Before → after:** a brand element is changed in the places the agent happened to grep, and the rest of the site, the share previews and the posts keep the old one · one audit lists every place with its source, a scope fixes what may change, each package has a check a reviewer can run, images are rebuilt from their sources, and the result is verified where a visitor sees it
- **Siblings:** [site-routing-change.md](./site-routing-change.md) (renames a place), [spec-handoff.md](./spec-handoff.md) (the issue and its DoD), [qa-pass.md](./qa-pass.md) (checking a screen), [calibration.md](./calibration.md) (return a thing to its etalon), [linguistic-etalon.md](./linguistic-etalon.md) (choosing the words), [roasting.md](./roasting.md)
- **Status · last reviewed:** DRAFT v0.1 · 2026-12-09 · written from phase 1 of #678 (audit, scope and DoD done; regenerate, verify and publish **not yet run**)

## What it is, in one sentence
Change one modular brand element (a tagline, a logo, a name, a colour mark) by auditing every place it lives, fixing the scope with the owner's yes, writing a checkable DoD per small package, rebuilding every image from its source, verifying where a person sees it, and publishing so outside caches let go.

*Plain words.* **Brand element:** one separable part of the brand that appears in many places (here: the two-line tagline). **Place:** one location where the element lives as text, pixels, a tag, a test, a doc or a rendered post. **Source of an image:** the file, script, template or prompt it is produced from. **Package:** one small change, one PR.

## Rules
1. **Pixels first.** Search for the text and then look at every image. An element baked into a raster has no string to grep. In #678 the tagline was text in 0 places in the game flow and pixels in 5 files.
2. **A decision with a date and a time.** The change is Sasha's quoted words. Core flows (title, intro, reveal, entry, themes) change only the exact thing he approved; the PR quotes his yes.
3. **Audit before scope, scope before work.** No file is edited until the audit table exists and the scope names what is in and out.
4. **Phase 1 changes nothing.** The first PR is docs only: the audit, the spec, the open questions. Phase 2 starts on the owner's yes.
5. **Keep keys and file names.** Replace the content under the old name unless renaming is the point. A rename touches imports, tests and templates; make it its own package.
6. **Same sources, same formats, same sizes.** Rebuild each image from its source in the format and size it has today. No new design. If the source does not exist, that is a blocker to name, not a gap to fill by redrawing.
7. **Cached outside copies get a new URL.** A share preview (OG image) is cached by address. Add a new file with a bumped number; keep the old one (`brandbook.md` §Logo Change SOP).
8. **Historic is left as is.** Dated logs, archive, research and already-posted content are snapshots: list them, do not edit them.
9. **Tests are updated, never weakened.** Same number of assertions, same strictness, new fact.
10. **Ambiguity goes to «Open questions» with a default.** Do not guess; do not stop either: write the default so a plain "go" starts the work.

## Steps (the recipe)

| # | Step | Do | Output | Gate |
|---|---|---|---|---|
| 1 | **Frame** | Quote the decision (who, when, exact old and new text). Read the CLAUDE.md pointers: router, glossary, task card. Name the template followed. | one paragraph + the template line | exact strings quoted; the card or its absence noted |
| 2 | **Audit** | `git grep -i` the old element in every spelling, language, casing and split-across-lines form, plus the file names that carry it. Then find every **importer** of each asset. Then **open every image** (app assets, `public/`, OG, favicons, posters, social renders). Each occurrence is one row: path, line/element, kind, current exact text, proposed text, risk. For each image: the source, format and size. | `audit.md` | every row has a path; every image was opened by eye, not assumed; a «not carrying it (checked)» list exists |
| 3 | **Split live from historic** | Separate rows to change from dated snapshots to leave. List the latter without proposing edits. | two lists | no edit proposed to a log, archive or research file |
| 4 | **Find what the grep cannot see** | Ask: where does the visitor actually meet it? (#678: the title screen does not show the tagline; the first-run intro and the rail do.) Ask: does each image have a source in the repo? | a «what changes the plan» block | each surprise is named and linked to an open question |
| 5 | **Scope** | In / out, explicit. Out always includes: any other change to the same screens, themes, entry flow, historic files. Add per-rule checks (exact strings, keep names, same sizes). | `spec.md` scope | an agent can tell for any file whether it may be touched |
| 6 | **Language decision** | Propose options for each other language; mark **DECISION FOR SASHA**; do not pick. Include «do not translate» as an option. | options table per language | none picked by the agent |
| 7 | **Packages and DoD** | Split into small independent packages, one PR each. Each has a DoD a reviewer can check: exact strings (with `git grep` before/after), screenshots at 375 px and 1440 px, OG preview check where tags change, tests updated, no other diff in core flows, qa and kit checks green or a failure proven pre-existing on `main`. | work-package table | every row is checkable without asking the author |
| 8 | **Risks and rollback** | Per risk: effect, mitigation. State what a revert restores and what it cannot (outside caches). | table | one revert per package |
| 9 | **Owner's yes** | Open questions answered or defaulted. Phase 1 PR merged. Phase 2 packages opened as drafts. | decision comment | blockers (e.g. missing masters) closed first |
| 10 | **Regenerate** | For each image: rebuild from its source in the old format and size, same canvas, padding, fonts, colours. Scripted renders are re-run (social templates); baked rasters come from the masters. Old files stay until nothing references them. | new files | `file` output matches old format and dimensions; weight within limits; side-by-side in the PR |
| 11 | **Verify** | Run the checks fresh and paste output (`.claude/skills/verification-before-completion`). `git grep` shows the old element only in comments and historic files. Screenshots at 375 and 1440 px of each screen that carries it. OG debugger and a real messenger paste for the share image. | evidence in the PR | no claim without output |
| 12 | **Publish** | Merge on green + DoD. Publish. Open the live page. Re-check the share preview from the live URL. | live check | the live page shows the new element |
| 13 | **Close** | Update this file from what the run taught; log the trace. | change log line | status line moved from DRAFT only by Sasha |

## Where a brand element lives (check every row)

| Kind of place | How to find it | Typical fix | #678 example |
|---|---|---|---|
| UI text and i18n | `git grep -i` in `src/` and each `locales/<lang>/` | edit all languages, same key set | six `youpage.*` strings, held for a decision |
| `alt` / `aria-label` text of an image | importers of the asset | edit the string | `alt="YOU — be original."` on 11 `<img>` |
| Baked raster in the app | open each `src/assets/` image of the family | rebuild in place, same name | four lockups |
| Share preview (OG, Twitter) | `index.html`, `src/components/SEO.tsx`, per-page `ogImage` props | new file + both references | `opengraph-image-v4.png` → `-v5` |
| Favicons, PWA icons | `index.html`, `site.webmanifest` | check by eye; often the mark alone | emblem only: no change |
| Social templates and rendered posts | `docs/08-content/**` templates, scripts, rendered PNGs | re-run the script; AI-edited posters are re-rolls | `render.mjs` (57 PNGs), HTML posters |
| Docs that describe the element | `git grep` in `docs/` outside logs/archive | edit live docs only | `iconic_spec.md` |
| Tests | `git grep` in `src/**/__tests__`, `e2e/` for the text **and the file names** | update to the new fact | one test asserts a file name |
| Historic | logs, archive, research, posted content | leave | `docs/09-logs`, `docs/archive` |

## Template (the etalon of the result)
A finished change has, in this order:

| # | Part | What it holds | Check |
|---|---|---|---|
| 0 | **Decision** | the quote, date and time | exact strings |
| 1 | **Audit** | one table of places; images with source, format, size; live / historic split; totals | all images opened |
| 2 | **Spec** | scope in/out; rules; language options; images rebuilt; packages with DoD; risks and rollback; open questions | each package checkable |
| 3 | **PRs** | one per package, drafts, each quoting the decision | no other diff |
| 4 | **Evidence** | `git grep` before/after, screenshots at 375 and 1440 px, OG preview, test output | fresh output |
| 5 | **Trace line** | `Template: brand-element-change v0.1 · Version: vX.Y · Shift check: yes / no / unknown` then «Template change: …» or «none» | filled |

## Where it breaks
- **Grep-only audit.** It misses every baked image. Open them.
- **No source for the image.** The recipe says «rebuild from the existing source»; if none is in the repo, the first open question is where the masters are. Do not redraw.
- **Cache.** Overwriting an OG file does nothing for people who already shared the link.
- **A different product wears the old element as its name.** (#678: `/you` is named after the tagline.) Hold it behind its own question and its own PR.
- **The visible place is not where the element is.** Check where the visitor actually meets it before scoping «the start screen».
- **Scope creep in a core flow.** Fix the element; leave neighbours alone, even if they look wrong.
- **Weak verification.** «Looked fine» is not evidence; screenshots and command output are.

## Definition of done (for one run of this recipe)
1. The decision is quoted with date and time.
2. The audit has one row per place and every image was opened and has its source, format and size (or «no source»).
3. Historic files are listed and untouched.
4. The scope names what is out, including the core flows.
5. Each package has a DoD checkable by a reviewer.
6. Language options are proposed and not picked.
7. Open questions carry defaults.
8. After phase 2: old element absent outside comments and historic files; screenshots at 375 and 1440 px; OG preview confirmed; tests updated and green; qa and kit checks green or failure shown on `main`.

*Check that this template works (meta-template §9):* a fresh agent given only this file and a new element (for example a different mark) produces an audit and spec of the same shape without asking anything the repo holds. **Not yet run cold.**

## Proposed terms (draft)
None needed so far. Used only existing words: *tagline*, *lockup* (already used in the repo's `brandbook.md` and component names), *etalon*, *OG*. If a name is wanted for the family «modular brand element», ask Sasha; none is invented here.

## Extensions
*(empty: reserved for sub-parts for other modular site elements, added when each is first run.)*

## 9. Genealogy
- Issue #678, phase 1 (this run): `docs/specs/tagline-the-original-me/audit.md`, `spec.md`.
- `docs/05-reference/brandbook.md` §Logo Change SOP & Checklist (2026-07-11, Day 121): the principle, the OG rename rule, the padding rule, the asset-production notes.
- [site-routing-change.md](./site-routing-change.md): «rename the label, keep the key», one issue one diff, hard lines need Sasha's yes.
- [holonavigation.md](./holonavigation.md): the format of this file (meta-description, wizard/steps, template, where it breaks, DoD).
- `CLAUDE.md` §Templates first, §Verify before claiming, §Task cards.
