# Spec: tagline «YOU / be original.» → «original / ME»

*ONE-WORD update (Sasha, 2026-12-09 18:38 CST; it replaces «as I am», «вот / Я», «YO / original» and every earlier layout): the tagline is **ONE word, no small words**: EN `I`, ES `YO`, RU `Я`. Inter wght 425, opsz 32, tracking 0.03 em, kerning off. Size: cap height = ink height of the old YOU (as before), reduced only if the ink would not fit the mark's rows with 1 px of air. Vertical: the ink of the word is centred on the emblem. Horizontal: the left ink edge of the word is where the old YOU's left edge was (bar → text distance as before), then the whole lockup (emblem + bar + word) is re-centred on its canvas by whole pixels; clear margins as below. ONE gradient: the old YOU's colour field mapped over the ink box of the word (holographic lockups use the smoothed field). Built by `scripts/tagline-lockups/build.py` (`build_word`), numbers in `compare/metrics-{en,es,ru}.json`. The lockups are served **by language**: `src/lib/taglineLockups.ts` (`useTaglineLockups()`) maps the active i18n language (en / es / ru, anything else → en) to its four files: EN `src/assets/you-be-original-*`, ES and RU `src/assets/lockups/<lang>/you-be-original-*-<lang>.*` (written by `build.py --lang es|ru`). Alt text is `brandLockup.alt` in the three catalogs: «I» / «YO» / «Я»; `youpage.seoTitle` starts with the word and `youpage.footerBrand` is the word, in en, es and ru. **Reveal and intro (Sasha 2026-12-10):** `RevelatoryHero.tsx` (reveal, the `lockup` file) and `WordlessIntro.tsx` (intro, the `main` file) take their lockup file and alt from `useTaglineLockups()` too, so ES and RU visitors see «YO» / «Я» there. Only the image source and `alt` changed: no change to behaviour, timing, animation, themes or login. The intro logo stays inside its `aria-hidden` wrapper, so screen readers still hear nothing from it. Themes and login are untouched. The notes below describe the earlier wordings.*

*EN layout update (Sasha, 2026-12-09 18:08 CST; it replaces the three-line layout): EN is **«as I am» in ONE line**, no stacking. `as` and `am` lowercase, one size for both (Inter 400, tracking 0.08 em, the size of the old «be original.» letters, from its round «o»). `I` is set larger, the emphasis role `Я` has in RU: Inter 425, tracking 0.03 em, cap height = ink height of the old YOU, fitted to the mark height only if it would not fit. `I` stands on the baseline; `as` and `am` are vertically centred on `I` (Sasha, 2026-12-09 18:17 CST): the middle of their ink (they have no ascenders or descenders, so the x-height band) sits at the middle of `I`'s cap height, not on the baseline; the space right of `I` equals the space left of `I` (ink to ink, whole pixels: 14, 15, 19, 25 px); the line (top of `I` to the baseline) is centred on the emblem; ink gap between words 0.32 em of the small size (`WORD_GAP` in `build.py`); `as` starts where the old YOU's left edge was (bar → text distance as before); whole lockup re-centred on its canvas with the clear margins below; ONE colour field over the line. Built by `scripts/tagline-lockups/build.py` (`build_line`), numbers in `compare/metrics-en.json`. Alt text and the two EN /you strings stay `as I am` / `AS I AM`. ES «YO / original» and RU «вот / Я» are unchanged (their files and metrics are byte-identical to before). The sections below describe the earlier «original / ME» wording and its rules v4, which still hold for ES and RU.*

*Margins (Sasha, 2026-12-09, after review of 85a28fa): nothing is cropped. The emblem's faint antialiasing fringe (alpha > 0) touched pixel row 0 in `lockup`, `holo` and `holo-transparent`. `build.py` now shrinks the whole old lockup uniformly (0.9495, 0.9476 and 0.961; `main` stays at 1.0) and centres its ink vertically, so every file has at least 6 clear px on each side and equal top and bottom (±1). All old measurements (YOU height, gap, widths, material) are taken on that scaled raster, so the rules keep their ratios. The emblem and bar in those three files are therefore resampled, no longer bit-identical to the old rasters. `build.py` re-decodes each written file and records `file_margins` in `compare/metrics-<lang>.json`; `taglineTheOriginalMe.test.ts` asserts it for 4 lockups × EN/ES/RU. RU small word: `вот` was already lowercase (U+0432 U+043E U+0442, x-height); in Inter the Cyrillic в, о, т at x-height look like small capitals. The tracking of the small word is now exactly 0.08 em in all 12 builds (the size is picked from the nearest quarter-pixel steps instead of the tracking absorbing the rounding).*

*Wording correction (Sasha, final, 2026-12-08 23:14 MST): **no article**. The EN tagline is `original` (small line) / `ME` (big word), not `the original`. The folder keeps its name (`tagline-the-original-me`); the 21:28 MST decision text is quoted in the issue. Everything below is updated to the final wording; the Phase 1 audit keeps the 21:28 text as its dated record.*

*Phase 1 of issue #678: spec only, no change in `src/`, `public/` or any image. Decision by Sasha, 2026-12-08 21:28 MST (quoted in the issue). Evidence: [audit.md](./audit.md) (every occurrence, with paths and lines). Process behind it: [brand-element-change.md](../../templates/brand-element-change.md) (DRAFT).*

Template: [spec-handoff](../../templates/spec-handoff.md) · [brand-element-change](../../templates/brand-element-change.md) v0 (draft) · Version: v1.0 · Shift check: unknown

## 1. The change, exact
| | Line 1 | Line 2 |
|---|---|---|
| Now | `YOU` | `be original.` |
| New | `original` (lowercase, no article) | `ME` (uppercase) |

- It replaces the tagline **everywhere it appears**, and nothing else. Sasha approved exactly this text change.
- Why: the game was renamed **THE GAME OF BEING ME** (PR #676). The tagline speaks in the same first-person voice and lands on ME.
- This is a **core-flow change** (the intro lockup on the start flow, the rail, the reveal). The approval covers the words; a new picture of the words is a new picture, so each package that changes a core-flow image has an approval step with before / after shown to Sasha (§6, gate G).

## 2. Scope
**In**
- The six tagline images and the components that describe them with `alt` text (audit §2, §3).
- The share preview: new `opengraph-image-v5.png`, both references (audit §5).
- The `/you` page strings and image **if Sasha says yes** (open question Q2).
- Two living docs that name the tagline (audit §6: D1, D2) and the missed old game name in `holonavigation.md` (audit §8: G1).
- New tests for the new strings (audit §7).

**Out (explicit)**
- Any other change to the start screen: title «The Game of Being Me», sub-line, `gt-tagline` «Bring the full force of who you are to what you build.», the intro promise line, layout, spacing, animation.
- Intro, reveal, entry flow, themes / skins, the rail's geometry, the moon medallion, routes, file and component names, DB keys.
- A new design of the lockup: no new fonts, colours or layout.
- Historic docs, logs, archive, dated comments, published social PNGs, `output/imagegen/*`, old OG files (audit §11).
- Game title lettering in Sasha's hand-drawn style (issue #675 says it comes later from the design work).
- `H0N.card.yaml`, japanese-learning-lab files, `docs/09-logs`, `docs/archive`.

## 3. Exact strings
| Where | New text |
|---|---|
| Lockup images (I1–I4) | line 1 `original` · line 2 `ME` (same size slots, see Q3) |
| `alt` of every lockup `<img>` that has one (U2–U9) | `original ME` (proposal; old alt was `YOU — be original.`) |
| `youpage.seoTitle` (en), **if Q2 = yes** | `original ME · Professional Orientation for Teenagers` |
| `youpage.footerBrand` (en), **if Q2 = yes** | `ORIGINAL · ME` |
| `og:image`, `twitter:image` | `https://findyourtoptalent.com/opengraph-image-v5.png` |
| Decorative lockup (U1, `alt=""`) | stays `alt=""` (the promise line carries the words) |

Today the tagline is English in all three languages (audit §4 note). English stays the brand line in EN. ES and RU are below.

## 4. ES and RU lines — DECISION FOR SASHA
I do not pick. The function of the line, in plain words: «original» names who you are when you are fully yourself; **ME** is the first person that lands. A word chosen for it passes [linguistic-etalon.md](../../templates/linguistic-etalon.md) (RU, EN, ES) and Sasha's three-second test **before** phase 2; I did not run that etalon here (no sources fetched, no etymology), so nothing below is a verdict.

**ES** (the game title is «El Juego de Ser Yo»; `YO` matches it)
| Option | Line 1 | Line 2 | Note |
|---|---|---|---|
| ES-A | `el original` | `YO` | masculine, the usual form of «the original» (a thing, a work). Decided: the ES line stays `YO original` (Sasha, 2026-12-08 23:14 MST) |
| ES-B | `la original` | `YO` | feminine; reads as a person or «la persona original» |
| ES-C | `lo original` | `YO` | neuter, the abstract «what is original» |
| ES-D | `original` | `ME` | keep English in ES, as today |

**RU** (the game title is «Игра Быть Собой»; the instrumental «Собой» has no direct short twin of ME)
| Option | Line 1 | Line 2 | Note |
|---|---|---|---|
| RU-A | `оригинал` | `Я` | the common word, a noun, close to the English |
| RU-B | `подлинник` | `Я` | «the authentic one», a heavier, older word |
| RU-C | `подлинный` | `Я` | adjective: «the authentic I» |
| RU-D | `original` | `ME` | keep English in RU, as today |

What a choice touches: ES / RU change **text only** (`youpage.*`, alt text) because the images are English-only today. A translated line on a **picture** would need a second set of images per language. That is new work, not in this phase (Q6).

## 5. Images: regenerate from existing sources, same formats and sizes
Rule from the issue: same template, fonts, layout, colours; no new designs.

**The blocker (audit §1.6).** The repo holds the six rasters, but **no master, template, script or prompt** that generates them. «Existing source» therefore means Sasha's masters. The brandbook says they «arrive on black or checkerboard», so they sit outside the repo. Without them, the only honest paths are the two fallbacks below. **I do not start any image work until Sasha picks the path** (Q1).

Paths, in order of fidelity:
1. **From the masters** (default). Sasha supplies the master of each lockup, or says where it is. Only the text is replaced. Same emblem, bar, gold treatment, canvas, padding.
2. **Re-set the text on the existing raster.** Keep emblem and bar pixels from the current file; cover the old text area; typeset `original` / `ME` in the **same typeface** with the **same gold treatment**. Needs the typeface name (not in repo; the current lettering looks like a geometric sans, not Cormorant / Source Serif / Space Grotesk, the only fonts in `public/fonts`). Sasha names the font or the original master.
   *Taken in phase 2 (v2, after Sasha's review): the old lettering is a geometric sans with a double-storey «a» and a single-storey «g»; (v2–v4 used **Montserrat** as a stand-in; replaced in v5 by the identified face, see below.) Same box as the old text block, `ME` at the cap height of the old `YOU`, `original` at the size and tracking of the old `be original.`, material (bevel and gradient) copied from the old letters. Recipe: `scripts/tagline-lockups/build.py`; before / after: [compare/](./compare/).*
   *Phase 2, v4 (Sasha, 2026-12-09): (1) no font file, SVG or master exists in the repo or its git history, so the font was **identified from the old raster** (v5, below). (2) Rule: the small line is exactly as wide as the big word below it, ink edge to ink edge, centred on the same axis; one tracking on all four lockups (0.16 em in v4, 0.26 em in v5), the size of `original` follows from the width. (3) Same rule per language: ES `original` over `YO` (`--lang es`, review pictures only: no ES lockup image is wired in the app). RU (Sasha, 2026-12-09, «Вот я»): `вот` over `Я`, same v4 rules, `--lang ru`, review pictures and unwired files in `compare/ru/` (no RU lockup image is wired in the app; the RU text strings are not changed here). (4) Gold lockups use one gradient field across both lines. Widths are written to `compare/metrics-en.json` / `metrics-es.json` / `metrics-ru.json` and asserted by `taglineTheOriginalMe.test.ts`.*
   *Phase 2, v5 (Sasha, 2026-12-09): **the font of the old YOU is Inter** (Inter Display cut, optical size 32, Regular weight about 400–450, **no pair kerning**), identified from the old raster by `scripts/tagline-lockups/identify_font.py`: Y, O, U of 40 open faces rendered at the old cap height and scored by overlap (IoU) with the old letters. Inter 0.96 (every letter 0.95+); next best Work Sans 0.93, Mulish 0.92; Montserrat 0.72. The old Y, O, U width/height 0.858 / 0.886 / 0.773; Inter 0.864 / 0.885 / 0.773. Gaps: with kerning off, the Y–O and O–U gaps of the old word give the same tracking (+0.047 em), which a different face or kerned setting does not. Pictures: `compare/font-candidates.png` (per-letter overlay), `compare/you-overlay-*.png` (the whole word YOU typeset exactly like ME, over the old YOU), numbers in `compare/font-ranking.txt` and `compare/you-overlay.json`. ME is set at the size of YOU (flat Y cap height), its tracking solved to the old YOU width per lockup, its weight fitted by overlap. Caveat: the `lockup` raster is ~5–10% wider per letter than the other three and has about 0.21 em tracking (overlay IoU 0.65), so there ME follows that wider spacing; the `main` gold raster has a wider O (IoU 0.86). The font file is OFL (`scripts/tagline-lockups/src/fonts/`).*
   *Phase 2, rules v4 (Sasha approved the sketch `compare/hark-v4-approved-sketch.webp` on 2026-12-09 14:23 MST; script `compare/hark-v4-sketch.py`). They replace the v3–v5 sizing rules above wherever they differ. **EN and ES** (ES order confirmed by Sasha 2026-12-09 14:32 MST: `YO` on top, `original` below, sized to the ink width of `YO`; every other rule is the same; ES lockup files in `compare/es/`, not wired in the app); RU is not rebuilt. (1) Big word `ME`: Inter, wght 425, opsz 32, natural tracking 0.03 em in all four lockups, cap height = ink height of the old `YOU` word (104 px on main); no tracking solved to the old width. (2) `original`: Inter wght 400, tracking 0.08 em in all four, font size solved so its ink width = the ink width of `ME`. (3) Order: `original` above, `ME` below. (4) Gap between the lines = the old gap between `YOU` and `be original.`; the block (top of `original` to baseline of `ME`) is centred on the emblem and fits its height. (5) The left edge of `ME` sits where the old `YOU` started (same mark-to-text distance); `original` is centred over `ME`; then the whole lockup is re-centred on its canvas. (6) Material: gold lockups run the old YOU gradient over each line (as in the sketch); holo lockups take the old YOU field stretched over both lines as one field. One departure: on the 198 px `lockup` canvas the block at the old sizes is 203 px tall against a 191 px emblem, so the whole block (letters and gap) is scaled by 0.94 to fit; ratios stay. Numbers: `compare/metrics-en.json`, asserted by `taglineTheOriginalMe.test.ts`.*
3. **Image-model edit of the current file** (the method of `output/imagegen/*-prompt.md`: «built-in image_gen edit», «Keep every word exactly»). Letterform and gold fidelity are not guaranteed; only with Sasha's explicit yes and a human check of the pixels.

**Asset → how it will be rebuilt** (formats and sizes are today's, measured with `file`; phase 2 must reproduce them):

| Asset | Today | Rebuilt as | Output format · size | Notes |
|---|---|---|---|---|
| I1 `src/assets/you-be-original-main-lockup.webp` | emblem · bar · text, flat gold | path 1 (or 2) | WebP with alpha · **855×640** · WebP q88 · ≤ ~100 KB (brandbook) · **same file name** | emblem and bar must stay at the same pixel position: the moon-medallion ring is laid exactly over the emblem; content ≈ 93.5 % of canvas width / 47.5 % height, centred (brandbook «Padding geometry») |
| I2 `src/assets/you-be-original-lockup.webp` | emblem · text, champagne gold, no bar | path 1 (or 2) | WebP with alpha · **639×197** · same name | also read by the 2026-07 social poster templates (audit §9) |
| I3 `src/assets/you-be-original-holo.webp` | holographic gradient | path 1 (or 2) | WebP with alpha · **639×228** · same name | gradient across the new letters, same palette |
| I4 `src/assets/you-be-original-holo-transparent.png` | larger holographic | path 1 (or 2), **only if Q2 = yes** | PNG RGBA · **859×308** · same name | used by `/you` only |
| I5 `public/opengraph-image-v4.png` | I1-style lockup on white | new file from rebuilt I1 | PNG RGB · **1200×630** · **new name `opengraph-image-v5.png`** · lockup ~76 % width, centred on white · ≤ ~300 KB | PNG, not WebP (brandbook); old v4 stays |
| I6 `public/assets/shell/etched-you-logo-on-lapis-v{1,2}.png/.webp` | etched gold on lapis, **no importer** | **not rebuilt** unless Sasha asks | would need the stone render; 1448×1086 | orphan: leave and list (Q5) |

Same-name replacement is safe for `src/assets/*` because the bundler fingerprints imported assets (verify in the build output, WP-1 DoD). It is **not** safe for `public/*`: crawlers and chat apps cache by URL, so OG gets a new file name (brandbook «Logo Change SOP»).

## 6. Work packages for phase 2
Rules for all: one package = one small PR, independently mergeable, opened as draft; name the template followed in the PR text ([brand-element-change](../../templates/brand-element-change.md)); no code outside the file list of the package.

**Common DoD (applies to every package; each package adds its own rows):**
- **C1 · Exact strings.** The strings of §3 appear exactly as written (copy-paste, same case, same characters). `rg -n -i "be original" src public index.html` returns only the rows the audit marks «leave» (dated comments) after the **last** package.
- **C2 · Screenshots.** Start screen at **375 px** and **1440 px**, guest, first visit (clean storage so the intro lockup shows), before and after, attached to the PR. For a non-start surface: that surface at the same two widths.
- **C3 · No other diff.** `git diff --stat main...HEAD` lists only files from the package's list. Reviewer rejects any other path, in particular anything in the start screen, intro, reveal, entry, themes.
- **C4 · Tests updated, not weakened.** No assertion removed or loosened. New tests only add (T1 stays as is while file names stay).
- **C5 · Checks.** `qa` and `kit` green, **or** the failure is proven pre-existing: the same job on the base commit of `main`, run link attached, same failing rows. (For reference: on PR #676 `qa` and `kit` were red and the Vercel check failed with «Account is blocked»; that is the baseline to compare against, not an excuse.) Local: `npm run build`, typecheck, unit tests quoted with fresh output (`verification-before-completion`).
- **G · Sasha's gate for core flow.** For packages that touch a core-flow image (WP-1, WP-2): before / after at both widths posted in the issue; merge only after his yes to that exact picture. Quote the yes with date and time.

| WP | Package | Files | Depends on | Package DoD (on top of the common rows) |
|---|---|---|---|---|
| **WP-0** | Decisions and inputs (no PR) | — | — | Sasha answers Q1–Q3 (masters or font, `/you` in or out, size hierarchy and period), and picks ES and RU lines (§4) or «keep English». Recorded in the issue in his words. |
| **WP-1** | Main lockup I1 + its alt texts | `src/assets/you-be-original-main-lockup.webp`; `alt` in `SiteLogo.tsx`, `SpacesRail.tsx` (×2), `ZoneOfGeniusAssessmentLayout.tsx`, `TransitionQuizPage.tsx`; new test | WP-0 | (a) I1 is **855×640**, WebP with alpha, ≤ ~100 KB, same name, emblem and bar pixel-identical to the old file (side-by-side diff of the left 45 % of the canvas attached). (b) The intro (`WordlessIntro.tsx`, untouched in the diff) shows the new lockup at 375 and 1440. (c) Moon-medallion ring still sits exactly over the emblem in the expanded rail (screenshot, 16 px and 24 px root font per brandbook). (d) Every changed `alt` equals `original ME`; test asserts it. (e) `spellBreakers.test.ts:87` passes unchanged. (f) Build output shows the asset fingerprinted. (g) Gate G. |
| **WP-2** | Reveal and profile lockup I2 + alts | `src/assets/you-be-original-lockup.webp`; `alt` in `RevelatoryHero.tsx`, `ZoneOfGeniusOverview.tsx` | WP-0 (independent of WP-1) | (a) I2 is **639×197**, WebP alpha, same name, champagne gold kept. (b) Live reveal and profile overview show it at 375 / 1440. (c) `RevelatoryHero.tsx` diff is the `alt` line only (`withLockup` logic untouched). (d) Gate G. |
| **WP-3** | AI OS holo lockup I3 + alt | `src/assets/you-be-original-holo.webp`; `alt` in `AiOsPage.tsx` | WP-0 | I3 is **639×228**, WebP alpha, same name, same holographic palette; AI OS header shown at 375 / 1440. |
| **WP-4** | Share preview v5 | new `public/opengraph-image-v5.png`; `index.html` (2 lines); `src/components/SEO.tsx:20` | WP-1 (reuses the rebuilt lockup) | (a) File is PNG **1200×630**, ≤ ~300 KB, lockup ~76 % width, centred on white. (b) **Both** references changed (`index.html:55, 66` and `SEO.tsx:20`); `rg -n "opengraph-image-v4" src index.html` returns nothing; v4 file still in `public/`. (c) OG preview check: after publish, the production URL pasted into a fresh OG debugger (e.g. opengraph.xyz) **and** into WhatsApp or Telegram shows the new image; screenshot attached. (d) `PublicProfile.tsx` per-page override reviewed, result noted. |
| **WP-5** | `/you` page, **only if Q2 = yes** | `src/assets/you-be-original-holo-transparent.png` (I4); `alt` / `aria-label` in `YouBeOriginal.tsx`; `youpage.seoTitle`, `youpage.footerBrand` in `src/locales/{en,es,ru}/common.json` | WP-0 (ES / RU choice) | (a) Strings per §3 and §4 in the three locale files; key names unchanged. (b) `scripts/i18n-key-check.mjs` output quoted. (c) `/you` at 375 / 1440. (d) `heroIndex` and `footerTagline` untouched. |
| **WP-6** | Docs | `docs/02-strategy/unique-businesses/alexanders_unique_business.md:11579` (Sasha's yes on wording first), `docs/specs/iconic/iconic_spec.md:214`, `docs/05-reference/brandbook.md` (one row in the Logo Change SOP: the tagline), `docs/templates/holonavigation.md` (audit G1, old game name) | none (any time) | Only the listed lines change; D1 quotes Sasha instead of paraphrasing; `rg -n "Game of Being You" docs/templates` returns nothing. |
| **WP-7** | Regression guard | new test in `src/lib/__tests__/` | after WP-1…WP-5 | A test fails when any file in `src/` (outside dated comments) contains `be original` or an `alt` of `YOU —`; passes after the packages above. Written **first as a failing test** per `test-driven-development`, committed with the last image package. |

Order that keeps the live site coherent: WP-0 → WP-1 → (WP-2, WP-3 in any order) → WP-4 → WP-5 → WP-7; WP-6 any time. Between packages, two lockups say different things (old and new); the order puts the intro and the rail first, which Sasha sees on the first screen.

## 7. Risks and rollback
| # | Risk | Where | Mitigation | Rollback |
|---|---|---|---|---|
| R1 | No masters in repo; an image-model edit misdraws a letter or the gold | §5 | path 1 default; path 3 only on Sasha's yes; pixel check in the PR | not merged until Gate G |
| R2 | New lockup shifts the emblem; the moon-medallion ring no longer sits on it | `MoonMedallion.tsx`, `SpacesRail.tsx` | WP-1 DoD (a), (c): pixel diff of the emblem region, rail screenshot | revert the WP-1 PR (the old file returns, same name) |
| R3 | New text is wider or taller than the old (`original` is longer than `YOU`) and the canvas or rail clips it | I1 padding geometry (~93.5 % × 47.5 %) | keep canvas sizes; fit the text into the old text block; rail screenshot | revert |
| R4 | Share previews keep the old image for people who shared the link before | OG | new file name `…-v5.png`; old v4 kept | point both references back to v4 (2 lines in `index.html`, 1 in `SEO.tsx`) |
| R5 | Word collision: «original» already names the Original octahedron mark (`original-octahedron-mark.png`), `TheOriginalsPage`, and `/you` «[ 01 · THE ORIGINAL ]» | repo-wide | check the canon glossary and Sasha's intent; he approved the line, so this is a note, not a block | — |
| R6 | A same-name image replaced in `public/` would not refresh caches | `public/*` | only `src/assets/*` is replaced in place | — |
| R7 | The tagline text exists only as pixels, so a text search cannot prove the work done | audit §1.1 | C1 plus WP-7 plus visual check; the DoD names the screenshot | — |
| R8 | Social posters and `output/imagegen` keep the old tagline | audit §9 | stated as «leave»; templates update on next render | — |
| R9 | Publish step (Lovable / Vercel) is outside the repo; PR #676 showed `Vercel: Account is blocked` | deploy | publish and verify after each package (spec-handoff «publish, open live link»); ask Sasha who publishes | revert PR, publish again |
| R10 | Core flow touched without his yes to the picture | WP-1, WP-2 | Gate G | not merged |

Rollback in one line: each package is a plain revert; images are replaced under the same names (previous bytes are in git), OG moves back by editing three lines.

## 8. Open questions (I did not guess)
| # | Question | Why it matters | Default if Sasha says «as you see fit» |
|---|---|---|---|
| Q1 | Where are the masters of the lockups (I1–I4), and which typeface is the lettering? | «Regenerate from existing sources» has no source in the repo (§5) | none; image work waits |
| Q2 | Is `/you` («YOU · BE ORIGINAL», teen orientation page; I4, 6 strings) inside «everywhere»? | It is a separate product page whose brand **is** the old tagline | in scope, because the issue says «everywhere it appears»; WP-5 is separable |
| Q3 | Size hierarchy: today line 1 `YOU` is large and line 2 `be original.` small. For `original` / `ME`, is `ME` the large line (it lands on ME) or does size follow position? And does the new text keep the final period (`ME.`)? | «Same layout» and «land on ME» can pull apart; the issue's exact strings carry no period | strings exactly as in §1 (no period); size: ask |
| Q4 | Images not opened by eye: `opengraph-image-v2.png`, `docs/08-content/carousel/*`, the rest of `docs/08-content/**` PNGs, rendered `start-0N` PNGs. Any more carry the tagline? | audit lists them as «unknown» | treated as historic (leave) |
| Q5 | `etched-you-logo-on-lapis-v{1,2}` (I6) have no importer. Rebuild, leave, or delete? | the etched stone render has no source either | leave |
| Q6 | ES / RU: text only, or also images per language? | per-language images are new work | text only (images English, as today) |
| Q7 | The abbreviation «GoBY» (docs only) no longer matches the name. Rename (e.g. GoBM) or keep? | not mine to invent (CLAUDE.md: no new codenames) | keep |
| Q8 | `docs/specs/my-ai/ai-familiar_tracker.md:286` rhymes «You → The Game of Being You → your AI». With Me the rhyme changes. | text decision, not a find-and-replace | leave, Sasha decides |
| Q9 | Keep the emblem and the vertical bar exactly, so only the two text lines change? (I assume yes.) | the issue says text only | yes |
| Q10 | Who publishes and how is it verified? (Lovable Publish per `site-routing-change.md`; Vercel check failed on #676.) | OG and live check happen after publish | author asks Sasha at WP-1 |
| Q11 | Alt text: `original ME` (proposal), or a different reading aloud? | accessibility wording is a new string | proposal |

## 9. Task-card and glossary note
There is no card `docs/tasks/<ID>.md` for this issue (cards cover D-items). I read `docs/canon/glossary.md`; it has no entry for «original» or «tagline», and I added none. Terms the etalon needs are under «Proposed terms (draft)» in [brand-element-change.md](../../templates/brand-element-change.md), not here.

Template change: none (first run of the draft etalon; its own roast is in the etalon's «Worked examples»).
