# Quality bar: the screens that set it, and the ones below it

`Template: integral-synthesis (inventory step) + calibration · Version: v0.1 · Shift check: unknown`

> **What this is.** Sasha, 2026-12-19 01:35 MST, verbatim: «важно их тоже знать. И копировать самые успешные дизайны, а не просто рандомно. ЭТО ВАЖНО! Сэкономит кучу времени. Нужно сделать такую инвентаризацию.» (*translated:* "it matters to know [the leading implementations] too. And to copy the most successful designs, not just randomly. THIS IS IMPORTANT! It will save a pile of time. We need to make such an inventory.") Source: [roadmap, «Autopilot on the roadmap»](../../02-strategy/roadmap.md). Request: [issue #724](https://github.com/alexanderkonst/evolver-grid-site/issues/724), step 1.
>
> **Status:** v0.1 by Evolver. Routes, files and lines were read from `src/` at commit `802907b` (2026-12-19), and a sample of them was re-checked by hand (routes, the `.et` tokens, the console tokens, the anti-list lines). A line number drifts with every edit, so a row stays true to its file, not to its line; re-run the commands in §7 before relying on a count. Every «what makes it the best» cell is Evolver's judgement *(guess)* until Sasha walks the screen; the facts (route, file, token, class) are not.
>
> **Used by:** [design.md](../design.md) law 10 and Wizard W2: every build names a donor from §2 and follows its «copy this» rule. **Written back by:** design.md W9: each build adds what its donor taught.
>
> **Enrichment command:** Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`. ([etalon-protocol.md §7](../../core/etalon-protocol.md))

**changes:** v0.1 (2026-12-19) first inventory: 14 bar-setting screens and objects, 16 below-the-bar entries, the e2e coverage map.

## 0. Corrections: names in the brief that are not routes
The brief used working names. A route that does not exist must not be cited, so here is what each name is in the code.

| Name used | What exists | Evidence |
|---|---|---|
| `/reveal` | Not a page: `/reveal` and `/reveal/:slug` redirect to `/`. The reveal is a flow: `/zone-of-genius/entry` (+ `/result`), made of `RevealSequence`, `RevealOutro` and `RevelatoryHero` | `src/App.tsx:624-625`; `src/App.tsx:1077-1078`; `src/modules/zone-of-genius/`; `src/components/game/RevelatoryHero.tsx` |
| «instrument» | An overlay inside the game shell, not a route. Also opens on `/game/your-ai` | `src/components/game/GameShellV2.tsx` (mounts `YourAiInstrument` and `InstrumentRevealGate`); `src/App.tsx:671` |
| «console» | A tab inside the instrument | `src/components/game/console/ConsolePanel.tsx`, mounted by `YourAiInstrument.tsx` |
| `/etalon` «six facet pages, waves, ways in, forum» | **One page only** (`/etalon`, aliases `/metaetalon`, `/meta-etalon`). No `/etalon/*` subroute exists in `src/`. The six facets exist as documents; the forum is planned (issue #714) | `src/App.tsx:598,604-605`; `docs/core/synthesis/module-map-facet-{1..6}-*.md`; roadmap «The /etalon page as the one link we send» |
| `/ai` | `src/pages/AiPage.tsx` is the React route. In production `vercel.json` rewrites `/ai` to the **static** `public/ai/index.html`, so the live page is the Hark-builder one | `src/App.tsx:602`; `vercel.json` (first rewrites); `public/ai/index.html` |
| «playbook», «AI OS», «landing» | Real routes: `/playbook`, `/ai-os`; landings are several (§2) | `src/App.tsx:891`, `:670` |

## 1. The two form languages (so a «copy this» rule picks the right one)
| Language | Where | Tokens | Rule |
|---|---|---|---|
| **Lunar, React** | the game and the React landings (`/`, `/etalon`, `/collective`, the instrument, the console) | skin `lunar` is the default (`src/contexts/SkinContext.tsx`); `[data-skin="lunar"]` in `src/index.css` (`--moonlight`); semantic layer `src/styles/theme-tokens.css`; also `lunar-world.css`, `lunar-panels.css`, `skin-journey.css` (loaded in `src/main.tsx`) | The reference register for any new React screen |
| **Hark static kit** | `public/{ai,regeneration,network-states,consciousness,metacrisis,business}/index.html` + `hero.webp` | `public/prisms/hark.css`, `hark-hero.css`, `hark.js`; pages are rewritten in `vercel.json` | The reference for a static audience landing (page type A, C) |
| **Gold on cream, legacy** | `CourseSalesPage`, `HomeV2Page`, `IgniteSession` | `src/lib/landingDesign.tsx` (`GOLD_TEXT_STYLE`, `Ornament`), `src/lib/designTokens.ts` | Donor only for the course page structure, not for form (§3 flags its weak points) |

Finding: **there is no shared Hero, PageShell or Section component.** Each bar-setting landing re-implements its own scoped CSS (`.et`, `.cl`, `.gt-root`) and its own reveal-on-scroll observer, so «copy this» today means copy the pattern, not import a component. Extracting that pattern into a kit component is the first design-system task *(guess, not started; needs a `src/` change, outside this PR)*. The bar-setting React pages also hard-code their own dark hex values (`#090d13`, `#0b0e13`, `#0b0d14`) instead of reading the scene tokens; only `GameTitle` reads `--scene-*`.

## 2. The screens that set the bar
Order: the pages we send people to first, then the game's signature objects, then the structural templates. **Governs** = the etalon card (in `docs/templates/` or `docs/core/`) or, where none exists, the spec; «none» = no etalon governs it yet.

| # | Screen | Route | Files (lines) | What makes it the best | Governs | **Copy this** |
|---|---|---|---|---|---|---|
| 1 | **ЭТАЛОН page** (system page, type B) | `/etalon` | `src/pages/EtalonPage.tsx` (258), `EtalonPage.css` (173) | **Type:** serif (Cormorant) uppercase H1/H2 with `clamp()` sizes and wide tracking, mono (IBM Plex Mono) for labels. **Layout:** full-bleed hero image with a bottom shade, then two containers (`.et-wrap` 1140 px, `.et-narrow` 760 px), hairline separators. **Motion:** one `IntersectionObserver` adds `.et-in`, 0.7 s with a `--d` stagger, skipped under `prefers-reduced-motion` (`EtalonPage.tsx:100-103`, `.css:145`). **Copy:** a numbered list of steps with honest status markers, two CTAs only. **Nav:** none of its own; a page, not a shell | spec: default-design §4 type B (no etalon card) | Scope tokens in one root class (`.et` vars at `EtalonPage.css:7-24`); one hero image; hairline-separated sections; numbered step rows without chips; 5–8 sections; one primary and one quiet CTA; reveal-on-scroll with the reduced-motion guard; every string through i18n (EN/RU/ES) |
| 2 | **Collective landing** | `/collective` | `src/pages/CollectiveLanding.tsx` (247), `.css` (194) | The same Lunar pattern as #1 as an independent second build: mono eyebrow, `data-reveal` observer (`:58`), short/key/full view toggle, real data from `ventureTimeline` | none | Proof that #1 is a pattern, not a one-off: copy #1's structure; copy the view toggle when one page must serve a skim reader and a deep reader |
| 3 | **My AI landing** | `/ai` (live: static) | `public/ai/index.html` (210), `public/prisms/hark.css` (735); React twin `src/pages/AiPage.tsx` (96) | Static Hark kit: Apple-style `light-dark()` tokens, sections circles / why / console / activate, one action. Fastest to load, no JS framework | spec: `docs/specs/my-ai/page-spec.md`; default-design type C | For a **static audience landing**: copy `public/ai/index.html` and `hark.css`; keep one primary button; the React twin reuses `EtalonPage.css` and must not diverge from the static page |
| 4 | **Game title (home)** | `/` | `src/pages/GameTitle.tsx` (637), `GameTitle.css` (290) | The one screen that reads the scene tokens (`--scene-*`), so it follows the skin. Film-grain overlay, 30 s slow zoom (`gt-burns`), delayed menu fade, blinking cursor, pulsing START, keyboard menu cursor, per-language door art. Covered by e2e (AA contrast, 44 px) | spec: [iconic_spec](../../specs/iconic/iconic_spec.md) (ingredients 1, 2, 8); module-form for entry | Read colours from `--scene-*`; slow ambient motion (seconds, not milliseconds) plus one pulse on the one action; keyboard-first menu; language-specific art |
| 5 | **Instrument** (the crystal) | overlay on any in-shell route; `/game/your-ai` | `src/components/game/YourAiInstrument.tsx` (859), `InstrumentGlyph.tsx`, `InstrumentReveal.tsx`, `InstrumentRitual.tsx`, `InkLine.tsx`, `faces/*`; tokens `console/consoleTheme.ts:1-28` | **The cult object.** Portal-mounted dialog with `role=dialog aria-modal`; design law stated in the file header: near-black, one accent (ice blue), physical materials, no glow rings. SVG-drawn crystal, Esc / `I` key / swipe-down to close, a 150 ms crossfade replaces the rise under reduced motion. Covered by 8 e2e specs | specs: `docs/specs/navigation-instrument/`, `docs/specs/my-ai/instrument-sow.md`; [cult-synthesis-v0](../../02-strategy/research/your-ai-interface/cult-synthesis-v0.md) | **The object is the interface:** state shows in the object, not in chrome. Copy the token file (`ACCENT`, `PANEL`, `RAISED`, `HAIRLINE`, `SERIF`), the three ways to close, the reduced-motion alternative (not just «off») |
| 6 | **Console** | tab in the instrument | `src/components/game/console/ConsolePanel.tsx` (230), `ConsoleCardView.tsx`, `consoleTheme.ts` | Five buttons, **each label is the result it gives**; locked ones read «Opens when… Inside…». `PILL` class: `min-h-11` (44 px), `focus-visible` ring. Icons only on buttons. A `contrast()` helper in the theme file checks AA | etalons: [console-button.md](../console-button.md), [console-buttons-four-fields.md](../console-buttons-four-fields.md); spec `docs/specs/my-ai/console-v1.md` | Any list of actions: label = result, icon only on the button, locked state says what opens it; reuse `PILL` and `RAISED` card style for every new card in a dark panel |
| 7 | **Top Talent reveal** | `/zone-of-genius/entry` (+ `/result`) | `src/modules/zone-of-genius/{RevealSequence,RevealOutro,Step4GenerateSnapshot}.tsx`, `src/components/game/RevelatoryHero.tsx` (563) | Focus mode, one sentence alone on the screen, an outro with save and share card (shared by 5 callers). Covered by e2e incl. reduced motion | [digital-initiation.md](../digital-initiation.md) (pattern «Revelation»: darkness then light, one primary truth); module-form | Any «result» moment: one truth per screen, an honest wait, then the share card; reuse `RevelatoryHero` for result cards |
| 8 | **Course landing** | `/academy/:slug` | `src/pages/CourseSales.tsx` → `src/components/CourseSalesPage.tsx` (268); data `src/data/courseSales.ts` | **One component, one data file, sections in one fixed order** (`data-landing-section`: title, promise, start, for-whom, inside, practice, price, related). Covered by e2e | etalon: [course-landing.md](../course-landing.md) | The pattern «one component + one data file + fixed order» for any family of pages (offers, modules, shops). **Do not copy its form**: the `liquid-glass-strong` card with shadow and gold ring (`CourseSalesPage.tsx:35-37`) is a slop signal (§3) |
| 9 | **Mandala holomaps** | `/holomaps` | `src/pages/HolomapView.tsx` (369), `HolomapView.css` (58) | Pure SVG mandala, `role=group`, dive-in keyframes 0.45–0.5 s with a reduced-motion kill, reads the open feed `/holomaps.json` | [holomap_presentation_etalon.md](../../core/holomap_presentation_etalon.md) | Any map of wholes: data from an open feed, SVG not canvas, keyboard and reduced-motion kill. **Do not copy** its Georgia font and hard-coded hex; use the Lunar tokens |
| 10 | **Playbook shell** | `/playbook`, `/playbook/:slug` | `src/pages/PlaybookPage.tsx` (52) → `components/playbook/{PlaybookShell,StepCard,PlaybookHero,PlaybookCircleInfographic}.tsx` | `PlaybookShell` is a seven-node top step navigation (completed / active / upcoming, «nothing is gated»): the clearest **step navigation** in the app | none | The seven-node step bar for any ordered path (user paths, design law 6). **Do not copy** `StepCard` (909 lines of Tailwind with inline styles) |
| 11 | **AI OS** | `/ai-os` | `src/modules/ai-os/AiOsPage.tsx` (3738) | Strongest hero line in the app («One paste. Permanent AI upgrade.»); embedded prompt library; covered by e2e | none | Copy the **copy** (a result in one sentence), not the visuals: stacked violet gradient cards, a canvas star background and shadcn `Card` (`AiOsPage.tsx:2830-3320`) are below the bar |
| 12 | **Ignite session** (paid page) | `/ignite` | `src/pages/IgniteSession.tsx` (717) | A real offer page with a Stripe link and testimonials; the model for commercial readiness (law 1) | none; ritual: [session-script.md](../session-script.md) | Copy the content order of a paid page; render it in the Lunar tokens |
| 13 | **Cockpit landing** | `/build/cockpit` | `src/pages/CockpitLanding.tsx` (352), `.css` (228) | Lunar register, image-led (webp panels under `/images/cockpit`) | none | Copy for an **image-led** landing; pair with #1's section rhythm |
| 14 | **Equilibrium clock stage** | `/equilibrium` | `src/pages/ClockStagePage.tsx` (252), `BiologicClock.tsx` | Full-screen stage; controls fade after 3 s; wake lock; heavy e2e (`clock-*.spec.ts`) | none | Any immersive full-screen object: controls fade out, the object stays |

**The structural donors in one list (what to copy for what):**
| Need | Donor | |
|---|---|---|
| A system or manifesto page | #1 `/etalon`, then #2 | the `.et` / `.cl` pattern |
| A static audience landing | #3 `/ai` | the Hark kit |
| A cult object, a panel, cards in the dark | #5 instrument, #6 console | `consoleTheme.ts` |
| A result moment | #7 reveal | `RevelatoryHero` |
| A family of pages from data | #8 course landing | one component, one data file, fixed order |
| Step navigation for a path | #10 playbook shell | the seven-node bar |
| An entry / title moment | #4 game title | `--scene-*` tokens, slow motion |
| A map of wholes | #9 holomaps | open feed, SVG |

## 3. Screens below the bar (the anti-list)
**Pattern:** 114 `.tsx` files contain the legacy violet hard-codes `#8460ea` or `#2c3150` (count in §7). Pages in the pre-Lunar violet/Wabi style, with gradient cards, `shadow-lg`, `rounded-2xl` tiles and emoji as icons, conflict with the [anti-slop list](../../specs/default-design/architecture.md) (§3.2). Files not mounted in `src/App.tsx` (`GameHome`, `Index`, `Profile`, `SkillTrees`, `CharacterHub`, `FoundersShowcase`, `LandingPageCarousel`) look the same but are not shipped, so they are ignored here.

| Screen (route) | Evidence | Should copy |
|---|---|---|
| `/path` PathPage (public) | two decorative blurred radial «ambient glows» in violet (`src/pages/PathPage.tsx:110-126`); inline `DM Sans`; violet tints | #1 `/etalon`, without the glows |
| `/intros` Intros (public) | gradient chip tiles `from-[#8460ea] to-[#5b3fb0]` with `shadow-md` and three identical `rounded-2xl` cards (`src/pages/Intros.tsx:~214-217`) | #1's numbered step rows (`EtalonPage.css:88-103`): hairline rows, no chips |
| `/the-originals` (needs login) | gradient hero tile `from-[#c8b7d8] via-[#d4d1e8] to-[#e7e9f5] rounded-2xl` (`src/pages/TheOriginalsPage.tsx:42`), more gradient tiles and `shadow-md hover:shadow-lg` | #2 `/collective` hero |
| `/mp/:slug` MarketplaceProductPage | violet gradient hero (`src/pages/marketplace/MarketplaceProductPage.tsx:135`), `shadow-lg … hover:scale-[1.02]`, violet CTA shadow | #8 course landing's **structure** with Lunar tokens |
| `/game/me/canvas` CanvasOverviewPage | seven per-artifact gradient colours plus an icon per card (`src/pages/spaces/profile/CanvasOverviewPage.tsx:25-70`) | #6 console card style |
| `/game/me/genius-business*` | gradient `rounded-2xl` tiles and 18–21 hex literals per sub-page (`src/pages/spaces/profile/GeniusBusiness.tsx:160` and siblings) | #5 / #6 raised cards |
| `/ai-upgrade` AIUpgrade (login) | emoji in headings and copy (`🌐`, `🔥`; `src/pages/AIUpgrade.tsx:26`, `:521`, `:948`), `shadow-2xl`, `hover:scale-[1.02]` | #3 `/ai` |
| `/transcriber` (login) | violet gradient background and shadcn glass `Card` (`src/pages/Transcriber.tsx:148-153`) | #6 console panel |
| `/auth` Auth | default shadcn `Card` (`src/pages/Auth.tsx:365,462`); e2e checks only its heading | #1 (hairlines, mono-caps button) |
| `/quality-of-life-map/results`, `/game/me/quality-of-life` | emoji as category icons (`src/pages/QualityOfLifeMapResults.tsx:354-356`) | #6 console cards |
| `/game/me/zone-of-genius` (`src/pages/spaces/profile/ZoneOfGeniusOverview.tsx`) | 865 lines with stray decorative glyphs (`✦ ✧ ◆`; the file strips some at `:61-65` and keeps others) | #7 `RevelatoryHero` |
| `/27` IntegralTheoryUpgrade1 (public) | emoji symbols `❤️ 🧠 🔥` and `⚡ ☀` (`src/pages/IntegralTheoryUpgrade1.tsx:38-40`, `:181-206`), 863 lines of long text | #1 numbered rows, sparse type |
| `/human-market-fit`, `/fmf` | emoji as card icons `📅 💰` (`src/pages/FounderMarketFit.tsx:345,349`) | #1 |
| `/ai-os` (partial) | stacked purple gradient cards, a canvas background (`AiOsPage.tsx:2830-3320`) | #3 for page chrome, #6 for cards |
| Course landing card (inside #8) | `liquid-glass-strong` card with shadow and gold ring (`CourseSalesPage.tsx:35-37`) | #1's hairline sections |
| Operator tools (`/admin`, `/dashboard`, `/modules`) | 231 hex literals in `CockpitDashboard.tsx`; emoji icons in `HolonicModulesPage.tsx:50-106`; shadcn `Card` heavy | not public; lowest priority |

Not yet seen by Evolver and therefore **not rated:** `/build/fmf`, `/products/*` (structured, spot-check needed), `/home`, `/home2`, `/hero`, `/investor`, `/landing`, `/founder`, `/sasha`, the `/game/*` spaces beyond the ones above, `/ubb/*`, and every RU and ES variant. They enter the inventory when a build touches them (design.md W9).

## 4. Checks the bar already has (`e2e/`)
Playwright + axe, run against a deployed preview, guest view, four projects: desktop 1440×900, tablet 768×1024, phone 390×844, reduced motion (`e2e/README.md`, `e2e/playwright.config.ts`). Route table: `e2e/helpers/routes.ts`.

| Spec | Covers |
|---|---|
| `routes-render`, `crawl` | ten main routes show their heading; every internal link has a route; every route in `App.tsx` opens without a 404 or console error |
| `a11y`, `navigation` | axe on four village routes; one next-move glow; where / next / home on the first screen; 44×44 back link |
| `instrument*`, `ink-line`, `water-face`, `wp8-polish`, `roast-2026-11-27*` | instrument open and close (click, Enter, `I`, Esc, focus return, Tab trap), faces, ritual, 390 px overlap checks, title AA and 44 px |
| `console` | five buttons, locked copy, guest sign-in line, axe, 390 px fit |
| `top-talent-reveal-605`, `course-landing`, `course-store`, `nature-688`, `clock-*`, `mission-discovery-639`, `reduced-motion` | reveal incl. reduced motion; course sections in order; store tiles; video page; equilibrium; mission paste flow in three languages |

**Not covered by any e2e (gaps to close with the next build that touches them):** `/etalon` (vitest only: `src/pages/__tests__/EtalonPage.test.tsx`), `/collective`, `/ai`, `/path`, `/ignite`, `/playbook`, `/home`, `/holomaps`, `/holomap`, `/intros`, `/the-originals`, `/ai-upgrade`, `/mp/:slug`, `/game/me/*` canvas and genius-business, and `/auth` (heading only).

## 5. How a build uses this
1. Read §2's «structural donors» table; pick the donor row for the need; open the donor's files.
2. Write its «copy this» rule into the brief ([design.md](../design.md) §4) and into the PR: «Donor: #N, copied: …».
3. Never copy a **«do not copy»** part (§2 rows 8, 9, 10, 11), and never copy anything from §3.
4. Run the browser pass ([qa-pass.md](../qa-pass.md)). A new screen that passes and sets a pattern gets a row in §2 (the write-back in design.md W9).
5. A screen fixed from §3 moves out of §3 and into §2's donor list only if it passes the full DoD of design.md §6.

## 6. First candidates for the autopilot (Evolver's reading *(guess)*)
Fix order by reach × cheapness: `/path` and `/intros` (public, short, one donor), then `/auth`, then `/mp/:slug`. Each is a `src/` change and belongs to roadmap step 5, not to this docs-only PR.

## 7. Re-run the counts
```
grep -rlE "#8460ea|#2c3150" src --include=*.tsx | wc -l        # legacy palette files (114 on 2026-12-19)
grep -n "path=\"/etalon\"" src/App.tsx                            # route check (598)
ls src/components/ui | wc -l                                      # shadcn set (62)
sed -n 1,40p e2e/helpers/routes.ts                                # route table parser
```

## 8. Genealogy
Inventory by a read-only sweep of `src/` (router `src/App.tsx`, layout route `SmartShellLayout`, `src/lib/shellRoutes.ts`), then spot-checked by Evolver. Standards read: [default-design](../../specs/default-design/architecture.md), [iconic_spec](../../specs/iconic/iconic_spec.md), [cult-synthesis-v0](../../02-strategy/research/your-ai-interface/cult-synthesis-v0.md), [course-landing.md](../course-landing.md), [qa-pass.md](../qa-pass.md).
