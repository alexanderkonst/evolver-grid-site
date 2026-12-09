# Spec: tagline `YOU` / `be original.` → `the original` / `ME`

> Phase 1 of issue #678 (spec + audit; no code). Template followed: [spec-handoff.md](../../templates/spec-handoff.md) for the shape; [site-routing-change.md](../../templates/site-routing-change.md) for the "one change, every place it reaches" pattern; the recipe this work feeds is the draft [brand-element-change.md](../../templates/brand-element-change.md). Glossary: `docs/canon/glossary.md` read; it has no entry for tagline, lockup or the new line, and none is invented here.
> Task card: none exists for #678 in `docs/tasks/` (only D3–D10). This issue is the card; it is not marked `ready` in the card format, so phase 2 starts only after Sasha's yes on this spec.
> Inventory: [audit.md](./audit.md). Row ids below (I1…, U1…, T1…, S1…) are from it.

## Decision (quoted, not paraphrased)

Sasha, 2026-12-08 21:28 MST, issue #678: replace the tagline everywhere it appears with the title.
- Now: `YOU` / `be original.`
- New: `the original` / `ME` (two lines, `the original` lowercase, `ME` uppercase).

Why (his words): the game was just renamed **THE GAME OF BEING ME** (PR #676); the tagline must speak in the same first-person voice and land on ME. «Sasha approved exactly this text change. Nothing else on the start screen, intro, reveal or entry flow may change.»

## What the audit changes about the plan (read first)

1. The tagline is pixels, not text. Of the 11 places it renders in the app, all 11 are the same four lockup images (audit §1a/§1b). The work is **image work first, strings second**.
2. `/` (the title screen) shows no tagline today. The first-run tagline is in `WordlessIntro` and the shell rail. Q2 asks which of these Sasha means.
3. The lockups have no generator in the repo. Q1 is the one blocker for the image packages.
4. `/you` is a separate product («YOU — Be Original», teen orientation). Its name is the old tagline. Q3 asks whether it changes with the brand.

## Scope

### In (after Sasha's yes)
- The four lockup images I1–I4 rebuilt with the new two lines, same canvas, emblem, divider, finish.
- The OG share image I5 → new file `opengraph-image-v5.png`; `index.html` and `src/components/SEO.tsx` point to it.
- `alt` text on the lockup `<img>` tags U2–U9 → `the original ME` (U1 stays `alt=""`).
- Live docs that name the tagline: D2 (`iconic_spec.md:214`); D1 only if Sasha says so.
- Tests: update only what the change forces (X1 only if a file is renamed); never weaken.
- Social renders S1–S3, **if** Sasha says yes to Q5.

### Out (explicitly)
- Any other start-screen change: `GameTitle.tsx`, its copy, menu, hero, layout, motion. Not touched.
- The intro (`WordlessIntro`) beyond swapping the lockup image it already shows: no timing, copy, layout or CSS change.
- The reveal (`RevelatoryHero`) beyond the same image swap. Themes and skins: no colour, filter or token change (the CSS filters on `SpacesRail.tsx:773-777` stay as they are). Entry flow, auth, routes, redirects, i18n keys, DB.
- Renaming files or keys (rule R2).
- Favicons, `apple-touch-icon`, `android-chrome-*`, `you-be-original-emblem.webp`: the emblem stays; they carry no tagline.
- The site name and domain (`Find Your Top Talent`), `index.html` `<title>`, descriptions, JSON-LD.
- Historic docs, logs, archive, `H0N.card.yaml`, japanese-learning-lab (audit §3).
- Anything under `.github/workflows/`.

## Rules for phase 2 (each is a check)

- **R1 Exact strings.** The new line is `the original` over `ME`. Alt text: `the original ME`. No other punctuation, no trailing dot (the old second line had one: `be original.`). Case as given.
- **R2 Keep file names.** Replace the pixels in the existing files (`you-be-original-*.webp/png`) so no import, test or Instagram template changes. The old names are now a misnomer; renaming is a separate decision for Sasha (Q7). Exception: the OG file, which **must** get a new name (share caches key on URL; brandbook §Logo Change SOP).
- **R3 Same formats and sizes.** Output dimensions and format equal the old file (table below). Weight stays within the brandbook limits (lockup WebP ≤ ~100 KB, OG PNG ≤ ~300 KB; the current OG v4 is already near that, so size is checked, not assumed).
- **R4 No new design.** Same emblem, divider, gold finish, letter-spacing family, padding geometry. Only the two lines of text change. If the new text cannot be made to sit in the same box without a layout change, stop and ask (Q8).
- **R5 One package, one PR, one diff.** A PR touches only the rows of its package.
- **R6 Hard line.** Title, intro, reveal and entry are core flows: each of those packages quotes Sasha's yes (date, time) in its PR and carries the screenshots below.

## ES and RU versions of the new line

The lockups today are English in all three languages (audit §0, §4). Three decisions are needed; **none is picked here.**

### DECISION FOR SASHA: should the lockup be translated at all?
- **A. English everywhere** (as today): one asset set, brand stays a mark, no new work. The lockup is a logo; many brands do not translate it.
- **B. English lockup, translated alt text/captions in ES/RU only** (alt strings are not in i18n today; U2–U9 would need new keys).
- **C. Per-language lockup images** (3× the images, 3× the OG files, language switch on every lockup site).

Recommendation for the reader's convenience, not a decision: A for phase 2, to keep the diff small; revisit once the line is settled.

### DECISION FOR SASHA: ES line (if B or C)
Line 1 is `the original`, line 2 is `ME`. «ME» in Spanish carries a different sound ("mí" / "yo"); the first-person ME of the game does not translate by shape.

| Option | Line 1 / Line 2 | Note |
|---|---|---|
| ES-1 | `el original` / `YO` | literal; «YO» is the subject: "the original I" |
| ES-2 | `el original` / `YO MISMO` | agrees with a masculine speaker; not neutral |
| ES-3 | `el original` / `YO` with alt `el original: yo` | same as ES-1 with an explicit alt |
| ES-4 | `la original` / `YO` | feminine; the game page does not know the player's gender |
| ES-5 | keep `the original` / `ME` | English kept as a mark (option A) |

Check before choosing: [linguistic-etalon.md](../../templates/linguistic-etalon.md) (the word whose function still lives).

### DECISION FOR SASHA: RU line (if B or C)

| Option | Line 1 / Line 2 | Note |
|---|---|---|
| RU-1 | `оригинал` / `Я` | shortest; "original / I"; nouns, no gender agreement |
| RU-2 | `тот самый оригинал` / `Я` | stronger voice, longer: may not fit the lockup box (R4) |
| RU-3 | `настоящий` / `Я` | "the real / I": moves from «original» to «real» |
| RU-4 | `оригинал` / `МЕНЯ` | genitive: "original of ME"; reads as a possessive, odd |
| RU-5 | keep `the original` / `ME` | English as a mark (option A) |

Not offered because the shape fails: a Cyrillic «ME» (that is «МЕ», a non-word). Uppercase second line is kept in every option to match the decision (`ME` uppercase).

## Images: each asset → how it is rebuilt

All "same template, fonts, layout, colours": the audit found **no template, script or font file for I1–I6**. Until Q1 is answered the rebuild method per asset is the one the brandbook records.

| Asset (audit id) | Today | New | Rebuild from | Blocked by |
|---|---|---|---|---|
| I1 `src/assets/you-be-original-main-lockup.webp` | WebP RGBA 855×640 | same path, same size, same padding (content ≈ 93.5% × 47.5% of canvas per brandbook), same gold finish | the gold master (Sasha supplies) → background removal as in brandbook §Asset production notes → WebP q88 | Q1 |
| I2 `src/assets/you-be-original-lockup.webp` | WebP RGBA 639×197 | same | the bronze master | Q1 |
| I3 `src/assets/you-be-original-holo.webp` | WebP RGBA 639×228 | same | the holographic master | Q1 |
| I4 `src/assets/you-be-original-holo-transparent.png` | PNG RGBA 859×308 | same | the holographic master | Q1; also Q3 (used only by `/you`) |
| I5 `public/opengraph-image-v4.png` | PNG RGB 1200×630, lockup ~76% width on white | `public/opengraph-image-v5.png`, same size and layout; **v4 stays** (old shares keep resolving) | I1-gold master centred on white | Q1 |
| I6 `public/assets/shell/etched-you-logo-on-lapis-*` | PNG/WebP 1448×1086, unreferenced | Q6: leave dormant (default) or re-etch from the same lapis surface + new lockup via image edit | image edit (no prompt kept) | Q6 |
| S1 social slides | PNG 1080×1350 / 1080×1920 | same names, same sizes | `node …/checker-profile-2026-07/render.mjs` after I2 lands | I2, Q5 |
| S2, S3 posters | PNG 1080×1350 | same | headless screenshot of each `poster.html` (script to be written and committed as part of WP-8, so the next change has a source) | I2, Q5 |
| S4 clay posters | PNG 1024×1536, text drawn by the image model | leave | — | Q5 |

**If no master exists (Q1 answer: "no")**, the options, none chosen here:
- **M-a.** Sasha / his designer re-exports the masters with the new lines. Safest for brand fidelity.
- **M-b.** Rebuild only the text lines on top of the existing raster: erase `YOU`/`be original.` from the current PNG and set `the original` / `ME` in the same typeface. The typeface is not identified in the repo (it looks like a geometric sans for `YOU` and a lighter weight for the second line). Needs a type match; that is a design act, so R4 says ask.
- **M-c.** Image-model edit of the existing lockup (the method used for the etched files). Non-deterministic; needs Sasha's eye on each output.

## Work packages for phase 2

Small, independent, each one PR, each opened as a draft. Order is by dependency, not by size. **Every package's DoD includes** the common block below.

**Common DoD (every package):**
- [ ] Exact strings per R1; evidence = `git grep` output pasted in the PR (old string count before / after, per package).
- [ ] `git diff --stat` shows only the files of this package (R5); no other diff in `GameTitle.tsx`, `WordlessIntro.tsx` (except the image), `RevelatoryHero.tsx` (except the image), routes, themes, i18n keys.
- [ ] Unit tests: `npm test` (vitest) green; any test touched is updated to the new fact, never loosened (assertion count and strictness unchanged).
- [ ] `npm run typecheck` and `npm run lint` green, or the failure shown on `main` at the same commit (pre-existing, proven).
- [ ] e2e / qa checks green or failure proven pre-existing on `main` (`e2e/`, `docs/templates/qa-pass.md`; note qa-pass fixes 390 and 1440: the 375 px shot below is taken in addition).
- [ ] Kit check: the infographics CI (`.github/workflows/infographics.yml`: kit self-test + `docs/assets/infographics/kit/ci.py`) green, or shown unrelated (this change touches no infographic; the check is named because the issue lists it).
- [ ] Screenshots attached to the PR: the start screen (`/`) and the first-run intro at **375 px** and **1440 px**, before and after, same route and state. For a package that does not change what these show, the screenshot proves nothing moved (pixel-identical).
- [ ] Sasha's quoted yes (date, time) in the PR for any core-flow package (R6).

| WP | Package | Rows | Specific DoD (on top of the common block) | Depends on |
|---|---|---|---|---|
| **WP-1** | Decisions closed | — | Sasha's answers to Q1–Q8 recorded as one comment on #678; the spec updated with them (docs-only). | — |
| **WP-2** | Lockup images, in-app (I1, I2, I3) | `src/assets/you-be-original-main-lockup.webp`, `…-lockup.webp`, `…-holo.webp` | Same path, format, pixel size as the old file (`file` output pasted: 855×640, 639×197, 639×228); alpha channel kept; new file weight ≤ limits in R3; both lines read at 375 px (rail) and 1440 px (rail, intro); text is exactly `the original` over `ME`; no change to any `.tsx`/`.css`. Opened side by side with the old one in the PR. | WP-1 (Q1) |
| **WP-3** | Alt text on lockup `<img>` (U2–U9) | 8 `.tsx` files | `alt="the original ME"` on every site listed; U1 stays `alt=""`; `git grep -n 'YOU — be original' src` returns only comments; screen-reader name checked on one rail route. | WP-2 (or independent: strings only) |
| **WP-4** | OG share image (I5, M1, M2) | `public/opengraph-image-v5.png`, `index.html:55,66`, `src/components/SEO.tsx:20` | New file 1200×630 PNG ≤ ~300 KB (brandbook); `v4` file untouched; `git grep opengraph-image-v4 -- index.html src` returns nothing; after deploy, **OG preview check**: URL pasted into an OG debugger (e.g. opengraph.xyz) and into WhatsApp/Telegram, the new image shows (screenshot attached); `og:image:width/height` remain 1200/630. | WP-1 (Q1) |
| **WP-5** | `/you` page (U10, I4, T1–T6) | `YouBeOriginal.tsx`, `you-be-original-holo-transparent.png`, `src/locales/{en,es,ru}/common.json` `youpage.*` | **Only if Sasha says yes to Q3.** Strings exactly as chosen for EN/ES/RU; all three locale files keep the same key set (key diff pasted); `/you` at 375 and 1440 px, all 3 languages, no overlap with `[ 01 · THE ORIGINAL ]` (RU as the long-text stress test, qa-pass §4). | WP-1 (Q3), WP-2 |
| **WP-6** | Live docs (D2, optional D1) | `docs/specs/iconic/iconic_spec.md:214`; `alexanders_unique_business.md:11579` only if Sasha says so; brandbook pointer line (D3) | strings match R1; no historic file touched (`git diff --name-only` has none from `docs/09-logs`, `docs/archive`). | WP-1 |
| **WP-7** | Social renders (S1–S3), **only if Q5 = yes** | `render.mjs` re-run; S2/S3 HTML re-shot | Same file names and sizes (1080×1350, 1080×1920); `render.mjs` produces the 57 PNGs; a script for S2/S3 committed; checked 4 slides by eye (start, proof, method, story); old tagline absent in a sample of ≥ 10 files. | WP-2 (I2) |
| **WP-8** | Dormant etched files (I6), **only if Q6 = re-etch** | `public/assets/shell/etched-you-logo-on-lapis-*` | Same sizes (1448×1086); new files added alongside, old kept. | WP-1 (Q6) |
| **WP-9** | Close | `brand-element-change.md` | The etalon updated from what actually happened (what the recipe got wrong); status line moved from DRAFT only by Sasha. Roadmap row done. | all |

Independence: WP-3, WP-4, WP-6 touch no image shared with another package and can land in any order after WP-1. WP-2 is the visible change; WP-3 alone is invisible (alt text only).

## Risks and rollback

| Risk | Likelihood | Effect | Mitigation |
|---|---|---|---|
| No masters; the text is re-typeset in a different typeface | high | brand mark drifts | Q1 first; M-a preferred; Sasha's eye on every output before WP-2 merges |
| New text is wider/narrower than the old and breaks the padding geometry the rail is tuned for (`SpacesRail` expects content ≈ 93.5% × 47.5% of canvas) | medium | rail misaligned at 375 px; layout shift | keep the canvas and padding; measure on the output; screenshot at 375/1440 |
| Share caches serve the old OG image | certain for old shares | old preview persists for people who shared earlier | new filename (`-v5`); keep `-v4`; check with an OG debugger; accept old shares as history |
| Both the rail and `SiteLogo` use the same image, so a wrong asset is wrong on every shell route at once | medium | site-wide | WP-2 is one image file per PR with before/after; rollback = revert the PR |
| `/you` loses its own name or collides with `[ 01 · THE ORIGINAL ]` | medium | a product's identity changes by side effect | held behind Q3, separate PR |
| Test asserting the old file name breaks if a file is renamed (X1) | low | red CI | R2: keep names; if renamed, update the regex, same strictness |
| Core-flow package ships without Sasha's yes | low | rule broken | R6 in every PR |
| Image weights past the limit slow the intro | low | slower first paint | check bytes in the DoD |

**Rollback.** Every package is a revert of its own PR: images are replaced in place under the same names, so a revert restores the old pixels with no other change. The OG change is the one that does not fully roll back for the outside world (shares made while v5 was live keep v5); `v4` stays in `public/` so a revert of `index.html`/`SEO.tsx` restores the old preview for new shares. Lovable publish: republish after the revert (see `site-routing-change.md` §Steps 4 for the publish habit).

## Open questions

Each with a ready default so work can start on a plain "go".

- **Q1 (blocker).** Where are the masters (gold, bronze, holographic, OG layout) for the lockups? The repo has none; the brandbook says the masters come from outside and the background-removal script is "in session history". *Default: Sasha supplies the three masters with the new text (M-a). If he cannot, M-b with his approval of the typeface match.*
- **Q2.** «Title/start screen»: `GameTitle` (`/`) shows no tagline. Does Sasha mean (a) the first-run intro lockup (`WordlessIntro`), (b) the rail lockup on every shell route, (c) both, and (d) should the title screen **gain** a tagline? The issue says nothing else on the start screen may change, so (d) is not assumed. *Default: (c), no addition to the title screen.*
- **Q3.** `/you` («YOU — Be Original · Professional Orientation for Teenagers», the footer `YOU · BE ORIGINAL`, `[ 01 · THE ORIGINAL ]`, the route and `YouBeOriginal.tsx`) is a separate product whose name was the old tagline. Rename with the brand, or keep as its own mark? *Default: keep until Sasha says; ship WP-2–4 without it; WP-5 optional.*
- **Q4.** Alt text `the original ME`: read aloud it is "the original me". Right? *Default: yes.*
- **Q5.** Social renders (S1–S4) and the `docs/08-content/instagram` PNGs: regenerate, or leave as dated snapshots? *Default: leave S4 (image-model edits); regenerate S1–S3 only when Sasha asks, because posted images are history.*
- **Q6.** The unreferenced etched files (I6): leave dormant or re-etch? *Default: leave.*
- **Q7.** File names still say `you-be-original-*`. Rename (touches imports, one test, S1–S3 templates) or keep? *Default: keep; rename later as a separate PR.*
- **Q8.** If `the original` / `ME` does not sit in the old box without changing proportions, is a slightly different lockup width acceptable, or must the box be pixel-equal? *Default: pixel-equal canvas, text scaled to fit; ask if it reads smaller than 80% of the old text height.*
- **Q9.** The line in `docs/02-strategy/unique-businesses/alexanders_unique_business.md:11579` («**YOU (be original.)** is the brand mark… Two marks, one funnel, deliberate (Sasha, Day 148)») describes the brand model. Is the new brand mark `the original ME`, and who edits that file? *Default: Sasha edits (D1), not an agent.*
- **Q10.** `docs/tasks/` has no card for #678. *Default: this issue is the card; no new file.*
- **Q11 (verification gap).** Phase 1 is read-only: no screenshots, no running app, no test run, no OG fetch. The audit is from `git grep` plus opening each image. Claims about "nothing asserts the old text" and "no visual baseline" need the phase-2 run to be confirmed. *Default: phase 2 re-runs `git grep` and the suites first and pastes the output.*

## Template used
`spec-handoff.md` (shape), `site-routing-change.md` (pattern), draft `brand-element-change.md` (the recipe this feeds). No template exists for this task yet; the router row for the draft is added on Sasha's approval, not now.
