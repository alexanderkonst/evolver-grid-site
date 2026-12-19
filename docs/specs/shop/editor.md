# The shop editor: a limited set of good options (v0.1)

> **DRAFT v0.1, docs only.** 2026-12-19, Evolver (Claude, issue [#728](https://github.com/alexanderkonst/evolver-grid-site/issues/728)). **Template:** conceptual-architecture + integral-synthesis (compact) + meta-template §9a (the door) + module-form §12.2 (the proto-landing) + cult-icon (the shift icons). **Shift check:** unknown. **Template change:** none. *(guess)* = Evolver's reading. **Numbers marked (limit) are proposals for engineering to confirm on real devices before they are law.**

## 0. The whole in one sentence
**The editor is one page where a person sets the face of their shop from a short list of good options, or uploads their own animated skin made by their own AI to our exact size, and sees the result as the visitor will.**

## 1. Sasha's words (verbatim, 2026-12-19 02:55 MST)
> «Дизайны пространств, зданий помнишь что мы открываем для людей? чтобы они могли добавлять по сути скины? заанимированные дизайны? то есть нам нужна страница edit магазина которая показывает ограниченный набор прикольных опций, верно? Типа можно нажать кнопку upload mine, и включить промпт для анимирования чтобы их ИИ дал именно то, что нам подходит по технологии и размеру, так ведь? И нужно продумать первый сет параметров кастомизации магазина. Ну и конечно лого, название, автор с лицом, товары-сдвиги как иконка, кнопка с названным сдвигом, и простенький прото-лендинг, то есть какой-то минимальный набор полей - тут надо сделать глубокий интегральный синтез по эталону.»

His answer to his own «верно?» and «так ведь?»: **yes**, with three reservations that come from the sources: (1) a limited set is the product, free choice is the failure; (2) an upload must arrive in our format or it is not accepted; (3) the owner's AI is handed a ready prompt so that it can be (§5.3).

## 2. Sources
| Source | What it gives |
|---|---|
| [concept.md](./concept.md) | the five spaces, the listing, the front button |
| [shop-of-shops.md](./shop-of-shops.md) | the storefront in the hall, where the skin shows first |
| `src/contexts/SkinContext.tsx`, `[data-skin]` blocks in `src/index.css`, [game_of_being_you.md](../../02-strategy/game_of_being_you.md) (themes, `--skin-*` tokens) | the site already has a token-based skin system; partner skins (`network-school`, `dao`, `techstars`…) are **route-scoped and never sync** to the player's theme: the precedent for a shop's skin |
| `src/lib/villageLight.ts` (`lightOfDay`, `moonLevel`) | the village already knows the light of the hour: an option can follow it |
| [meta-template.md](../../templates/meta-template.md) §9a | the door: animated image, one-word name, one-line function, one action button, an arrow down |
| [module-form.md](../../templates/module-form.md) §12.2 | the landing law |
| [cult-icon.md](../../templates/cult-icon.md) | the shift's icon: RGBA 1024 and @128 |
| `docs/05-reference/brandbook.md` §web exports, `docs/08-content/landing_page_infographic_prompts.md` | existing size rules (logo WebP q88 ≤ ~100 KB; OG ≤ ~300 KB PNG) and the delivery pattern: `<picture>` + `<video>` with a still fallback |
| [qa-pass.md](../../templates/qa-pass.md) and `e2e/` | three widths, reduced motion |

## 3. The minimal fields (the whole list)
Nothing outside this table is a field. Sasha's list: «лого, название, автор с лицом, товары-сдвиги как иконка, кнопка с названным сдвигом, простенький прото-лендинг».

| # | Field | What it is | Rule (limit) | Default if empty |
|---|---|---|---|---|
| 1 | **Name** | the shop's name | ≤ 32 characters, one line; the door reads it as one word or short phrase | none: required |
| 2 | **Logo** | the shop's sign | square, WebP or PNG with alpha, ≥ 512 px, ≤ 100 KB (brandbook rule) | the first letter on the skin's plate |
| 3 | **Author, with a face** | name + a photo of the person | photo: a face, ≥ 600 px square, WebP ≤ 150 KB; name ≤ 40 chars; **one line about them** ≤ 140 chars | none: required (face is the law, [shop-of-shops.md](./shop-of-shops.md) S2) |
| 4 | **Shift-products as icons** | each transformation listing shows as an icon, its name under it | icon = the listing's icon, RGBA 1024 / @128; ≤ 7 shown on the front, the rest in the space | a neutral frame with the first letter of the shift |
| 5 | **The front button, named by a shift** | the shop's one button; its words are the shift's name | picked from the shop's own shifts (a list, not free text); module-form §12.2: the result, in the buyer's voice | if no shift yet: the best other listing's act-button ([concept.md](./concept.md) §6.4) |
| 6 | **The proto-landing** | the shop's front page, four fields | see §4 | built from fields 1–5 alone |

**Per-product fields** are not part of the editor's page; they live in each space's short form ([concept.md](./concept.md) §6.2).

## 4. The proto-landing: the front of a shop
It is the **door** of meta-template §9a and the **landing screen** of module-form §12.2 in one: it names the result, offers one button, shows one image, and nothing else. A visitor lands here from the Shop, from a link, or from a post.

| Part | From which field | Rule |
|---|---|---|
| **Image** | the skin (§5): poster, animated when allowed | one image |
| **Name** | field 1 | one word or short phrase |
| **The result, named (headline)** | **new field: headline** | ≤ 70 chars, names what a person gets, not what the shop is; default = the front shift's offer line |
| **One line** | author line (field 3) | who stands behind it, with their face beside |
| **The button** | field 5 | one button, named by the shift |
| **Arrow** | fixed | invites down to the five spaces (the rabbit hole of §9a, here the spaces) |

So the proto-landing adds **one field**, the headline, to the list of §3. Everything else is already there. Below the arrow: the five spaces as five doors (hidden when empty), in the order of [concept.md](./concept.md) §6.1.

**Cover test:** cover everything but the headline and the button; the person can still act. **Draft copy for Sasha's own shop** is not written here (his words only).

## 5. Skins: ready, or «Upload mine»
A **skin** is the shop's look: the scene behind the door, the storefront in the Shop, the plate under the logo. *Designs of spaces and buildings opened for people*, in Sasha's words. Two ways in, one button each.

### 5.1 Ready skins
We ship a small set of ready skins, each a finished package (poster, loop, storefront crop, tokens). **First set: six** *(guess; the look of each waits for Sasha's photos and the interior brief, [shop-of-shops.md](./shop-of-shops.md) §6)*. Working names for the set's range, not final: *Lunar* (the game's default, monochrome with colour arriving), *Golden hour*, *Greenhouse*, *Workshop*, *Night stall*, *Sea light*. A skin is chosen by **tapping its thumbnail**, which previews live.

### 5.2 «Upload mine»
One button next to the thumbnails. It opens a sheet with three things, in this order:
1. **The spec** in six lines (§5.4).
2. **«Copy the prompt for my AI»** (§5.3).
3. **The upload field**: poster, loop, storefront crop; the editor checks the files on the spot and says what is wrong in one sentence each.

### 5.3 The ready prompt for the owner's AI
The owner pastes it into their own AI (an image or video tool, or an agent that can make files) and answers the first line. The prompt carries our technology and size limits, so what comes back fits. **Fill [in brackets] before copying; the editor fills the numbers from §5.4 automatically, so this text never drifts from the limits.**

```text
I am making the animated skin for my online shop. Make exactly the files below, to these limits. Do not add anything else.

My shop: [name]. What it sells: [one line]. The mood: [3 words]. My colours: [1–2 colours, or "choose"].

Make 3 files:
1. POSTER: a still image, 1920×1080 px, WebP, at most 250 KB.
2. LOOP: the same scene moving, 1920×1080, 24 fps, 5 to 8 seconds, MP4 (H.264), at most 1.5 MB, no sound, a seamless loop (the last frame flows into the first). Movement is slow and quiet: light, dust, water, leaves, steam, cloth. No camera shake, no flashing, no fast cuts.
3. STOREFRONT: a crop of the poster, 800×1000 px (4:5), WebP, at most 120 KB. The main subject sits in the middle.

Hard rules:
- No text, letters, logos or numbers anywhere in the image. My shop's name and button are added by the site.
- Keep the TOP 20% and the BOTTOM 25% of the picture calm and low-detail: the site puts the name above and the button below.
- Keep the main subject inside the central 60% so that the picture survives being cropped to a phone's tall screen.
- No people's faces that are real or recognisable, no brand marks, no copyrighted characters. Use only what I own or you generated for me.
- Contrast: the calm top and bottom zones must be either clearly dark or clearly light, not mid-grey.

Return the three files with their exact file names: poster.webp, loop.mp4, storefront.webp. Then tell me their sizes in KB.
```

### 5.4 The spec behind the prompt (limits for engineering to confirm) *(limit; guess)*
| Part | Limit | Why |
|---|---|---|
| Poster | 1920×1080, WebP, ≤ 250 KB | it is the first paint and the fallback; the site already treats a still WebP as the baseline and video as the enhancement |
| Loop | 1920×1080, MP4 H.264, 5–8 s, 24 fps, ≤ 1.5 MB, no audio | autoplay-safe on phones; a small file on village data plans |
| Storefront | 800×1000 (4:5), WebP, ≤ 120 KB | the hall shows many at once |
| Text in image | none | the name, the headline and the button come from fields, so they can change and translate |
| Safe zones | top 20% and bottom 25% calm | the name and the button sit there; a scrim is added automatically if contrast fails |
| Motion | quiet, no flashing | accessibility; reduced motion shows the poster only |
| Rights | the owner warrants they own or generated it | one checkbox, in the sheet |
| Review | the first upload waits for a steward's look, **the shop shows the default skin until approved** | moderation without blocking opening the shop |
| Failure | any rejected file → the previous skin stays; the message says which limit and by how much | the owner never sees a broken shop |

### 5.5 How the skin reaches the page *(guess)*
Route-scoped, like the partner skins: the shop's page sets its own scope and does not change the player's theme ([SkinContext](../../../src/contexts/SkinContext.tsx), partner-skin precedent). The skin is a **package**: `poster.webp`, `loop.mp4`, `storefront.webp`, and a small token set (accent, light, plate). Where files live (Vercel Blob, Cloudflare or other) is **open**, tied to the storage decision in the roadmap (2026-12-18 23:07 MST: the Vercel team is blocked until 2026-12-29; Cloudflare is the free alternative).

## 6. First set of customization parameters
**Eight parameters.** Each is a choice among a few good options with a default; none is free text, a free colour or free CSS (that is the point). The editor shows them in this order.

| # | Parameter | Options | Default | Note |
|---|---|---|---|---|
| P1 | **Skin** | six ready skins, or «Upload mine» | Lunar | §5 |
| P2 | **Accent** | eight swatches from the skin's own palette | the skin's own | recolours the button, the plate and the transformation mark; contrast is checked per skin |
| P3 | **Light** | *Follow the sun* · Day · Dusk · Night | Follow the sun | uses the village's light function (`src/lib/villageLight.ts`) so the shop shares the hour of the Village |
| P4 | **Front layout** | *Sign left* · *Sign centred* | Sign centred | where the name and the face stand |
| P5 | **Shift icon frame** | *Round* · *Squircle* · *Faceted* | Faceted | frame around the shift icons (the game's crystals are faceted); the icon itself is the listing's |
| P6 | **Space order** | the Transformations space is first, fixed; drag the other four | Experiences, Services, Goods, Commodities | [concept.md](./concept.md) §6.1 |
| P7 | **Motion** | On · Poster only | On (and forced to poster when the visitor's device asks for reduced motion) | accessibility, not a style choice |
| P8 | **Language** | RU · EN · ES | the author's language | the visitor's own language is applied by the platform when the fields exist in it |

**Deliberately not offered in the first set**, each with the reason: free fonts (the type stays the game's); free layouts and custom CSS (coherence of the Shop, performance, safety); sound (off in v1); extra pages (the five spaces are the whole); counters, stars, reviews (concept L5); animations over 8 s (size).

## 7. The editor page
One page, one flow, **live preview first**.

| Zone | What | Rule |
|---|---|---|
| **Preview** | the shop's front exactly as a visitor sees it; a switch for the hall's storefront; a switch for phone / tablet / desktop (390 / 768 / 1280 px, the QA pass widths) | always visible; changes apply at once |
| **Groups** | (1) Sign: name, logo, headline · (2) Author: face, name, line · (3) Look: skin, accent, light, layout, frame, motion · (4) Front button: pick the shift · (5) Spaces: order, and «Add listing» into each | ≤ 5 groups; one open at a time |
| **State** | *Draft* → *Preview* → *Published*; «Reset to the default skin» always present | publishing needs fields 1, 3 and one listing ([concept.md](./concept.md) §7) |
| **Save** | autosave of drafts; publish is one button | no data lost on a lost connection |

**Entry points:** «Open my shop» from the Shop and from a settlement's page (first run: the same editor, groups 1, 2 and the first listing, then Publish); «Edit my shop» from the owner's shop (a pencil beside the name).

**Copy rule:** the editor's buttons name the result, in the owner's voice: «Publish my shop», «Use this skin», «Upload mine».

## 8. Build phases *(guess)*
- **Phase A (static, no storage):** the editor over **ready skins only**, data in `src/data/` as `/etalon` was built; no uploads; publish = a pull request or a config entry. Proves the fields, the preview and the hall.
- **Phase B (storage):** «Upload mine», the checks, the steward review, owner-edited shops. Waits for the storage host (roadmap storage note) and Sasha's yes.
- **Phase C:** My AI drafts listings from photos or a link; skin generation inside the Console.

## 9. Open for Sasha
1. **The six ready skins:** their moods wait for his photos; he picks or replaces the six working names.
2. **Limits of §5.4:** engineering confirms on real phones (data, battery, autoplay); then they become law and the prompt is regenerated from them.
3. **Review of the first upload:** who the steward is (Sasha, a Leadership Circle member, or an automatic scan first).
4. **Real faces in skins** are forbidden in the prompt (no recognisable faces in the picture); the author's face lives in field 3 only. Keep? *(recommended: yes)*

## Calibration
- **Cold-agent test:** a fresh agent with only this file lists the six fields, the one added field, the eight parameters, and the limits of the three skin files.
- **Prompt test:** run the §5.3 prompt in one outside AI; the three returned files pass the editor's check on the first try, or the prompt is revised.
- **Owner test:** a member with a phone sets name, face, one skin, one listing and publishes in one sitting.
- **Cover test** on the proto-landing; **QA pass** at three widths and with reduced motion.
