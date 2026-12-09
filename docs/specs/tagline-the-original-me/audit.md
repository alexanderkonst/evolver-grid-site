# Audit: where the tagline `YOU` / `be original.` lives

> Phase 1 of issue #678. Docs only: nothing in `src/`, `public/` or any image was changed.
> Decision (Sasha, 2026-12-08 21:28 MST, issue #678): replace the tagline everywhere with `the original` / `ME` (two lines; `the original` lowercase, `ME` uppercase).
> Audited on `main` at `3bd2d1f`, 2026-12-09. Companion: [spec.md](./spec.md). Process: [brand-element-change.md](../../templates/brand-element-change.md) (draft).
> Method: `git grep -i` for `be original`, `be-original`, `beoriginal`, `you-be-original`, ES/RU renderings (`sé original`, `будь оригинал…`), then every importer of each lockup file, then every image opened and read by eye (a tagline baked into pixels is invisible to grep).

## 0. What the grep cannot see, and the three findings that shape the work

1. **The tagline is almost never text.** In the app it is pixels inside five WebP/PNG lockups; the only text is `alt="YOU — be original."` on the `<img>` tags, two `youpage` i18n strings per language, and comments. Changing strings alone changes nothing a visitor sees.
2. **The title screen itself (`/`, `src/pages/GameTitle.tsx`) does not render the tagline.** It carries `<h1>The Game of Being Me</h1>` and no lockup. `SiteLogo` hides itself on exactly `/` (`src/components/SiteLogo.tsx`, `exactHidden`). The tagline a visitor meets on the first run is the lockup in `WordlessIntro` (the dark first-minute screen, `src/components/game/WordlessIntro.tsx:176-179`, shown for `phase === "dark"`), then the lockup in the game shell rail (`SpacesRail.tsx`). The issue says «title/start screen»: this file lists exactly which of these that means (spec §Open questions Q2).
3. **No generator for the lockups is in the repo.** There is no script, layered file, SVG or font file for `you-be-original-*`. `docs/05-reference/brandbook.md` §Logo Change SOP says masters «arrive on black or checkerboard» and the background-removal script «lives in session history, Day 119-121». So "regenerate from the existing source" has no source to run for the five lockups (spec §Images, Q1). The Instagram renders are the exception: they have a real script.

## 1. Live occurrences (proposed edits)

**Kind legend:** UI text · i18n · meta/OG · image · logo · doc · test · social. **Risk:** L low (string/comment) · M medium (a visible asset swap on a core flow) · H high (core flow, or a different product's name).

### 1a. Images: the five baked lockups (the real tagline)

| # | Path | Kind | What it shows (checked by eye) | Format · size | Generated from | Proposed |
|---|---|---|---|---|---|---|
| I1 | `src/assets/you-be-original-main-lockup.webp` | image | gold emblem · divider · `YOU` · `be original.`, on a transparent 855×640 canvas with wide padding | WebP RGBA 855×640, 62.7 KB | **no source in repo.** Brandbook: external master (black / checkerboard), background removed by a script not kept (Day 119-121). Padding geometry rule in brandbook §Logo Change SOP | rebuild with `the original` / `ME`, same canvas, padding, emblem, divider, gold finish |
| I2 | `src/assets/you-be-original-lockup.webp` | image | gold-bronze emblem + `YOU` / `be original.` (letter-spaced), tight crop | WebP RGBA 639×197, 60.9 KB | no source in repo (same as I1) | same |
| I3 | `src/assets/you-be-original-holo.webp` | image | iridescent (holographic) variant of I2 | WebP RGBA 639×228, 76.6 KB | no source in repo | same, holographic finish |
| I4 | `src/assets/you-be-original-holo-transparent.png` | image | holographic variant on transparent | PNG RGBA 859×308, 339 KB | no source in repo | same |
| I5 | `public/opengraph-image-v4.png` | image / meta-OG | I1-style gold lockup centred on white; **this is the live share preview** (`index.html` og:image + twitter:image; `src/components/SEO.tsx:20` `DEFAULT_OG_IMAGE`) | PNG RGB 1200×630 | brandbook §Logo Change SOP: «lockup ~76% width, centered on white»; no script in repo | **new file `opengraph-image-v5.png`** (cache by URL: bump the number, never overwrite) |
| I6 | `public/assets/shell/etched-you-logo-on-lapis-v1.png`, `-v2.png`, `-v2.webp` | image | the lockup etched in gold on lapis stone | PNG RGB 1448×1086 (2.7 MB, 2.8 MB), WebP 1448×1086 (374 KB) | image-generation edit (no prompt kept in repo) | **not referenced by any code** (`git grep` finds no importer). Decision for Sasha: leave as dormant, or re-etch (Q6) |

Not carrying the tagline (checked, no change): `src/assets/you-be-original-emblem.webp` (191×191, emblem only; used by `MoonMedallion.tsx`), `public/favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180), `android-chrome-192x192.png`, `android-chrome-512x512.png` (emblem on navy), `src/assets/find-your-top-talent-lockup-v2.webp`, `public/opengraph-image-v2.png`, `-v3.png` (`FIND YOUR TOP TALENT`), `public/images/cockpit/og.png` (cockpit screenshots). `public/opengraph-image.png` (v1) was not opened; unreferenced, superseded (brandbook: old OG files stay in `public/`, never deleted).

### 1b. UI: where each lockup is rendered (alt text and importer)

The `alt` is the only text. Proposed alt for all rows: `the original ME`. (Current `YOU — be original.`; the `/you` page uses `YOU — be original`, no final dot.)

| # | Path : line | Kind | Lockup | Current text | Proposed | Risk |
|---|---|---|---|---|---|---|
| U1 | `src/components/game/WordlessIntro.tsx:7, 177` | UI image | I1 | `alt=""` inside `aria-hidden` block (decorative; the screen-reader line is separate) | alt stays `""`; only the image changes | **H**: first-minute intro, a core flow |
| U2 | `src/components/SiteLogo.tsx:6, 166` | UI image | I1 | `alt="YOU — be original."` (hidden on `/`, `/ignite`, `/auth`, `/quiz`, `/you`, … see `exactHidden` and `hidden`) | `the original ME` | M |
| U3 | `src/components/game/SpacesRail.tsx:44, 773` | UI image | I1 | `alt="YOU — be original."` (default skin branch) | `the original ME` | **H**: the rail is on every shell route; both branches (CSS filters on 773-777) must still look right |
| U4 | `src/components/game/SpacesRail.tsx:784` | UI image | I1 | `alt="YOU — be original."` (other skins, `brand-breath`) | `the original ME` | **H** |
| U5 | `src/components/game/RevelatoryHero.tsx:24, 533` | UI image | I2 | `alt="YOU — be original."` (signature under the live reveal view; excluded from the shared PNG by `data-html2canvas-ignore`) | `the original ME` | **H**: reveal |
| U6 | `src/pages/spaces/profile/ZoneOfGeniusOverview.tsx:58, 854` | UI image | I2 | `alt="YOU — be original."` | `the original ME` | M |
| U7 | `src/modules/ai-os/AiOsPage.tsx:23, 3425` | UI image | I3 | `alt="YOU — be original."` | `the original ME` | M |
| U8 | `src/modules/transition-quiz/TransitionQuizPage.tsx:29, 661` | UI image | I1 | `alt="YOU — be original."` | `the original ME` | M |
| U9 | `src/modules/zone-of-genius/ZoneOfGeniusAssessmentLayout.tsx:7, 39` | UI image | I1 | `alt="YOU — be original."` | `the original ME` | M |
| U10 | `src/pages/YouBeOriginal.tsx:5, 47-48, 138` | UI image + aria | I4 | `aria-label="YOU — be original"`, two `alt="YOU — be original"` | **not decided**: `/you` is a separate product named «YOU — Be Original» (teen orientation); see Q3 | **H** (a product name) |

### 1c. i18n and meta (EN / ES / RU)

All in `src/locales/{en,es,ru}/common.json`, namespace `youpage`, the teen-orientation page (`/you`). None is the game's start screen. Held back until Q3 is answered.

| # | Path : line | Kind | Current exact text | Proposed |
|---|---|---|---|---|
| T1 | `en/common.json:8828` `youpage.seoTitle` | i18n · meta (`<title>`, og:title via `SEO`) | `YOU — Be Original · Professional Orientation for Teenagers` | on Sasha's Q3 answer |
| T2 | `es/common.json:8669` `youpage.seoTitle` | same | `YOU — Be Original · Orientación profesional para adolescentes` | same; ES wording is a DECISION FOR SASHA (spec §ES) |
| T3 | `ru/common.json:8774` `youpage.seoTitle` | same | `YOU, Be Original · Профориентация для подростков` | same; RU is a DECISION FOR SASHA |
| T4 | `en/common.json:8876` `youpage.footerBrand` | i18n · UI | `YOU · BE ORIGINAL` | same |
| T5 | `es/common.json:8717` | same | `YOU · BE ORIGINAL` (untranslated) | same |
| T6 | `ru/common.json:8822` | same | `YOU · BE ORIGINAL` (untranslated) | same |

Related wording that is **not** the tagline and is **not** proposed for change: `youpage.heroIndex` «[ 01 · THE ORIGINAL ]» / «[ 01 · EL ORIGINAL ]» (en `8832`, es `8673`), `initiationLabel` «ORIGINAL ADULTHOOD», `aboutPhotoTag`, `footerTagline` «PROFESSIONAL ORIENTATION FOR ORIGINAL LIVES» (ru `8823` «ПРОФОРИЕНТАЦИЯ ДЛЯ ОРИГИНАЛЬНОЙ ЖИЗНИ»), and the route `src/pages/TheOriginalsPage.tsx`. After the change, «the original» will sit next to «[ 01 · THE ORIGINAL ]» on `/you`: a collision for Sasha to see (Q3). There is **no** ES or RU rendering of the tagline anywhere in the UI today: the lockup is English in all three languages.

### 1d. Meta and OG tags

| # | Path : line | Kind | Current | Proposed | Risk |
|---|---|---|---|---|---|
| M1 | `index.html:55, 66` | meta | `og:image` and `twitter:image` → `https://findyourtoptalent.com/opengraph-image-v4.png` (image carries the tagline; the alt/title text `Find Your Top Talent. Productize It. Find Your People.` does not) | → `opengraph-image-v5.png` | M |
| M2 | `src/components/SEO.tsx:20` | meta | `DEFAULT_OG_IMAGE = …/opengraph-image-v4.png` | → `-v5.png` | M |
| M3 | per-page OG overrides | meta | `SEO` takes an `ogImage` prop; only two callers pass one: `src/pages/CockpitLanding.tsx:110` (cockpit screenshots, no tagline) and `src/pages/KarimeIntroduction.tsx:43` (a portrait). Neither points at I5. Re-run `git grep -n "ogImage="` in phase 2 | none expected | L |

`public/site.webmanifest` (`name: Find Your Top Talent`) and the JSON-LD in `index.html` do not contain the tagline.

### 1e. Tests that assert the old tagline

Nothing asserts the old **text** (`git grep -i "be original" -- '*.test.*' e2e` returns one hit). One test asserts the old **file name**:

| # | Path : line | Asserts | Effect of the change |
|---|---|---|---|
| X1 | `src/lib/__tests__/spellBreakers.test.ts:87` | `expect(layout).toMatch(/you-be-original-main-lockup/)` on `ZoneOfGeniusAssessmentLayout.tsx` | breaks only if the asset is **renamed**. Recommendation: keep file names (spec rule R2), so this test stays as is. If Sasha wants new names, update the regex to the new name, keeping the check that the layout uses the brand lockup (no weakening) |
| X2 | `e2e/tests/routes-render.spec.ts:27` | title screen heading `/The Game of Being Me/` | unaffected; must stay green |

No visual-snapshot tests contain the lockup (`e2e/screenshots/*.png` are saved run artifacts of unrelated issues; not baselines of this element). To be confirmed by the phase-2 run.

### 1f. Social templates and rendered posts (the tagline baked into PNGs)

Source for all: `docs/08-content/instagram/`. These are **content assets, not the site**; they are listed because the issue says «everywhere». Whether they are regenerated or left as dated snapshots is Sasha's call (Q5). Default in the spec: regenerate the generator-backed ones; leave the rest.

| # | Template / script | Lockup used | Rendered files (committed) | Format · size | Rebuild |
|---|---|---|---|---|---|
| S1 | `checker-profile-2026-07/render.mjs` (`brand()`, line 83; logo read at line 9) | I2 | `output/feed/*.png` (26: start 8, proof 7, method 7, 3 pinned, cta) · `output/story/*.png` (31) | PNG 1080×1350 (feed) · 1080×1920 (story) | `node docs/08-content/instagram/checker-profile-2026-07/render.mjs` (README «Rebuild»); re-reads I2, so it needs I2 first |
| S2 | `checker-profile-2026-07/curated-v2/start-carousel/slide-0{1..5}/poster.html` (+ `slide-02/poster-v2.html`) line ~102 `<img … you-be-original-lockup.webp alt="YOU — be original.">` | I2 | `slide-0N/start-0N-4x5.png`, `start-02-v2-4x5.png` (6) | PNG 1080×1350, over `background.png` (1122×1402 / 1003×1568) | headless screenshot of the HTML (no script kept for this folder; `render.mjs` is for S1). Method to confirm in phase 2 |
| S3 | `curated-posts/business-speed-mirage/poster.html:148` | I2 | `poster-4x5.png`, `-v2.png`, `-v3.png` | PNG 1080×1350 | same as S2 |
| S4 | `output/imagegen/poster-*-prompt.md` (4 prompts) + `poster-*.png` (4) | tagline drawn **by the image model** inside a clay-poster edit (`"YOU"`, `"be original."` locked as text in the prompt: `poster-natural-clay-prompt.md:11`, `poster-dense-clay-v2-prompt.md:15`) | `poster-natural-clay.png`, `poster-dense-clay.png`, `poster-dense-clay-v2.png`, `poster-taupe-background.png` | PNG 1024×1536 | image-model edit from the prompt + prior PNG: output not deterministic; each would be a re-roll. Recommended: leave (Q5) |
| S5 | `output/highlight-covers/*.png` (5, 1080×1080) and `output/mockup/checker-profile.png` (1350×1080); `curated-v2/highlight-covers/*.png` (8, 1254×1254) | not verified to carry the lockup (`coverHtml` in `render.mjs` has no `brand()`) | — | — | one visual sweep in phase 2 before deciding |

## 2. Docs that name the tagline (live, not dated)

| # | Path : line | Current text | Proposed | Note |
|---|---|---|---|---|
| D1 | `docs/02-strategy/unique-businesses/alexanders_unique_business.md:11579` | `**YOU (be original.)** is the brand mark. The site and domain stay **Find Your Top Talent** …` (Sasha, Day 148) | **Sasha's call.** Authoritative file for Sasha's current state per `CLAUDE.md`; not edited here | |
| D2 | `docs/specs/iconic/iconic_spec.md:214` | `the game frame (YOU — be original / village)` | update in phase 2 (WP-7) to the new tagline | live spec |
| D3 | `docs/05-reference/brandbook.md` §Logo Change SOP | names `find-your-top-talent-lockup-v2.webp`, OG version rule | no text change; the SOP is the base of the recipe in `brand-element-change.md` | add a pointer line in phase 2 |
| D4 | code comments naming the old tagline: `SiteLogo.tsx:6,117,120,144`, `SpacesRail.tsx:44`, `RevelatoryHero.tsx:21,516`, `AiOsPage.tsx:19,3415`, `ZoneOfGeniusOverview.tsx:845`, `GameShellV2.tsx:535`, `MoonMedallion.tsx:8,16`, `returnToVillage.ts:6` | «YOU be original» / «YOU · be original» | **leave**: dated comments (`Day 119`, `Day 123`…) are history; only the alt strings change | |

## 3. Historic, leave as is (no edits proposed)

Dated snapshots. Listed so nobody "fixes" them.

- Everything under `docs/09-logs/` and `docs/archive/` (not opened for edit; one `grep` pass only to find the lockup's provenance; found none).
- `docs/01-vision/phase_shift_technology_library.md:9639` (a quote about «Оригинальность работы»: the word «original», not the tagline).
- `docs/06-modules/generative-learning/japanese-learning-lab/**` (`observer-original.md`, `tutor-original.md`, `original-conversation.md`: «original» as a word; out of scope by the issue).
- `H0N.card.yaml` (out of scope by the issue; not opened).
- `docs/assets/badges/v1-rejected/06-tagline-*.svg` (rejected badge drafts; a different «tagline»).
- Client-facing posted content already published: any Instagram post, WhatsApp share or email that already went out with the old mark stays; a new OG file does not recall old shares.

## 4. Totals

- **Images carrying the tagline (app and site):** 4 lockups (I1–I4) + 1 OG (I5) + 3 dormant etched files (I6). **Rendered social PNGs:** 57 from the S1 script + 6 + 3 from S2/S3 HTML, + 4 AI-edited posters (S4).
- **Components rendering a lockup:** 9 files, 11 `<img>` sites (U1–U10; SpacesRail has 2).
- **Strings:** 6 i18n values (all `/you`), 0 in the game flow. **Meta:** 2 files. **Tests asserting text:** 0; asserting a filename: 1.
- **ES / RU renderings of the tagline in the UI today:** none. The tagline is English-only everywhere, including in the ES and RU pages.
