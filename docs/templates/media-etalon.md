---
protocol: etalon/v1
id: media-etalon
button: "Every object in its place, one name, one catalog row"
version: 0.2.0
author: Aleksandr Konstantinov
license: CC BY-NC-SA 4.0
parent: meta-template
etalon: "A living media library in two homes, Drive for originals and the corpus for web copies and the catalog, sorted by one taxonomy"
calibration: "Every object has one category, one name and one catalog row, and can be found and used again"
attunement: "Sort each sent object into its category, in Drive and in the corpus, and add one catalog row"
input: "One or many objects Sasha sends (photo, screenshot, audio, video, PDF, other), with any words he adds"
output: "Each object in its category in Drive and in the corpus with one catalog row, and one short reply saying where each went"
examples: []
feeds: []
summary: "Every photo, audio, video or other digital object Sasha sends: sorted by his taxonomy v1 (his Drive folders), named, original in Drive, web copy and one catalog row in `docs/media/`"
status: "draft v0.1 (2026-12-12)"
when:
  - task: "Any photo, screenshot, audio, video or file Sasha sends: sort it, name it, catalog it"
enrich: "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`."
---
# Media etalon: organize photos, audio, video and other digital objects

> **DRAFT v0.2 (2026-12-12, updated while applying, on Sasha's «Обнови эталон по ходу его применения»).** Source: Sasha, 2026-12-12 18:07 CST: «Хочу тебе фоток кидать чтобы ты их организовывал. Сделай эталон. Таксономия уже в гугл драйв папке нашей… включи в эталон как первую таксономию для аудио, изображений, видео, и других цифровых объектов. Пусть они будут в корпусе тоже.» (*translated:* "I want to send you photos for you to organize. Make an etalon. The taxonomy is already in our Google Drive folder… include it as the first taxonomy for audio, images, video and other digital objects. Let them be in the corpus too.")

Template: meta-template v3.2 · Version: v0.2 · Shift check: unknown

## Meta-description
- **Level / parent:** L2 · Corpus · parent: meta-template
- **Lens(es):** Blueprint
- **Craft:** giving every digital object Sasha makes or keeps one place, one name and one line in a catalog, so it can be found and used again.
- **What emerges:** a living media library in two homes (Drive for originals, corpus for web copies and the catalog), sorted by one taxonomy.
- **Siblings:** [source-integration.md](./source-integration.md) (texts and links; this etalon is for objects), [infographic.md](./infographic.md) (the Book; its cards stay there), `docs/design/inspiration/` (design references, already in the corpus).
- **Status · applied in · last reviewed:** v0.2 · batch 1 (6 photos) · 2026-12-12

### Awakened holon: four fields
- **Input:** one or many objects Sasha sends (photo, screenshot, audio, video, PDF, other), with any words he adds.
- **Output:** each object in its category, in Drive and in the corpus, with one catalog row; one short reply that says where each went.
- **Examples:** batch 1 (2026-12-12, 6 photos): bougainvillea triad and a skipper → inspiration; two cactus areole close-ups → design inspiration; worktable with altar → ceremonial workspaces & altars; «Мета-эталон: Входы» sheet → physical art. See [catalog.csv](../media/catalog.csv).
- **Place:** L2 · Corpus; library at [docs/media/](../media/README.md).

## 1. Taxonomy v1 (Sasha's, from Drive)
Source: Google Drive folder **Infographics Inbox (→ Knowledge Graph)** (`1qadaPkE3L8iQJrBJFpnUmaubwFQ74vtB`), its sub-folders as of 2026-12-12. Kept exactly as Sasha named them.

| # | Category (Drive folder) | Corpus slug | Drive folder id | Objects in Drive (2026-12-12, before batch 1) |
|---|---|---|---|---|
| 1 | ЭССЕНЦИЯ | `essence` | `1nonEQXyujaA-mXh58t8FZYsYMTM24FKu` | 4 |
| 2 | mysticism | `mysticism` | `1BFf1dCAENQLM1Lyollin9Ub8D9B1U42Z` | 35 |
| 3 | inspiration | `inspiration` | `1ZuT5I01_rcIqiJThukVnqL1TvaVFXOc3` | 14 |
| 4 | design inspiration | `design-inspiration` (lives at `docs/design/inspiration/`, one source) | `1qs46d0EnGzwbrrCOcIw03GGT4zma8cOz` | 65 |
| 5 | physical art | `physical-art` | `16gDLebp57kwWe1AEet4SbIgrnUtRhNpM` | 9 |
| 6 | product designs | `product-designs` | `1Mb7zzjIT39mKv_xcfYR4q9a5iTMUlgMq` | 5 |
| 7 | logo | `logo` | `1UqM9lsmGs2S8joB1hNh8YJ6KZwhVglF8` | 5 |
| 8 | banners | `banners` | `10t5Nvdmg5m6Lxc2IZWe4-qx05vnMN04Z` | 2 |
| 9 | profile pics | `profile-pics` | `1LKLZ33JHYgpVEvhjZPGjzTn3qMD4CsqH` | 8 |
| 10 | ceremonial workspaces & altars | `ceremonial-workspaces-altars` | `1iC3FE_-hpFe3u3-rpnOz87N6UVZ5cu9e` | 5 |
| 11 | AI | `ai` | `1pk2OIqzI7zZUAzWA-k6q9gfJpumv4Lp6` | 4 |

Processed folder id: `1qYRB6dUPrzesFbFV8Rn9Xe8JP4sMkz_b`.

Not categories: **Processed** (59) is a state (already worked into the knowledge graph); the folder root holds 9 videos and 2 other files not yet sorted.

**Two axes (Hark, proposed v0.1):** the taxonomy sorts by *subject*. *Medium* is the second axis, written in the catalog, not in folders: `image` · `audio` · `video` · `document` · `other`. So one taxonomy serves audio, images, video and other objects, as Sasha asked. A new category only with Sasha's yes (taxonomy v2).

## 2. CREATE: one object in (Wizard)
1. **Receive.** Keep the original untouched (HEIC → also a JPEG copy).
2. **Sort.** One primary category from §1, chosen from what the object shows and Sasha's words. Unsure → ask him one short question with my best guess.
3. **Name.** `YYYY-MM-DD_<slug>.<ext>` (date taken, else date received; slug 2–5 words, latin, hyphens; a series gets `-1`, `-2`). Photos sent through chat arrive with EXIF stripped, so the date is the date received unless Sasha says otherwise (learned batch 1).
4. **Drive.** Original into the category's Drive folder.
5. **Corpus.** Web copy into `docs/media/<category>/` (image ≤ 1600 px long side, JPEG q85 or WebP; audio and video: no binary in git, catalog row with the Drive link, plus a poster frame or spectrogram image when useful).
6. **Catalog.** One row in [docs/media/catalog.csv](../media/catalog.csv).
7. **Reply.** One line per batch: how many, which categories, anything that needs his eye.

## 3. Rules
- Sasha's names win; never rename a category without his yes.
- One object, one primary category; a second category goes in the catalog `also` column.
- Private people's faces, clients' material and anything marked private stay in Drive only, with a catalog row marked `private` and no corpus copy.
- Nothing is deleted; versions are numbered.
- Design references keep living at `docs/design/inspiration/`; new ones use this etalon's naming, old numbered files stay as they are (batch 1).
- An object that fits no category goes to the closest one, with the gap written in the catalog `note`, and one question to Sasha whether a new category is wanted (batch 1: animal and bird signs, no own folder yet).
- People at the edge of a frame without a face may go to the corpus; a recognisable face of anyone but Sasha stays Drive-only (batch 1).

## 4. Version log
| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-12 | First etalon; taxonomy v1 = Sasha's Drive folders; medium as second axis (proposed). |
| 0.2 | 2026-12-12 | Applied to batch 1 (6 photos). Added Drive folder ids, chat-photo date rule, series suffix, design-inspiration naming, no-fit rule, edge-of-frame rule. |

## Library of results
*Meta-Template §6b (v3.4, 2026-12-12): the etalon grows by its own use. After every use, the growth check: novelty → a new kind here; best practice → here, and the best two become Examples; nuance → the Wizard, version up. Only checked results (roast, Shift check or the person's word), anonymous by default.*

| Date | Result (link) | Why it entered: novelty / best practice | What it changed (Examples, Wizard, none) |
|---|---|---|---|
| (none yet) | | | |
