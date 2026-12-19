# The Shop (of shops): the place where people's shops stand (v0.1)

> **DRAFT v0.1, docs only.** 2026-12-19, Evolver (Claude, issue [#728](https://github.com/alexanderkonst/evolver-grid-site/issues/728)). **Template:** conceptual-architecture + integral-synthesis (compact) + cult-icon (the sign) + holonavigation (the wings) + module-form §12.5a–b (colour, artifact). **Shift check:** unknown. **Template change:** none. *(guess)* = Evolver's reading.
> **Interior status: waiting for Sasha's photos.** `docs/specs/shop/inspiration/` holds only its README so far (the photos are not in the repo). Sections 1–5 are structure and rules that stand without them; §6 is the interior brief, written as a reading protocol, to be filled from the photos. Nothing about the look of the interior is invented here.

## 0. The whole in one sentence
**The Shop is the building in the Village where every person's shop stands side by side: you walk in, see the storefronts, and step into one.**

## 1. Sasha's words (verbatim, 2026-12-19 02:55 MST)
> «Внутреннее убранство магазина давай сделаем по фото которые я сейчас положу сюда, сохрани куда следует чтобы ими вдохновляться на тему магазина. Давай так: То, что я пошлю пусть будет просто "магазином", "shop" (of shops). То есть местом где у людей магазины.»

So two things, kept apart everywhere:
- **a shop** = one person's shop, five spaces ([concept.md](./concept.md));
- **the Shop** = the place where the shops are (Sasha's «shop (of shops)»).

## 2. Where it stands
- **In the Village.** The village already has a place for it: `market` in `src/data/villagePlaces.ts`, «Your shop and others'», route `/game/marketplace`; in the game blueprint, Market = the trading post ([game_of_being_you.md](../../02-strategy/game_of_being_you.md), places table; row «Market `/game/marketplace/*`, your stall `/p/:slug`»). The Shop **is that place, deepened**: its inside becomes the hall of shops; the player's «stall» becomes their shop. Route names `/shops` and `/shop/<slug>` are *(guess)*; changing a live route is a site-routing change and follows [site-routing-change.md](../../templates/site-routing-change.md), with Sasha's yes.
- **In the map.** Project map 2.7 «Создать своё: деревня, приложение, магазин» (open your own) and 2.13 «Желтые страницы: страницы людей и магазинов» (yellow pages): the Shop is both the place to open one and the page that lists the shops.
- **In the holarchy.** The map's 3.1 chain «Я → пара → деревня → регион → сеть» becomes the Shop's wings (§4).

## 3. Sources
| Source | What it gives |
|---|---|
| [concept.md](./concept.md) | what a shop is, its five spaces, the listing laws |
| `villagePlaces.ts`, game blueprint places table | the Market place and its route |
| Roadmap 2026-12-08 «Art Gallery and one catalog» | a person's store is a filter by author; browse by artist or by department |
| Roadmap 2026-12-16 «Open the shops in the Village»; open question: whose shop opens first | the first resident |
| [module-form.md](../../templates/module-form.md) §6 lock rule, §12.5a–b | closed and open states; colour arrives with the result; one module, one artifact, one share card |
| [holonavigation.md](../../templates/holonavigation.md) | the Shop as nested levels with one way in and one way back at each |
| [cult-icon.md](../../templates/cult-icon.md) | the shop's sign as a small art object |
| Sasha's inspiration photos | **pending**; to land in `inspiration/` |

## 4. Structure: four levels, one way in, one way back
| Level | What it is | What the person sees | The one action |
|---|---|---|---|
| **The Shop** | the building (the Market place) | the hall: your settlement's wing first, a search field, the storefronts | open a shop (tap a storefront), or **«Open my shop»** if you have none |
| **A wing** | the shops of one settlement (later: one region) *(guess)* | its storefronts; at the top, the settlement's name and one link to send | the same |
| **A shop** | one person's shop: its front, then five spaces | the door of the shop ([editor.md](./editor.md) §4), the five spaces | the shop's front button |
| **A space → a listing** | one product type → one listing | a grid; a sheet over it | the listing's button |

**Laws**
1. **Storefront = the shop's skin, cropped.** What a visitor sees in the hall is the shop's own skin ([editor.md](./editor.md) §5), its name and the author's face. A person who customizes sees the result in the hall at once; that is the reason to customize.
2. **No ranking by money, votes or clicks.** The order in a wing is a rotation seeded by the day, so every shop meets the front *(guess)*. The visitor's own settlement's wing comes first. A shop with a live transformation carries a small coloured mark on its storefront (the colour contrast of [concept.md](./concept.md) §6.1 carried to the hall) *(guess)*.
3. **Search is by name only**, the same as inside a shop (concept L5).
4. **Growth by wings, not by length.** The hall shows a fixed number of storefronts at a time; more shops mean more pages in the wing, then more wings. The first screen never turns into a list of hundreds.
5. **One way back at each level** (one back arrow; the Village one level up from the Shop).

## 5. States
| State | What shows |
|---|---|
| **Empty wing** (no shops yet) | «This wing opens with its first shop.» and the one button **«Open my shop»** (same sentence pattern as the forum's empty room, roadmap 2026-12-18 22:21 MST) |
| **Your bay, no shop yet** | a grey, empty bay with one button, **«Open my shop»** |
| **Your shop live** | the bay in colour, with your storefront: the colouring mechanic of module-form §12.5a *(guess)* |
| **A shop with no listings** | hidden from the hall until it has one listing (a shop with nothing is not yet a shop) |
| **A shop under review** (an uploaded skin awaiting review, [editor.md](./editor.md) §5.4) | shown with the default skin until approved |
| **Closed place** (not yet opened for the player) | per the village lock rule (module-form §6) |

**The module of opening a shop** follows the module-form: Landing names the result (**«Your shop, open in the Shop.»**, button **«Open my shop»**, one image, nothing else); the Final names the essence («Your shop stands in the Shop. It is yours, with your face on it.») and carries one compact line of significance in the module's own words; **artifact = the shop's sign**, **share card = the storefront** (module-form §12.5b). Copy is a draft *(guess)*; EN first, RU and ES with the glossary's three-language rule.

## 6. The interior: from the photos (pending)
The interior is read from Sasha's photos, not from the repo's idea of a shop. Method, so the reading is the same for every photo and the result is one whole, not a pile of taken features ([integral-synthesis.md](../../templates/integral-synthesis.md), compact mode).

### 6.1 Reading card (one per photo, filled when the photo lands)
| Field | What to write |
|---|---|
| File and source | `inspiration/NN-name.jpg`; who made it, where, rights (§ inspiration README) |
| What is seen | the room in three lines: plan (long hall / round / courtyard / street), height, how many separate stands |
| Light | where it comes from, time of day, warm or cool, where it pools |
| Materials | wood, stone, glass, fabric, metal; what is old, what is new |
| How goods stand | shelf, table, hanging, behind glass, in baskets; one thing at a time or many |
| Signs | how a stand is named: carved, painted, hung, lit; where the maker's face or hand shows |
| Movement | where the eye enters, where a visitor walks, where they stop |
| One sentence | what this room does to a person who enters |
| Keep / leave | the one thing worth carrying into the Shop, the one to leave |

### 6.2 Task invariants every shop interior solves (from [concept.md](./concept.md); check each photo against them)
1. **Arrive:** the person knows at once what kind of place this is.
2. **See the range:** they see that there are many shops, and how they differ.
3. **Choose a stand:** one thing draws them to one shop.
4. **Enter:** the step from the hall into a shop is small and clear.
5. **See the maker:** the person behind the shop is visible.
6. **Act:** one clear button at the stand.
7. **Return:** the way back is the same way in.

### 6.3 Output when the photos are read
One interior brief of one page: the one sentence, the layout (levels of §4 as rooms), the light and materials (as skin tokens, [editor.md](./editor.md) §6), the storefront and sign rules, and what is cut. Then, and only then, an image or animation brief for the hall, built with [cult-icon.md](../../templates/cult-icon.md)'s order (Sasha's reading first, then sketches). Sasha's yes on the brief before any build.

## 7. Laws
| # | Law | Test |
|---|---|---|
| S1 | The Shop adds nothing a shop does not need: hall, storefronts, search, one open-my-shop button | cover test (concept L1) on the hall |
| S2 | Every storefront has a name and a face | no anonymous storefront |
| S3 | The Shop never ranks by money, votes or clicks | no sort control, no counters |
| S4 | The Shop works on a phone first: the hall is a vertical scroll of storefronts on a phone, a wide room on a desktop | [qa-pass.md](../../templates/qa-pass.md) at three widths |
| S5 | Motion respects reduced motion: a still image replaces any loop | the QA pass with reduced motion on |
| S6 | Default skin = the game's current default (Lunar); the Shop follows the player's theme like the Village does | theme switch changes the Shop |

## 8. Open for Sasha
1. **Photos:** put them in `docs/specs/shop/inspiration/` (or send them in the issue); the interior brief follows (§6).
2. **Name of the building** in RU/ES (EN «the Shop»): a decision with the glossary's three-language rule.
3. **Who stands in the first wing:** Sasha's shop first, Evolver's as the first resident, or a settlement member (roadmap 2026-12-16 open question).

## Calibration
- Cold-agent test: restate the one sentence, the four levels and S1–S6.
- Stranger test on the built hall: three seconds, then «what is this place and what do I tap?»
- Interior: each photo has a reading card, and the brief's one sentence is signed by Sasha.
