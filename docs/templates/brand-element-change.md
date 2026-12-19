---
protocol: etalon/v1
id: brand-element-change
button: "One element changed, everywhere it lives, nothing left behind (candidate label)"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: spec-handoff
etalon: "One modular brand element is changed across the whole site and a search for the old one finds only rows marked history"
calibration: "After the last package, searching for the old element returns only history rows, and a fresh agent can run W1 to W7 from the file"
attunement: "Audit every occurrence, spec the scope, change it in small packages that each prove themselves, then verify the publish"
input: "The issue and Sasha's quoted decision: the element, its old and new exact text, the languages, whether it sits on a core flow"
output: "An audit table of every occurrence, a spec with scope and per-package DoD, small PRs that each prove themselves, a verified publish"
examples: []
feeds: []
shift: "Craft (nearest 115)"
summary: "One modular brand element (tagline, game title, name, lockup, share image) changed across the whole site: audit by string and by pixels, scope, DoD, images rebuilt from their sources in the same formats and sizes, verify, publish, search again; Wizard W1–W7; reuses spec-handoff, qa-pass, site-routing-change, linguistic-etalon, name-vibration, infographic / book-change"
status: "**DRAFT — awaiting Sasha's approval** (v0.1, 2026-12-09; worked examples: game title #675 → PR #676, tagline #678)"
when:
  - task: "Change one modular brand element across the whole site (a tagline, the game title, a name, a lockup, a share image): audit every place incl. images → scope → DoD → rebuild images from their sources → verify → publish. **DRAFT, awaiting Sasha's approval**"
    at: "(DRAFT v0.1; first runs: game title #675 → PR #676, tagline #678)"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Brand element change: one modular element, changed across the whole site

**Status: DRAFT — awaiting Sasha's approval.** Not yet run cold by a second agent, not yet confirmed by Sasha. Registered as DRAFT in [template-router.md](./template-router.md) and [README.md](./README.md) (meta-template §7.3).

> Button (= the result), candidate, awaits Sasha and the [linguistic-etalon.md](./linguistic-etalon.md) check: **One element changed, everywhere it lives, nothing left behind**. Source: Sasha, 2026-12-08 21:28 MST, issue #678 (tagline «YOU / be original.» → «the original / ME», corrected by Sasha on 2026-12-08 23:14 MST to «original / ME» (no article); «Record, as this work happens, the reusable recipe for changing one modular brand element across the whole site»); additions 21:30 MST (the game title as a second worked example; «Build the etalon with the etalon for creating etalons»). Template: [meta-template.md](./meta-template.md) §9 (Wizard + Template). Routed by [template-router.md](./template-router.md).
>
> *Nothing here is new doctrine. Every step reuses an existing etalon (§1) or a fact read in this repo (the two worked examples, §4 and §5). Where a line is a reading of PR #676 or of the audit, it says where it comes from. Any word that is mine is listed under «Proposed terms (draft)» and is not canon.*

## Meta-description
- **Level / parent:** L2 · Ops & Agents · parent: [spec-handoff.md](./spec-handoff.md) (same parent as [site-routing-change.md](./site-routing-change.md), which does this for places and routes)
- **Lens(es):** Blueprint (every place the element lives, as one table) with Causal (audit → scope → DoD → regenerate → verify → publish)
- **Shift carried:** Craft (nearest PST 115 Articulation Is the Mechanism of Growth). It carries no shift in a person; it is the craft that lets a brand word, mark or title evolve without leaving the old one alive somewhere. · **check (of the template, not of a person):** after the last package, a search for the old element returns only rows the audit marks «history», and a fresh agent can run W1–W7 from this file without asking what a source holds
- **What emerges:** an audit table (every occurrence, pixels included), a spec with scope and per-package DoD, small PRs that each prove themselves, a verified publish
- **As a part of the whole:** the Meta-Template's cycle (transmission → router → apply → roast → edit) applied to the brand layer: one element of the whole is changed and the whole is re-read so it stays one thing
- **Siblings / repeats:** [site-routing-change.md](./site-routing-change.md) (a place or route; the rules «rename the label, keep the key», «hard lines need Sasha's yes»), [spec-handoff.md](./spec-handoff.md) (the issue and the PR), [qa-pass.md](./qa-pass.md) (the check), [linguistic-etalon.md](./linguistic-etalon.md) (the word), [name-vibration.md](./name-vibration.md) (when the element is a name), [infographic.md](./infographic.md) and [book-change.md](./book-change.md) (when the element also sits in the Book's cards), [calibration.md](./calibration.md) (the wider return-to-etalon), `docs/05-reference/brandbook.md` §«Logo Change SOP & Checklist» (the existing checklist for a logo)
- **Version:** v0.1 · last changed 2026-12-09 · change log: v0.1 = first draft, written while phase 1 of issue #678 ran (audit and spec: [docs/specs/tagline-the-original-me/](../specs/tagline-the-original-me/)); second worked example reconstructed from PR #676
- **Status · applied in · last reviewed:** DRAFT v0.1 · worked examples: tagline (#678, phase 1 and phase 2 built; images await Sasha's yes) and game title (#675 → PR #676, merged) · 2026-12-09

### Awakened holon: four fields (§6a)
- **Input:** The issue and Sasha's quoted decision: the element (tagline, title, name, mark, share image), its old and new exact text, the languages, and whether it sits on a core flow (Wizard W1); at most two questions, each with a default.
- **Output:** An audit table (every occurrence, pixels included), a spec with scope and per-package DoD, small PRs that each prove themselves, and a verified publish.
- **Examples:** pending (two real anonymized results of completed runs, anonymous by default)
- **Place:** L2 · Ops & Agents, parent [spec-handoff.md](./spec-handoff.md); sibling of [site-routing-change.md](./site-routing-change.md); reuses [qa-pass.md](./qa-pass.md), [linguistic-etalon.md](./linguistic-etalon.md), [name-vibration.md](./name-vibration.md), [infographic.md](./infographic.md), [book-change.md](./book-change.md) and [calibration.md](./calibration.md) (§1 reuse map).

## What it is, in one sentence
A brand element (a tagline, a title, a name, a mark) is changed in one pass: find every place it lives, including the ones made of pixels; fix the scope and the Definition of Done before touching a file; rebuild images from their existing sources; verify; publish; search again for the old one.

*Plain words.* **Brand element:** one modular part of the public identity that appears in many places (a tagline, the game title, a lockup, a share image). **Occurrence:** one place the element lives, with its path, kind and exact text. **Pixels vs strings:** an element can live as text (code, i18n, meta) or only inside an image; a text search finds only the first. **History:** a dated document or artifact that records what was true then; it is left as is. **Etalon:** the reference form a thing is checked against; the word stays untranslated ([glossary](../canon/glossary.md)).

## How this etalon was built (meta-template steps followed)
Sasha's instruction: build the etalon with the etalon for creating etalons ([meta-template.md](./meta-template.md)). What was done, step by step:

| Meta-template step | What happened here |
|---|---|
| **Cycle 1 · Transmission** | Recorded close to Sasha's words in the header: issue #678 body and the 21:30 MST addition. |
| **Cycle 2 · Router, duplicates** | Read [template-router.md](./template-router.md) and [README.md](./README.md). Nearest rows: [site-routing-change.md](./site-routing-change.md) (places and routes, not brand elements), `brandbook.md` Logo Change SOP (a logo, not a word or a title), [book-change.md](./book-change.md) (the Book only). None covers «a brand element across the site», so a new template is justified; each of the three is linked and reused, not copied (§1). |
| **Cycle 2a · Linguistic ETALON** | **Not passed yet.** The name «Brand element change» was not run through [linguistic-etalon.md](./linguistic-etalon.md) (no etymology was fetched). Marked as a gate before Sasha's approval: W1–W6 of that etalon on the name, in RU, EN and ES. |
| **Cycle 3 · Apply** | The work itself: audit and spec of the tagline ([../specs/tagline-the-original-me/](../specs/tagline-the-original-me/)), and the reconstruction of PR #676 (§5). |
| **Cycle 4 · Roast** | Pending real use: phase 2 of #678 and the next element. The roast of this draft is in §8. |
| **Cycle 5 · Template change** | Line at the end of this file. |
| **§7.1 · Place in the levels** | L2, Ops & Agents, sibling of site-routing-change. |
| **§7.2 · Meta-description first, then Wizard, then body; «Shift carried» first** | Order of this file; shift = Craft, stated honestly. |
| **§7.3 · Register** | Row in the router and in the README (DRAFT). |
| **§9 · Wizard rules** | 7 steps (3–7), gates observable, at most two questions to the person (W1), approval lines are steps (W4), first step names the object and its level, last step writes the trace line and «Template change: …», one-line button form, branches named. |
| **§6 · Meta-description format** | Block above, all seven lines. |
| **§7.4 · After use** | The roast and the «shift check» are recorded when phase 2 runs. |

## 0. Wizard
Run it cold on any brand element. At most two questions to the person (W1), each with a default.

| Step | Ask / do | Input | Output | Gate |
|---|---|---|---|---|
| W1 | **Name the element, its level and the exact change.** What is the element (tagline, title, name, mark, share image)? Old exact text, new exact text, casing, line breaks. Is it on a **core flow** (title / start screen, intro, reveal, entry, themes)? Ask only what no source holds. The two questions, with defaults: (1) *Is the quoted decision the whole change?* default yes; (2) *Languages: text only, or images per language?* default text only | the issue; Sasha's quoted decision; repo | one «element card»: old / new text, languages, core-flow yes / no, owner, date and time of his decision | old and new text copied exactly; his decision quoted with date and time |
| W2 | **Audit.** One table row per occurrence: path, line or element, kind (UI text · i18n en/es/ru · meta & OG · image or poster · favicon / logo · doc · test · social template), current exact text, proposed text, risk. Search by **string** and by **asset name**, then **open every image** (a text search cannot see pixels). For each image: name its source (template, script, prompt, master) or write «none in repo», and give format and size. List history separately, do not propose edits to it. Also search for the **old name of any related element** (§5, point 1). Steps of the search live in [site-routing-change.md](./site-routing-change.md) (step 1) and the brandbook checklist | W1; repo; the brandbook Logo Change SOP | `audit.md` with the tables of §2 | every kind in the list was searched (written «none found» where empty); every image opened; history list exists; «cannot see» list exists (git history, deployment, outside the repo) |
| W3 | **Scope, DoD, spec.** Scope in / out (what must not change: name the neighbours), exact strings, languages (new words go through [linguistic-etalon.md](./linguistic-etalon.md); ES / RU options are proposed and marked **DECISION FOR SASHA**, never picked), image rebuild map (asset → source → format and size), work packages with DoD per package, risks and rollback, open questions. Issue and PR shape: [spec-handoff.md](./spec-handoff.md). If the element is a name, its meaning check is [name-vibration.md](./name-vibration.md) | W2 | `spec.md` | each package is one small PR that can merge alone; each DoD row is observable (§2, common DoD); open questions listed, none guessed |
| W4 | **Approval (Sasha's yes).** For a core-flow element, his yes to the exact change is already in W1; ask again for **each changed image** before merge (before / after shown). Quote the yes with date and time | W3; rendered before / after | his yes, quoted | the yes names the exact picture or string; none implied |
| W5 | **Build, one package at a time.** Rename labels, keep keys and file names; rebuild images from their existing sources in the same formats and sizes; use a **new file name** for anything cached by URL (share images); write the failing test first, then the change ([test-driven-development](../../.claude/skills/test-driven-development)); touch nothing outside the package's file list. Check with [qa-pass.md](./qa-pass.md): 375 px and 1440 px, reduced motion, overlaps | W3, W4 | one PR per package | the common and package DoD rows (§2) are ✅ with evidence; `git diff --stat` shows only listed files; tests updated, not weakened **Version 4** (Sasha, 2026-12-09): the font of the old lettering cannot be found in the repo or its history, so a stand-in stays and the font is swappable (`TAGLINE_FONT`); a new rule, small line width = big word width, in every lockup and language, solved at one tracking; metrics written to JSON and asserted in the test. |
| W6 | **Publish and verify live.** Publish ([site-routing-change.md](./site-routing-change.md) step 4), open the live pages and the share preview in a fresh debugger; **re-run the W2 search** on `main`, including every PR that merged meanwhile | W5 | live links, preview screenshot, second search result | the second search returns only audit «history» rows; live shows the new element at both widths |
| W7 | **Close.** Write the trace line, «Template change: …», and the roast (what the audit missed, what to check next time → into §5). Update the audit with what shipped | all | closed issue, updated worked example | trace line present; «Template change» present (or «none»); the miss list updated |

Short form for the button: `One element changed, everywhere it lives = W1 → W2 → W3 → W4 → W5 → W6 → W7`.
Branches: a text-only element with no images and no core flow → W1, W2, W3, W5, W6, W7 (W4 is Sasha's yes already in W1). An element that also sits in the Book's cards → W5 adds [book-change.md](./book-change.md) (`--plan`, then `--apply`) or [infographic.md](./infographic.md) «Changing a module». A name for a **new** element → run [name-vibration.md](./name-vibration.md) and [linguistic-etalon.md](./linguistic-etalon.md) before W1.

## 1. Reuse map: where this etalon points instead of repeating
| Need | Existing etalon | What this file adds |
|---|---|---|
| The issue, the PR, the DoD table, «Out of scope» | [spec-handoff.md](./spec-handoff.md) | the rows specific to a brand element (§2, common DoD) |
| Rename the label, keep the key; redirect; hard lines need Sasha's yes | [site-routing-change.md](./site-routing-change.md) | the same rules applied to text and images that are not routes |
| Check a screen at 3 widths, reduced motion, overlaps; finding format | [qa-pass.md](./qa-pass.md) | the two widths named in the issue (375, 1440) as the minimum |
| The word itself (RU, EN, ES), its function | [linguistic-etalon.md](./linguistic-etalon.md) | nothing; it is called at W3 |
| The meaning of a name | [name-vibration.md](./name-vibration.md) | nothing; it is called when the element is a name |
| Images built from modules, versions, `--plan` / `--apply` | [infographic.md](./infographic.md), [book-change.md](./book-change.md) | the pattern «plan first, then apply, then re-render only what changed» as a model; the Book is the only place today where an engine does it |
| Logo checklist, OG file bump, padding geometry, WebP q88, PNG for OG | `docs/05-reference/brandbook.md` §«Logo Change SOP & Checklist» | the audit step before it, the DoD after it |
| Verification before «done»; failing test first; review severity | `.claude/skills/` (`verification-before-completion`, `test-driven-development`, `requesting-code-review`) | — |

## 2. Template: the parts of a finished output, each with its check
1. **Element card (W1).** Old text, new text, level, owner, quoted decision. *Check:* the new text in every later file is a copy of this card.
2. **Audit (W2).** Tables by kind. *Check:* each row has path, line or element, kind, current exact text, proposed text, risk; each image row has source, format and size; a «history / leave» list and a «cannot see» list exist.
3. **Spec (W3).** In / out, exact strings, language options (marked as decisions), image rebuild map, packages with DoD, risks and rollback, open questions. *Check:* a reviewer can accept or reject a PR against the DoD rows alone.
4. **Packages (W5).** Small, independent, one PR each. *Check:* common DoD and package DoD (below).
5. **Publish record (W6).** Live links, share-preview proof, second search. *Check:* the second search is attached and clean.
6. **Close (W7).** Trace line, «Template change», miss list.

**Common DoD for any package (copy into the spec, add package rows):**
| # | Row | Evidence |
|---|---|---|
| C1 | Exact strings | copy-paste of the new text in each place; search for the old text returns only history rows (after the last package) |
| C2 | Screenshots | the element on its main surface at 375 px and 1440 px, before and after |
| C3 | No other diff | `git diff --stat main...HEAD` is inside the package's file list; nothing in core flows beyond the element |
| C4 | Tests updated, not weakened | no assertion removed or loosened; new tests only add |
| C5 | Checks | `qa` and `kit` green, or the failure is proven pre-existing by the same job on the base commit with a run link |
| C6 | Share preview (if an OG or share image changed) | a fresh OG debugger and one chat app show the new image; the file has a new name |
| C7 | Sasha's gate (core flow) | his yes to the exact before / after, quoted with date and time |

**Formats the output must keep**
- *Audit row:* `path · line or element · kind · current exact text · proposed new text · risk`.
- *Image row:* adds `source (or «none in repo») · format · size`.
- *Finding (from review):* the line format of [qa-pass.md](./qa-pass.md) §10.
- *Trace line:* `Template: brand-element-change v0 (draft) · Version: vX.Y · Shift check: yes / no / unknown`.

**Rules of thumb (read from the two examples, not from outside sources)**
1. **Search by string and by pixels.** If the element is a lockup or a poster, the text search finds only alt text and file names. Open every image.
2. **Rename the label, keep the key.** Paths, routes, DB keys, component and asset file names stay (as in #675 and [site-routing-change.md](./site-routing-change.md) rule 1); a changed file name breaks tests that assert the name (T1 of the tagline audit).
3. **A share image gets a new file name.** Caches key on the URL (brandbook SOP).
4. **No source in the repo means «ask for the master», not «redraw».** The tagline lockups have none (audit §1.6).
5. **History stays.** Dated logs, quotes, archive, published social images are left as they are; say so in a list.
6. **Search again after the merge.** Other branches keep writing the old element (example 2, G1).
7. **A decision that is Sasha's stays his.** Translations and abbreviations are listed as options and marked **DECISION FOR SASHA**.

## 3. Anti-patterns
- Replacing text and declaring done, with the images still saying the old thing.
- Regenerating an image as a «new design» when the instruction is «same template, fonts, layout, colours».
- Bundling an unrelated change into the PR (the first commit of #676 carried an unrelated `supabase/functions/mcp/index.ts` change with bundled env values; the review removed it).
- Weakening a test to make it pass.
- Choosing the ES or RU wording for Sasha.
- Editing dated history to make the search come out clean.

## 4. Worked example 1 · the tagline «YOU / be original.» → «original / ME» (issue #678)
Status: phase 1 (audit, spec, this draft) merged as a docs-only PR (#681); phase 2 built in one PR on 2026-12-09 (draft, images await Sasha's yes, RU on hold). Full material: [audit.md](../specs/tagline-the-original-me/audit.md), [spec.md](../specs/tagline-the-original-me/spec.md).

| Wizard step | What happened |
|---|---|
| W1 | Old `YOU` / `be original.`; new `original` / `ME` (Sasha first said `the original`, then dropped the article, 2026-12-08 23:14 MST); core flow yes (intro lockup, rail, reveal); Sasha's decision quoted from the issue (2026-12-08 21:28 MST). |
| W2 | **Pixels, not strings:** the tagline lives inside 6 raster files imported by 9 components; no i18n key holds it; the only text rows are the `/you` page strings and one canon doc line. Live share image `opengraph-image-v4.png` carries it. No test asserts the text (one asserts a file name). **No source file for any lockup in the repo.** |
| W3 | Scope in / out; ES and RU options marked **DECISION FOR SASHA**; image map with sizes (855×640, 639×197, 639×228, 859×308, 1200×630); 8 packages (WP-0…WP-7) each with DoD; 11 open questions. |
| W4 | Sasha answered (2026-12-08 23:14 MST): find the masters in the codebase; `/you` in scope; the big line is `ME` / `YO` / `Я`, no period; **RU on hold** (strings and RU images unchanged until his follow-up). |
| W5 | **The masters are not in the repo** (searched every SVG, font and image file; no layered file, no script, no font name). Route taken: keep the emblem and bar pixels of the old rasters, re-typeset only the text block, material read off the old letters. **Version 1** (Liberation Sans, flat colour from a smoothed field, text centred in an ad-hoc box) was rejected by Sasha as «not harmonious». **Version 2** fixes what he named: the new text sits in the SAME box as the old block (top, bottom, centre line measured on the old rasters); ME has the cap height, stroke weight (font weight solved from the stem / cap-height ratio) and letter-spacing of the old YOU; `original` has the size, weight and tracking of the old `be original.`; the gap between the lines equals the old gap; the material is the old bevel profile (distance from the edge × edge direction) laid over a colour field, one field for both lines on the holographic lockups; the face was first guessed by eye (Montserrat, v2–v4) and then **identified by measurement in v5: Inter** — render the candidate faces at the old cap height, overlay on the old raster, rank by IoU (`scripts/tagline-lockups/identify_font.py`); a lookalike chosen by eye scored 0.72 against Inter's 0.96. The recipe is now a script, `scripts/tagline-lockups/build.py`, with the old rasters stored next to it as its input. The four lockups keep names and sizes; the emblem is bit-identical in the two lossless WebPs and the PNG (the holographic WebP is q95, so near-identical). OG got a new name, `opengraph-image-v5.png`, built the way v4 was (lockup canvas ×974/856, centred on white). **Approved v4 (Sasha, 2026-12-09): when the owner approves a sketch, the sketch is the spec; the build script is rewritten to its numbers (here: Inter 425/400, tracking 0.03/0.08 em, widths equal, old gap and left distance, canvas re-centred) and the one place where the sketch cannot hold (a canvas too short for it) is named in the PR instead of silently bent.** **Wording can change again after the pictures are built** (EN went «original / ME» → «as I am» as three stacked lines → the same words in ONE line, 2026-12-09): keep the build script parametrised by line count and per language, regenerate only the language that changed, and byte-compare the other languages' files and metrics before and after. **The wording can shrink to one word (2026-12-09: EN «I», ES «YO», RU «Я»):** when it does, delete the layout code of the old wordings rather than keep it behind flags (`build_word` replaced `build`, `build_line`, the small-line fitting and the field modes), rewrite the tests to the new rule and check that they fail on the old metrics, and name in the PR any text that still carries the old wording (here the alt text and the /you strings). |
| W6 | Alt text is a plain string on 11 `<img>` tags, so the test reads the source files and counts `alt="original ME"` per file (17 assertions, 13 failed before the change). RU strings are deliberately not asserted while RU is on hold. |
| W7 | Pending: Sasha's yes to the before / after pictures (Gate G), then publish and the OG preview check. No Lovable publish in this PR (Sasha's rule). |

**What phase 2 added to the recipe**
0. **Copy the material, not just the colour, and measure the box before typesetting.** A smoothed colour field alone reads flat; an exact string in a different box reads «not harmonious». Compare against the old picture with the old text box drawn on both (`compare/` frames it in magenta). Show before / after to the owner before calling a lockup done.
1. **Images shared across languages cannot stay «unchanged» for one language.** The lockups carry English only, so while RU strings wait, RU visitors already see the new English lockup. Say it in the PR; do not claim the RU images are untouched.
2. **When the masters are missing, write the rebuild as a script and keep its inputs.** The next change of this element then starts from a source, not from a screenshot.
3. **Prefer lossless for a small flat-colour lockup** when it stays under the size budget: it keeps the parts that must not change identical.
4. **Installing dependencies can dirty the tree.** `npm install` regenerated `supabase/functions/mcp/index.ts` (bundled env values); it was restored before commit, as in the #676 anti-pattern above. Check `git status` before every commit.

## 5. Worked example 2 · the game title: «The Game of Being You» → «The Game of Being Me» (issue #675 → PR #676)
*Reconstructed on 2026-12-09 from the issue, `gh pr view 676` (title, body, 49 files, commits, checks) and `gh pr diff 676`. I did not see the publish itself; the date «published 2026-12-08» is Sasha's, from the #678 comment.*

**What the change was**
- Issue #675: «Approved by Sasha 2026-12-08 18:38 CST («Да!» to the exact change; core flow: title screen)». EN → **The Game of Being Me**; RU → **Игра Быть Собой**; ES → **El Juego de Ser Yo**. Scope: UI strings, page titles / meta, title / start screen text, i18n files, canonical docs. «Keep file names, routes and DB keys unchanged.» «The new title lettering (Sasha's hand-drawn heading style, as raster images) comes later from the design work; do not add images or fonts here.» DoD: grep finds no user-facing old name; build + typecheck green; one PR, mark core-flow.
- PR #676: «Text-only rename (UI, i18n, meta, docs). Paths, routes, DB keys unchanged.» Opened 2026-12-09 02:41 UTC, merged 03:42 UTC by Sasha (squash). **49 files, +79 / −77**: `docs/` 35 · `src/` 10 · `supabase/` 2 · `commercial-tools/` 1 · `e2e/` 1. 2 commits.

**What was touched, by kind** (all from the diff)
| Kind | Files |
|---|---|
| UI text | `GameTitle.tsx` (`<h1>The Game of Being&nbsp;Me</h1>`, `document.title`), `WordlessIntro.tsx` (`document.title`, screen-reader line, promise line), `BringYourModule.tsx` (SEO title and description, body), `Village.tsx` (default eyebrow) |
| i18n | `src/locales/{en,es,ru}/common.json` key `village.eyebrow` only: `El Juego de Ser Tú` → `El Juego de Ser Yo`; `Игра «Быть собой»` → `Игра Быть Собой` |
| Code comments | `App.tsx`, `GameTitle.css` |
| Outbound mail | `supabase/functions/_shared/senders.ts` (`GAME_NAME`), `supabase/functions/auth-email-hook/index.ts` (subject «The Game of Being Me: confirm your email») |
| Data in JSON | `commercial-tools/app/config.json` (one `sendableText` string: outbound text that names the game) |
| Tests | `src/lib/__tests__/villageCopy.test.ts` (expected eyebrow), `e2e/tests/routes-render.spec.ts` (title-screen heading regex) |
| Docs (35) | canon and strategy docs, playbooks, templates, `docs/docs_index.md`, a mockup HTML, specs; `docs/02-strategy/game_of_being_you.md` got a rename notice at the top («Older dated entries below keep the former name where they quote it. File names, routes and DB keys are unchanged.») |
| Assets | **none** (by design; lettering deferred) |
| Publish | «Merge as squash.» The `agent-automerge` check passed; `kit` and `qa` failed and the Vercel check read «Account is blocked» at the time of this reading. Whether those failures were pre-existing is **not proven in the PR**. How the publish was done is outside the repo (unknown to me). |

**The Hark pass (review) changed two things:** removed an unrelated change to `supabase/functions/mcp/index.ts` (bundled env values), and capitalised the intro promise to «play The Game of Being Me» (the old line was lowercase: «play the game of being you»).

**What the audit missed, or should check next time** (each is a row for W2 / W6 next time)
1. **A parallel PR reintroduced the old name.** PR #674 (holonavigation etalon) merged at 04:14 UTC, after #676 (03:42 UTC), and `docs/templates/holonavigation.md` carries «The Game of Being You» three times. → W6: re-run the search on `main` after the merge and list every open PR that touches the same strings.
2. **A meaning that depends on the old word.** `docs/specs/my-ai/ai-familiar_tracker.md:286` argues a name by rhyme («You → The Game of Being You → your AI»). A find-and-replace cannot decide this. → W2: mark «semantic dependency, Sasha decides».
3. **The abbreviation.** «GoBY» is still used in docs and in `docs/02-strategy/game_of_being_you.md` and now abbreviates a name without «You». → W2: ask whether abbreviations and file names (kept by rule) follow.
4. **Unrelated change inside the PR.** The first commit carried the `mcp` change. → W5: C3 (`git diff --stat` inside the file list), as a reviewer row, not a hope.
5. **Casing is part of the string.** The promise line was fixed in a second commit. → W1: write the exact string with casing in the element card and copy it.
6. **Checks red, no baseline.** `kit` and `qa` failed on the PR and the PR text does not say whether they were red on `main`. → W5 / C5: attach the base-commit run.
7. **Outbound text is a surface.** Auth-email subject, sender name and `sendableText` carried the name. These were found; keep them as a named kind in the audit.
8. **The deferred picture.** The title lettering «as raster images» is the same class of element as the tagline lockups: pixels. When it comes, the audit for it starts from this file's W2, not from a string search.
9. **Dated entries.** Leaving the old name inside dated quotes, with a notice line at the top of the canon file, worked and is kept (rule of thumb 5).
10. **Publish evidence.** The PR shows a merge, not a live check. → W6: the live link and a screenshot at 375 and 1440 are part of the close.

## 6. Anti-pattern check against this draft (self-review)
- Reuse: links to six etalons plus the brandbook SOP; no step copied.
- No new canonical terms: see below.
- Not yet true: W6 (publish) and W7 (roast) have not run on the tagline; the shift check is «unknown».

## 7. Extensions
*(empty on purpose: sub-parts for other modular site elements — e.g. a name, a mark, a share image, a course title — are added here, each when its first real run has produced a worked example.)*

## 8. Roast of this draft (to be completed by real use)
Known holes: the name has not passed the linguistic etalon (§ «How this etalon was built»); `kit` / `qa` baselines are described but not scripted; the image-rebuild paths (masters / re-set the text / image-model edit) are in the tagline spec, not here, because only one real case exists. Add the roast after phase 2.

## Proposed terms (draft)
Not canon; each needs Sasha's line and date to enter the glossary ([docs/canon/glossary.md](../canon/glossary.md)).
| Term | Meaning in this file | Why it is needed |
|---|---|---|
| Brand element | one modular part of the public identity that appears in many places (tagline, game title, lockup, share image) | the subject of the etalon; the issue says «modular brand element» |
| Occurrence | one place an element lives (path, kind, exact text) | the unit of one audit row |
| Pixels vs strings | an element that lives only inside an image versus one that lives as text | explains why a text search cannot prove the work done |

## Genealogy
| Source | Date | What it contributed |
|---|---|---|
| Issue #678 body (Sasha, quoted) | 2026-12-08 21:28 MST | the task, the three artifacts, the rules, the worked example 1 |
| Issue #678 comment (Sasha, quoted) | 2026-12-08 21:30 MST | worked example 2, «build the etalon with the etalon for creating etalons», reuse list, router registration |
| [meta-template.md](./meta-template.md) v3.2 | 2026-11-28 | cycle, trace line, §6 meta-description, §7 protocol, §9 Wizard + Template |
| [holonavigation.md](./holonavigation.md) | 2026-12-09 | the file format (status header, meta-description, Wizard table, Template, Genealogy) |
| [site-routing-change.md](./site-routing-change.md) v0.1 | 2026-11-25 | «rename the label, keep the key», hard lines, search step, publish step |
| `docs/05-reference/brandbook.md` Logo Change SOP | 2026-07-11 | OG file bump, padding geometry, export formats, checklist shape |
| Issue #675 and PR #676 (`gh`) | 2026-12-08 / 09 | worked example 2: scope, file list, review pass, checks, publish note |
| Audit and spec of #678 | 2026-12-09 | worked example 1 and the rules of thumb |

Trace: `Template: meta-template v3.2 · Version: v0.1 · Shift check: unknown`
Template change: none (first draft). When Sasha approves it, set the status line to the approved version and bump to v1.0.

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
