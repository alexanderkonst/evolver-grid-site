# Restoration Etalon v0.1 (architecture approved by Sasha 2026-12-09 23:33: «ДА ПО ВСЕМУ»)
Goal: Sasha's hand sketches (Я, I, YO) become a new quality: every design idea kept, execution restored digitally. Very cool art design, no longer rough.

## Principle
The sketch is a score, not pixels to filter. Split INTENT (what he meant) from EXECUTION (how the marker landed). Keep intent exactly, re-execute it in real materials. Hand stays visible; accidents go.

## Stages (each shown to Sasha: да / правка)
0. Design DNA. Per letter, a named list of elements and meanings: skeleton, black outline, body fill, inlays, halo, symbols. YO: Y = grail, O = vesica piscis. I: gold vine winding the stem, electrum bands. Я: electrum and gold lines running inside the black outline. Sasha confirms or corrects the list.
1. Materials (his words): halo = soft tonal neon (not bright, emissive, pale); gold paint = gold (metal, warm, specular, fine glitter); white = white metallic, electrum (cool-warm silver, bright highlights); outline = deep black ink; body colours sampled from his photo.
2. Geometry restored. Centre lines and contours traced from his photo. Low-frequency shape kept (his proportions, curves, asymmetry, symbols); high-frequency jitter removed (wobble, gaps, smudges, uneven widths he did not mean). Tolerance set so overlay with the original still matches.
3. Material render. Each element on its own layer: height from the stroke, light on metals, glow on neon. Done in code (2.5D), real, not flat vector. Geometry locked, so no AI redraw can change a shape.
4. Fidelity check. Overlay on his original; all DNA elements present; symbols intact; materials read right; still his hand. Fails go back one stage.
5. In the door. Screen layer in the crystal; checked at hero, menu and icon size.

## Order
One letter first (YO, richest), through all stages; the method then runs on Я and I. Result goes into the Door Sign etalon, [door-sign.md](../../../../templates/door-sign.md).

## Decisions log (grows with each stage)
- 2026-12-09: architecture approved. Materials: halo soft tonal neon, gold = gold, white = electrum.
- Stage 0 YO: DNA sheet letters/dna-yo-v0.1.jpg (8 elements; open: O body material, halo glow vs depth, rim intent).
- Stage 0 YO v0.2 (Sasha 23:39): Y gold inside, O silver inside; shadows cast opposite per letter (Y right, O left); grail angles/proportions exact, hidden graph (easter egg) → geometry stage must lock angles, no smoothing there; neon = UV-fluorescent yellow-green (highlighter under blacklight) — the target colour. Rim = accident (my call, unanswered).
- Stage 1 materials v0.1 (Sasha «делай» 23:41): code-rendered swatches gold/silver/black ink/UV neon #CCFF30 + Y and O combos: letters/materials-v0.1.jpg (materials.py).

## Letter I DNA v0.1 (Sasha 2026-12-09 23:44 MST, his words)
- Neon (the soft green-grey strokes on the black body) = energy movements in the torus. KEEP and IMPROVE, never erase.
- White bands = electrum metal (gold-silver alloy, pale warm white). Refs: real close-ups (mineral specimen, Urwerk UR-100 Electrum).
- Gold = gold. Reads as realistic sinusoids running up-down and left-right over the whole figure.
- Soft neon glow around the centre (the pale disc at mid-stem), quiet, not loud.

## Stage 1 verdict (Sasha 23:49): materials v0.1 REJECTED, «клипарт из 90х». Formula shading has no real texture.
- Neon ref = his 4 UV photos (files/uploads/image-fc0c512d7aaa.png, Screenshot 2026-12-09 at 23.47.23 / 23.48.35 / 23.49.51): UV-reactive ink on skin under blacklight: pale mint/cyan-green to yellow-green fluorescence, soft, bleeding into violet-blue ambient. NOT saturated lime.
- Proposed: photoreal macro samples via generate_image from real refs (his UV photos; gold leaf; electrum close-ups), then transfer onto his strokes. Awaiting his word.

## Materials v0.3 (Sasha 2026-12-09 23:59: «Да 1 и 2»)
- UV neon (materials/mat-neon.jpg) and gold (materials/mat-gold.jpg) APPROVED.
- Electrum: much whiter, not yellow, so it never blends with the gold; texture from sample 3 kept, colour graded to neutral white (materials/mat-electrum.jpg).

## Restored v1, stages 2–5 (2026-12-10, on Sasha's «да» to stage 2 and «доводи до самой цели… до трех букв в стадии готовности на сайте»)
- Stage 2 geometry: YO: Y core = graph (junction + 3 branches, polyline vertices kept, angles measured, never smoothed: left 125°, right 28°, stem −92°); O vesica and counter = contour low-pass; ink band constant; neon = silhouette shifted (Y right, O left). Я, I: layers ink / gold / electrum / neon; marker tremor removed per line, his curves kept; Я tongue: three lines re-laid perfectly straight and parallel (never cross); I neon = quiet disc behind the centre.
- Stage 3 material: photoreal pass from the approved materials v0.3 (gold leaf, white electrum, UV neon, black ink), using the locked geometry as the only shape reference.
- Stage 4 lock: every material clipped to its locked mask (AI drift refilled from the same material). Ink kept deep black (rim = accident).
- Stage 5 door: site-ready/ ya_ru.png, i_en.png, yo_es.png = 512×512 RGBA layers for the crystal centre (normal alpha blend, not screen, so the black ink stays visible). Not on the site: publishing waits for Sasha's «да».

## v2: his paint kept (2026-12-10 11:51, Sasha «Да»)
- Source: daylight photo IMG_4345 (sources/IMG_4345-daylight.jpeg); the dark photo hid detail (Я lines are continuous, neon dots at Я top tip and I top serif, green brush strokes inside I).
- Sasha: the hand style adds artistry, the artist is visible, game elements made by an artist look alive.
- Rule: keep his painted surface, tremor and silhouette (no smoothing). Materials (gold, electrum, UV neon, black) are lifted over his paint; output clipped to his own silhouette. v1 smoothing retired.
- v2/: ya, i, yo final2 RGBA; site-ready/ layers replaced with v2. Not on the site; publishing waits for «да».

## 2026-12-19 · YO redrawn (v4) and all three doors live
Sasha, 04:35 MST: «давай поставим буквы на сайт. Только учти что YO - это Y с углами и формой чаши грааля, а O в форме весики пайсис. Перенарисуй ее. А так - имплементируй все.»
- Y: grail chalice built from straight lines with angles: rim tips → bowl corners → node, stem with a knop, foot mirroring the bowl. O: true vesica piscis (two equal circles, centres one radius apart), leaning right 12°. Shadows: Y to the right, O to the left. Geometry locked in v4-yo/geom_yo4.py + yo4-geom.json; material pass (gold leaf, white electrum, UV neon) clipped to it.
- Site: Я /ru, I /, YO /es (commit 3fabca69), normal blend, layers in site-ready/.

## 2026-12-19 12:28 · YO v5 smooth, I as dominant as Я
Sasha: «У Yo должны быть плавные линии букв, «чаша» передана через тип кривых, не так буквально как ты сделал. И «I» надо сделать более доминантной, на уровне «Я» пожалуйста.»
- Y: only smooth cubic curves; the arms make a round-bottomed bowl with a slight rim flare, the stem swells gently toward its base. No knop, no foot, no corners (v4 was too literal). O: vesica piscis unchanged. Material in code from leaf textures (v5-yo/texture_yo5.py) so the locked curves stay exact.
- I: layer height 150 → 195 (max width 160), on par with Я.

## 2026-12-19 14:23 · YO upright, mirror-symmetric
Sasha: «Да. Только Y O должны быть вертикально симметричны, сейчас у них наклоны ненужные.»
- O lean 12° removed; Y stem exactly vertical; both neon shadows now fall straight down (were right/left), so each letter mirrors about its vertical axis.

## 2026-12-19 15:31 · Y arms = the Holy Grail drawing's sheaf
Sasha 15:25: «Не совсем чаша верная, углы должны быть как у нас в теории и на моем мистическом рисунке.» 15:30: «Нет, не под 45. А как на рисунке моем!» 15:31, on v7: «Именно!!», «Да».
- Each Y arm is the traced upper sheaf of his Holy Grail drawing (left/right averaged, cubic spline): it leaves the waist tangent to the horizontal and steepens continuously to about 65-70°. Stem on the vertical. Not a 45° line (v6 rejected). v7-yo/geom_yo7.py, comparison v7-yo/yo7-vs-drawing.jpg.

## 2026-12-19 15:33 · Neon shadows from diametrically opposite lights
Sasha: «Только тут еще задумка что неоновая тень идет от источника света диаметрально противоположного в Y & O. В О снизу-спереди, в в У снизу-сзади. Сделай.»
- O is lit from below-front: its neon shadow falls up and behind it (above the letter, and in the top of the counter). Y is lit from below-back: the light comes from behind, so its neon spills out below the letter. Offsets are vertical only, so each letter stays mirror-symmetric. (My reading of front/back as up/down offsets.)

## 2026-12-19 15:43 · Y and O aligned to each other
Sasha: «Да! Только буквы теперь выстрой по горизонтали и вертикали чтобы были выровнены относительно друг друга.»
- Y and O share one top line and one baseline (the O's height); the gap between them is one stroke width; the pair is centred in the frame (and on the crystal's beam). The Y's traced arms are only moved, never reshaped; its stem length sets the shared baseline. Neon wobble lowered so the glow stays symmetric.

## 2026-12-20 · Site logo from the hand marks, in gold (roadmap row 26; Sasha 2026-12-19 21:31 MST: «давай лого сделаем с нашими рисованными лого, можно их просто в золотой формат перевести»)
Built in `gold-logo/` (`build_gold.py`, then `export_site.py`). Originals untouched. Before / after: `gold-logo/before/`, `gold-logo/after/before-after.png`; browser walk shots: `gold-logo/walk/`.
- **How the gold is made.** Shape = each mark's own hand silhouette (Я and I from `v2/`, YO from the `site-ready/` layer that is live on the door). Nothing redrawn, tremor and slits kept. Material = `materials/mat-gold.jpg`: two pure-gold foil patches of the sample, mirror-tiled and mixed so no seam reads. Relief from the silhouette (rounded bevel) plus the metal strokes sitting proud; the ink band becomes a recessed, darker gold of the same material. Neon is dropped (the logo is one material); neon that sits inside the stroke body (Я leg, I stem, I's disc) is filled as gold so the figure does not go hollow. Output transparent RGBA.
- *(guess)* **Header = the mark of the language**: I on EN, Я on RU, YO on ES (same rule as the door). It replaces the old orb + typed word everywhere the old lockup was the header: top-centre logo (`SiteLogo`), the desktop rail, the phone top bar of the game shell, the quiz header, the guided-test header. The village medallion stays as its own control beside the mark (it used to sit over the orb of the old lockup, which is gone).
- *(guess)* **Favicon, app icon (192 / 512, apple-touch) = I.** One file serves every language, so it takes the word of the root site (EN). I is thin, but the whole stem is gold, and it holds at 16 px (`after/crisp-16-512.png`). Я fills a square better; if Sasha prefers it, change one line in `export_site.py` (`fav = M["i"]`).
- *(guess)* **Share image = all three marks in one row (Я · I · YO)** on the theme navy `#041a2f`, no text: it is language-neutral, so one image fits every link. New file `opengraph-image-v6.png`; v5 and v4 stay so old shares resolve. The favicon and app icons stay transparent; the share image has a background because platforms paint transparency black or white at random.
- Unchanged on purpose: the title screen (`/`, door) already shows the hand letter in the crystal; the old lockup files and the Planetary / partner-skin logos.

## 2026-12-20 · Row 26 judge FAIL, fixes (issue #794; verdict: docs/02-strategy/judge-verdicts.md#row-26)
- **Shell top bar / rail.** The judge saw the round medallion (gold ring, wireframe icosahedron) as the logo of the shell. It is the village control, not the logo. Fix: the minimized desktop rail now leads with the gold hand mark (I / Я / YO, links home) and keeps the medallion under it, smaller (34 px); the phone top bar leads with the mark (40 px tall, was 32) and the medallion beside it is smaller (36 px, was 44). The full rail already led with the mark. *(guess)* The medallion stays, as its own control: it is the only on-screen way to the village besides M / Esc. Header «logo» = the mark, everywhere the shell shows a logo.
- **Favicon, app icons.** Files were already RGBA with a transparent corner (alpha 0, all five sizes); the «white square» is a tab or viewer painting transparency white. What was wrong at 16 px: the thin I (a 3 px stem) plus an unsharp mask that put pale fringes into the colour. Fix: no unsharp; for sizes up to 48 px the silhouette is grown by 2 to 3 % of its height so the stem survives the grid, colour bled outward from the gold edge (never white), resize premultiplied. 180 / 192 / 512 unchanged. Proof: `gold-logo/after/crisp-16-512.png` (16 and 32 on white and dark, 512 on a checkerboard).
- **ES mark all gold.** The header mark (`gold-mark-es.webp`) was already all gold. The silver O the judge saw is the door letter on the title screen (`public/game/door/yo_es.png`, Y gold leaf + O white electrum, from `site-ready/`). *(guess)* The judge reads the door letter as the logo, so its O is now gold too: each electrum pixel takes the Y's gold at the same brightness (`gold-logo/door_yo_gold.py`), texture, ink and neon kept, nothing redrawn. Original kept in `gold-logo/before/yo_es-door-original.png`; `site-ready/yo_es.png` untouched. Cache key `?v=9` to `?v=10`.
- **Share image.** `opengraph-image-v6.png` now carries the three marks (Я · I · YO) and the name «FIND YOUR TOP TALENT» with one line under it, «Productize it. Find your people.» (Cormorant Garamond from `public/fonts`, same two lines as the og alt). The name is English in every language: it is the brand, and the file is shared across languages.
- **360 px screenshots.** `gold-logo/walk/judgefix-m360-headers-EN-RU-ES.png` (one sheet) and `judgefix-m360-<lang>-header.png`; rails: `judgefix-desktop-<lang>-rail-minimized.png` and `-rail-full.png`; ES door: `judgefix-m360-es-door-gold-yo.png`. Taken in Chromium at 360 px (touch, 2x) and 1280 px, no horizontal scroll in any of EN / RU / ES. Not a physical phone.

## 2026-12-22 · Row 26, round 3: one balanced lockup, share image v7 (issue #794; Sasha 2026-12-20 13:09–13:11 MST; judge verdict: docs/02-strategy/judge-verdicts.md#row-26)
Sasha on the live header (round medallion small on the left, big gold «I» on the right): «Слишком большая буква и маленькое лого, негармонично.» On the link preview: «Это что за картинка? … прожарь», then «и сделай новую версию».
- **One lockup, one component.** `src/components/BrandLockup.tsx`: the village medallion and the gold hand mark of the language on one height and one centre line. Medallion diameter = letter height (the mark files are cropped to the glyph, so image height is the cap height, ratio 1.00, inside ±10%); gap = 0.25 of that height. `height` is the only size knob. Measured in the browser: desktop rail 56 / 56 px, gap 14; phone top bar 40 / 40 px, gap 10; top-centre logo 48 / 48 px, gap 12; minimized 72 px rail 40 / 40 px, letter over medallion, gap 10. Before: medallion 44 px beside a mark 84 px tall (rail), 36 beside 40 (phone).
- *(guess)* **Where the lockup goes:** desktop rail (full and minimized), phone top bar, top-centre `SiteLogo` on public pages. Not the `/quiz` and guided-test corridor headers: they keep the mark alone (the village control does not belong in a test corridor). Not the hero, `/you`, AI OS and partner skins (as in rounds 1 and 2).
- *(guess)* **Judge item 1 vs Sasha's lockup.** The judge asked for the hand-drawn mark as the only logo; Sasha, later, asked for the medallion and the letter as one lockup. I followed Sasha: the letter is the name of the logo, the medallion is the village control sharing its height. If the judge still reads the medallion as a second logo, the one-line change is `BrandLockup` with the medallion removed.
- **Favicon and app icons.** Re-checked at the byte level, not changed: all five PNGs and the three `.ico` frames (16, 32, 48) are RGBA with alpha 0 in all four corners (57 to 85 % transparent); no near-white pixel in the 16 px file; I mark, gold. Proof: `gold-logo/after/crisp-16-512.png`. A white square is what a viewer paints under transparency.
- **ES mark all gold.** Header mark and door letter are both gold (round 2, `door_yo_gold.py`); the walk shows the ES lockup in gold.
- **Share image v7** (Evolver render, Sasha's brief 13:11): `og-v7-preview.png` published as `public/opengraph-image-v7.png`. One gold «I», «FIND YOUR / TOP TALENT» in flat cream Cormorant, a short gold rule, no tagline, no repeat of the title; 1200×630, 93 KB. `og:image`, `twitter:image` and the `SEO.tsx` default point to it; `og:title`, `twitter:title`, the image alt and the English `seoTitle` are in sentence case («Find your top talent. Productize it. Find your people.»). v4, v5, v6 stay so old shares resolve.
- *(guess)* v7 carries the letter without the medallion (Sasha's 13:11 brief overrides the 13:10 «medallion + letter» line). Known cost, as Sasha noted: in a centred 630×630 square crop (WhatsApp / iMessage small) the right edge of the name and the foot of the «I» are cut (`lockup-v8/og-square-crop-before-after.png`). Wide previews (Telegram, Slack, X, Facebook) are whole.
- **Evidence.** `gold-logo/lockup-v8/`: `before-after-header-1440.png`, `before-after-header-390.png` (EN, RU, ES), 360 px shots, `/privacy` (top-centre logo), `og-before-v6-after-v7.png`, `og-thumb-320-before-after.png`, `walk-lockup.mjs`.

## 2026-12-22 · Row 26, round 4: one mark, no medallion (judge FAIL round 3, docs/02-strategy/judge-verdicts.md#row-26; Sasha 2026-12-22 on #794: «hand-drawn gold mark as the only logo»)
- **Medallion retired from every logo surface.** Round 3 kept it beside the mark (my reading of Sasha's 13:09 «balanced lockup»); the judge failed it for the third time and Sasha's 2026-12-22 brief says the hand mark is the only logo, so it goes. `BrandLockup` is now the gold mark of the language alone. Its old job, the way back to the village, moves into the mark: on a game screen (`isGameScreen`) the mark links to `/village`, is named «Back to village» and has the tooltip; on the village map it is `aria-current="page"`; on a public page it links home. M and Esc still return to the village. Surfaces: desktop rail (full and minimized), phone top bar of the game shell, the top-centre `SiteLogo` (404, investor room, every public page) and the village top bar (`/village`, `/village/reception` and every place: it was the medallion alone). `MoonMedallion.tsx` stays in the repo, unused by the logo. Test: `src/components/__tests__/brandMarkOnly.test.tsx`.
- **Home header.** The title screen (`/`, `/ru`, `/es`) now carries the gold mark top-left, 36 px, on the same centre line as the language chip top-right (`GameTitle.tsx`, `.gt-brand`). The door letter in the crystal stays the hero; the header mark is the logo.
- **ES door letter all gold.** The judge read the black ink band and the green neon of the door YO as «not all gold». `gold-logo/door_yo_allgold.py`: ink becomes a recessed, darker gold of the same leaf (the logo-mark recipe), the neon shadows stay where Sasha placed them (2026-12-19 15:33, lights from opposite sides) as a pale gold light. Shape and alpha untouched. Round-2 file kept: `gold-logo/before/yo_es-door-round2.png`; before/after: `gold-logo/round4/es-door-yo-before-after.png`. Cache key `?v=10` to `?v=11`. *(guess)* EN and RU door letters keep their ink and neon: the judge did not flag them, and they are Sasha's approved art; if he wants them gold too, the same script works on them.
- **Favicon.** The files were transparent already (now proven by a test that decodes the PNG and .ico bytes: alpha 0 in all four corners of every icon, 40 %+ fully transparent: `src/lib/__tests__/siteIcons.test.ts`). The real defect was at 16 px: a soft, textured I read as a pale smudge on a white tab. `gold-logo/favicon_small.py` cuts 16, 32 and the .ico (16/32/48) from the same hand silhouette with hard edges, a flat bright gold (light top, deeper foot) and a one-pixel deep-gold rim, so it holds on white and on dark tabs. 180 / 192 / 512 stay the textured cut. `index.html` now links the 192 and 512 icons (the 512 was only in the manifest). Proof: `gold-logo/icons-v9/favicon-16-32-512-before-after.png`.
- **Share image: no tagline, on purpose.** v7 stays as Sasha briefed it on 2026-12-20 13:11 («one gold I + FIND YOUR / TOP TALENT … no tagline, no repeat of the title»), after his 13:10 roast («tagline too small … or drop it»). The tagline lives in `og:title` / `og:description` under the card. The judge allowed this if the contract says so: row 26 Accept now reads «share image v7: mark + name, no tagline (Sasha 13:11)».
- **Evidence.** `gold-logo/round4/`: `sheet-phone-390-headers.png`, `sheet-desktop-1440-headers.png`, `header-<viewport>-<route>.jpg`, `full-m390-<route>.jpg`; desktop 1440 and phone 390 (Chromium, touch, 2x) for `/`, `/ru`, `/es`, `/village`, `/village/reception`, `/investor`, a 404, `/library` (EN/RU/ES), plus `walk.mjs`. Not a physical phone.

## 2026-12-22 · Row 26, round 4 judge FAIL: RU «Я» and EN «I» door letters all gold (docs/02-strategy/judge-verdicts.md#row-26)
Judge: everything passed except the RU hero «Я» and the EN hero «I», which still had a heavy black outline and a pale green halo; ES was fixed. Fix: the same all-gold treatment as ES.
- `gold-logo/door_ya_i_allgold.py` recolours `public/game/door/ya_ru.png` and `i_en.png`; shape and alpha are untouched (his silhouette, tremor and the vine stay). Black ink becomes a recessed, darker gold, green neon becomes pale gold light, white electrum becomes the brightest gold, the thin gold lines are re-drawn from the same leaf. The leaf palette comes from the ES letter (`yo_es.png`), plus a soft crinkle noise so the body is textured like the ES leaf, not flat. The recipe is the ES one (`door_yo_allgold.py`).
- *(guess)* On «I» and «Я» the black ink is the letter's body, not only an outline, so the body is now a darker gold and the vine / lines stay bright gold on it. That keeps the vine readable; the ES letter has a bright fill with a dark rim. If Sasha wants a bright fill on Я and I too, raise the ink quantile range in the script.
- Originals kept: `gold-logo/before/ya_ru-door-round3.png`, `i_en-door-round3.png`. Cache keys `ya_ru.png?v=5` and `i_en.png?v=5` become `?v=6` (`GameTitle.tsx`).
- Evidence: `gold-logo/round4b/`: `door-ru-en-before-after.png` (on navy and white), `sheet-phone-390-title-EN-RU-ES.png` (phone 390×844, touch, 2×), `m390-title-<lang>.png`, `d1440-title-<lang>.png`, `door-walk.mjs`. Chromium, not a physical phone; no horizontal scroll in any of the six.
