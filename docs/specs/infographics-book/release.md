# Book of Infographics: full release (structure, navigation, reader)

*Issue #727 · 2026-12-19 · Evolver's, entrusted by Sasha · status: built in the same PR (reader), prism cuts proposed and waiting for Sasha's yes on the semantic ones.*

Templates followed: [holonavigation.md](../../templates/holonavigation.md) (enriched to v1.1, §13), [interface-etalon.md](../../templates/interface-etalon.md) (node card, quality bar), [spec-handoff.md](../../templates/spec-handoff.md), [infographic.md](../../templates/infographic.md) and [book-change.md](../../templates/book-change.md) (the Book's own rules; nothing in the manifest changed here).

## 0. The ask (verbatim)

Sasha, 2026-12-19 02:55 MST, recorded in [roadmap.md](../../02-strategy/roadmap.md) (Active Backlog, «2026-12-19 02:55 MST»): «кстати надо записать выпуск полной Книги инфографики, распределенной по вложенным главам, можно разбить разными числовыми призмами. Доверю тебе эту работу, и с первоклассной навигацией тоже пожалуйста (используя и обновляя эталон навигации, или создав если нет такого).» *Translated:* "by the way, record the release of the full Book of Infographics, distributed over nested chapters, it can be split by different numeric prisms. I entrust this work to you, and with first-class navigation too, please (using and updating the navigation etalon, or creating one if there is none)."

## 1. What exists (inventory)

Full table: [inventory.md](./inventory.md) (every card: id, title, language versions, image, chapter, status). In short:

- The Book already has a holarchy: **book → 5 parts → 18 chapters → 148 cards**, in [book.yaml](../../assets/infographics/book/book.yaml) (the manifest), generated into [BOOK.md](../../assets/infographics/BOOK.md) and `src/data/infographicBook.ts`.
- A reader already existed at `/game/learn/book` (spec row C4): chapters as grids, a card viewer with prev/next. It had **no contents, no breadcrumb, no search, no cut by number, no links to a card, no position**: 148 cards in one long scroll.
- **22 cards are built but not in the Book** (A04, A09, A10 merged; 6 Four E; 16 Nature): [inventory §3](./inventory.md).
- **42 language variants** (Russian 41, Spanish 1); the reader serves English only.

| Part | Title | Chapters | Cards |
|---|---|---|---|
| 1 | Activate Your Dormant Potential | 1 | 10 |
| 2 | See yourself | 4 | 5 |
| 3 | Branch A, default: Unique Business | 9 | 108 |
| 4 | Branch B: Grow | 3 | 21 |
| 5 | Closing: the system behind it | 1 | 4 |
| | **Total** | **18** | **148** |

## 2. Structure

### 2.1 Levels (the holarchy)

| Level | What | Count | Where it lives |
|---|---|---|---|
| Book | the whole; its claim «The book is the game journey in pictures.» | 1 | `book.yaml` root |
| Part | a movement of the journey (depth 1) | 5 | `book.yaml` chapters |
| Chapter | a leaf that holds cards (a part with no chapters under it is its own chapter: parts 1 and 5) | 18 | `book.yaml` sections |
| Card | one insight, one picture; its title is the shift | 148 | `*.card.yaml` + PNG |

### 2.2 The main cut (proposal: keep the Book's own)

> **Superseded 2026-12-24:** Sasha set the Book's frame (17:05 CST: «книга ТОЖЕ организована по тем же шести граням»). The main cut becomes the key plus the six faces of the deepest core: [book-etalon.md §3](../../templates/book-etalon.md). The five-part cut below stays as the view «Game journey».

**Proposal: the main cut stays the Book's own, five parts in the order of the game journey.** Why: BOOK.md states the principle («the book is the game journey in pictures», contents v0.4 from Sasha, 2026-11-17); the cards' chapter numbers, claims and `relates:` links are built on it; a new main cut would renumber all 148 cards' places for no reader gain. What changes is not the cut but how it is *walked* (§4) and what else can be seen beside it (§3).

Two things to place in the main cut, as proposals for Sasha (they change `book.yaml`, so they go through [book-change.md](../../templates/book-change.md), not this PR): see §7.

### 2.3 Rules that keep a cut honest

1. A card lives in one chapter of the main cut. A prism view never moves it, never copies it.
2. A view regroups **whole chapters**, never splits one (the chapter is the unit of meaning).
3. Order inside a view is the Book's order; prev/next in a view walks every card exactly once.
4. Every view says its kind (§3). A reading by meaning is marked *proposed* until Sasha signs it.

## 3. Prism cuts: switchable views of the same cards

The numbers are the numeric prism of [infographic.md](../../templates/infographic.md) M5 (1 point, 2 poles, 3, 4, 6, 7, 12). The reader offers the main cut and six prisms. Counts are cards (they add up to 148 in every cut; a test checks it).

| View | Kind | Slots (cards) |
|---|---|---|
| **Book** (main) | the author's | Part 1 (10) · Part 2 (5) · Part 3 (108) · Part 4 (21) · Part 5 (4) |
| **2** Inner · Outer | *semantic, proposed* | Inner (36): ch. 1, 2.1 to 2.4, 4.1 to 4.3 · Outer (112): 3.1 to 3.9, 5 |
| **3** three sittings | mechanical | 48 (1 to 3.2) · 50 (3.3 to 3.6) · 50 (3.7 to 5) |
| **4** Know · Design · Launch · Grow | *semantic, proposed* | Know (15): 1, 2.x · Design (59): 3.1 to 3.4 · Launch (49): 3.5 to 3.9 · Grow (25): 4.x, 5 |
| **6** six sittings | mechanical | 35 · 20 · 19 · 24 · 25 · 25 |
| **7** seven sittings | mechanical | 15 · 20 · 20 · 19 · 24 · 25 · 25 |
| **12** twelve sittings | mechanical | 15 · 20 · 13 · 7 · 19 · 13 · 11 · 9 · 9 · 12 · 8 · 12 |

- **Mechanical («sittings»)** = whole chapters in reading order, cut by a least-squares balance so the slots weigh about the same (`balancedRuns`, tested). They answer «how do I read this in N sessions», not «what does the number mean». The slots carry the chapter range in their hint.
- **Semantic** = a reading by meaning. 2 and 4 are my proposal from the chapter claims in `book.yaml`; **Sasha's yes (or his own words for the slots) is required** before they are called the Book's cuts. Until then the reader says «a proposed reading».
- Not offered yet, by design: prisms 5, 8, 9, 10, 11 and the seven notes as a cut of the Book. The seven-notes reading is Sasha's own frame ([seven-notes-wizard.md](../../templates/seven-notes-wizard.md)); a *sittings* 7 must not pose as it.
- Where the cuts are defined: `src/lib/infographicBookNav.ts` (`SEMANTIC`, `balancedRuns`). Follow-up: move the semantic assignments into `book.yaml` so one manifest owns every cut (needs a `book_build.py` change; §7).

## 4. Navigation (holonavigation §13, N1 to N8, as built)

| # | Part | In the reader |
|---|---|---|
| N1 | Contents | A **Contents** button (always in the bar) opens a sheet: parts › chapters with card counts, the chapter you are in marked, one tap jumps. In a prism view it lists the slots › the chapters inside them. |
| N2 | Breadcrumb | In the bar: `Part 3 › 3.4 Founder-Market Fit Discovery`, following the chapter in view, each level tappable. In the viewer: `Book › Part › Chapter`. |
| N3 | Prev / next | Viewer: ← → card, `[` `]` chapter, swipe, buttons; walks the active cut across chapter and part borders. |
| N4 | Cuts | Chips **Book · 2 · 3 · 4 · 6 · 7 · 12** under the search; the note under them says the cut's name, kind and meaning. |
| N5 | Search | One field; every word must match title, caption, id or chapter; `/` focuses it; empty state says so. |
| N6 | Where am I in the whole | The bar's strip: the active cut as one bar, widths by card count, current slot dark; in the viewer it fills as you move through the slot; plus «n / 148 in the book» and «card k of m in this chapter». |
| N7 | Links | `?view=7&card=A02&q=river#ch-3.4`. Unknown view = main cut; unknown card opens nothing. |
| N8 | Mobile first | 44 px targets, one sticky bar of one row plus the strip, sheet for contents, no horizontal scroll at 390 px. |

**Route:** unchanged, `/game/learn/book` (public, Academy). No route was added; every state is in the query string, so `App.tsx` is untouched.

## 5. Page skeleton (the quality bar copied)

Node card ([interface-etalon.md](../../templates/interface-etalon.md) §2):

```
Node: 📖 The Book of Infographics (the game journey in pictures)
Level: product page · Parent: Academy (/game/learn) · Children: 148 cards in 18 chapters
Input: nothing (public, a guest can read it)
Promise (Intro): «The book is the game journey in pictures.» + «148 cards · 5 parts · 18 chapters»
Lit next move: open a card (the grid), or search
Proof (after-screen): the card, full screen, with its place in the whole; one tap to the Contents, one to close
Gate: none
Etalon underneath: infographic.md · Shift: Craft
```

Mobile skeleton (390 px), top to bottom:

```
‹ Academy
the book of psychoactive infographics        (h1, house type)
The book is the game journey in pictures.
148 cards · 5 parts · 18 chapters
[ Search cards (press /)                  ]
Cut by  (Book) (2) (3) (4) (6) (7) (12)      (chips, scroll sideways)
Book · 5 parts · the Book's own cut. …       (the cut's note)
────────────────────────────────────────────  sticky from here
[≡ Contents]  Part 3 › 3.4 Founder-Market…  🔍
▬ ▬ ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬ ▬▬▬▬▬▬▬ ▬            (the whole, current dark)
3.4 founder-market fit discovery             (chapter heading)
[card][card]  2 columns on a phone, 3 / 4 wider
```

Viewer (full screen): breadcrumb + close · «Card k of m in this chapter / n / 148 in …» + chapter skip · the strip with fill · the card · title and caption · ‹ Contents ›.

Quality bar ([interface-etalon.md](../../templates/interface-etalon.md) §6) on this page:

| Gate | How this page meets it | Evidence |
|---|---|---|
| 3-second | h1 + one line + «148 cards · 5 parts · 18 chapters»; first thing under it is the search | screenshot `reader-mobile.png` |
| Tree | the bar says Part › chapter and the strip shows the whole; the Contents shows all of it | browser flow, step «breadcrumb follows chapter after a jump» |
| One-lit | the Contents button and the current slot are the only filled shapes | screenshot |
| Fidelity | counts and positions are computed from the manifest data, not typed | `infographicBookNav.test.ts`: counts 10 · 5 · 108 · 21 · 4 |
| Zoom | the viewer uses the same parts as the page (breadcrumb, strip, position) at card level | screenshot `reader-viewer.png` |
| Access | focus-visible on every control, `aria-pressed` on cut chips, `aria-current` in the Contents, `aria-live` position, reduced motion honoured, dialogs from Radix | code; browser pass |
| Theme | colours from skin tokens (`--skin-*`); the opaque bar reads the token to be light or dark | screenshot on the navy-gold skin |

## 6. What was built (this PR)

| File | What |
|---|---|
| `src/lib/infographicBookNav.ts` | pure model: tree, placed cards, the 7 cuts, locate (position, prev, next), chapter steps, breadcrumb, search, counts |
| `src/lib/__tests__/infographicBookNav.test.ts` | the laws: every cut covers every card and chapter once, slot counts, prev/next ends, search, balance |
| `src/components/book/BookNav.tsx` | chips, cut note, the strip, breadcrumbs, the contents |
| `src/components/book/BookViewer.tsx` | the card viewer with the whole around it |
| `src/pages/spaces/transformation/InfographicBook.tsx` | the page: the bar, cuts, search, sections, contents sheet; state in the address |
| `docs/templates/holonavigation.md` | v1.1, §13 «Navigating a made thing» (N1 to N8) |
| `docs/specs/infographics-book/{release,inventory}.md` | this spec and the inventory |
| `docs/02-strategy/roadmap.md` | the roadmap row: status of #727 |

Not touched (as required): start screen, intro, reveal, themes, `supabase/functions/mcp/index.ts`, `book.yaml`, `BOOK.md`, the generated `src/data/infographicBook.ts`, `App.tsx`.

## 7. Decisions for Sasha (each with a default; the work does not wait on them)

1. **The 22 built cards outside the Book.** Recommended: **Nature (16) as a new chapter 4.4 «Nature»** (the contents already say «Next Grow courses: Activation of Inner Vision, Nature (and so on)»; the spec header says «Not in book/book.yaml»); **Four E (6) into Part 5** (its spec header says «book ch.5», which is the Closing); A04, A09, A10 stay out (merged or covered). Each through [book-change.md](../../templates/book-change.md); Four E cards are drafts «until Sasha's yes». *Default if no answer: stay out.*
2. **Semantic cuts 2 and 4.** Recommended: accept as «proposed readings» for now. *Default: shown with the label «a proposed reading».*
3. **A semantic cut for 3, 6, 7, 12.** Offered as mechanical «sittings». If Sasha has the real reading (for 7, the seven notes; for 12, the twelve), he says it and the sittings are replaced. *Default: sittings stay.*
4. **Language switch in the reader** (RU 35, ES 1 on Book cards). Needs the variants' PNGs served from `public/` (an edit to `book_build.py`'s copy step). *Default: follow-up PR, English only now.*
5. **Claims.** All claims in `book.yaml` are still `draft`; the reader shows none of them yet. *Default: unchanged.*

## 8. Definition of Done

| # | Row | Evidence | Status |
|---|---|---|---|
| 1 | Inventory of every infographic: id, title, language versions, image, current chapter | [inventory.md](./inventory.md): 148 in the Book, 22 outside, 42 variants, other families | done |
| 2 | Nested structure; main cut proposed; prism cuts as switchable views of the same cards | §2, §3; test: every cut covers every card once, slot counts match | done |
| 3 | Navigation: contents, breadcrumbs, prev/next, jump by prism, search, where-am-I; mobile first; the nav etalon used and enriched | §4; `holonavigation.md` v1.1 §13; 390 px browser flow, no overflow | done |
| 4 | Spec `docs/specs/infographics-book/release.md` (structure + nav + page skeleton with the quality bar) | this file, §5 | done |
| 5 | Reader route built on the site in the same PR | `/game/learn/book` rebuilt; typecheck, lint, tests, browser flow | done |
| 6 | Start screen, intro, reveal, themes, `mcp/index.ts` untouched | `git diff --stat` | done |
| 7 | PR: counts of cards per part, screenshot of the reader | PR description; `docs/specs/infographics-book/screenshots/` | done |
| 8 | Prism cuts by meaning signed by the author | §7 items 2 and 3 | **open, Sasha's** |
| 9 | The 22 outside cards placed | §7 item 1 | **open, Sasha's** |
| 10 | Language switch | §7 item 4 | follow-up |

## 9. Verification (fresh, 2026-12-19)

| Check | Result |
|---|---|
| `tsc --noEmit -p tsconfig.app.json` | exit 0, no output |
| `eslint` on `src/components/book`, `src/pages/spaces/transformation`, `src/lib/infographicBookNav.ts` and its test | no warnings, no errors |
| `vitest run` on the nav model (37), the reader page (15), `infographicBook.test.ts` (6, the data still follows BOOK.md), `BookWizard.test.tsx` | 4 files, 65 tests passed |
| `node scripts/check-etalons.mjs --strict` (after the v1.1 edit of `holonavigation.md`) | 64 etalons, no error |
| Full `vitest run` | 2214 passed, 17 failed, 15 skipped. The failures are outside this change (`commercial-tools/*`, `scripts/*`, `courseLanding`, `moduleOpens`, `instrumentRitual`, `journeyLabels`); the four `src/` ones fail the same on `main` (5 failed tests there, checked with the work stashed) |
| Browser pass, Chromium, 390 × 844 | contents jump lands on 3.4 and the bar reads `Part 3 › 3.4 Founder-Market Fit Discovery`; chip 7 gives seven slots; a card opens with its place («1 / 148 in cut 7: Sitting 1»); `→` steps, `]` jumps to the next chapter's first card; `Esc` closes and drops `card=` from the address; search finds `river`, an empty search says so; `?view=4&card=A03` opens cold in cut 4; `?card=nope&view=99` opens nothing and shows the main cut; no horizontal overflow (0 px); no page errors |
| Screenshots | [reader-mobile.png](./screenshots/reader-mobile.png) (after a jump to 3.4), [reader-contents.png](./screenshots/reader-contents.png) (Contents in the 4-cut), [reader-viewer.png](./screenshots/reader-viewer.png) (card in the 7-cut) |

Not checked: a light skin (the browser pass ran on the default dark skin; the bar reads the skin token to choose, see holonavigation §13), a real phone, desktop widths beyond 1280 (a desktop screenshot at 1280 showed the sheet-based contents working in the shell's narrow content column, which is why there is no permanent sidebar).
