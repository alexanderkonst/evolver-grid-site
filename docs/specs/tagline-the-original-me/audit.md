# Audit: where the tagline «YOU / be original.» lives

*Correction, 2026-12-08 23:14 MST (Sasha): the final EN wording has no article, `original` / `ME`; this audit keeps the 21:28 text («the original») as its dated record, [spec.md](./spec.md) is updated.*

*Phase 1 of issue #678 (docs only). Decision by Sasha, 2026-12-08 21:28 MST: replace the tagline with `the original` / `ME`. Additions 21:30 MST: also check the old game name, and record the game-title rename (#675 / PR #676) as a second worked example in [brand-element-change.md](../../templates/brand-element-change.md).*

Template: [brand-element-change](../../templates/brand-element-change.md) v0 (draft) · Version: v1.0 · Shift check: unknown
Companion: [spec.md](./spec.md)

## 0. How this audit was made (so it can be repeated)
- Snapshot: branch `claude/issue-678-20261209-0431` from `main` at `3bd2d1f`, which already contains PR #676 (`dbd8bf5`).
- Search, case-insensitive, over the whole repo except `node_modules`: `be original`, `be-original`, `beoriginal`, `youbeoriginal`, RU `будь оригинал…`, ES `sé original…`, the asset file names `you-be-original-*`, `lockup`, `opengraph`, `etched-you`. Then the importers of every asset found.
- Images: every candidate was opened and read by eye (what the pixels say), not only matched by file name.
- Dimensions and formats come from `file`, not from memory.
- `docs/09-logs/` and `docs/archive/` were searched only to report that they hold **no** hit for the tagline (they hold three hits for the old game name, §8). Nothing there is proposed for edit.
- Not touched, per the issue: `H0N.card.yaml`, japanese-learning-lab files.
- **What this audit cannot see:** git history (the checkout is shallow, one commit), the live deployment, the Lovable / Vercel side, anything outside the repo (Sasha's source masters, social accounts, Search Console). These are listed in the spec under «Open questions».

## 1. Headline findings
1. **The tagline is not a string in the UI. It is pixels.** In `src/` there is no i18n key and no JSX text that says «be original». It lives inside six raster files (§2). Every `alt="YOU — be original."` is a description of those pixels.
2. **Ten UI surfaces import those files** (§3). The one on the start / intro flow is `WordlessIntro.tsx` (the lockup above «Find your top talent and play The Game of Being Me.»).
3. **The live share-preview image carries it.** `public/opengraph-image-v4.png` (1200×630) is the lockup on white. `index.html` and `src/components/SEO.tsx` point to it. `opengraph-image-v3.png` and `opengraph-image.png` say «Find Your Top Talent», not the tagline, and are not wired.
4. **The only real text occurrences** are on the standalone page `/you` («YOU — Be Original · Professional Orientation for Teenagers»), in en / es / ru, and a one-line canon doc (§5, §6).
5. **No test asserts the tagline text.** One unit test asserts the **file name** `you-be-original-main-lockup` (§7). Replacing images in place under the same names keeps it green; renaming files breaks it.
6. **No source file for the lockups exists in the repo.** The six rasters are masters, not renders: there is no SVG, template, script or prompt that generates them. The brandbook says masters «arrive on black or checkerboard» and the script lived «in session history». This blocks the instruction «regenerate from the existing sources» for the lockups (spec §5, open question Q1).
7. **Open scope question:** `/you` is a separate teen-orientation product page whose brand **is** «YOU · BE ORIGINAL» (§3, §5). «Everywhere» may or may not include it (spec Q2).

## 2. Images that render the tagline
All tagline text is English only; there is one image per asset, no per-language variants.

| # | Path | Format · size | Renders | Source it is generated from | Used by |
|---|---|---|---|---|---|
| I1 | `src/assets/you-be-original-main-lockup.webp` | WebP, alpha · 855×640 · 62.7 KB | emblem · vertical bar · `YOU` / `be original.`, flat gold on transparent | **None in repo** (raster master, brandbook «Asset production notes»: WebP q88, ≤ ~100 KB) | `SiteLogo.tsx`, `SpacesRail.tsx`, `WordlessIntro.tsx`, `ZoneOfGeniusAssessmentLayout.tsx`, `TransitionQuizPage.tsx` |
| I2 | `src/assets/you-be-original-lockup.webp` | WebP, alpha · 639×197 · 60.9 KB | emblem · `YOU` / `be original.` (no bar), brushed champagne gold, wide letter-spacing | None in repo | `RevelatoryHero.tsx`, `ZoneOfGeniusOverview.tsx`, `docs/08-content/instagram/**/render.mjs` and 6 poster templates (§9) |
| I3 | `src/assets/you-be-original-holo.webp` | WebP, alpha · 639×228 · 76.6 KB | emblem · `YOU` / `be original.`, holographic cyan-violet | None in repo | `AiOsPage.tsx` |
| I4 | `src/assets/you-be-original-holo-transparent.png` | PNG, RGBA · 859×308 · 339 KB | same holographic lockup, larger | None in repo | `YouBeOriginal.tsx` (`/you`) |
| I5 | `public/opengraph-image-v4.png` | PNG, RGB · 1200×630 | I1-style lockup, centred on white (brandbook: lockup ~76 % width, PNG ≤ ~300 KB) | None in repo | `index.html` (`og:image`, `twitter:image`), `SEO.tsx` `DEFAULT_OG_IMAGE` |
| I6 | `public/assets/shell/etched-you-logo-on-lapis-v2.webp` (+ `…-v2.png`, `…-v1.png`, all 1448×1086) | WebP / PNG | emblem · bar · `YOU` / `be original.` etched in gold on lapis stone | Generated art (stone photographed / rendered), no prompt or script in repo | **no importer found** in `src`, `index.html`, `docs` (orphaned; see risk R6) |

Not carrying the tagline (checked by eye or by name, no change):
- `src/assets/you-be-original-emblem.webp` (191×191), emblem only; used by `MoonMedallion.tsx`. Its position inside I1 matters: the moon-medallion ring is laid exactly over the emblem printed in the lockup (`MoonMedallion.tsx`, `SpacesRail.tsx`). A new I1 must keep the emblem where it is (risk R2).
- `public/apple-touch-icon.png` (180×180), `favicon-*.png`, `favicon.ico`, `android-chrome-*.png`: emblem only.
- `public/opengraph-image-v3.png`, `public/opengraph-image.png`, `public/opengraph-image-v2.png`: «Find Your Top Talent» marks (v2 not opened; same family by name and size). Not wired.
- `src/assets/original-octahedron-mark.png`: mark only (used in `GameShellV2.tsx`, `SpacesRail.tsx`).

## 3. UI occurrences (components that show the tagline through an image)
Line numbers are for the snapshot above. «Alt» is the exact current alt text.

| # | File : line | Kind | Current exact text / element | Proposed new text | Risk |
|---|---|---|---|---|---|
| U1 | `src/components/game/WordlessIntro.tsx:7, 177` | UI image (**start / intro flow, core**) | `<img className="wi-brand__logo" src={brandLogo} alt="" …>` (I1, decorative, `aria-hidden` wrapper). Promise line below: «Find your top talent and play The Game of Being Me.» (already new, **do not touch**) | no code change; I1 replaced in place | **High** (core flow; Sasha approved only this text) |
| U2 | `src/components/SiteLogo.tsx:6, 165–166` | UI image (global top-centre logo) | `alt="YOU — be original."` | alt → `the original ME` (same wording as the image) | Medium: appears on most routes except the hidden list (`SiteLogo.tsx:30–153`) |
| U3 | `src/components/game/SpacesRail.tsx:44, 772–773, 783–784` | UI image (rail, desktop + compact variants) | `alt="YOU — be original."` ×2 | alt → new wording | **High**: the rail is on every game screen; moon-medallion overlay geometry depends on I1 |
| U4 | `src/modules/zone-of-genius/ZoneOfGeniusAssessmentLayout.tsx:7, 38–39` | UI image (guided test layout) | `alt="YOU — be original."` | alt → new wording | Medium (core flow: guided test) |
| U5 | `src/modules/transition-quiz/TransitionQuizPage.tsx:29, 661` | UI image (quiz) | `alt="YOU — be original."` | alt → new wording | Medium |
| U6 | `src/components/game/RevelatoryHero.tsx:24, 532–533` | UI image (**reveal, core**) | `alt="YOU — be original."` (I2; `withLockup` signs the live reveal only) | alt → new wording | **High** (reveal is out of scope for any other change) |
| U7 | `src/pages/spaces/profile/ZoneOfGeniusOverview.tsx:58, 853–854` | UI image (profile overview) | `alt="YOU — be original."` (I2) | alt → new wording | Medium |
| U8 | `src/modules/ai-os/AiOsPage.tsx:23, 3424–3425` | UI image (AI OS, holo variant I3) | `alt="YOU — be original."` | alt → new wording | Low |
| U9 | `src/pages/YouBeOriginal.tsx:5, 47–48, 138` | UI image + `aria-label` (page `/you`) | `aria-label="YOU — be original"`, `alt="YOU — be original"` ×2 (I4) | alt / aria-label → new wording **if `/you` is in scope** | Scope question Q2 |
| U10 | `src/App.tsx:304, 1160` | route | `<Route path="/you" element={<YouBeOriginal />} />` | none (route and file name keep) | — |

Rule carried from [site-routing-change.md](../../templates/site-routing-change.md): rename labels, keep keys and file names. Component and asset file names (`YouBeOriginal`, `you-be-original-*`) keep, as the game rename did.

Start screen, precisely: `/` renders `GameTitle.tsx` (title «The Game of Being Me», sub-line, `gt-tagline` «Bring the full force of who you are to what you build.»). **`GameTitle.tsx` does not import the YOU lockup**; the old tagline reaches the start flow only through the intro lockup (U1). `gt-tagline` is a different sentence and is **not** the tagline in this issue.

## 4. i18n strings (en / es / ru)
| # | File : line | Key | Current exact text | Proposed new text | Risk |
|---|---|---|---|---|---|
| S1 | `src/locales/en/common.json:8828` | `youpage.seoTitle` | `YOU — Be Original · Professional Orientation for Teenagers` | `the original ME · Professional Orientation for Teenagers` (**only if Q2 = yes**) | Low |
| S2 | `src/locales/en/common.json:8876` | `youpage.footerBrand` | `YOU · BE ORIGINAL` | `THE ORIGINAL · ME` (**Q2**) | Low |
| S3 | `src/locales/es/common.json:8669` | `youpage.seoTitle` | `YOU — Be Original · Orientación profesional para adolescentes` | **DECISION FOR SASHA** (ES line, spec §4); the English tagline stays English in ES today | Low |
| S4 | `src/locales/es/common.json:8717` | `youpage.footerBrand` | `YOU · BE ORIGINAL` | **DECISION FOR SASHA** | Low |
| S5 | `src/locales/ru/common.json:8774` | `youpage.seoTitle` | `YOU, Be Original · Профориентация для подростков` | **DECISION FOR SASHA** (RU line, spec §4) | Low |
| S6 | `src/locales/ru/common.json:8822` | `youpage.footerBrand` | `YOU · BE ORIGINAL` | **DECISION FOR SASHA** | Low |

Notes:
- In all three languages the tagline is shown **in English** today (RU and ES `footerBrand` is `YOU · BE ORIGINAL`). So there is no existing RU or ES version of the old tagline to replace; the ES / RU lines in the spec are a new choice, not a translation of an existing one.
- Related, **not the tagline, do not change:** `youpage.heroIndex` `[ 01 · THE ORIGINAL ]` (en), `youpage.footerTagline` «PROFESSIONAL ORIENTATION FOR ORIGINAL LIVES». They share the word «original» with the new tagline (risk R5).
- `scripts/i18n-key-check.mjs` exists; run it if any key changes (spec WP).

## 5. Meta tags, share previews, icons
| # | Where | Current | Proposed | Risk |
|---|---|---|---|---|
| M1 | `index.html:55, 66` `og:image`, `twitter:image` | `https://findyourtoptalent.com/opengraph-image-v4.png` (I5, carries the tagline) | new file `opengraph-image-v5.png`, both lines point to it | Medium: crawlers cache by URL, same-name replacement does not refresh shares (brandbook «Logo Change SOP») |
| M2 | `src/components/SEO.tsx:20` `DEFAULT_OG_IMAGE` | `…/opengraph-image-v4.png` | `…-v5.png` (same bump, **both references** per the SOP) | Medium |
| M3 | `index.html:52–59, 64–67` og/twitter `title`, `description`, `image:alt` | «Find Your Top Talent. Productize It. Find Your People.» / «Coordination infrastructure …» | **none**; `og:image:alt` does not mention the tagline (the image is a lockup on white with no alt text describing it) | Check: the new `alt` may be added only if Sasha wants it (not in scope) |
| M4 | `src/pages/PublicProfile.tsx` (per-page OG override) | uses `og:image` for profiles | check only; no change expected | Low |
| M5 | `public/site.webmanifest` | name «Find Your Top Talent» | none | — |
| M6 | favicons, `apple-touch-icon.png` | emblem only | none | — |
| M7 | static pages `public/{ai,business,consciousness,metacrisis,network-states,regeneration,karime/bluelotus}/index.html` | carry own `og:image` tags; no tagline text found | none (grep of the tagline returns nothing); confirm which `og:image` file each names before WP | Low |
| M8 | Hard-coded doc titles | `document.title = "The Game of Being Me · FindYourTopTalent"` (`WordlessIntro.tsx:59`, `GameTitle.tsx`) | none, already new | — |

## 6. Docs that name the tagline and are **not** history
These are living docs. Proposed edits are small, and several are Sasha's canon text, so each needs his yes («Quote, don't paraphrase» in `CLAUDE.md`).

| # | Path : line | Current exact text | Proposed | Note |
|---|---|---|---|---|
| D1 | `docs/02-strategy/unique-businesses/alexanders_unique_business.md:11579` | `**YOU (be original.)** is the brand mark. The site and domain stay **Find Your Top Talent** / findyourtoptalent.com. Two marks, one funnel, deliberate (Sasha, Day 148): …` | add a dated line: «From 2026-12-08 the tagline reads `the original / ME` (Sasha, issue #678)»; leave the Day 148 sentence as the dated record | Canon text of the compendium; Sasha's call whether to rewrite or annotate |
| D2 | `docs/specs/iconic/iconic_spec.md:214` | `…the game frame (YOU — be original / village) instead` | `…(the original / ME lockup / village)` | Spec table cell; low |
| D3 | `docs/05-reference/brandbook.md` (Logo Change SOP, lines 596–640) | the checklist names the lockup files and the OG bump | no edit now; **linked** from the new etalon; add a row for the tagline when phase 2 ships | The best existing recipe; reused, not rewritten |
| D4 | `docs/templates/README.md`, `docs/templates/template-router.md` | — | add the etalon rows (DRAFT) — **done in this PR** | Per meta-template §7.3 |

## 7. Tests and snapshots
| # | Path : line | What it asserts | Affected? | Action in phase 2 |
|---|---|---|---|---|
| T1 | `src/lib/__tests__/spellBreakers.test.ts:87` | `expect(layout).toMatch(/you-be-original-main-lockup/)` on `ZoneOfGeniusAssessmentLayout.tsx` | **Only if the file is renamed.** Replacing I1 in place keeps it green | Keep file names. If Sasha wants a rename, update the regex in the same PR; do not delete the assertion |
| T2 | `src/components/game/__tests__/shellWave3.test.ts:58` | «the global lockup stays off /build/mastermind» (route logic) | No | None |
| T3 | `src/lib/__tests__/villageCopy.test.ts:141`, `e2e/tests/routes-render.spec.ts:27` | game title «The Game of Being Me» | No (already new) | None |
| T4 | `e2e/tests/*`, `src/**/__tests__/*` | no assertion on `be original`, `YOU —`, or the lockup `alt` text (searched) | No | **Add** (not weaken): one test per changed `alt`, and a source test that no `src/` file keeps `be original` (spec WP-C) |
| T5 | `e2e/screenshots/*.png` | dated evidence images from past PRs, not baselines (no `toHaveScreenshot` in `e2e/tests` hits the lockup) | No | Leave; new screenshots go in the phase 2 PR |

## 8. The old game name «The Game of Being You»: places that still carry it
Checked after PR #676. Search: `game of being you`, `juego de ser tú`, `игра быть тобой`, `Игра «Быть собой»`, `THE GAME OF BEING YOU`. **In `src/`, `public/`, `supabase/`, `api/`, `e2e/`, `index.html`, `commercial-tools/`, `.claude/`, `.agent/`: no hit.** The user-facing rename is complete.

| # | Path : line | Kind | Text | Verdict |
|---|---|---|---|---|
| G1 | `docs/templates/holonavigation.md:13, 124, 231` | doc (template, **living**) | «The Game of Being You» ×3 (game navigation sibling note; a table cell; the platform example) | **Missed.** PR #674 (holonavigation) merged on `main` after #676 and wrote the old name back in. Propose: rename to «The Game of Being Me» in a separate small PR (not this one; the template is another work stream) |
| G2 | `docs/specs/my-ai/ai-familiar_tracker.md:286` | doc (spec, living) | «*You* → *The Game of Being You* → *your AI*» (a rhyme argument for the name «Your AI») | **Missed, and not mechanical.** The rhyme (You → …) changes meaning with Me. Sasha's call; do not auto-replace |
| G3 | `docs/01-vision/phase_shift_technology_library.md:8747, 8750` | doc (quote of Sasha, dated) | «…ценность THE GAME OF BEING YOU» + English translation | **Leave** (a dated verbatim quote). #676 changed the other seven lines of this file and left these; consistent |
| G4 | `docs/02-strategy/game_of_being_you.md:5, 217, 222, 223` | doc (canon) | line 5 is the rename notice itself; 217–223 are dated decision entries about the 5th Element naming | **Leave** (the notice says «Older dated entries below keep the former name where they quote it») |
| G5 | `docs/09-logs/decision_log.md:18, 30, 34` | log | old name ×3 | **Leave** (dated log) |
| G6 | file / route names: `docs/02-strategy/game_of_being_you.md`, `GoBY` abbreviation (`docs/02-strategy/research/iconic-mechanics/template.md:3` etc.) | ids | `game_of_being_you` path; «GoBY» now abbreviates a name that no longer says «You» | **Leave as is** per issue #675 («Keep file names, routes and DB keys unchanged»). Next time: decide the abbreviation (GoBM?) explicitly; this is **Sasha's call, not mine** |

## 9. Images and templates for social posts
The poster HTML templates import I2 by relative path (`src/assets/you-be-original-lockup.webp`), so replacing I2 in place changes what a **re-render** will show. The rendered PNGs are published or draft artifacts of 2026-07 and carry the old tagline forever.

| # | Path | Kind | Current | Format · size | Proposed | Source |
|---|---|---|---|---|---|---|
| P1 | `docs/08-content/instagram/checker-profile-2026-07/curated-v2/start-carousel/slide-0{1..5}/poster.html` (+ `slide-02/poster-v2.html`) | social template | `<img … alt="YOU — be original.">` (I2) | HTML → Playwright render | no edit; picks up the new I2 on next render | `render.mjs` (Playwright, `chromium`) |
| P2 | `…/start-carousel/slide-0{1..5}/start-0N-4x5.png` and `start-02-v2-4x5.png` | rendered social image | lockup with old tagline | PNG 1080×1350 (4:5) | **Leave as is** (dated, 2026-07, already posted); re-render only if Sasha asks for a live post | `render.mjs` from P1 |
| P3 | `docs/08-content/instagram/curated-posts/business-speed-mirage/poster.html` | social template | I2 | HTML | no edit | render command not in repo (unknown) |
| P4 | `docs/08-content/instagram/curated-posts/business-speed-mirage/poster-4x5{,-v2,-v3}.png` | rendered social image | old tagline | PNG 1080×1350 | **Leave as is** | from P3 |
| P5 | `docs/08-content/instagram/checker-profile-2026-07/render.mjs:9` | script | `const logo = path.join(root, 'src/assets/you-be-original-lockup.webp')` | — | none (reads I2) | — |
| P6 | `output/imagegen/poster-{natural-clay,dense-clay,dense-clay-v2,taupe-background}.png` + 4 `*-prompt.md` | generated poster (physical clay slab) | prompt text «Keep every word exactly… "YOU" "be original."» | PNG 1024×1536 | **Leave as is** (experiments). If a new poster is wanted, it needs the base poster (not in repo) and a new prompt, which is a new design → out of scope | built-in `image_gen` edit; base poster **not in repo** |
| P7 | `docs/08-content/carousel/slide_*.png`, `docs/08-content/**` other images | not checked for the tagline pixels | — | — | Not verified by eye (only those named above); marked «unknown» (spec Q4) | — |

## 10. Code comments that name the tagline (no behaviour)
Optional, same PR as the matching file or never; they are history of why a file exists.
`src/components/game/MoonMedallion.tsx:8, 16`, `src/lib/returnToVillage.ts:6`, `src/components/game/GameShellV2.tsx:535`, `src/components/SiteLogo.tsx:6, 117, 120, 144`, `src/components/game/SpacesRail.tsx:44`, `src/components/game/RevelatoryHero.tsx:21, 516`, `src/modules/ai-os/AiOsPage.tsx:19, 3415`, `src/pages/spaces/profile/ZoneOfGeniusOverview.tsx:845`. Many are dated «Day N (Sasha …)» notes: **leave as is**, they record decisions. `tsconfig.app.tsbuildinfo` also matches the file names: a generated, tracked artifact, rebuilt by the compiler, never edited by hand.

## 11. Leave-as-is list (history, never edited)
- `docs/09-logs/**`, `docs/archive/**`: **no occurrence of the old tagline**; three of the old game name (G5).
- Dated «Day N (Sasha …)» code comments (§10).
- Rendered social PNGs (P2, P4) and `output/imagegen/*` (P6), `e2e/screenshots/*` (T5).
- The old OG files `opengraph-image{,-v2,-v3,-v4}.png`: **stay in `public/`**, existing shares keep resolving (brandbook: «never delete, only supersede»).
- `docs/01-vision/phase_shift_technology_library.md:8747–8750`, `docs/02-strategy/game_of_being_you.md:217–223` (dated quotes).
- `H0N.card.yaml` and `docs/06-modules/generative-learning/japanese-learning-lab/**`: not searched, not touched.

## 12. Counts
| Group | Rows | Needs a change in phase 2 |
|---|---|---|
| Image files that render the tagline | 6 groups (I1–I6) | I1, I2, I3, I5 certainly; I4 if `/you` is in scope; I6 only if Sasha wants it |
| UI components (alt text) | 9 | 8 (alt text; U9 if Q2) |
| i18n keys | 6 (2 keys × 3 languages) | only if Q2 = yes |
| Meta / OG | 2 references to one file | yes (version bump to v5) |
| Tests that assert the old text | **0** | add new ones |
| Living docs | 2 edits + 2 registrations | D1, D2 |
| Old game name, still present and not history | 2 (G1, G2) | G1 yes, G2 Sasha |
