# Media etalon: organize photos, audio, video and other digital objects

> **DRAFT v0.1 (2026-12-12).** Source: Sasha, 2026-12-12 18:07 CST: «Хочу тебе фоток кидать чтобы ты их организовывал. Сделай эталон. Таксономия уже в гугл драйв папке нашей… включи в эталон как первую таксономию для аудио, изображений, видео, и других цифровых объектов. Пусть они будут в корпусе тоже.» (*translated:* "I want to send you photos for you to organize. Make an etalon. The taxonomy is already in our Google Drive folder… include it as the first taxonomy for audio, images, video and other digital objects. Let them be in the corpus too.")

Template: meta-template v3.2 · Version: v0.1 · Shift check: unknown

## Meta-description
- **Level / parent:** L2 · Corpus · parent: meta-template
- **Lens(es):** Blueprint
- **Craft:** giving every digital object Sasha makes or keeps one place, one name and one line in a catalog, so it can be found and used again.
- **What emerges:** a living media library in two homes (Drive for originals, corpus for web copies and the catalog), sorted by one taxonomy.
- **Siblings:** [source-integration.md](./source-integration.md) (texts and links; this etalon is for objects), [infographic.md](./infographic.md) (the Book; its cards stay there), `docs/design/inspiration/` (design references, already in the corpus).
- **Status · applied in · last reviewed:** v0.1 · Instance 1 (Sasha's photos) · 2026-12-12

### Awakened holon: four fields
- **Input:** one or many objects Sasha sends (photo, screenshot, audio, video, PDF, other), with any words he adds.
- **Output:** each object in its category, in Drive and in the corpus, with one catalog row; one short reply that says where each went.
- **Examples:** pending (first batch).
- **Place:** L2 · Corpus; library at [docs/media/](../media/README.md).

## 1. Taxonomy v1 (Sasha's, from Drive)
Source: Google Drive folder **Infographics Inbox (→ Knowledge Graph)** (`1qadaPkE3L8iQJrBJFpnUmaubwFQ74vtB`), its sub-folders as of 2026-12-12. Kept exactly as Sasha named them.

| # | Category (Drive folder) | Corpus slug | Objects in Drive (2026-12-12) |
|---|---|---|---|
| 1 | ЭССЕНЦИЯ | `essence` | 4 |
| 2 | mysticism | `mysticism` | 35 |
| 3 | inspiration | `inspiration` | 14 |
| 4 | design inspiration | `design-inspiration` (lives at `docs/design/inspiration/`, one source) | 65 |
| 5 | physical art | `physical-art` | 9 |
| 6 | product designs | `product-designs` | 5 |
| 7 | logo | `logo` | 5 |
| 8 | banners | `banners` | 2 |
| 9 | profile pics | `profile-pics` | 8 |
| 10 | ceremonial workspaces & altars | `ceremonial-workspaces-altars` | 5 |
| 11 | AI | `ai` | 4 |

Not categories: **Processed** (59) is a state (already worked into the knowledge graph); the folder root holds 9 videos and 2 other files not yet sorted.

**Two axes (Hark, proposed v0.1):** the taxonomy sorts by *subject*. *Medium* is the second axis, written in the catalog, not in folders: `image` · `audio` · `video` · `document` · `other`. So one taxonomy serves audio, images, video and other objects, as Sasha asked. A new category only with Sasha's yes (taxonomy v2).

## 2. CREATE: one object in (Wizard)
1. **Receive.** Keep the original untouched (HEIC → also a JPEG copy).
2. **Sort.** One primary category from §1, chosen from what the object shows and Sasha's words. Unsure → ask him one short question with my best guess.
3. **Name.** `YYYY-MM-DD_<slug>.<ext>` (date taken, else date received; slug 2–5 words, latin, hyphens).
4. **Drive.** Original into the category's Drive folder.
5. **Corpus.** Web copy into `docs/media/<category>/` (image ≤ 1600 px long side, JPEG q85 or WebP; audio and video: no binary in git, catalog row with the Drive link, plus a poster frame or spectrogram image when useful).
6. **Catalog.** One row in [docs/media/catalog.csv](../media/catalog.csv).
7. **Reply.** One line per batch: how many, which categories, anything that needs his eye.

## 3. Rules
- Sasha's names win; never rename a category without his yes.
- One object, one primary category; a second category goes in the catalog `also` column.
- Private people's faces, clients' material and anything marked private stay in Drive only, with a catalog row marked `private` and no corpus copy.
- Nothing is deleted; versions are numbered.

## 4. Version log
| Version | Date | Change |
|---|---|---|
| 0.1 | 2026-12-12 | First etalon; taxonomy v1 = Sasha's Drive folders; medium as second axis (proposed). |
