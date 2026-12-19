---
protocol: etalon/v1
id: design
button: "A screen built from one kit, copied from the best one, checked in the browser, ready to sell"
version: 0.1.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "Every page, screen and component is decided as a kit first (tokens, components, page skeleton), is one radically simple idea with one user path, copies a named best screen, passes the browser check at three widths and the cult check, and is fit to charge money for"
calibration: "A fresh agent and a stranger, shown the finished screen cold, say in five seconds who it is for, what they get and what to press; the PR names its donor screen, its tokens, its page type and its path, with the qa-pass table attached"
attunement: "Name the donor screen in quality-bar.md, fix the kit rows, build, run the browser pass, score the cult ingredients, and write what the donor taught back into quality-bar.md"
input: "The task from the roadmap or an issue, the person it is for and the one shift it makes, and the donor screen chosen from quality-bar.md"
output: "A design brief (kit rows, page type, path, motion and image rows), the built screen, the qa-pass table, the cult score, and the enrichment line for this etalon and quality-bar.md"
examples: []
feeds: [qa-pass, calibration]
shift: "Craft (nearest 115)"
summary: "The one home of design: eight laws (commercial readiness, kit decided first, radical simplicity, radical usability, holonic navigation, user paths, images and motion, browser check) plus cult-ness and copy-the-best, with a 9-step Wizard; it links the existing design sources instead of restating them"
status: "draft v0.1 (2026-12-19, Roadmap Autopilot step 2, issue #724; not yet run on a real screen; Sasha's words below verbatim)"
when:
  - task: "Design, redesign or review any page, screen, module screen or component of the site or the game: kit, page type, user path, navigation, images, motion, browser check, cult check"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Design: one kit, one idea, one path, the best donor, checked in the browser

`Template: conceptual-architecture + interface-etalon + qa-pass (combo, router Rule 1a) · Version: v0.1 · Shift check: unknown`

**changes:** v0.1 (2026-12-19) first version: a single door over the design sources that already existed (they stay where they are); Sasha's requirements of 2026-12-19 01:35 MST added as laws 1–10 below; nothing removed from any source.

> **Button (= the result), candidate:** *A screen built from one kit, copied from the best one, checked in the browser, ready to sell.* Awaits Sasha and the [linguistic-etalon.md](./linguistic-etalon.md) check.
>
> **Status:** draft by Evolver. Sasha's words are verbatim; the laws' wording, the Wizard and the numbers marked *(guess)* are Evolver's reading, and the rest is cited from the sources in §2. Written for [issue #724](https://github.com/alexanderkonst/evolver-grid-site/issues/724) (Roadmap Autopilot, step 2).

## 0. Sasha's words (verbatim, 2026-12-19 01:35 MST)
Source: [roadmap, Active Backlog, «Autopilot on the roadmap»](../02-strategy/roadmap.md). The design lines of that message, unchanged:

> «Писал бы радикально простые концептуальные архитектуры, дизайны радикально высокого юзабилити, холонической навигации, пользовательских путей, спек, изображений, анимации.»
>
> «И КОНЕЧНО ЖЕ ОПТИМИЗИРУЯ ПОД КУЛЬТОВОСТЬ ИГРЫ И ВСЕХ ЭЛЕМЕНТОВ.»
>
> «Мне архи важно что мы следуем продуктовым эталонам, и качество остается на уровне который мы задали передовыми имплементациями на платформе, важно их тоже знать. И копировать самые успешные дизайны, а не просто рандомно. ЭТО ВАЖНО! Сэкономит кучу времени. Нужно сделать такую инвентаризацию. Кажется по дизайну важен эталон, кажется он есть, в него надо добавить то что я описал. Дизайн должен быть коммерческой готовности. Это значит я думаю что дизайн модульный нужно будет продумать в начале работы, и потом хорошенько проверить через браузер»

*Translation of the three quotes:* "[Write] radically simple conceptual architectures, designs of radically high usability, of holonic navigation, of user paths, specs, images, animation." · "AND OF COURSE OPTIMISING FOR THE CULT-NESS OF THE GAME AND ALL ITS ELEMENTS." · "It is vitally important to me that we follow the product etalons, and that quality stays at the level we set with the leading implementations on the platform; it matters to know them too. And to copy the most successful designs, not just randomly. THIS IS IMPORTANT! It will save a pile of time. We need to make such an inventory. It seems there is a design etalon, it seems it exists, what I described must be added to it. The design must be of commercial readiness. That means I think the modular design has to be thought through at the start, and then checked well through the browser."

**Evolver's finding (answers «кажется он есть»):** there was no single design etalon. Design lived in five places that never pointed at each other (§2). This file is the one door; it restates none of them.

## Meta-description
- **Level / parent:** L2 · Content & Transmission · parent: [meta-template.md](./meta-template.md)
- **Lens(es):** Ideal Forms (one kit, one donor, one form per kind of page) with Unity (meaning, layout, image, motion and copy say one thing)
- **Shift carried:** **before:** each page is designed from scratch by whoever builds it, and slop creeps in (the cause the default-design spec names) · **after:** each page starts from a named best screen and a fixed kit, is checked in a browser, and is fit to sell · **check:** the five-second test and the qa-pass table, §6
- **What emerges:** screens that look like one product, whoever built them, and a donor library that gets better with each build
- **As a part of the whole:** the form layer of the Console and of the game; the router's answer to every «make a page» task
- **Siblings:** [conceptual-architecture.md](./conceptual-architecture.md) (the structure before the look), [interface-etalon.md](./interface-etalon.md) (node card, touch and state tables), [course-landing.md](./course-landing.md), [module-form.md](./module-form.md) §12, [cult-icon.md](./cult-icon.md), [qa-pass.md](./qa-pass.md), [holonavigation.md](./holonavigation.md), [digital-initiation.md](./digital-initiation.md)

### Awakened holon: four fields (§6a)
- **Input:** the task and its person and shift, the donor screen from [quality-bar.md](./roadmap-autopilot/quality-bar.md), the page type from [default-design](../specs/default-design/architecture.md) §4.
- **Output:** a design brief, the built screen, the qa-pass table, the cult score, and the enrichment line.
- **Examples:** pending (two real anonymised runs; the first run is the first screen the Roadmap Autopilot builds)
- **Place:** L2 · Content & Transmission, parent [meta-template.md](./meta-template.md); the stage «design» of [roadmap-autopilot](./roadmap-autopilot/README.md); governs every row of the kit (§3).

## 1. The ten laws
Each law is one rule, where its detail already lives, and the check. *The wording is Evolver's; the sources are cited, never copied.*

| # | Law | Detail lives in | Check (a person or an agent can answer it with evidence) |
|---|---|---|---|
| 1 | **Commercial readiness.** A screen is built to be charged for: no placeholder, no dead link, no «coming soon» without a date, every state designed (empty, loading, error, success), every claim real. The standard is the one Sasha set on #460: «commercial grade, Apple-caliber». The module ladder calls it 1.0 «Production-ready: polished, tested, monetizable» | [qa-pass.md](./qa-pass.md) §13 rule 8 (Apple-caliber checks); [module_taxonomy](../02-strategy/module_taxonomy.md) versioning scheme | The qa-pass table is all green; the anti-slop pass has zero hits; every state in the brief has a screenshot |
| 2 | **Modular design decided first.** Before any screen is drawn, the brief lists the kit rows it uses: tokens, components, page skeleton (§3). A new token, component or skeleton needs a stated reason and a row in the kit, never a one-off style | §3 here; [default-design](../specs/default-design/architecture.md) §5 (kit) | The PR's brief names every token file, component and the page type; `git diff` adds no raw hex value or one-off spacing outside the token files |
| 3 | **Radically simple conceptual architecture.** One person, one shift, one sentence for the whole page; 5–8 sections on a first page, depth behind one link; nothing decorative, nothing unearned | [conceptual-architecture.md](./conceptual-architecture.md); [default-design](../specs/default-design/architecture.md) §0, §3.1; [prism-landings spec](../specs/prism-landings/spec.md) §1 | The sentence is in the brief; a fresh agent rebuilds the section list from the finished page alone (the check default-design §10 already ran once) |
| 4 | **Radically high usability.** One primary action per screen, in the reader's language; the three questions (where am I, what can I do, what next) answered on the first screen; works at 390 px with touch targets ≥ 44 px; keyboard and reduced motion work; remove before adding | [subtraction-loop.md](./subtraction-loop.md); [qa-pass.md](./qa-pass.md) §2, §5, §6, §13; [default-design](../specs/default-design/architecture.md) §7 | The five-second test (§6); 4 of 5 first-timers pass the three-second test; the one-action count is 1 |
| 5 | **Holonic navigation.** Every screen is a holon: it says what whole it is part of (up), what parts it holds (down) and what it sits beside (across), and moves the person one step. The parent chain is the breadcrumb; the holarchy is the [module registry](../modules/registry/README.md). A page that is a module has an entry there | [holonavigation.md](./holonavigation.md) (See · Focus · Act); [module registry](../modules/registry/README.md); the game navigation specs under `docs/specs/navigation-instrument/` | The brief names the parent, the children and the next step; the registry file for the module exists and its route matches `src/App.tsx` |
| 6 | **User paths declared.** The path the screen sits on is written as entry → step → exit, with the one next step at each end, before building. The hero's path ①–⑦ is the spine for the game; a landing's path is its page type's Entry section | [project-map](../core/project-map.md) 2.2 (path ①–⑦); [module-form.md](./module-form.md) (Intro → one button → result → Outro); [default-design](../specs/default-design/architecture.md) §4 | A path test in `e2e/` (or a named manual walk) goes entry → exit on the preview without a dead end |
| 7 | **Images and motion by rule.** One real object under real light per page (the hero), sketch first and Sasha's yes before the final; formats and sizes fixed per surface; motion is slow (breath 4–15 s) or none, fast only in direct answer to the reader's act, never decoration, always with `prefers-reduced-motion` honoured. Every image and animation has a purpose written in the brief | [default-design](../specs/default-design/architecture.md) §3.2 (form law); [media-etalon.md](./media-etalon.md); [brand-element-change.md](./brand-element-change.md) (image sizes and sources); [qa-pass.md](./qa-pass.md) §6 | Each image and each animation in the brief has «purpose» and «reduced-motion behaviour»; the reduced-motion screenshot shows the same meaning |
| 8 | **Browser check before publish.** Nothing is called built until it has run in a real browser at 1440×900, 768×1024 and 390×844 plus reduced motion, with the table on the PR. A passing build and a passing type-check are not a browser check | [qa-pass.md](./qa-pass.md); `e2e/` (Playwright); the `webapp-testing` skill (`.claude/skills/webapp-testing`) | The qa-pass table is on the PR with screenshots at all three widths |
| 9 | **Cult-ness.** The screen is a small art object, not a SaaS form: its own words, its marks and its material. Optimise the ingredients the iconic spec scores (sacred moment, initiation, identity, visible trace, ritual, sharing, mystery, own words, community myth, creator story) and the seven invariants of the cult interfaces synthesis. Icons by [cult-icon.md](./cult-icon.md) | [iconic_spec](../specs/iconic/iconic_spec.md) §3 (the 10 ingredients and anchors); [cult-synthesis-v0](../02-strategy/research/your-ai-interface/cult-synthesis-v0.md) §B, §5; [cult-icon.md](./cult-icon.md); [digital-initiation.md](./digital-initiation.md) | The brief names which ingredient this screen moves and by how many anchor points; a spell-breaker scan (iconic_spec §5) finds none |
| 10 | **Copy the best, not randomly.** Every build starts from a named donor screen in the inventory ([quality-bar.md](./roadmap-autopilot/quality-bar.md)): its «copy this» rule is followed, and the PR says which donor and what was copied. A screen with no donor needs a stated reason, and once built it earns its row in the inventory | [quality-bar.md](./roadmap-autopilot/quality-bar.md) | The PR names the donor and the rule; a diff against the donor's tokens and skeleton shows no unexplained divergence |

## 2. Where design lived before (the sources this door opens; nothing here replaces them)
| Source | What it holds | Status found 2026-12-19 |
|---|---|---|
| [default-design/architecture.md](../specs/default-design/architecture.md) (Hark, 2026-12-06, v0.2) | Six layers, structure and copy laws, form law (Bloom), anti-slop list, page types A–F, kit, the default flow, the measure | The closest thing to a design etalon: the spine of this file. Its §8 questions for Sasha are still open (§7 here) |
| [prism-landings/spec.md](../specs/prism-landings/spec.md) | Order of information and aim of an audience landing | Live on five prism pages |
| [module-form.md](./module-form.md) §12 | Landing and Final screen copy law | In use |
| [design_system.md](../05-reference/design_system.md) | A token table (slate, blue, emerald; Tailwind classes) | **Predates the Lunar skin** and describes a «SaaS-like black/white» look; check each token against `src/styles/` before using it (§3) |
| [design_framework.md](../03-playbooks/design_framework.md) (2026-01-27) | Screenshot → AI → improvement workflow | A method for reviewing, not a kit |
| [interface-etalon.md](./interface-etalon.md), [digital-initiation.md](./digital-initiation.md), [cult-icon.md](./cult-icon.md), [course-landing.md](./course-landing.md) | Node cards, patterns per component, icons, the course page | Etalons, each for one part |
| [iconic_spec](../specs/iconic/iconic_spec.md), [cult-synthesis-v0](../02-strategy/research/your-ai-interface/cult-synthesis-v0.md) | What makes the game a cult object, with a scoring rubric | Research and spec |

## 3. The kit: decide it before the first screen
A kit row is one of three kinds. The brief fills the table; an empty cell means the row is not decided and the build does not start.

| Layer | What is decided | Where it lives today (verify before use) |
|---|---|---|
| **Tokens** | colours, type, spacing scale, radii, shadows, motion durations | `src/index.css`, `src/styles/theme-tokens.css` (the skin tokens), `src/styles/lunar-world.css`, `src/styles/lunar-panels.css`, `src/styles/skin-journey.css`, `tailwind.config.ts` |
| **Components** | the parts a screen is made of; reuse before writing | `src/components/ui/` (shadcn base, 62 files), shared parts such as `SectionDivider`, `PageTransition`, `TextReveal`, `ModuleLandingTemplate`, `CourseSalesPage` in `src/components/`; static pages use `public/prisms/hark*.css` |
| **Page skeleton** | the fixed section order of the page type | types A–F in [default-design](../specs/default-design/architecture.md) §4; the course page in [course-landing.md](./course-landing.md); the module screen in [module-form.md](./module-form.md) |

**The two form languages** (default-design §5): static pages wear the Hark page-builder style (light paper, Geist); the game wears the Lunar skin (paperback serif, night). The law holds for both; a new screen picks the one of its surface and never mixes them on one screen. Whether they converge is open (§7).

**Rule:** no raw colour, size or spacing in a component when a token exists; no new token without its reason written beside it. The donor screen's tokens are the default answer to «which token».

## 4. The brief (one page, written before any file is touched)
```
Screen: <name> · route: <path or none> · page type: <A–F or module screen> · registry id: <id>
For: <one person> · Shift: <from → to> · One sentence: <the whole page>
Donor: <screen from quality-bar.md> · Copy this: <its rule> · Differs because: <reason or «nothing»>
Kit: tokens <files> · components <names, new ones with reason> · skeleton <type>
Holon: part of <parent> · holds <children> · beside <siblings> · next step <one>
Path: entry <from where> → <step> → exit <to where>
Images: <purpose, source, format, size, sketch-yes> · Motion: <purpose, duration, reduced-motion>
States: empty · loading · error · success (each described)
Cult: ingredients moved <names> · own words <list> · spell-breakers <none>
Check: five-second test · qa-pass at 3 widths + reduced motion · path walk
```

## 5. Wizard (nine steps)
| Step | Do | Exit criterion |
|---|---|---|
| **W1 Frame** | Name the person, the shift and the one sentence ([conceptual-architecture.md](./conceptual-architecture.md)); read the task card and the glossary | The sentence reads as one idea to a stranger |
| **W2 Donor** | Open [quality-bar.md](./roadmap-autopilot/quality-bar.md); pick the donor screen and write its «copy this» rule | Donor named, route and file verified |
| **W3 Kit** | Fill §3 for this screen; reuse tokens and components first | No empty cell in the kit table |
| **W4 Holon and path** | Fill the Holon and Path lines; read the registry entry or write it ([registry README](../modules/registry/README.md)) | Parent, children, next step and path written; registry file exists |
| **W5 Sketch** | Skeleton with real copy (the copy law), images by sketch first, motion by purpose | Every image and motion has a purpose row; Sasha's yes on a new hero image where the rule asks |
| **W6 Build** | Build with the kit; mark builder lines draft until Sasha approves public copy | Type-check and lint pass; no raw values outside tokens |
| **W7 Browser** | [qa-pass.md](./qa-pass.md) at three widths + reduced motion; the five-second test; the path walk | Table on the PR, all rows green or listed with the reason |
| **W8 Cult** | Score the ingredients the screen moves ([iconic_spec](../specs/iconic/iconic_spec.md) §3); scan for spell-breakers | Ingredient named with before/after anchor; scan clean |
| **W9 Close** | Write back: what the donor taught into [quality-bar.md](./roadmap-autopilot/quality-bar.md); what this file lacked into this file (`changes`); the registry file's `stage` | The three write-backs are in the PR |

## 6. Definition of Done for a designed screen
| # | Row | Evidence |
|---|---|---|
| 1 | The brief (§4) is in the issue or PR, every line filled | link |
| 2 | Donor named and its rule followed | PR line «Donor: … / Copied: …» |
| 3 | Kit rows used, no raw values added | diff |
| 4 | Holon, path and registry entry present | registry file link |
| 5 | qa-pass at 1440×900, 768×1024, 390×844 and reduced motion | the table with screenshots |
| 6 | Five-second test, one fresh agent and one human where public-facing | one line each |
| 7 | Anti-slop list: zero hits ([default-design](../specs/default-design/architecture.md) §3.2) | scan result |
| 8 | Cult ingredients named and scored; spell-breaker scan clean | the score line |
| 9 | Write-backs done (donor, this etalon, registry) | three links |

## 7. Open for Sasha *(Evolver's recommendation in brackets; the work goes by it until he says otherwise)*
1. **Serif or sans for meaning on public pages** (default-design §8). *[Keep as it is: serif in the game, Geist on static pages, one per surface.]*
2. **Do the two form languages converge?** *[Not now; converge only when a fourth static page type needs the kit, as default-design §5 already says.]*
3. **Is the anti-slop list complete?** *[Yes until a live walk finds a miss; each miss is added with its page.]*
4. **`design_system.md` is stale against the Lunar skin.** *[Mark it historical and point it here, after the token audit in quality-bar.md confirms which rows are dead. This run only links it.]*

## 8. Genealogy
Sasha's words in §0. Sources in §2. Method: [conceptual-architecture.md](./conceptual-architecture.md), [interface-etalon.md](./interface-etalon.md), [qa-pass.md](./qa-pass.md), [holonavigation.md](./holonavigation.md), [cult-icon.md](./cult-icon.md). Inventory the donors come from: [quality-bar.md](./roadmap-autopilot/quality-bar.md). Holarchy of modules: [registry](../modules/registry/README.md). Enrichment command: [etalon-protocol.md](../core/etalon-protocol.md) §7.
