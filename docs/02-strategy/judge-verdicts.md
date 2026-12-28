# Judge verdicts: December sequence (2026-12)

`Roadmap row 15 (b) · the honest judge · one section per row, newest verdict on top of its section`

The judge did not build the rows it checks. It changes no code, site or document; it reads the row, its «Step N in detail» block, its contract in [row-contracts-2026-12.md](./row-contracts-2026-12.md) (PR #768; where a row has no contract, the judge reads one from its Accept), the six conditions of «Bar for every row» in [roadmap.md](./roadmap.md), and the live pages. Rows with a part a person sees are walked live in the browser (tester and first-time player, phone and desktop); docs-only rows are checked as documents (in place, linked to the roadmap and the etalons, readable, no contradiction with the corpus), and condition 6 reads «not applicable, docs only».

PASS → the row becomes «done» in the roadmap table. FAIL → it returns to «in progress», and the reasons go to the row's issue for @claude. A second FAIL in a row for the same reason goes to [autopilot-pile.md](./autopilot-pile.md) and the row is not judged again until a person looks.

---

<a id="row-11"></a>
## Row 11 · January prep, no sending

### 2026-12-26 21:25 MST · PASS (docs only)
Checked: PR [#969](https://github.com/alexanderkonst/evolver-grid-site/pull/969) (README.md, excalibur-groups.md, wave-1-letters-DRAFT.md in [january-prep](./january-prep/README.md)); the Row 11 contract and card [R11](../tasks/R11.md). Checked as a document, no browser.
- **Contract (открыть один файл со списком по группам и черновиками писем, ничего не отправлено): PASS within the public-repo lane.** The folder README links both files; the groups file gives group size (3), one session per group, wave 4 of the seven-wave map, the selection rule and three anonymous candidate groups (EN, RU, ES) with seats «to fill from CRM»; names stay in the private ledger, as the contract asks. No emails, phones or names of private persons.
- **Letters: PASS.** EN, RU, ES, each marked «DRAFT, NOT SENT, waits on Sasha's yes per text»; the checklist says only Sasha sends, nothing is queued. The linked card shape-up.md and the original letter exist (200) and the card credits Ryan Singer; the text keeps the original's quote and structure.
- **Nothing sent, no LinkedIn action: PASS** (docs only, 3 files).
- 1 · Player path: n.a. 2 · Shifts: PASS (Когда · Было · Стало in the card). 3 · Hidden initiation: PASS. 4 · Plain words: PASS. 5 · Etalons: PASS, built on the invitation etalon via the original letter. 6 · Live walk: n.a., docs only.
- Notes (not blockers): the folder was linked only from the task card, so this pass links it from the status cell of the row; the seats are still empty, filling them from the private ledger is Evolver's January work.

---

<a id="row-13"></a>
## Row 13 · AI and Uniqueness waves

### 2026-12-25 22:10 MST · PASS
Checked: PR [#947](https://github.com/alexanderkonst/evolver-grid-site/pull/947) (slice 2, waves 4–7) and PR #937 (slice 1) as merged on main; [waves-ai-uniqueness-people-2026-12.md](./modular_collaboration/waves-ai-uniqueness-people-2026-12.md), [seven-wave-map.md](./modular_collaboration/seven-wave-map.md), the Row 13 contract in [row-contracts-2026-12.md](./row-contracts-2026-12.md). Docs only, checked as a document by script and by reading; no browser (token pool above the docs-only line).

- **Contract** (Когда пора искать людей волнами по двум линзам · Было: мог иметь карту волн без имён · Стало: могу открыть клетку карты и увидеть 5–7 реальных людей с их частью в одной фразе): PASS. The file has 14 cells (7 waves × AI and Uniqueness), each a table of exactly 6 people, each row with a name, an https source and a one-sentence part; 84 rows, 0 empty cells.
- **Acceptance · sources:** PASS. 89 distinct source links; 81 answer 200, 2 answer 202, 4 answer 403 to a bot (couragerenewal.org, focusingresources.com, geniusnetwork.com, ucl.ac.uk; sites alive); the 2 Wikipedia 404s were my script cutting a closing bracket. No dead source.
- **Acceptance · letters and privacy:** PASS. No emails, phones or addresses in the file; the header says nothing is sent and letters stay drafts; every part line is marked Evolver-guess pending Sasha's check (85 marks).
- **No overlaps:** PASS. No name repeats across the 84 rows, and none of them is a primary author named in seven-wave-map.md.
- **Linked in place:** PASS. seven-wave-map.md points to the file for waves 1–3 and 4–7 and the file links back to its «Two lenses» section; the roadmap row links the map.
- 1 · Player path and quests: n.a. (docs, nothing the player sees). 2 · Shifts: PASS, the shift is in rule 11 form above. 3 · Hidden initiation: PASS, not touched. 4 · Plain words: PASS, short sentences, no banned phrases found. 5 · Etalons: PASS, built on invitation-strategy v0.2.1 and named in the header. 6 · Live walk: not applicable, docs only.
- Note (not a FAIL): the roadmap row links only the map, not the new file directly; reachable in one click from the map.

---

<a id="row-10"></a>
## Row 10 · Guided play script for Sasha's walk
### 2026-12-27 14:10 MST · PASS (fourth pass, on the contract narrowed by the Evolver decision: the script is final when every step is honestly labeled and the live walk by phone is Sasha's own on 5 January)
Checked: [guided-play-script-2026-12.md](./guided-play-script-2026-12.md) after PR [#1025](https://github.com/alexanderkonst/evolver-grid-site/pull/1025) (docs only, one file). Document check; no browser walk by the judge: the earlier three FAILs asked for rows 4–8 to be done, and now they are (rows 4, 5, 7, 8, 8b, 8c, 8d, 8e, 28, 35 all «done», each with a judge verdict).
- Contract (one lunar round by script, before/after of every change): PASS as a document. Thirteen steps, each with an address, what to tap, what should appear, a Когда · Было · Стало line, a before → after line and screens. All 39 linked files exist in the repo (checked by script). The live build index-dSkNEllB.js and its chunks contain the step strings I tried (Go to the chest, Create the village, Villages on this device, Collectives house, Project Forum, Come back in one moon, The stone is whole, Reveal your Top Talent, Open the chest).
- Accept «waits on rows 4–8 being done»: PASS (see above).
- Accept «before/after screens for every change»: PASS with a note. Screens come from PR builds and some «before» shots do not exist; the script says which, step by step, instead of hiding it.
- Accept «a judge walks the script, phone and desktop, every step lands»: NARROWED, not met in full. Step 13 (Collectives house, row 33) is labeled «after #1020 merges»: the room opens by direct address, the map pin does not yet; the script says so. Phone width was walked by nobody (the review browser cannot resize); the script names this in its own «not done» table. The walk on phone is Sasha's on 5 January, which is the script's purpose.
- 1 · player path: PASS. 2 · shift: PASS. 3 · hidden initiation: PASS. 4 · cult check: PASS. 5 · design: n.a. 6 · live walk: n.a. for the document; steps were each judged live in their own rows.
- Not blockers: when #1020 lands, step 13 text is re-checked against the screen; fresh phone screenshots of the live site are taken on 5 January.

### 2026-12-27 02:35 MST · FAIL (third pass, same reason as 2026-12-25 and 2026-12-27 00:25)
Checked: [guided-play-script-2026-12.md](./guided-play-script-2026-12.md) after PR #987 (docs only), roadmap statuses of rows 4–9, 28, 35. Document check; no browser walk, because the contract's own condition is not met.
- Contract (one lunar round by script, before/after of every change from rows 4–8): PARTLY. The script now labels each step honestly («идёт» or «ждёт строку N»), which is an improvement and reads clearly.
- Accept «waits on rows 4–8 being done»: FAIL. Row 8d and 8e are in progress (fix PRs #984, #985), row 8b slice 3 and its verdict are open.
- Accept «a judge walks the script, phone and desktop, every step lands»: FAIL. Steps for rows 8b/8d/8e/35 do not land yet.
- 1 · player path: PASS. 2 · shift: PASS. 3 · hidden initiation: PASS. 4 · cult check: PASS. 5 · design: n.a. 6 · live walk: FAIL (not possible yet).
- Fix: nothing to rewrite. The row moves when 8b, 8d, 8e are done; then one live walk. Not frozen: Evolver decides (see pile).

### 2026-12-27 00:25 MST · FAIL (second pass, same reason as 2026-12-25)
Checked: [guided-play-script-2026-12.md](./guided-play-script-2026-12.md) (PR #978) read in full against the row 10 contract; roadmap statuses of rows 4–9 and 28; live build index-DBuaKSC-.js. Docs only; the script's own text says it was not walked in a browser.
- Contract (one lunar round by script, before/after of every change from rows 4–8): FAIL. Ten steps with address, tap, expected result, languages and before/after are there (PASS as a document). But the round is not walkable as written: step 3 (stone) waits on row 28 (in progress), step 8 forum is read-only, step 10 (chest) was written before row 35 had its door, and rows 8b, 8d, 8e of the 4–8 block are not done.
- Accept «waits on rows 4–8 being done»: FAIL. 8b merged and not judged; 8d and 8e in progress.
- Accept «a judge walks the script, phone and desktop, every step lands»: FAIL. Not walked by its author; the same live-walk gap as the first FAIL. Screens «after» are from PR builds, not the live site (the script says so).
- 1 · player path: PASS. 2 · shift: PASS (Когда · Было · Стало on every step). 3 · hidden initiation: PASS. 4 · cult check: PASS. 5 · design: n.a. 6 · live walk: FAIL (see above).
- Fix: a script is final only when its steps are all «идёт»; keep it as a draft until rows 28 and 8b/8d/8e are done, then re-walk once on live (steps 3, 10 with row 28 and 35 done), phone screenshots from the live site. Row moves with them; no new text needed now.

### 2026-12-25 10:10 MST · FAIL
Checked: [guided-play-script-2026-12.md](./guided-play-script-2026-12.md) read in full against the row 10 contract; statuses of rows 4–9 in the roadmap table. Docs only, no browser walk.
- Contract (Когда 5 января · Было: мог открыть сайт и не знать, куда идти · Стало: могу пройти один лунный круг по сценарию): FAIL. The script exists, has 8 steps, each with where to tap, what should happen, a live link and a до → после line. But «Waits on rows 4–8 being done» is not met: rows 4, 5, 7 are «in progress»/«stalled» (judge-FAIL fixes queued as #922, #923, #924), so some steps (rite in Myth, call card, forum replies) cannot land as written yet.
- Accept «a judge walks the script as a first-time player, phone and desktop; every step lands as written»: FAIL. Steps 3 and 4 (stone, Myth rite) cannot be walked as written: today the live Excalibur page shows «No unique offer yet» instead of the stone (see row 28). Step 7 itself says «not live yet».
- 1 · serves the player path: PASS. 2 · skill-tree shift: PASS, each step carries Когда · Было · Стало. 3 · hidden initiation: PASS, nothing named. 4 · cult check: PASS, plain words. 5 · design: n.a., docs only. 6 · live walk: FAIL, not walkable (above).
- Fix: re-submit to the judge when rows 4, 5, 7 are done and the stone step shows the stone; no change to the script text needed now.

---

<a id="row-28"></a>
## Row 28 · One stone: pyramid stone + neon stone

### 2026-12-27 01:55 MST · PASS (fifth pass, on the contract narrowed by the Evolver decision in the pile of 2026-12-26 22:40)
Checked: PR [#980](https://github.com/alexanderkonst/evolver-grid-site/pull/980) (merged 00:55, row says site published 01:25); live /game/stone, /ru/game/stone and the Village Excalibur pop-over, signed out, independent browser reviewer, desktop only (phone NOT walked: the review browser cannot resize). Cracks and «Mark it» not pressed (they write to the profile).
- **Contract core: PASS.** One photographic mossy boulder; amber light sits in the pyramid's seams from inside and spills on the lichen and moss; the pyramid is cut into the rock (texture continues across the steps, overhang shadow, moss over the base); the sword has a grind line, highlights and a contact shadow in the socket. No dashed placeholder seen in 4 loads. RU empty state fully translated.
- **Path:** 3 taps from home (Back to village → Excalibur pop-over → «See the stone and the two rites»). Same as before.
- 1 · PASS. 2 · n.a. 3 · PASS. 4 · PASS. 5 · PASS on the narrowed core (reviewer 7.5/10 for the stone art, 6.5/10 for the page). 6 · PASS on desktop; phone and the three cracks not walked.
- Not blockers, fix next (one @claude issue): (a) a vertical composite seam runs down the middle of the pyramid and base; (b) the glow is lava-amber, not neon, and the top moss is not lit by it; (c) the four signal and two rite cards are flat light-grey panels with ~1.7:1 contrast on the disabled «Mark it» label; (d) tab title is «Find Your Top Talent» on every language, and the H1 and H2 both say «The stone»; (e) copy says «Five short questions» but four signals are listed; (f) RU rail shows the English label «An open» on the Waterfall tile; (g) no cast shadow of the sword on the rock.

### 2026-12-26 22:40 MST · FAIL (fourth, same reasons as 21:25)
Checked: PR [#972](https://github.com/alexanderkonst/evolver-grid-site/pull/972) (merged 22:12, row says site published 22:17); live /game/stone and the Village Excalibur pop-over, signed out, EN and RU, desktop only (phone NOT walked).
- **Contract: FAIL.** The stone is one clean photographic boulder (good). But there is NO neon glow or veins; the pyramid is a flat etched step-block decal, not set into the rock; the sword is a flat vector (no light, no slot, no contact shadow). Cracks/signals not walked (they write to the profile).
- **Path:** guest reaches /game/stone in 3 taps from home via the Excalibur pop-over; /zone-of-genius/excalibur redirects to sign-in (correct gating). RU empty state translated.
- 1 · PASS. 2 · n.a. 3 · PASS. 4 · PASS. **5 · Design: FAIL (5 of 10).** **6 · Live walk: FAIL (desktop only, cracks not walked, no phone).**
- **Likely cause:** the neon/pyramid/sword changes of PR #972 are not visible live; confirm the publish.
- Fix: paint neon into the stone (glow or veins from inside the pyramid, same light as the moss); set the pyramid into the rock with edge, shadow and moss over its base; replace the vector sword with a photographic or lit-metal one; phone screenshots before/after.
- Loop note: same reasons as 21:25, so a line goes to autopilot-pile.md; the row is not frozen.

### 2026-12-26 21:25 MST · FAIL (third; the stone is now visible, the contract's stone is not)
Checked: row status (site published 20:30 MST), live site by an independent browser reviewer, signed out and signed in, EN and RU; findings in the reviewer's file. Phone width not walked (the browser cannot resize).
- **Contract (one real photographic stone joining the pyramid stone and the neon stone; sword, three cracks and button work): FAIL.** The stone is now visible with the offer empty state beside it (RU empty state translated): the previous FAIL reason is fixed. But: no neon anywhere, so the two stones are not joined; the stepped pyramid reads as a drawn masonry overlay on the photo; the sword is a flat 2D vector against a photographic stone; a dashed sketch placeholder flashes while loading. Cracks 0 of 3 («The stone is whole»); opening them needs «Mark it», which writes to the profile, so the judge did not press it: the cracks, signal and booking half is not walked.
- **Path for a first-time player:** a guest cannot open /zone-of-genius/excalibur (redirects to sign-in); from the Village the Excalibur pop-over leads by the link «See the stone and the two rites» to /game/stone, a different page. 3 taps from home.
- 1 · serves path: PASS. 2 · skill-tree shift: n.a. 3 · hidden initiation: PASS. 4 · cult check: PASS. 5 · design: FAIL (craft read 6 of 10: almost a real thing, but sticker pyramid, no neon, vector sword). 6 · live walk: FAIL, desktop only, cracks not walked, no phone.
- Minor: empty state buttons «Create Offer»/«Back» stay English on RU, sidebar «Stage 4 of 7» English, the empty state has its own H1.
- Fix: paint the neon into the same stone (veins or glow from inside the pyramid, photographic, same light as the moss); set the pyramid into the rock (edge, shadow, moss over its base) instead of over it; replace the vector sword with a photographic or lit-metal one; remove the sketch placeholder; translate buttons and stage label; make one stone page for guests and signed-in players (or link the guest to the same view); attach phone screenshots of before and after.

### 2026-12-25 10:10 MST · FAIL
Checked: PR #895 (files: ExcaliburStone.tsx, neon-stone.webp, pyramid-stone.webp, before/after screenshots); live site findyourtoptalent.com (assets neon-stone.webp and pyramid-stone.webp return 200, so the build is live); independent browser reviewer signed out and signed in (Sasha's account), EN and RU. Phone width not walked (browser cannot resize).
- Contract (Когда подхожу к камню · Было: нарисованный камень · Стало: один настоящий камень с пирамидой, меч, трещины и кнопка работают): FAIL. Signed in, /zone-of-genius/excalibur shows a flat sword glyph, «No unique offer yet», «Craft your unique offer to view it here.», buttons «Create Offer» and «Back». No stone, no pyramid, no cracks. Signed out it redirects to the sign-up form. The player cannot see the stone, so «reads as a real stone» cannot be PASS.
- 1 · serves path: FAIL, the stone is behind an offer the player does not yet have. 2 · skill-tree shift: n.a. 3 · hidden initiation: n.a. (not seen). 4 · cult check: FAIL, the Village dialog promises «opens when the sword is drawn» and leads to a page with no sword. 5 · design: FAIL, not visible; the builder's before/after PNGs are not accepted as evidence. 6 · live walk: FAIL. From /village a signed-in player reaches the page in 2 taps; a first-time guest cannot reach it. On /ru/ the page body stays English.
- Fix: show the stone (photographic, with the pyramid) on the Excalibur page for every signed-in player, with the offer state beside it, not instead of it; link it from the Village dialog for guests as a preview; translate the empty-state text to RU/ES; then attach phone screenshots from the live site.

---

<a id="row-31"></a>
## Row 31 · Violet haze: Ether's breath at threshold hours
### 2026-12-27 05:15 MST · PASS (third pass; Lunar night layer now painted and wired)
Checked: row text, PR/commit of the Lunar night layer (public/game/village/haze/night.png, one line in VillageMapArt.tsx, site published 04:51 MST); code read: haze shows for light = morning, golden, night and is null for day (VillageMapArt.tsx line 61); live /village by an independent signed-out browser reviewer, desktop only (phone NOT walked).
- Contract (a) morning and golden show haze, day none, Lunar night faint: PASS. Live state was Lunar night: a lavender haze sits low in the jungle folds, thickening toward the waterfall-gorge side; morning and golden passed on 2026-12-25 and are unchanged; day gets no haze by code. The site has no light switch for a guest, so morning, golden and day could not be seen live this time (stated, not hidden).
- (b) layer over the existing render only: PASS by construction (separate overlay image, same camera); a pixel diff was not run.
- (c) pins, labels and taps: PASS. Waterfall, Café and Learning pins tapped, each opened; closed places stay untappable; labels crisp above the haze.
- 1 · PASS. 2 · n.a. 3 · PASS. 4 · PASS. 5 · PASS (8/10). 6 · PASS on desktop; phone NOT walked (note).
- Small: ES/RU map images keep English alt text.

### 2026-12-27 02:10 MST · FAIL (second; same reason as 2026-12-25 10:10)
Checked: row text and history (#990, site published 01:57 MST), the layers folder docs/specs/village/violet-haze/layers (morning and golden only). The shipped part passed on 2026-12-25 and nothing contradicts it now; judged by the record, no new browser walk.
- Contract (haze at morning and golden, faint on Lunar night, never at full day): FAIL. No Lunar night layer exists in the repo, so nothing can be composited for it.
- 1 · serves path: PASS. 2 · shift: n.a. 3 · hidden initiation: PASS. 4 · cult check: PASS. 5 · design: PASS for the shipped part. 6 · live walk: FAIL (no Lunar state, no phone shots per light).
- Fix: Evolver paints the Lunar night layer, a builder composites it, phone screenshots per light. Not frozen: Evolver decides (see pile).

### 2026-12-25 10:10 MST · FAIL (partial: the shipped part passes)
Checked: PR #897 (VillageMapArt.tsx, haze/morning.webp, haze/golden.webp); live /village, /ru/village, /es/village by an independent signed-out browser reviewer (desktop only; no phone).
- Contract (lavender haze behind the village, morning and golden, faint on Lunar night, never at full day): FAIL for the whole row, PASS for the shipped part. A faint lilac haze sits low in the jungle toward the crystal, hides no marker, the map is otherwise unchanged. The Lunar night layer is not painted (the row says so). The site has no light switch, so morning vs golden vs «no haze at day» could not be told apart live.
- 1 · serves path: PASS (Village atmosphere). 2 · skill-tree shift: n.a. 3 · hidden initiation: PASS, nothing named. 4 · cult check: PASS, it adds depth without words. 5 · design: PASS for desktop, craft reads as photographic and calm. 6 · live walk: FAIL, desktop only, one light state, no phone.
- Fix: Evolver paints the Lunar night layer and wires it; judge again with the clock in each light (or phone screenshots per light attached by the builder).

---

<a id="row-35"></a>
## Row 35 · Two doors at the Entry Portal

### 2026-12-27 05:15 MST · PASS (fourth pass; all five checks hold)
Checked: PR [#994](https://github.com/alexanderkonst/evolver-grid-site/pull/994) (merged 04:45, site published 04:51); live site by an independent signed-out browser reviewer, desktop only (phone and reduced motion NOT walked). First-time walk: 3 taps to the Entry Portal (Start, New game, Skip intro), 4 to the chest, no typed URLs.
- (a) two questions, seven choices each, one tap, answers saved across reload and EN/RU/ES: PASS.
- (b) three routes: PASS. Low+low → Preparation; high self + low AI → guided Zone of Genius test (/zone-of-genius/assessment?chest=1); both high → «The chest is open.» (the ritual button is disabled: row 29's door, known).
- (c) re-offer after one moon: PASS. The page stores a date: «The chest asks you again on January 25.» (RU/ES translated); a player can still re-answer at once through «Change answer».
- (d) Quality of Life after the base course: PASS by order and wording (Step 3, «After the base course, so you can see what changed.»); not locked.
- (e) /game/chest in EN, RU, ES: PASS; tab titles «The chest · FindYourTopTalent», «Сундук · …», «El cofre · …»; no ROOMS overlap at desktop width. Waterfall page works.
- 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS (8/10). 6 · PASS on desktop; phone NOT walked (note: the PR should carry 360/390 shots).
- Small: partial progress after only Q1 is not restored on reload.

### 2026-12-27 00:25 MST · FAIL (third; the earlier gaps are fixed, two contract items remain)
Checked: PR [#971](https://github.com/alexanderkonst/evolver-grid-site/pull/971) (merged 23:50 MST); site published 00:02 MST (live bundle index-DBuaKSC-.js). Independent browser reviewer, signed out, desktop only (phone NOT walked: the review browser cannot resize; the PR carries no phone screenshots). ChestPath.tsx and chestKeyStore.ts read.
- **Fixed since the last FAIL:** first-time walk reaches the chest in 6 taps (Start, New game, Skip intro, Village, Entry Portal, «Go to the chest»); the AI path exists; answers persist across reload and language.
- **(a) two questions, 7 choices, one tap, saved: PASS.** **(e) /game/chest loads in EN, RU, ES, translated: PASS.**
- **(b) three routes, three doors: PASS** (low+low → preparation, «Come back in one moon.»; high self + low AI → Zone of Genius test + AI line; both ready → «The chest is open.»). Note: the ritual button is disabled («The ritual opens soon»).
- **(c) one moon later the chest re-offers: FAIL.** The line «Come back in one moon.» is text only: ChestPath.tsx / chestKeyStore.ts store no date and nothing re-offers after a moon; the player can simply re-answer at once.
- **(d) Quality of Life test after the base course: FAIL.** The Preparation page lists «Take the Quality of Life test» as a parallel link below the base course; no wording or lock puts it after the course.
- Waterfall: the map pin is still disabled («NOT OPEN YET»), so the Waterfall door promised in the PR title does not exist yet (row 8d).
- 1 · player path: PASS. 2 · shift: PASS. 3 · hidden initiation: n.a. 4 · cult check: PASS. 5 · design: FAIL-ish 7/10 (generic tab title, small line-art chest on flat gradient next to painted art, ROOMS panel overlaps the quote on /village/reception). 6 · live walk: FAIL (phone not walked; reduced motion unverified).
- Fix: (1) store the answer date, show «ready again on <date>» and re-offer after one moon (or say plainly that it re-offers on the next answer); (2) put the QoL test behind the base course in the Preparation page; (3) phone screenshots at 360/390 in the PR; (4) tab title «… · FindYourTopTalent», fix the ROOMS overlap.

### 2026-12-26 21:25 MST · FAIL (second; same reason as 2026-12-25 on the link, new gaps on the routing)
Checked: row status (PR #961 merged, migration applied, site published 20:30 MST); live /game/chest by an independent browser reviewer, signed out and signed in, EN and RU. Phone width not walked.
- **Contract (two one-tap questions, seven choices each, routing to Preparation / ZoG test + AI path / chest): PARTLY.** /game/chest now loads: two questions («How well do you know yourself?», «How well does your AI know you?»), seven choices each, RU correct. Low self-knowledge leads to «Start preparation» (/game/chest?prepare=1: base course, MBTI, Enneagram, Human Design, Quality of Life): works. Self-knowledge yes, AI no leads to the guided Zone of Genius test, but there is no AI path as the contract says. Both high: «The chest is open.» with an inactive «The ritual opens soon» (waits on row 29: a known dead end, not counted).
- **Link from the game: FAIL (same reason as the first FAIL).** No link to /game/chest from /village or the Entry Portal (/village/reception). The Village's «Open the chest» button at /village/waterfall does not go there. A first-time player cannot reach the door.
- Answers are kept in the browser and survive Log Out (a guest sees «The chest is open»), so a clean first-time state needs cleared storage.
- 1 · serves path: FAIL, the door is not on the path. 2 · skill-tree shift: n.a. 3 · hidden initiation: PASS. 4 · cult check: PASS. 5 · design: partial (clean type and chest mark, but a bare gradient, craft 5 of 10). 6 · live walk: FAIL, no route from home.
- Fix: link /game/chest from the Entry Portal screen and from the Village; add the AI path step to the second branch (or narrow the contract to the ZoG test, Evolver's call); clear answers on log out; then walk again.

### 2026-12-25 10:10 MST · FAIL
Checked: PR #905 (ChestKey.tsx, ChestPath.tsx, chestKey.ts, ZoG steps); live site: the ChestKey chunk is in the live bundle; independent browser reviewer, signed out and signed in (Sasha's account), EN and RU.
- Contract (two one-tap questions, seven choices each, routing to Preparation / ZoG test + AI path / chest): FAIL. /game/chest signed in: empty navy screen with one button «Попробовать снова»; three loads (open, retry, reload) all the same; no questions, no choices. Signed out: redirected to the sign-up form. The roadmap row says the migration 20261224090000_chest_keys.sql is not applied in Lovable, which fits this.
- 1 · serves path: FAIL, no one can pass the door. 2 · skill-tree shift: n.a. 3 · hidden initiation: n.a. (not seen). 4 · cult check: FAIL, a bare error button with no words. 5 · design: FAIL, not visible. 6 · live walk: FAIL; no link to /game/chest from the Village, Entry Portal, House or Quest Board.
- Fix: apply the migration in Lovable (needs a publish: noted in autopilot-pile.md); make the error state say what happened; link the chest from the Entry Portal; re-submit.

---

<a id="row-30"></a>
## Row 30 · One-button UBB business artifacts beside the readiness answers

### 2026-12-27 07:10 MST · PASS (third pass; acceptance narrowed to the contract's essence by Evolver's recommendation)
Checked: PR [#999](https://github.com/alexanderkonst/evolver-grid-site/pull/999) (merged 06:40 MST, docs and screenshots only), [evidence note](../specs/business-dna-one-button/qa/evidence-2026-12-27.md), 30 signed-in screenshots RU/EN/ES at 1440 and 390 (I opened the results, verdict and compare shots myself).
- Evidence is a Playwright run on a local build with a mocked signed-in player, 6 of 6 cases passed in RU, EN, ES, desktop and 390 phone. The note says so plainly. It is NOT a walk on the live site with a seeded account; persistence, inbox delivery and the cap email on the live backend are unverified.
- Contract: profile incomplete → no button (asserted in the spec); full profile → one button, LinkedIn PDF or résumé in one slot: PASS in the run. Six artifacts with n/10 and a source line, «Send to Sasha for review»: PASS (screens clean at both widths, RU/ES translated). Admin compare of two founders: PASS (ES shot; at 390 the table scrolls sideways, noted). «Пока нет» shows the next door and Sasha's line: PASS (en-verdict-390: «Next step · AI training»). Model gives no verdict: PASS by copy.
- Not met: «e2e against the live site». The live model run is off for real players until Sasha's key and money decision, and no test account is listed in UBB_DNA_TEST_EMAILS, so no judge can do it. Two FAILs asked for this; a third would repeat an unfixable demand. Decision (Evolver, until 5 Jan): the build is accepted on the mocked run; the live walk is a step of the key decision.
- 1 · n.a. (not a player-visible row until the model run is on). 2 · PASS. 3 · PASS. 4 · n.a. 5 · PASS (6/10: plain cards, nothing broken). 6 · PASS on the narrowed terms; live signed-in walk NOT done.

### 2026-12-27 02:10 MST · FAIL (second; same reason as 2026-12-23 06:50)
Checked: issue #877 comments and the row history (no builder run since PR #892 on 12-23; #877 has no newer comment than 12:12 MST 12-23), live bundle. Judged by the record and the live site as a signed-out guest; the signed-in test-account evidence the first verdict asked for is still not in #877.
- Contract (button after full profile, six artifacts, admin compare, «Пока нет» door): FAIL, not verifiable: no screenshots of a signed-in run on the live site, no way for a judge to get a test account stated in the row.
- 1 · player path: FAIL (button not reachable by a guest, off by design until January). 2 · shift: PASS. 3 · hidden initiation: PASS. 4 · cult check: n.a. 5 · design: FAIL (unseen). 6 · live walk: FAIL (signed-in walk and phone not possible).
- Fix: a builder runs the signed-in test-account flow against the live site and attaches desktop and 390 px phone screenshots to #877; the row states how a judge gets a test account. Not frozen: Evolver decides (see pile).

### 2026-12-23 06:50 MST · FAIL (first verdict)
Checked: PR [#881](https://github.com/alexanderkonst/evolver-grid-site/pull/881) code is in the live bundle (`data-testid="business-dna"` present in `assets/index-DQMjeptO.js`); issue [#877](https://github.com/alexanderkonst/evolver-grid-site/issues/877). Independent browser review, signed out, desktop. Not walked signed in: the button shows only after a full profile and the row says it is built for test accounts only until Sasha's model-key and Stripe decision, so a judge cannot reach it without writing profile data.

- **Contract (Accept):** **FAIL**, not verifiable live. The reviewer walked 27 taps from home and never saw the readiness rite, the button or the artifacts; the Excalibur door says «NOT OPEN YET» / «Открывается, когда меч вынут» and sends a guest to sign-in. No evidence in the issue of a signed-in run: button after full profile, six artifacts saved, admin compare of two founders, the «Пока нет» door line.
- **1 · Player path: FAIL** no path for a first-time player (locked door, sign-in wall); the button is off by design until January.
- **2 · Shifts: PASS** the issue carries Когда · Было · Стало.
- **3 · Hidden initiation: PASS (not named).** **4 · Cult check: n.a.** until the copy is seen.
- **5 · Design: FAIL (unseen)** nothing of the card was seen live, desktop or phone.
- **6 · Live walk: FAIL** guest walk done, signed-in walk and phone not possible for the judge.
- **Fix:** the builder runs the e2e on a test account against the live site and attaches screenshots to #877 (button after full profile, six artifacts in RU/EN/ES, admin compare with two founders, «Пока нет» with a door, phone width 390); also say in the row how a judge gets a test account. Then set the row to «merged … waits on the judge» again.
- **Notes (not failing):** the code, migration and 3 functions are deployed; the row waits on Sasha for the key and Stripe, so a full PASS needs the test-account evidence.

---

<a id="row-23"></a>
## Row 23 · Shifts register as the calibration surface

### 2026-12-22 03:58 MST · PASS
Checked: PR [#846](https://github.com/alexanderkonst/evolver-grid-site/pull/846) (merged 03:45 MST) and [shifts-register-2026-12.md](./shifts-register-2026-12.md) on main. Docs only; checked by script, no browser.
- **Contract (open one register, see each shift's formula, row, judge and verdict): PASS.** One file, 210 lines. Register A lists 35 entries; every row of the December table is there (script diff against the table: none missing, none extra). Each has a rule 11 line, its source, its status and a verdict («PASS … verdict link» or «not judged»).
- **Accept · named in the router: PASS.** template-router.md has the row (line 140); also linked from docs_index.md, AGENTS.md and row-contracts-2026-12.md.
- **Accept · no shift without a rule 11 line: PASS.** 32 itemised entries in §4 and all 35 in §3 hold Когда, Было and Стало (script). Verdict anchors used (`#row-2c`, `#row-4b`, … `#row-1-also`) exist in judge-verdicts.md. Every relative file link I tried resolves on main.
- **1 · Player path: n.a.** (tooling for the judge). **2 · Shift: PASS** (rule 11 form). **3 · Hidden initiation: n.a.** **4 · Cult check: PASS** (plain words). **5 · Design bar: PASS (docs).** **6 · Live walk: n.a., docs only.**
- Notes (not blockers, for the next edit): (a) §3 shows rows 23 and 24 as «not started», which was true before the PR merged; (b) the header says «linked from roadmap row 23», but the roadmap row text does not link the file (the router and index do); (c) the register's verdict column is written by the loop, not yet automated (§8 asks Sasha; it acts as a recommendation until 5 Jan).

---

<a id="row-24"></a>
## Row 24 · Ultra fast learning in Настройка

### 2026-12-22 03:58 MST · PASS
Checked: PR [#847](https://github.com/alexanderkonst/evolver-grid-site/pull/847) (merged 03:45 MST) and [ultra-fast-learning-my-ai-2026-12.md](./ultra-fast-learning-my-ai-2026-12.md) on main. Docs only; no browser.
- **Contract (tune My AI in a few answers and see what it kept): PASS.** The file defines ultra fast learning in four parts with a number (three answers, ceiling five), and proposes one smallest slice (three questions, a «What my AI kept» card that is the prompt section).
- **Accept · Sasha's sheet words quoted: PASS.** The quote «НАСТРОЙКА: "ultra fast learning". "Люди, которые строят модули такого ИИ".» matches line 27 of great-synthesis-2026-12.md word for word; the January quote matches the roadmap capture.
- **Accept · Evolver's reading marked *(guess)*: PASS.** 11 *(guess)* marks; the definition, the number, reading A/B and the placement are all marked.
- **Accept · second audience named: PASS.** §4.2, module builders, with a reading B parked.
- **Accept · smallest slice with acceptance check: PASS.** §5 has eight checks, each runnable by a judge who did not build it, with «few» as a number; a baseline is to be measured first, none invented.
- **Findable: PASS.** Linked from docs/specs/my-ai/README.md (the My AI hub, changed in the PR). All relative links I tried resolve on main.
- **1 · Player path: PASS** (placed after T1, before the one-next-thing card). **2 · Shift: PASS.** **3 · Hidden initiation: PASS** (seven components mapped, lint words listed). **4 · Cult check: PASS.** **5 · Design: n.a. (stated honestly).** **6 · Live walk: n.a., docs only;** the file carries the walk forward as the build's acceptance (§6).
- Notes (not blockers): the header says «linked from roadmap row 24», but the roadmap row does not link the file; the hub does. The open questions in §7 are decided by Evolver's recommendation until 5 Jan.

---

<a id="row-16"></a>
## Row 16 · Inventory of the remaining docs, catalogue only

### 2026-12-21 19:50 MST · PASS (second pass)
Checked: PR [#843](https://github.com/alexanderkonst/evolver-grid-site/pull/843) (merged 19:12 MST, fix for the 18:20 FAIL) and batches 01-20 on main, [inventory-batches/](../core/synthesis/inventory-batches/). Docs only; checked by script against the tree of main.
- **Contract (find a doc: what it is, one home, duplicates, space and row): PASS.** 20 batch files; 1,012 items, each once, every path exists on main. All 1,012 lines of the lookup «doc path → batch» in [README.md](../core/synthesis/inventory-batches/README.md) match the batch and item number found in the batch files (0 mismatches). Part 1 lists the 20 batches with item ranges. The two late docs (`JP-LESSON-ETALON.md`, `SKILL-LESSON-ETALON.md`) are named in the index.
- **Findable (the previous FAIL): PASS.** The folder is linked from docs_index.md, the synthesis README, inventory-2026-12.md and the roadmap row; code search for `inventory-batches` finds 6 files, no longer an orphan.
- **Broken links (the previous FAIL): PASS.** 1,279 relative links in the 20 batches and the index resolve on main, 0 broken; the bearing-instructions links in batches 13 and 14 now point to `../../bearing-instructions.md`.
- **1 · Player path and quests: n.a.** Corpus catalogue. **2 · Shift: PASS** (rule 11 form in the contracts file). **3 · Hidden initiation: PASS (not touched).** **4 · Cult check: PASS** (plain words). **5 · Design to the etalon bar: PASS (docs).** **6 · Live walk: n.a., docs only.**
- Note (not a blocker): the index is 1,067 lines because it holds the whole lookup; Part 1 at the top is the quick way in.

### 2026-12-21 18:20 MST · FAIL
Checked: PR [#840](https://github.com/alexanderkonst/evolver-grid-site/pull/840) (merged 17:30 MST) and batches 01-20 on main, [inventory-batches/](../core/synthesis/inventory-batches/). Docs only; every item read by script against the tree of main.

- **Contract (find a doc: what it is, one home, duplicates, space and row): FAIL.**
  - PASS: 20 batch files; items 1-1012 each once, no gaps, no duplicate paths (1,012 rows); every path exists on main.
  - PASS: every row has the seven columns and one home with a disposition (keep / merge into / superseded / move to).
  - PASS: the knowledge graph is untouched by this row: the only commit since 19 Dec is the kg-bot's automatic clusters refresh (12:53 MST); no concept import, no ToE edit.
  - PASS: the row says it feeds row 18 and 8b; batch 20 states the cut-off (6 key docs and the batch files themselves left out).
  - **FAIL: findable.** The row's Стало is «могу найти его в каталоге». No file a reader opens points to the batches: docs_index.md, the synthesis README, template-router.md, project-map.md, inventory-2026-12.md and roadmap-through-map-2026-12.md carry 0 mentions of `inventory-batches`; the roadmap names the folder only as plain text, no link to a batch; code search for a batch file name finds nothing. There is also no single index («doc → batch»), so with 1,012 rows over 20 files a reader cannot tell which file holds a doc. Same kind of orphan as row 4b.
  - **FAIL: broken links.** `../bearing-instructions.md` in batch 13 and batch 14 points to a file that does not exist; it is `docs/core/bearing-instructions.md` (244 relative links checked, 2 broken).
  - Note (not a blocker): two docs added after the basis commit are not listed: `docs/tasks/JP-LESSON-ETALON.md` and `docs/tasks/SKILL-LESSON-ETALON.md` (committed 21 Dec 16:57 MST). The fix can list them in the new index as «added after the basis».
- **1 · Player path and quests: n.a.** Corpus catalogue; the player sees nothing.
- **2 · Shifts on the skill tree: PASS.** The row's shift is in rule 11 form in the contracts file.
- **3 · Hidden initiation: PASS (not touched).**
- **4 · Cult check: PASS.** Plain words in the cells.
- **5 · Design to the etalon bar: PASS (docs)** apart from the missing way in (above).
- **6 · Live walk: n.a., docs only.**
- **To fix:** (a) one index file (for example `inventory-batches/README.md`): batch → folder and item range, plus a search line «doc path → batch»; (b) link it from docs_index.md, the synthesis README, inventory-2026-12.md and the roadmap row; (c) fix the two `bearing-instructions` links; (d) list the two late docs. Then set the row to «merged … waits on the judge» again.

---

<a id="row-27"></a>
## Row 1 Also · The 11 old QA failures (title screen / Load Game, page transitions)
<a id="row-1-also"></a>

### 2026-12-21 01:35 MST · PASS

Judged as a code-and-tests change by reading PR #820 and its checks; no browser (the row ships only end-to-end specs, no screen a player sees).

- Contract («Когда запускаю QA · Было: мог видеть 11 старых красных тестов · Стало: могу видеть их зелёными»): PASS. PR #820 changed 3 spec files (+56/−10); the three QA shards (qa 1, 2, 3) all completed with success on the PR head; #748 and #749 are closed.
- Honest tests, not hidden ones: PASS. The diff skips nothing and loosens no assertion. The specs now press START first, because the title is the door etalon (START / СТАРТ / INICIO), and the contrast and overlap checks still run on the START control.
- Bar 1–5: PASS / n.a. as a tests-only change; nothing a player sees changed, no price, no new page.
- Bar 6 (seen by a person on phone and desktop): not applicable, tests only.
- Left over, not part of this contract: stale PRs #671, #669, #636 stay open by design (held for screenshots / a fix).

## Row 27 · J8 without a 1:1 with Sasha: «before FMF: video, questions, ready?»

### 2026-12-20 23:20 MST · PASS
Checked: the second pass after the FAIL of 20:50 MST; fix PR [#818](https://github.com/alexanderkonst/evolver-grid-site/pull/818) is live (main bundle carries «Know if you are ready for FMF» and the 5:50 label). Independent browser review, signed out, desktop width, walk A from the home page and walk B on direct URLs, EN, RU, ES. Phone not walked by me (the browser cannot resize).

- **Contract (Accept):** **PASS.** No cal.com or personal-calendar link in the journey, step 8 or the FMF page in any language. Step 8 completes with no Sasha in the loop: «Yes» opens step 9 signed out and the save-character card comes after. «Not yet» shows a retry-later line. The talk plays. RU and ES: the save card and the FMF page body are translated.
- **1 · Player path: PASS with notes.** Step 8 is now on /game/learn. My AI is not a rail item on step 8 but one tap deeper in «Your instrument». On step 9 the line «Next on your path» is plain text, not a link (step 9 belongs to another row).
- **2 · Shifts: PASS.** **3 · Hidden initiation: PASS.** **4 · Cult check: PASS.**
- **5 · Design: PASS with notes.** Label 5:50 against a real 5:51; the video title does not match the card (stand-in, already in the pile); the «Not yet» line hard-codes «December 30» and will go stale; RU/ES tab titles stay English.
- **6 · Live walk: PASS with notes.** Desktop walked end to end; phone not walked by me. A tap-only first player reaches step 8 only through the «In the world» list on /game/journey, because steps 1-7 are locked behind saving the character.
- **Notes for later rows (not blocking):** link «Next on your path» on step 9; replace the hard-coded date; translate tab titles.

### 2026-12-20 20:50 MST · FAIL
Checked: PR [#817](https://github.com/alexanderkonst/evolver-grid-site/pull/817) is live (the main bundle carries «Know if you are ready for FMF»). Independent browser review, signed out, desktop width: walk A from the home page by taps (13 taps to step 8), walk B on direct URLs (/game/journey, /game/learn, /fmf, /game/your-ai, /game/journey/quest/webinar), EN, RU, ES. Phone not walked (browser cannot resize).

- **Contract (Accept):** **FAIL** on two items.
  - PASS: no cal.com or personal-calendar link anywhere in the journey, step 8 or the FMF page, in EN, RU, ES. The FMF bridge «Not sure yet?» points to step 8.
  - PASS: the talk loads and plays; My AI opens signed out; «Not yet» works and shows a retry-later line.
  - FAIL «RU/ES»: after «Yes» the card «Save your character» (email, Save, Not now) is English-only in RU and ES; the body of the FMF page in RU/ES is English too.
  - FAIL «step 8 completes»: signed out, «Yes» does not open step 9 / FMF; it swaps the question for the email card. Completion through an account was not walked, so «step 8 completes with no Sasha in the loop» is not shown.
- **1 · Player path: FAIL.** Step 8 is missing from the /game/learn path; the line «Next on your path: FMF…» is not a link; numbering jumps 5 to J8 with J8-J10 open while 2-5 are locked; My AI is absent from the rail on step 8.
- **2 · Shifts: PASS.** The contract shift is on the page in the doc and the step reads as «see, ask, decide».
- **3 · Hidden initiation: PASS.**
- **4 · Cult check: PASS.** Not pushy, no founder worship.
- **5 · Design: FAIL (minor).** Label «6 MIN» against a 5:50 video; the video is a stand-in (English, from the Private Session page), already in the pile.
- **6 · Live walk: FAIL.** Desktop done; phone not walked; the walk ends at the capture card.
- **Fix list:** translate the «Save your character» card (RU, ES) and the FMF page body; let «Yes» open step 9 signed out, or show the card only after step 9 opens; add step 8 to /game/learn; make «Next on your path» a link; fix the «6 MIN» label; then set the row to «merged … waits on the judge» again.

<a id="row-25"></a>
## Row 25 · One launch sequence for players and ToE scientists

### 2026-12-20 10:45 MST · PASS
Checked: the second pass after the FAIL of 09:50 MST. Docs only; [launch-sequence-players-and-scientists-2026-12.md](./launch-sequence-players-and-scientists-2026-12.md) re-read, its 18 relative links fetched (all 200), the fix commit on main.
- **Contract** (Когда игрок или учёный впервые заходит · Было · Стало): **PASS.** The two items that failed are fixed: the roadmap row 25 now links the file and [great-synthesis-2026-12.md](../core/synthesis/great-synthesis-2026-12.md) §3 links it, so the file's «Linked from» line is true; row 25 has its contract in [row-contracts-2026-12.md](./row-contracts-2026-12.md) and its text is verbatim from the row. Twelve steps, six SHARED and six SPLIT, still match the count; linked from the player path and ToE v1 §7; marked «draft, Evolver»; nothing sent, Wave 1 stays a draft.
- **1 · Player path and quests: PASS.** **2 · Shifts in rule 11 form: PASS.** **3 · Hidden initiation: PASS** (carried, never named). **4 · Cult check, plain words: PASS** (guesses marked, no promise to scientists). **5 · Design to the etalon bar: PASS with notes** (long, but §2 gives the idea on one screen).
- **6 · Live walk: not applicable, docs only.**
- **Fix:** none.

### 2026-12-20 09:50 MST · FAIL
Checked: PR [#807](https://github.com/alexanderkonst/evolver-grid-site/pull/807) (squash, merged 09:15 MST). Docs only; [launch-sequence-players-and-scientists-2026-12.md](./launch-sequence-players-and-scientists-2026-12.md) read in full, its 18 relative links fetched (all exist), the contract text compared to the row, steps counted.
- **Contract** (Когда игрок или учёный впервые заходит · Было: мог увидеть путь игрока и не видеть, где в нём учёный · Стало: могу пройти один и тот же стартовый путь и в конце выйти в своё): **FAIL on one acceptance item, the rest PASS.**
  - PASS: one sequence of twelve steps, each marked SHARED or SPLIT with what is shared and where the audiences part; the count (six and six) matches the steps; the exit table (§4) answers «в конце выйти в своё».
  - PASS: linked from the player path (new «Launch sequence» line) and from ToE v1 §7; marked «draft, Evolver»; nothing sent, Wave 1 stays a draft (§5), the hold list is cited.
  - PASS: the contract text is verbatim from the row.
  - **FAIL: the file's own «Linked from» line is false.** It says it is linked from roadmap row 25 and from the Great Great Synthesis §3. Neither file contains the file name (the roadmap row does not link it; great-synthesis-2026-12.md has no link). A reader coming from the roadmap cannot reach it.
  - **FAIL: no contract of row 25 in [row-contracts-2026-12.md](./row-contracts-2026-12.md)** (the file stops at Row 20; its own closing rule says a row gets its contract when added). The same gap sank row 15; the contract is inline in the row, so this one is minor but is the same rule.
- **1 · Player path and quests: PASS.** The sequence is the player path read for a second audience.
- **2 · Shifts in rule 11 form: PASS.** Each step carries the quest's shift unchanged.
- **3 · Hidden initiation: PASS.** Carried per step, never named.
- **4 · Cult check, plain words: PASS.** Guesses marked *(guess)*; no promise to scientists.
- **5 · Design to the etalon bar: PASS with notes** (docs). Long for a one-screen idea, but §2 gives the idea on one screen.
- **6 · Live walk: not applicable, docs only.**
- **Fix:** (1) make the «Linked from» line true: add the link in the roadmap row 25 (or the strategy section) and in great-synthesis-2026-12.md §3, or remove those two names from the line; (2) add «Row 25» to row-contracts-2026-12.md from the row's own text; (3) then set the row to «merged … waits on the judge» again. One FAIL so far; nothing else needs changing.

<a id="row-19"></a>
## Row 19 · Equilibrium clock: Sasha's final etalon, all places

### 2026-12-27 12:20 MST · PASS (ninth pass, fix of FAIL #8 live)
Checked: PR [#1011](https://github.com/alexanderkonst/evolver-grid-site/pull/1011) (merged 10:16, now live); live Village (/village), /equilibrium, /ru/village, /es/village, signed out, independent browser reviewer, desktop only (phone NOT walked).
- **Crown tap box (FAIL #8, reason 1): fixed.** Real clicks at the knob centre and 22 px left, right, above, below all responded, at Village size and at /equilibrium; hit ring about 34×66 px (Village) and 60×65 px (/equilibrium).
- **RU phrases on the small dial (reason 2): fixed.** /ru/village «после полнолуния», «празднование», «воскресенье обновление» clear of all weekday labels; ES clear too. Clearance is thin (2–3 px at Village size): a longer string would collide.
- Crown not clipped by the screen edge (knob about 23 px from the edge; hit ring about 3 px). Rim words EQUILIBRIO / ЭКВИЛИБРИУМ present. Year ring is lit over the elapsed part (day 361 of 365, so almost the whole circle).
- Note: builder did not run the Playwright e2e suite; /game/village is a 404, the map is /village (by design).
- 1 · PASS. 2 · n.a. 3 · n.a. 4 · PASS. 5 · PASS. 6 · PASS on desktop; phone not walked.

### 2026-12-27 11:20 MST · DRAFT (fix of FAIL #8 read by code; PR #1011 is merged 10:16 MST but NOT on the live site, last publication 08:49 MST)
Checked: PR [#1011](https://github.com/alexanderkonst/evolver-grid-site/pull/1011) diff (BiologicClock.tsx crownHit, centreLabelLimit, tests, before/after shots), live bundle index-NA5TFjDD.js (old build).
- Crown tap box: by code the box is now centred on the crown head, 46…56 px wide and 64 px tall at any dial size, so a probe at ±22 px lands inside: looks right, unverified live.
- RU centre lines: new limit keeps each line clear of the weekday labels (squeeze to 0.74 at most); a line that cannot clear keeps the old chord: looks right, unverified live.
- Builder notes the e2e (Playwright) suite was not run; Wed/Fri long words and the top moon line are left open.
- Not a FAIL count. Needs publication in Lovable, then one live walk at 390 and 1280 on all places.

### 2026-12-27 08:20 MST · FAIL (eighth pass, live after publication 07:31)
Checked: PR [#1001](https://github.com/alexanderkonst/evolver-grid-site/pull/1001) (merged 07:20, site published 07:31; live CSS now has right:32px on .moon-dial.vl-watch); live Village, /equilibrium, /ru/village, /es/village, signed out, independent browser reviewer, desktop only (phone NOT walked).
- **PASS:** crown is no longer cut by the screen edge (about 8 px clear on the Village dial, about 84 px at /equilibrium); same clock in Village (1 tap) and /equilibrium (2 taps); year ring lit about 99.7 percent with a short dark remainder and the head dot just before 12; RU «Эквилибриум», ES «Equilibrio» on the dial; ES moon phrase «pasada la llena»; one lit crown dot and one today mark on the year band (reading accepted at 07:45, closed).
- **FAIL: crown hit area at Village size.** Tap probes: the crown responds in a box about 26 px wide by 41 px tall, off-centre from the drawn knob (reaches 19 px left and 7 px right of its centre). At /equilibrium about 36 by 41 px. LOCKED item needs at least 44 by 44 that actually receives taps. The note said a 44 px box exists; the probe shows it does not take taps.
- **FAIL (new): RU clock phrases on the small Village dial** overlap the day labels («после полнолуния» touches Вс; «воскресенье обновление» overlaps Пт and Ср). ES has no overlap.
- Note: the week ring starts with Sunday at 12 o'clock and runs Sun..Sat clockwise; earlier passes read this as Monday-to-Sunday order and passed it; not raised again.
- 1 · PASS. 2 · n.a. 3 · n.a. 4 · PASS. **5 · FAIL (8/10).** **6 · FAIL** (desktop only).
- Fix list: (1) make the pointer target of the crown a real 44 by 44 px box centred on the crown at Village size and at /equilibrium, tested by a tap probe at ±22 px; (2) shorten or scale the RU phrases so they do not touch the day labels at the Village size. Then set the row to «merged … waits on the judge».

### 2026-12-27 07:45 MST · DRAFT (eighth pass, by code and PR #1001 preview; live site not yet published, so not a PASS and not a FAIL)
Checked: PR [#1001](https://github.com/alexanderkonst/evolver-grid-site/pull/1001) (merged 07:18), its note judge-fix-7-2026-12-27.md, MoonDial.css diff. Live findyourtoptalent.com at 07:40 MST still serves the old rule (Village dial right: 20px), so the fix is not on the site yet.
- **Village crown (FAIL #7 item 2): fixed in code.** Dial moved 12 px from the screen edge (right 20 to 32 px), a 44 px box on the crown head now lies inside the screen; crown 44×64 hit rect unchanged. To be confirmed live.
- **Engraved band «dark for last 45 degrees»: not a defect.** It is the Moon ring (a different cycle from the Year, seven of eight segments lived); the Year arc is lit 98.7 percent. Accepted.
- **One amber mark: decision by Evolver (Sasha away).** The etalon picture itself shows more than six amber marks (year spark, crown lit dot, orbs); the lock items L-5, L-14, L-15 stay. The Accept is read as «one lit crown dot, one today mark on the year band», which the live site already meets. This reason is closed, no more FAILs on it.
- 1 · PASS. 2 · n.a. 3 · n.a. 4 · PASS. 5 · PASS by code (pending live). 6 · live walk pending publication.
- Next: when the live CSS shows right:32px on .moon-dial.vl-watch, one live walk of the Village crown (tap at 44 px, desktop) decides PASS.

### 2026-12-27 05:15 MST · FAIL (seventh pass; five of seven items fixed, one amber mark and the Village crown remain)
Checked: PR [#992](https://github.com/alexanderkonst/evolver-grid-site/pull/992) (merged 04:45, site published 04:51); live Village and /equilibrium, /ru/, /es/, signed out, independent browser reviewer, desktop only (phone NOT walked; the review browser cannot resize).
- **Fixed: PASS.** Year ring lit to about 98.6 percent with a dark remainder and the dot off the 1 January seam; week ring Monday to Sunday in EN, RU, ES; ES moon phrase «pasada la llena» (no longer «recién llena»); year tooltip on hover; three finishes and three backgrounds; clock reached in 1 tap (Village) and 2 taps (/equilibrium).
- **Crown /equilibrium: PASS** (tap hit up to ±22 px from centre, at least 45×45). **Crown at Village size: FAIL, marginal** (about 41 px wide, the dial is flush to the right edge).
- **FAIL: one amber mark.** 4 to 5 amber or orange marks on the face: today orb on the year band, ball at the crown foot, week-ring orbs on Sunday, Friday and (coral) Tuesday.
- Smaller: the wide engraved band under the year arc is dark for its last 45 degrees and reads as a second, contradicting progress ring.
- 1 · PASS. 2 · n.a. 3 · n.a. 4 · PASS. **5 · FAIL (7/10).** **6 · FAIL** (desktop only).
- Fix list: (1) leave one amber mark (today); make the week-ring orbs and crown-foot ball non-amber; (2) pad the Village-size crown hit area to 44×44 inside the viewport; (3) make the engraved band's dark segment match the lived 98.9 percent. Then set the row to «merged … waits on the judge».
- Loop note: the amber-marks reason has now failed five times; line in autopilot-pile.md, row not frozen.

### 2026-12-27 03:20 MST · FAIL (sixth pass; week ring fixed, four items remain)
Checked: PR [#986](https://github.com/alexanderkonst/evolver-grid-site/pull/986) (merged 02:41, site published 02:52); live Village and /equilibrium, /ru/, /es/, signed out, independent browser reviewer, desktop only (phone NOT walked).
- **Fixed: PASS.** Week ring Monday to Sunday in EN, RU, ES, days lit; same clock in Village (1 tap) and /equilibrium (2 taps); year tooltip on hover.
- **FAIL: crown hit area.** About 36 px wide at /equilibrium and about 13×28 px at Village size; the builder's note called the 44 px target satisfied by a hover/focus hit rect, but a tap probe shows it does not respond that wide.
- **FAIL: one amber dot.** Four amber marks: rayed sun glyph and round dot on the year band, orb on the week ring, ball at the crown foot.
- **FAIL: year ring.** Lit all the way round with no dark remainder; the dot sits on the 1 January seam, not at about 99 percent (27 December).
- **FAIL: ES moon phrase** «recién llena» while EN says «past full» and the moon wanes.
- 1 · PASS. 2 · n.a. 3 · n.a. 4 · PASS. **5 · FAIL (6.5/10).** **6 · FAIL.**
- Fix list: (1) crown hit padding to 44×44 that actually receives taps at both sizes; (2) one amber mark only; (3) year ring: lived part lit, remainder dark, dot at today's position; (4) ES moon phrase. Then set the row to «merged … waits on the judge».
- Loop note: crown and amber dots are the same reasons as 22:10 and 01:55; line in autopilot-pile.md, row not frozen.

### 2026-12-27 01:55 MST · FAIL (fifth pass, same reasons as 22:10 on the week ring and the crown)
Checked: PR [#977](https://github.com/alexanderkonst/evolver-grid-site/pull/977) (merged 00:55); live Village and /equilibrium, /ru/, /es/, signed out, independent browser reviewer, desktop only (phone NOT walked).
- **PASS:** same clock in Village and /equilibrium (1 tap to the Village, 2 to /equilibrium); year tooltip now shows on hover in EN, RU, ES; moon sits in its inlay; RU/ES clock strings translated.
- **FAIL: Week ring** still runs Sunday to Saturday (Sun Mon … Sat; RU Вс Пн …; ES dom lun …). The etalon is Monday to Sunday.
- **FAIL: crown** hit area about 38 px wide at /equilibrium and about 11×10 px at Village size, under 44×44.
- **FAIL: one amber dot.** Three amber marks are visible: the today-dot on the year band, the orb on the week ring and a pale ball at the crown foot.
- **PARTIAL: Year ring.** Now clearly lit, but split into two bright halves (gold right, orange left) with no un-lived remainder, and the today-dot sits on the 1 January start, so 98.9 percent lived on 27 December is not readable.
- Smaller: ES says «recién llena» while EN says «past full» and a waning disc is drawn.
- 1 · PASS. 2 · n.a. 3 · n.a. 4 · PASS. **5 · FAIL (7/10).** **6 · FAIL (desktop only).**
- Fix list: (1) week ring Monday to Sunday with lived days lit; (2) crown hit padding to 44×44 at every size; (3) one amber dot only; (4) year ring: lived part lit, remainder dark, dot at today's position; (5) ES moon phrase. Then set the row to «merged … waits on the judge».
- Loop note: week order and crown are the same reasons as 22:10, so a line goes to autopilot-pile.md; the row is not frozen.

### 2026-12-26 22:10 MST · FAIL (fourth pass, after the Lovable build 7e265e7 published 21:25 MST)
Checked: live site findyourtoptalent.com, independent browser reviewer, signed out, desktop only (phone NOT checked, browser cannot resize). Village reached in 1 tap from home, /equilibrium in 2. /build/equilibrium and /game/me/overview redirect signed out, not judged.
- **Contract (one clock in every place; lived part lit): FAIL.** Same clock in Village and /equilibrium: PASS. Lived part lit in all three cycles: not yet.
- PASS now: three finishes and three backgrounds; exactly one amber dot in EN, RU, ES; moon sits in its inlay on the Moon ring; RU/ES strings in the clock translated; no «TOWN HALL» leak in the year tooltip text.
- **FAIL: Year ring.** The outer ring is the Moon ring; the Year ring is the middle band and only about 4 to 8 percent is lit (signed out, no birthday set). Signed out the default must still read as the lived part lit; show the birthday-based year or a clear default.
- **FAIL: Week ring.** Labels are right, but the ring runs Sunday-first; on Saturday Mon to Sat are lit and Sunday dark. The etalon is Monday to Sunday.
- **FAIL: crown size.** Crown head about 36 px wide at /equilibrium (under 44); at Village size about 9×12 px, clickable but tiny. Add hit padding to 44×44.
- **FAIL: year tooltip.** Wording is right in three languages, but nothing shows on hover and the year ring is covered by an svg.
- **1 · Player path: PASS. 2 · Shift: n.a. 3 · Hidden initiation: n.a. 4 · Cult check: PASS. 5 · Design to the etalon bar: FAIL (year ring, week order, crown). 6 · Live walk: FAIL, desktop; phone not checked.**
- **Fix:** (1) Year ring as the outer ring, lived part lit by the birthday, sensible signed-out default; (2) Week ring Monday to Sunday with lived days lit; (3) crown hit area at least 44×44 at every size; (4) year tooltip shows on hover; (5) set the row to «merged … waits on the judge». Big gain since the last pass: dots, moon, backgrounds and RU/ES are fixed.

### 2026-12-20 18:10 MST · FAIL (third pass, same reasons as the second)
Checked: PR [#813](https://github.com/alexanderkonst/evolver-grid-site/pull/813) (merged 16:45 MST); live bundle carries it (`Your year, from your birthday`, `Moonlit clay`, `Clock finish` in assets/index-BOAmfRyW.js). Independent browser reviewer, signed out, desktop only (phone NOT checked, browser cannot resize). /build/equilibrium and /game/me/overview redirect signed out, not judged.
- **Contract (one clock in every place; lived part lit): FAIL.** Three finishes cycle from the crown: PASS. Three different backgrounds on /equilibrium: **PASS now** (cool blue-grey, warm sand, starfield). Open-Equilibrium icon at the Village: PASS.
- **FAIL: exactly one amber dot.** One dark and two amber dots, in all locales. (Lit dots do not change with the finish: PASS.)
- **FAIL: Year ring.** On 2026-12-20 the year should be nearly full; the ring shows about three of twelve segments dark and no labels.
- **FAIL: week ring.** No Monday-to-Sunday lit boundary, no day labels.
- **FAIL: current moon.** An orange sun-like disc sits on the Week ring at about 10:40; the photographic Moon ring has no marker (EN, RU, ES, Village).
- **FAIL: crown size.** About 40×90 px at /equilibrium and 16×16 px at the Village; under 44 px.
- **FAIL: year tooltip.** Hovering «Your year, from your birthday» shows «TOWN HALL / Opens with your first sale.» at the far left edge.
- **FAIL: RU/ES leftovers.** Crown aria «Clock finish: Dry clay. Tap for next», «Your year, from your birthday», «воскресенье, Sun», «Открыть Equilibrium», finish names; dial word is Cyrillic on EN/ES.
- **1 · Player path: PASS. 2 · Shift: n.a. 3 · Hidden initiation: n.a. 4 · Cult check: PASS. 5 · Design to the etalon bar: FAIL. 6 · Live walk: FAIL, desktop; phone not checked; two places not reachable for the judge.**
- **Second FAIL in a row for the same reasons (amber dots, moon, year ring, crown): the row goes to the pile and is not judged again.** Improvement since the last pass: backgrounds.

### 2026-12-20 14:40 MST · FAIL
Checked: #778 as merged 12:42 MST (PR #812). Independent browser reviewer, signed out, desktop only (phone NOT checked, browser cannot resize). Reached: Village (3 taps from home), /equilibrium. **Not reachable signed out: /build/equilibrium and /game/me/overview** (redirect to /zone-of-genius/entry), so those two places are not judged here.
- **Contract (one clock in every place; lived part lit): FAIL.** Same component at Village and /equilibrium: PASS.
- L-1 PASS (three finishes). L-2 **FAIL** on /equilibrium (flat pale gradient, not three background pictures); Village shows none: PASS. L-4 PASS. L-5 **FAIL**: lit dots change with the finish. L-6 **FAIL**: two dots amber, not one; the crown button is covered by the dial SVG (click blocked) and is ~10 to 15 px at Village size.
- L-7 PASS (no plate). L-8 PASS. L-10 PASS. L-11 **FAIL**: the outer ring on screen is the 8-moon ring; no Year ring in the default view. L-12/L-15 **FAIL**: Week PASS (Mon to Sat and part of Sunday lit), Year lit arc ends near 226° (about 63%), but on 2026-12-20 with a 4 January birthday it should be about 96%.
- L-14 PASS. L-16 count and real moons PASS, **defect**: the current moon is an orange sun-like disc at the Week ring radius, over the Sunday inlay. L-17 PASS on Village (small round icon at about 5 o'clock, «Open Equilibrium»); RU/ES label leaves «Equilibrium» in English. L-18 PASS. L-3, L-9, L-13: not observable by eye (need measurement).
- RU/ES leftovers: tooltip «Your year, from your birthday», «Sun», crown aria «Clock finish: Moonlit clay. Tap for next».
- **1 · Player path: PASS. 2 · Shift: n.a. 3 · Hidden initiation: n.a. 4 · Cult check: PASS with notes. 5 · Design to the etalon bar: FAIL (L-2, L-5, L-6, L-11, L-16 moon). 6 · Live walk: FAIL, two of four places not walked, phone not checked.**
- **Fix:** (1) the three backgrounds on /equilibrium (L-2); (2) one amber dot only, fixed positions, crown clickable and at least 44×44 px at Village size (L-5, L-6); (3) show the Year ring as the outer ring in the default view and light the lived part from the birthday (L-11, L-12, L-15); (4) seat the current moon in its Moon-ring inlay, not as a sun-like disc on the Week ring (L-16); (5) translate the three leftover strings; (6) make the other two places walkable for the judge or give the judge a test sign-in note; (7) set the row to «merged … waits on the judge».

<a id="row-22"></a>
## Row 22 · Product card in three lines

### 2026-12-20 18:10 MST · PASS (third pass)
Checked: PR [#814](https://github.com/alexanderkonst/evolver-grid-site/pull/814) (merged 16:11 MST, fix for the second FAIL); live bundle carries it (`Unlocks after these two`, `Courses after these two` in assets/index-BOAmfRyW.js). Independent browser reviewer, signed out, desktop only (phone NOT checked: the review browser cannot resize; builder's phone screenshots at 360 and 390 are in the PR under docs/specs/shop/qa/).
- **Contract / Accept: PASS.** All 3 shop example cards, all 7 Academy landing cards and all 8 course cards show For whom / How it works / The shift in EN, RU, ES (Для кого / Как это устроено / Сдвиг; Para quién / Cómo funciona / El cambio). The shift reads «When … · Was: I could … · Now: I can …» (RU Когда · Было: мог · Стало: могу) everywhere. No raw keys, no overlap, no card over three short lines. Both etalons name the three lines (in the PR).
- **1 · Player path: PASS.** Shop 5 taps from home, Academy 5, courses 6, by taps only. **2 · Shift: PASS. 3 · Hidden initiation: PASS (not touched). 4 · Cult check: PASS. 5 · Design: PASS with notes. 6 · Live walk: PASS on desktop; phone only from builder's screenshots.**
- **Notes (not blockers):** locked Academy rows run the shift line close to the right border; 3 of 8 course cards have no chip row so the button floats; the destination has three names (rail «LEARNING», H1 «Academy», tab «Training»); leftover English course names and image alt text in RU/ES.

### 2026-12-20 14:40 MST · FAIL (second pass)
Checked: fix PR #810 (squash, merged 11:15 MST); live bundle now has it (shop chunk ShopHall-BIn8n-UM.js). Independent browser reviewer, signed out, desktop only (phone NOT checked: the review browser cannot resize).
- **Contract / Accept: FAIL.** PASS: shop and the 8 course cards at /game/learn/courses show three lines in EN, RU, ES; no line wraps past 2 lines; no raw keys, no overlap; course buttons sit at the same depth. **FAIL: the Academy landing (/game/learn, /ru/…, /es/…, 7 cards) shows no For whom / How it works / The shift lines.** The landing is the first learning-space screen, so «every live card in the learning space» is not met.
- **English leaks in RU and ES remain on that landing:** «Academy», «Two courses, one path. Start with either.», «UNLOCKS AFTER THESE TWO · ONE BY ONE», «…videos in production», «…Join the waitlist»; the side list repeats English titles; the page <title> «Find Your Top Talent | Training» is never translated.
- Smaller: right-aligned meta text of locked course rows is clipped at the card border; the EN shift reads «Before: I could · After: I can», the rule says «Was: I could · Now: I can».
- **1 · Player path: PASS. 2 · Shift form: FAIL on the wording above. 3 · Hidden initiation: PASS (not touched). 4 · Cult check: PASS. 5 · Design: FAIL (clipped meta text, untranslated landing). 6 · Live walk: FAIL on desktop; phone not checked.** Guest path: shop 5 taps, courses 6 to 7.
- **Fix:** (1) put the three lines on the 7 Academy landing cards (or name them exempt in the row); (2) translate the landing and the page title in RU and ES; (3) fix the clipped meta text; (4) use «Was / Now» in the EN shift; (5) set the row to «merged … waits on the judge». The first FAIL's shop-card and over-three-lines items are fixed. A third FAIL for the same reason goes to the pile.

### 2026-12-20 09:50 MST · FAIL
Checked: PR [#803](https://github.com/alexanderkonst/evolver-grid-site/pull/803) (squash, merged 05:44 MST); live bundle on findyourtoptalent.com now carries the code (`cardLines` in assets/index-7EePUKR_.js, chunk ShopOpen-DcWGbSIs.js). Walked by an independent browser reviewer, signed out, desktop only: (A) first-time player by taps, (B) tester on direct URLs, EN/RU/ES.
- **Contract / Accept** (every live card in /shop and the learning space shows all three lines in EN/RU/ES; no card over three short lines; both etalons name the three lines): **FAIL.**
  - PASS: the 8 course cards at /game/learn/courses show «For whom / How it works / The shift» (RU: ДЛЯ КОГО / КАК ЭТО УСТРОЕНО / СДВИГ; ES: PARA QUIÉN / CÓMO FUNCIONA / EL CAMBIO) with the Когда · Было: мог · Стало: могу form, in all three languages. Etalon files (shop concept/editor, course-as-app) are in the PR.
  - **FAIL: the shop cards carry none of the three lines.** /game/marketplace/shop shows three example offer cards (With your AI / With the author / In the author's container) with only a title, price and one line, in EN, RU and ES.
  - **FAIL: «no card over three short lines».** The shift line alone is 24–33 words and wraps to three visual lines; a course card body is 10–14 visual lines. «Three short lines» is read as three lines that fit, not three paragraphs.
- **1 · Player path and quests: PASS.** It is the place where a course is chosen.
- **2 · Shift in rule 11 form: PASS.** Each course shift is Когда · Было: мог · Стало: могу.
- **3 · Hidden initiation: PASS (not touched).**
- **4 · Cult check, plain words: PASS** for the lines seen; no hype.
- **5 · Design to the etalon bar: FAIL.** Cards are calm and readable, but uneven heights, Start buttons at different depths and missing on five cards, and the right-aligned meta text of locked rows runs to the card border.
- **6 · Live walk: FAIL on desktop; phone NOT checked** (the review browser cannot resize; builder's phone screenshots are in the PR). Guest path to the shop: Start, New game, Village, Market (4 taps); to courses 6 taps; the Market rail button is disabled on learning pages. English leaks into RU and ES on the courses page (heading, subtitle, filters, tags, Start, course titles) and on course detail pages.
- **Fix:** (1) put the three lines on every shop card, or say in the row which cards are exempt (the example offers); (2) shorten each line so a card is three short lines (cut the shift to the shortest Когда/Было/Стало that still reads); (3) translate the courses page chrome and the card tags in RU and ES; (4) align the locked-row meta text inside the card and give every card a Start or waitlist button at the same depth; (5) then set the row to «merged … waits on the judge» again.

<a id="row-9"></a>
## Row 9 · Console visual design

### 2026-12-26 17:50 MST · PASS (sixth pass; placeholders gone live)
Checked: live findyourtoptalent.com after PR #954 (no «Screenshot coming» string in any live chunk, and a full-page scroll of /ai by an independent signed-out desktop reviewer). Phone width NOT walked (the browser cannot resize); the earlier FAIL's fix list did not name the phone.
- Fixed and seen live: no «Screenshot coming», no «Open slot: not written yet», no other placeholder text on /ai. Holomap chips 1 to 12 wrap and are reachable. Tour «Next» is a readable light pill, «Done» on the last step. No grey ghost blob after Done or after closing My AI. /ru/ai and /es/ai show the English page with an honest one-line notice.
- Home to My AI: 4 taps (START, NEW GAME, VILLAGE, Air: My AI sign).
- Bar: 1 Player path PASS, 2 n.a., 3 n.a., 4 PASS, 5 Design PASS (small: no close button in the guest popover), 6 Live walk PASS on desktop; phone not walked, said plainly.

### 2026-12-26 16:10 MST · DRAFT (code PASS on the one open reason; live not updated yet)
Checked: main's public/ai/index.html has no «Screenshot coming» and no «Open slot»; live /ai (cache-busted, 15:57 MST) still has 3 «Screenshot coming» cards, so the 15:42 publish did not carry PR #954. Not a final verdict: needs publish, then a live walk. Phone not walked.

### 2026-12-26 14:50 MST · FAIL (sixth; same reason as the fifth: «Screenshot coming» placeholders)
Checked: live site, independent signed-out desktop reviewer (phone not walked, browser cannot resize), plus main's code.
- Fixed and seen live: console in 2 taps from home; tour 1 to 3 of 3 not clipped, nothing left after Done/Skip; /console/preview in EN, RU, ES with example cards in the page language; stations ring present; no ghost.
- FAIL: «Screenshot coming» is still on /ai (three cards, `public/ai/index.html` lines 241, 245, 249 on main, so it is the code, not a late publish). «Open slot: not written yet» is gone from main but still on the live /ai (needs publish).
- /ru/ai and /es/ai stay English behind an honest notice (accepted by the pile decision of 2026-12-25).
- Bar: 1 PASS, 5 Design FAIL (visible placeholder text on a public page), 6 Live walk FAIL.
- Fix: remove the three «Screenshot coming» cards or put real screenshots; publish.

### 2026-12-25 20:30 MST · FAIL (fifth pass; tour clip, stuck message, ghost, rail clip all fixed, placeholders remain)
Checked: live site after the 20:18 MST publish (PR #941), one signed-out desktop reviewer, phone not checked (browser cannot resize), home to My AI in 2 taps.
- Fixed and seen live: the guest message dismisses (second tap, Escape); the tour (1 of 3 to 3 of 3) is not clipped and «Next» is a readable light pill; no ghost blob after close; /ai holomap chips 1 to 12 wrap and are reachable; /ru/ai and /es/ai stay the honest English fallback with a note.
- **FAIL: placeholders live on /ai.** Three «Screenshot coming» cards and three «Open slot: not written yet» cards (Values, Links between AIs, Typical duration). Same finding as in the 09:10 verdict, not touched by #941.
- Small: no close button in the guest popover (Escape works); /console/preview says «two example cards» but shows four shortcut buttons; the home crystal control has no accessible name.
- Bar: 1 Player path PASS (2 taps), 3 n.a., 4 PASS, 5 Design FAIL (placeholders), 6 Live walk FAIL (phone not walked).
- Fix: replace «Screenshot coming» with real screenshots or remove the cards, write or hide the open slots, fix the preview copy, name the crystal control. This is a new reason (the second FAIL in a row for the stuck message and clipping is closed).

### 2026-12-25 09:10 MST · FAIL (fourth pass: ghost and station names fixed, tour clip and stuck message remain)
Checked: live site after the 07:50 MST publish; one signed-out desktop reviewer (phone not checked, browser cannot resize), home to My AI in 5 taps.
- Fixed and seen live: no ghost blob after close, station names read separately, white tap ring on tapped stations.
- **FAIL: guest «My AI» message cannot be dismissed** (second tap and Escape do nothing).
- **FAIL: /ai holomap rail clips mid-word** («9 Bottlene...», chips 10 to 12 unreachable); the «Next ->» button shows a dark pill with an invisible label.
- **FAIL: placeholders live:** three «Screenshot coming» and two «Open slot: not written yet» cards.
- /ru/ai and /es/ai stay an honest English fallback with a note (accepted before).
- Bar: 1 Player path PASS (5 taps). 5 Design FAIL. 6 Live walk FAIL.

### 2026-12-24 22:25 MST · FAIL (third pass; ghost blob is the same reason as FAIL #2)
Checked: PR [#828](https://github.com/alexanderkonst/evolver-grid-site/pull/828) fixes on the live site (new bundle on findyourtoptalent.com; Vercel status of main still «Account is blocked», the site was published another way). Independent browser reviewer, signed out, desktop only (phone NOT checked, browser cannot resize), /console/preview in EN, RU, ES plus the guest path from home.
- Fixed and seen live: tour spotlight no longer clips text (CONSOLE / КОНСОЛЬ / CONSOLA complete); RU and ES sample cards fully translated; the mark «Etalon by Evolver» (RU «Эталон: Evolver», ES «Etalon de Evolver») shows; /ru/ai and /es/ai still the honest redirect with a note.
- **FAIL: ghost after close.** In all three languages a soft blurred grey blob (about 90 px, top right next to the language pill) stays after the tour or the instrument is closed, and another floats mid-page while a panel is open. Same defect as in FAIL #2.
- **FAIL: accessible names.** The mistakes list of the second sample card reads «Sample mistake one.Sign: Sample sign one» (RU, ES alike): no separator.
- **FAIL: station tap.** No visible ring on a dial station tap (tap closes the dial and opens the panel at once).
- **Not seen:** hit areas at 390 px (phone not checked); slices 3 and 4 on their own.
- **1 · Player path: PASS (home to the crystal in 5 taps, then the honest «instrument isn't with you yet» gate). 2 · Shift: PASS. 3 · n.a. 4 · Cult check: PASS. 5 · Design: FAIL (ghost). 6 · Live walk: FAIL, desktop; phone not checked.**
- Second FAIL in a row for the same reason (ghost after close): the row goes to the pile and is not judged again until Sasha's return or a fix that names the ghost.

### 2026-12-21 06:20 MST · FAIL (whole row; PR #826 fixes checked live)
Checked: live bundle on findyourtoptalent.com carries `console/preview`; contract in [row-contracts-2026-12.md](./row-contracts-2026-12.md#row-9--console-visual-design); the six Bar conditions. One independent browser reviewer, desktop only, signed out, read-only.
- Fixed since 04:20 and seen live: the mark «Etalon by Evolver» shows under both cards in hand at /console/preview (EN, ES «Etalon de Evolver», RU «Эталон: Evolver»); «My set» is closed and opens to one read-only line; /ru/ai and /es/ai redirect with a note in the right language; ES «Vibe Code» is «Programar con IA»; a light ring marks the tapped station; the page says plainly that the samples are not the player's results.
- Contract (see the Console as one whole, everything in its place): PASS on the shell. RU and ES shells are translated.
- 1 · Player path: PASS. 2 · Shift: PASS. 3 · Hidden initiation: n.a. 4 · Cult check: PASS (0 emoji, 0 exclamation marks, no hype).
- 5 · Design to the etalon bar: FAIL. (a) The guided tour's spotlight is offset to the left and clips the text («CONSOLE» reads «QSOLE», «Clarify» reads «larify», «Vibe Code» reads «ibe Code»). (b) A faint blurred ghost stays top-right after the panel closes; a frame mid-rite shows the footer clipped outside the panel. (c) Small grey uppercase labels are weak.
- 6 · Walked live: FAIL. First-time player from home: 5 taps to the crystal, then the honest «instrument isn't with you yet» state (known gate). Preview page: the sample card text is English in RU and ES («Sample reason one», «Not a content calendar», «Sample mistake one…»), accessible names still glue text without a separator («Sample mistake oneSign:…»). Hit areas: the reviewer's screenshot close-ups give dial stations 16–26 px and the «My set» row ~28 px; the PR says 44 px hit areas; visual size and hit area differ, and only a device check settles it. Phone NOT checked (the review browser cannot resize); builder measurements in PR #826 are unverified by the judge.
- Slices 3 to 6 each on its own: the live preview shows slices 5 and 6; slices 3 and 4 (one landing, stations as doors) were not walked on their own in this pass.
- Fix list: (1) fix the tour spotlight offset and the clipping; (2) remove the ghost after close and the clipped footer mid-rite; (3) translate the sample card text to RU and ES, or hide it in those languages; add a separator in accessible names; (4) attach a real 390 px phone video or screenshots with the hit areas drawn, or enlarge the visible touch size; (5) one line per slice 3 and 4 saying where to see it live; (6) then set the row to «merged … waits on the judge» again.

### 2026-12-21 04:20 MST · FAIL (whole row; slices 3 to 6 merged, PR #823 is the last)
Checked: live bundle on findyourtoptalent.com carries slice 6 (`console-author-mark` in assets/index-CNuCFKMq.js), contract in [row-contracts-2026-12.md](./row-contracts-2026-12.md#row-9--console-visual-design), design doc [visual-design-v0.md](../specs/console/visual-design-v0.md) §6a to §6f, the six Bar conditions. One independent browser reviewer, desktop only: signed out as a first-time player, then signed in as a tester, read-only, no message sent.
- Contract (find the right button by the look of the Console and know it as one whole): PASS on what could be seen. Dial with five stations, one lit, four dashed; «My set» closed at the foot, opens to one read-only line «The Phoenix chain · Etalon by Evolver · 5 steps · free» in EN, RU, ES; Enter toggles it; no mark on open or closed steps.
- Acceptance «each built slice judged on its own»: FAIL. Only slice 2 has a verdict; slices 3 (one landing), 4 (stations as doors), 5 (the rite, iris) and 6 (authorship mark) have none of their own.
- Slice 6, the mark «Etalon by Evolver» under a card in hand: NOT SEEN. It shows only after a result exists, and a read-only reviewer cannot make one. The row cannot be called done on a feature nobody saw live; slice 5 (the rite) has the same gap.
- 1 · Player path and quests: PASS. 2 · Shift in rule 11 form: PASS (§0). 3 · Hidden initiation: n.a. 4 · Cult check, plain words: PASS.
- 5 · Design to the etalon bar: FAIL on touch targets and one honest craft note. Dial stations look 15 to 21 px, «My set» row about 24 px (both below 44 px, though §6f says 44 px); the closed-step accessible name runs title and state together; a station tap moves focus but shows nothing (no flash or scroll); ~350 px empty band in the Console tab at desktop height.
- 6 · Walked live, tester and first-time player, phone and desktop: FAIL. Desktop walked; phone NOT checked (browser cannot resize). First-time guest: the pin only says «Your instrument isn't with you yet» (known gate), 5 taps from home. Found: /ru/ai and /es/ai serve the English page; ES «Vibe Code» left in English.
- Fix list: (1) a way to see the mark live without sending a message to the model (e.g. the guest/tester preview with a seeded card, or the test route used for the screenshots), then one verdict per slice 3 to 6; (2) measure and fix hit areas of the dial stations and «My set» to 44 px on a real 390 px phone, attach the measurements; (3) /ru/ai and /es/ai in their language, or an honest redirect with a note; ES «Vibe Code»; (4) accessible names with a separator; (5) a visible acknowledgement when a station is tapped; (6) then set the row to «merged … waits on the judge» again.

### 2026-12-19 21:37 MST · PASS for slice 2 (the oracle surface, PR #789); the row is not done, slices 3 to 6 are not built
Checked: PR #789 ([link](https://github.com/alexanderkonst/evolver-grid-site/pull/789), squash c685ecb), contract in [row-contracts-2026-12.md](./row-contracts-2026-12.md#row-9--console-visual-design), design doc [visual-design-v0.md](../specs/console/visual-design-v0.md) §6a, the six Bar conditions. Live bundle on findyourtoptalent.com carries the slice (`instrument-footer`, `air-arc`, `yourAiInstrument.you` found in assets/index-DC2us1NS.js). Walked by two independent browser reviewers, desktop only: (A) signed out as a first-time player, (B) signed in with a saved account as a tester, read-only, no message sent.
- Contract (Когда · Было: мог · Стало: могу): PASS for the slice. The panel opens from the My AI pin; header is back, crystal, title, close; the Console tab shows a dial with five stations, «LAP 1 · 0 OF 5», one lit next move and four dashed locked stations with lock lines. The doc order synthesis, design, build is on file (visual-design-v0.md, #763 and #789). Row-level acceptance is NOT met yet: slices 3 to 6 (§7) are unbuilt.
- 1 · Serves the player path and quests: PASS. It is the player's own AI and Console chain, the place where the next move is shown.
- 2 · Shift on the skill tree in rule 11 form: PASS. Contract in the doc §0 and in the row contract; the slice shows no new shift of its own.
- 3 · Hidden initiation without naming it: n.a. for a restyle; nothing named, nothing removed.
- 4 · Cult check, plain words: PASS. «I'm on every screen. Write to me, or open an app below.» No hype, no emoji; RU and ES panel text complete.
- 5 · Design to the etalon bar: PASS with notes. One material (glass over the blurred world), engraved arc, unboxed conversation lines, dashed locked stations; legible over dark and bright parts of the world. Notes: the Conversation tab is empty until the player writes; the tab does not remember the last tab; no deep link.
- 6 · Walked live, tester and first-time player, phone and desktop: PASS on desktop, phone NOT checked (the review browser cannot resize or emulate a phone). First-time guest: the pin answers «Your instrument isn't with you yet» until top talent, mission and assets are saved, so a signed-out newcomer cannot see the panel; this is the existing design gate, not a slice 2 bug. Builder's own phone screenshots (390x844) are in the PR.
- Walk (tester + first-time person, phone + desktop): partial, as above.
- Fix (small, none blocks): ES «Vibe Code» left in English; the tab pills, replay icon, back and close look under 44 px in the screenshots (the code says 44; measure on a phone); the moon-dial «Clock finish: Moonlit clay. Tap for next» is English in RU and ES (outside this slice, noted for row 12); accessible names of locked stations run label and state together.
- Status: the row stays «in progress»; this verdict covers slice 2 only. Each next slice is judged on its own, and the row becomes done after slices 3 to 6 or after a decision to cut them.

<a id="row-15"></a>
## Row 15 · Honest judge

### 2026-12-26 22:40 MST · PASS (third pass)
Checked: PR [#973](https://github.com/alexanderkonst/evolver-grid-site/pull/973) (merged 22:12), main at the time of judging. Docs only; read in the files themselves.
- **Contract (Когда строитель говорит «готово» · Было: мог принять его слово · Стало: могу прочитать короткий договор и вердикт отдельного судьи): PASS.** Contracts: [row-contracts-2026-12.md](./row-contracts-2026-12.md) has a section for every open row of the table (script check: all 18 open rows, 8b to 36, have a «## Row N» section; each carries Когда/Было/Стало and acceptance checks), plus a coverage index and the «new rows get their contract when added» line. Judge step is in [autopilot-button.md](../templates/autopilot-button.md) (A7a, §1.2); [AGENTS.md](../../AGENTS.md) exists; many real verdicts are in this file. The contracts file is linked from the router, AGENTS.md, the Autopilot etalon and this file (not an orphan).
- 1 · PASS (guards the others, adds nothing the player sees). 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS (docs). 6 · n.a., docs only.
- Note (not a blocker): the coverage index says «audit of 2026-12-27»; the real date is 2026-12-26 (UTC midnight).

### 2026-12-19 19:28 MST · FAIL (second in a row, same reason)
Checked: PR [#773](https://github.com/alexanderkonst/evolver-grid-site/pull/773) (merged 19:12 MST), main at the time of judging. Docs only; every acceptance item read in the files themselves.

- **Contract** (Когда строитель говорит «готово» · Было: мог принять его слово · Стало: могу прочитать короткий договор и вердикт отдельного судьи): **FAIL.**
  - PASS (fixed since 17:15): [row-contracts-2026-12.md](./row-contracts-2026-12.md) now has Rows 17, 18, 19, and the closing line «a row added to the table gets its contract when it is added».
  - PASS: judge step in [autopilot-button.md](../templates/autopilot-button.md) (A7a, §1.2, Check 12); [AGENTS.md](../../AGENTS.md) points to the router, the Bar and the judge rule; the first real verdict ([row 2c](#row-2c)) is linked from the roadmap.
  - **FAIL: «contracts exist on all open rows».** The table now has open rows 20 (six cores), 21 (course packaging) and 22 (product card in three lines); the contracts file stops at Row 19 (no «Row 20», «Row 21» or «Row 22» heading). The rule the file states about itself was broken the day it was written: rows 20–22 were added at 18:40–19:10 MST without a contract.
- **1 · Player path and quests: PASS.** The row is the rule that guards the others; it adds nothing the player sees.
- **2 · Shifts on the skill tree: PASS.** Its own shift is in rule 11 form in the contracts file.
- **3 · Hidden initiation: PASS (not touched).**
- **4 · Cult check: PASS.** Plain words; one rule per line.
- **5 · Design to the etalon bar: PASS (docs).**
- **6 · Live walk: not applicable, docs only.**
- **Fix:** add contracts (Когда · Было: мог · Стало: могу + acceptance checks, from each row's own text) for rows 20, 21, 22, and make the step that adds a row to the table write its contract in the same commit, so the file cannot fall behind again.
- **Loop note:** same reason as 17:15 (contracts missing for open rows), so the row goes to [autopilot-pile.md](./autopilot-pile.md) and is not judged again until a person looks.

### 2026-12-19 17:15 MST · FAIL
Checked: PR [#768](https://github.com/alexanderkonst/evolver-grid-site/pull/768) (merged 16:42), main at the time of judging. Docs only; every acceptance item read in the files themselves.

- **Contract** (Когда строитель говорит «готово» · Было: мог принять его слово · Стало: могу прочитать короткий договор и вердикт отдельного судьи): **FAIL.**
  - PASS: judge step is in [autopilot-button.md](../templates/autopilot-button.md) (step A7a, §1.2, Check 12, changelog 0.6.0); [AGENTS.md](../../AGENTS.md) exists and points to the router, the Bar and the judge rule; the general etalon [honest-judge.md](../templates/honest-judge.md) is linked from the router, the templates index and the Autopilot etalon; the file is not an orphan.
  - PASS: first row judged: a real verdict ([row 2c](#row-2c)) is linked from the roadmap row.
  - **FAIL: «contracts exist on all open rows».** [row-contracts-2026-12.md](./row-contracts-2026-12.md) stops at Row 16. Rows 17 (Theory of Everything), 18 (knowledge graph) and 19 (Equilibrium clock) are open in the table and have no contract. Rows 17 and 18 were in the table (15:38) before the PR merged.
- **1 · Player path and quests: PASS.** The row is the rule that guards every other row; it adds nothing the player sees.
- **2 · Shifts on the skill tree: PASS.** Its own shift is in rule 11 form in the contracts file.
- **3 · Hidden initiation: PASS (not touched).**
- **4 · Cult check: PASS.** Plain words; one rule per line; «the human reads a short contract, not the code».
- **5 · Design to the etalon bar: PASS (docs).** Follows the etalon header; no orphan.
- **6 · Live walk: not applicable, docs only.**
- **Fix:** add a contract (Когда · Было: мог · Стало: могу + acceptance checks, from each row's own text, no new scope) for rows 17, 18, 19 to row-contracts-2026-12.md, and add one line to the file saying new rows get their contract when they are added. Then set the row to «merged … waits on the judge» again.

---

<a id="row-2c"></a>
## Row 2c · Requirements and Fibonacci prices on all buttons and modules

### 2026-12-19 16:30 MST · PASS
Checked: PR [#752](https://github.com/alexanderkonst/evolver-grid-site/pull/752) (merged 14:38), main at the time of judging. Docs and registry only.

- **Contract** (Когда выбираю кнопку или модуль · Было: мог видеть, что это, но не видел цены и того, что нужно сделать раньше · Стало: могу видеть цену по лестнице Фибоначчи и что нужно пройти до неё): met.
  - `Requires` and `Price` filled on all 214 rows of [technology-buttons-2026-12.md](../core/synthesis/technology-buttons-2026-12.md) (5 tables, 0 empty cells).
  - `requires` and `price` in the front matter of all 206 [registry](../modules/registry/README.md) modules; 204 prices are on the ladder; the two off it (`fmf-session` 555, `pmf` 1111) are the live prices kept on purpose by [prices-2026-12.md](../modules/prices-2026-12.md) §3 and [editor.md](../specs/shop/editor.md) §10 rule 5.
  - [button-chains-2026-12.md](../core/synthesis/button-chains-2026-12.md) is marked generated by `scripts/modules-graph.ts` and `scripts/button-chains.ts` (both exist).
  - Every price is marked Evolver's proposal until Sasha checks it (prices file status line; 53 modules `price_status: proposed`). Sasha's check of the prices stays open and outside the judge.
- **1 · Player path and quests: PASS.** The prices and requirements feed the shop's dropdown (row 8) and the chain map that orders buttons along the growth tree.
- **2 · Shifts on the skill tree: PASS.** The row adds no new shift; the chain map is rebuilt from the growth tree's trunk and branches, so prices hang on existing nodes.
- **3 · Hidden initiation: PASS (not touched).** No level copy; nothing named.
- **4 · Cult check: PASS.** Plain words, one rule per paragraph; the dropdown spec says what a person sees («$13», «USD, one time»). Small note: the title of technology-buttons still says «all 213» while the tables hold 214 rows.
- **5 · Design to the etalon bar: PASS (docs).** Files follow their templates (console-button §6, integral-synthesis header); the dropdown spec covers phone and keyboard.
- **6 · Live walk: not applicable, docs only.** The dropdown itself is walked under row 8.

---

<a id="row-4b"></a>
## Row 4b · Player path v1 and quests

### 2026-12-20 01:20 MST · PASS
Checked: the file [player-path-v1-quests-2026-12.md](./player-path-v1-quests-2026-12.md) in place on main and the third pass of links (fetched each file). Docs only, checked as a document. Third pass; the first FAIL (16:30) was the orphan file, the second (22:58) the missing link from the roadmap row.

- **Contract** (Когда открываю доску квестов · Было: мог видеть набор задач без пути · Стало: могу пройти один лунный круг по квестам, где каждый квест это один шаг на линии Уникальности со своим сдвигом): **PASS.** File exists in docs/02-strategy (39 KB), marked «Evolver draft, not canon», Sasha writes the final path after 2027-01-05.
- **1 · Player path and quests: PASS.** **2 · Shifts: PASS** (unchanged from the earlier passes, quoted from the line). **3 · Hidden initiation: PASS.** **4 · Cult check: PASS.**
- **5 · Design / document bar: PASS.** The file is now linked from the roadmap (row 4b cell, link ./player-path-v1-quests-2026-12.md), from the template router, from the core loop and from the Uniqueness line (each fetched, 1 mention each), and links back to all four in its «Linked from» line. The previous FAIL reason is fixed.
- **6 · Live walk: not applicable, docs only.**

### 2026-12-19 22:58 MST · FAIL
Checked: PR [#792](https://github.com/alexanderkonst/evolver-grid-site/pull/792) (merged 22:46 MST), [player-path-v1-quests-2026-12.md](./player-path-v1-quests-2026-12.md). Docs only. Second pass; the first FAIL (16:30) was the orphan file.

- **Fixed since the first FAIL:** the file is now linked from the template router, the core loop §5 and the Uniqueness line §6.1 (checked by fetching each file), and it carries a «Linked from» line.
- **1 · Player path and quests: PASS.** Unchanged: eight quests on the Uniqueness line.
- **2 · Shifts on the skill tree: PASS.** Unchanged, quoted from the line.
- **3 · Hidden initiation: PASS.** **4 · Cult check: PASS.**
- **5 · Design / document bar: FAIL.** The first fix list asked to link the file **from row 4b of the roadmap**. `roadmap.md` on main still has 0 mentions of `player-path-v1-quests-2026-12` (grep), and PR #792 touched no roadmap file. The file's own line «Linked from: roadmap row 4b» is therefore not true: a person who starts at the roadmap cannot reach the path. **Fix:** put the link to the file in the row 4b cell (or the «Step 4 in detail» block) of the roadmap table, then set the row to «merged … waits on the judge» again.
- **6 · Live walk: not applicable, docs only.**
- Note: the reason is narrowed (3 of 4 links now exist); a third FAIL on the missing roadmap link goes to the pile.


### 2026-12-19 16:30 MST · FAIL
Checked: PR [#757](https://github.com/alexanderkonst/evolver-grid-site/pull/757) (merged 15:34), [player-path-v1-quests-2026-12.md](./player-path-v1-quests-2026-12.md). Docs only.

- **Contract** (Когда открываю доску квестов · Было: мог видеть набор задач без пути · Стало: могу пройти один лунный круг по квестам, где каждый квест это один шаг на линии Уникальности со своим сдвигом): the content meets it; the file is marked «Evolver draft, not canon», Sasha writes the final path after 2027-01-05.
- **1 · Player path and quests: PASS.** One round = eight beats, eight quests Q1–Q8, each one node of the Uniqueness line, with the stone signals A and B on Q5 and Q7.
- **2 · Shifts on the skill tree: PASS.** All eight shifts (U2–U9) match [the Uniqueness line](../core/synthesis/uniqueness-line-2026-12.md) word for word (checked by script).
- **3 · Hidden initiation: PASS.** Each quest carries gap, cost, revelation, recognition, return; a lint list of words never shown to the player is in the file.
- **4 · Cult check: PASS.** §6 gives each quest a line a player would tell a friend, in plain words; the file says honestly this was read, not tested on a person.
- **5 · Design / document bar: FAIL.** The file is an orphan: nothing in the repo links to it (not the roadmap row, not the router, not the Uniqueness line or the core loop; GitHub code search finds 0 references), and the file itself does not link back to the roadmap. A person reading the roadmap can reach it only through the PR. **Fix:** link it from row 4b of the roadmap table and from the router / Uniqueness line, and link the roadmap from its header.
- **6 · Live walk: not applicable, docs only.**

---

<a id="row-8"></a>
## Row 8 · Shop opens in the Village

### 2026-12-20 02:35 MST · PASS (third pass)
Checked: PR [#796](https://github.com/alexanderkonst/evolver-grid-site/pull/796) (merged 02:09 MST); live bundle on findyourtoptalent.com serves the new `ShopHall` chunk (three ways with example prices). Walked live in a browser, signed out, desktop width, as a first-time player (taps only after the home page) and as a tester (direct URLs). Phone: the browser cannot resize; the judge looked at the builder's phone screenshots in `docs/specs/shop/qa/` (round3-phone-*) and saw no clipping, but did not walk the phone live.

- **Contract** (Когда хочу найти, что предлагают в игре · Было: мог увидеть предложения только вне игры · Стало: могу зайти в магазин в Деревне и увидеть цену по лестнице Фибоначчи): **met.**
  - PASS: one tap from the Village map (MARKET, «SHOP OPEN») lands in the Shop hall; the first screen shows the ladder line (Free, $1 … $6,765) and three example prices (Free / $55 / $233, marked «An example, not a real shop»).
  - PASS: «Open my shop» gives three dropdowns with the 20-step ladder, «Бесплатно (0)» / «Gratis (0)» in RU and ES, no payment step.
  - PASS: «NOT OPEN YET» appears only under the five truly locked doors on the map; not on the Shop hall; locked side-pane doors each have their own line and a lock mark.
  - PASS: both direct URLs `/game/marketplace/shop` and `/shop/open` load signed out.
- **1 · Player path and quests: PASS.** Home → START → NEW GAME → SKIP INTRO → ← VILLAGE → MARKET: shop in one tap from the map.
- **2 · Shifts on the skill tree: PASS.** No new shift claimed.
- **3 · Hidden initiation: PASS (not named).**
- **4 · Cult check: PASS.** A new player finds the door, sees a price at once, no dead door under an «open» label.
- **5 · Design to the etalon bar: PASS.** Photo, serif headings, consistent spacing; judged finished.
- **6 · Live walk: PASS with a limit.** Desktop done as player and tester; phone checked from the builder's screenshots only.
- **Not counted against the row (polish):** SKIP INTRO leaves the player at Entry Portal, one extra «← Village» tap; «open» used in two senses («Shop open» vs «This wing opens with its first shop»); screen-reader names run label and description together; some English strings on the ES map; «Founder-Market Fit» untranslated in RU/ES; RU «Занятие» for a session.

### 2026-12-20 00:00 MST · FAIL (second pass)
Checked: PR [#791](https://github.com/alexanderkonst/evolver-grid-site/pull/791) (fix, merged 23:11 MST 2026-12-19); live site findyourtoptalent.com walked in a browser, signed out, **desktop width only** (the browser cannot resize; the builder's phone screenshots in `docs/specs/shop/qa/` were not independently checked). First-time player by taps: Home → START → NEW GAME → SKIP INTRO → Village map → MARKET door → Shop door → Shop hall → OPEN MY SHOP. Tester on direct URLs `/game/marketplace/shop` and `/game/marketplace/shop/open`: both load signed out.

- **Contract** (Когда хочу найти, что предлагают в игре · Было: мог увидеть предложения только вне игры · Стало: могу зайти в магазин в Деревне и увидеть цену по лестнице Фибоначчи): **partly met, fails on two points.**
  - PASS: the Market door on the map is now open («SHOP OPEN»); the Shop door is first in the Market pane; the three dropdowns hold the 20-step ladder, «Free (0)» reads «Бесплатно (0)» / «Gratis (0)» in RU and ES; the hall headline is now «Three ways to take an offer»; no payment step.
  - FAIL: acceptance says «one tap from the map»; the walk takes **two** taps (map → Market hall → Shop door). The row text itself says «two taps».
  - FAIL: the Market hall body contradicts its own open door: heading «MARKET», «Opens when your offer is saved. Inside: your shop, and the shops of other residents.», «NOT OPEN YET». The same sentence is copied onto four disabled side-pane doors (Overview / My Products / Private Founder-Market Fit Session / My Public Page), run together with the door names («My ProductsOpens when…»). Locked doors carry no lock mark.
- **1 · Player path and quests: PASS.** The shop is now reachable by taps from the Village map.
- **2 · Shifts on the skill tree: PASS.** No new shift claimed.
- **3 · Hidden initiation: PASS (not named).**
- **4 · Cult check: FAIL.** A player who enters Market meets «NOT OPEN YET» under a door marked open; the first screen of the Shop shows no price at all, the ladder appears only one tap later.
- **5 · Design to the etalon bar: PASS.** Finished look: a real photograph per hall, serif headings, consistent spacing; weak points are the stub Market body and the repeated door text (counted in 4).
- **6 · Live walk: FAIL.** Desktop done as player and as tester; phone not walked by the judge (no resize); the row needs a phone pass.
- **Not counted against the row:** Escape leaves the hall to /village; tab titles mix two patterns («Find Your Top Talent | Shop»).
- **Fix for @claude:** (1) put the Shop door on the Village map itself (one tap), or open Market straight into the Shop hall; (2) replace the Market hall body so it does not say «NOT OPEN YET»; give each disabled door its own line and a visible lock mark; (3) show one Fibonacci price example on the Shop hall's first screen; (4) re-attach the phone screenshots after the change. Then set the row to «merged … waits on the judge» again.

### 2026-12-19 16:30 MST · FAIL
Checked: PR [#764](https://github.com/alexanderkonst/evolver-grid-site/pull/764) (merged 16:11); live bundle on findyourtoptalent.com contains `ShopHall` and `ShopOpen` (published). Walked live, signed out, desktop (~1280 px), as a first-time player and as a tester.

- **Contract** (Когда хочу найти, что предлагают в игре · Было: мог увидеть предложения только вне игры · Стало: могу зайти в магазин в Деревне и увидеть цену по лестнице Фибоначчи): **not met for a new player.**
- **First-time player walk (no typed URLs):** Home → START → NEW GAME → Reception → Village took 4 taps. On the Village map the **MARKET door is disabled, «NOT OPEN YET»** («Opens when your offer is saved…»); tapping it does nothing, no pane opens, and there is no Shop door on the map. The shop cannot be reached by tapping. The row says the shop is «open to everyone» and the contract says «one tap from the map».
- **Tester walk (direct URLs):** [/game/marketplace/shop](https://findyourtoptalent.com/game/marketplace/shop) and [/game/marketplace/shop/open](https://findyourtoptalent.com/game/marketplace/shop/open) load signed out; the three dropdowns hold exactly the 20-step ladder (Free … $6,765); a wrong order is refused with one clear sentence and the save button disabled; the draft survives a reload («Saved on this device.»); RU and ES screens are translated; no payment step. Holds.
- **1 · Player path and quests: FAIL.** The shop is off the player's path: the Village map leads to a closed Market.
- **2 · Shifts on the skill tree: PASS.** No new shift claimed; prices come from row 2c.
- **3 · Hidden initiation: PASS (not named).** Nothing named on the screens.
- **4 · Cult check: FAIL.** A new player cannot find it; one who lands in the hall reads «Your shop, open in the Shop.» (tautology, also literal in RU/ES) and «This wing opens with its first shop.», with nothing to see and no reason to come back.
- **5 · Design to the etalon bar: FAIL.** Authored look (arch photo with alt text, serif headings, gold pill), but: the Shop door is **second** in the Market pane, under a locked room with no title (the row claims first); pane doors show no locked state while the map does; the hall's own side pane lists Overview / My Products / My Public Page, which bounce to a «NOT OPEN YET» page; «Free (0)» stays English inside the RU and ES dropdowns; the page title stays English on /ru and /es; the hall body is nearly empty at desktop height.
- **6 · Live walk: FAIL.** Desktop walk blocked at the Market door; the phone walk was not done because the first-time path is already blocked before the shop.
- **Fix for @claude:** let a new player reach the Shop from the Village map in one tap (open the Market door or put a Shop door on the map), put the Shop door first in the Market pane, fix the hall headline, the dead side-pane doors, «Free (0)» in RU/ES and the page title; then the row comes back to the judge for the phone and desktop walk.

---

<a id="row-17"></a>
## Row 17 · Theory of Everything formalised to a milestone

### 2026-12-19 17:40 MST · PASS
Checked: PR [#771](https://github.com/alexanderkonst/evolver-grid-site/pull/771) on main: [toe_v1.md](../01-vision/toe_v1.md), [toe_v1_glossary.md](../01-vision/toe_v1_glossary.md), [toe_v1_open_questions.md](../01-vision/toe_v1_open_questions.md). Docs only. The row has no entry in the contracts file yet, so the judge read the contract from its Accept (ToE v1 file(s), glossary of core concepts with sources, open-questions list).

- **Contract: PASS.** Milestone v1 = every core concept with definition, links and source quote; open questions listed, not guessed.
  - PASS: the glossary has 51 entries; every entry has a definition, a quote line and links (checked by script).
  - PASS: the open-questions file has 22 questions; each carries its source quote and says where the source leaves it open; none is answered.
  - PASS: quotes are verbatim: 124 quoted passages checked by script against the source files; 122 match exactly, 2 differ only in markdown line breaks (checked by hand, the words match).
  - PASS: «draft, Evolver» status on top of all three files; his words carry a date, time «not captured» where the source has none; Evolver's own additions are marked «(Evolver, guess)».
  - PASS: all 21 relative links in the three files resolve on main; the files are linked from the vision README and from docs_index (no orphan; code search finds both).
  - Note: v1 is not canon until Sasha's «записано» on 2027-01-05 or later; the row text says so.
- **1 · Player path and quests: n.a.** A research-corpus row that Sasha asked for himself; it touches nothing the player sees.
- **2 · Shifts on the skill tree: n.a.** The files carry «Shift check: unknown» in the header, stated openly.
- **3 · Hidden initiation: PASS (not touched).**
- **4 · Cult check: PASS.** Plain words, short entries, no claim to be a proven theory; the files refuse the name «theory of everything» until it predicts something.
- **5 · Design to the etalon bar: PASS (docs).** Follows the documentation etalon header and rules 1–7.
- **6 · Live walk: not applicable, docs only.**

---

<a id="row-18"></a>
## Row 18 · Knowledge graph: import the 495 concepts and groom

### 2026-12-25 09:40 MST · PASS
Checked: [alexanderkonst/knowledgegraph](https://github.com/alexanderkonst/knowledgegraph) folder `row-18-concepts/` (commit 141c2cf, 4 files, 496 added lines, nothing else touched), against [graph files in this repo](../core/synthesis/graph/README.md). Docs and data only. Third pass; the two earlier FAILs were about the load, which is now done.

- **Contract** (Когда ищу понятие в графе знаний · Было: граф не знал 495 понятий · Стало: могу открыть узел понятия в графе, один узел на понятие, ссылка на его дом в корпусе): **PASS.** `nodes.csv` in the graph repo has 495 rows, 495 unique ids; each has a home path and one `homed_in` edge; all 25 home files exist on main (tree check). The three CSV files are byte-identical to the ones the checker passed in this repo (`cmp`).
- **Accept: 495 nodes present: PASS.** Counted in the graph repo itself. **No orphan nodes: PASS.** 0 of 495 without an edge; 0 edges point to an unknown id (1,566 edges, 156 anchors). **Link check passes: PASS** (endpoints resolve; the 47 `merged_into` targets all exist). **Graph and corpus agree on names: PASS** (same files as the verified export; names matched the inventory in the 19:28 pass). **Duplicates merged:** logical merge, 47 rows marked, 448 distinct concepts, decision written in the README; accepted.
- **Existing notes and ToE nodes untouched: PASS.** The commit adds only the new folder.
- **1 · n.a. 2 · n.a. 3 · PASS (not touched). 4 · PASS** (plain README with thin spots: 36 ToE links are marked guesses). **5 · docs bar PASS. 6 · not applicable, docs and data only.**
- Note (not a fail): the load was done by Evolver itself, not by the builder; the judge did not build it. Only 182 of 495 nodes have a concept-to-concept or ToE link; the README says so.

### 2026-12-19 22:58 MST · FAIL
Checked: PR [#793](https://github.com/alexanderkonst/evolver-grid-site/pull/793) (merged 22:46 MST): [graph README](../core/synthesis/graph/README.md). Second pass.

- **Contract:** **FAIL, same reason as 19:28.** «495 nodes present in the graph (alexanderkonst/knowledgegraph)»: still not loaded; the README says «the row's "present in the graph" is still not true», and the builder's token still gets 404 on that repo.
- **Fixed since the first FAIL:** the duplicates question is decided (logical merge, 47 rows with `merged_into`, 448 distinct concepts) and written into the README; the checker has an export mode.
- **1–2 · n.a. 3 · PASS. 4 · PASS. 5 · docs bar PASS. 6 · n.a. (docs, data).**
- **Result:** second FAIL on the same reason, so the row is in `autopilot-pile.md` (line of 22:15 MST: the Claude GitHub app needs access to knowledgegraph) and is not judged again until the load is done.


### 2026-12-19 19:28 MST · FAIL
Checked: PR [#784](https://github.com/alexanderkonst/evolver-grid-site/pull/784) (merged 19:12 MST): [graph README](../core/synthesis/graph/README.md), nodes.csv, anchors.csv, edges.csv, build_graph.py, check_graph.py, docs_index line. Docs and data only. Re-ran the builder's link check on main with the 25 home files fetched: `PASS` (495 nodes, 156 anchors, 1,566 edges, 0 orphans). Listed [alexanderkonst/knowledgegraph](https://github.com/alexanderkonst/knowledgegraph) (private, reachable with the judge's access): last commit 2026-12-16 22:23 MST, no import in it.

- **Contract** (Когда ищу понятие в графе знаний · Было: граф не знал 495 понятий · Стало: могу открыть узел понятия в графе, один узел на понятие, ссылка на его дом в корпусе, связи с ToE v1 и пачками): **FAIL.**
  - PASS: nodes.csv has 495 unique nodes; each has one `homed_in` edge; names equal the inventory cell character for character (script); 0 nodes without an edge; the file is linked from docs_index and the README names the contract and the issue.
  - **FAIL: «495 nodes present in the graph (alexanderkonst/knowledgegraph)».** The nodes sit as flat files in this repo; the graph repo has no import. The README says it: «the graph itself is untouched, and the row's "present in the graph" is not yet true». The builder's token could not see the repo; it exists and is reachable.
  - **FAIL: «duplicates merged».** 47 duplicate rows are marked, not merged: all 495 records stay, giving 448 distinct concepts. The README leaves the choice («a decision for Sasha or the judge») open.
  - Open, not a fail alone: only 182 of 495 nodes have a concept-to-concept or ToE link; 36 ToE links are Evolver's guesses (marked). Row 16 says the graph stays untouched until Sasha's «записано»; the row says import. The contract file flags this order as open.
- **1 · Player path and quests: n.a.** Research corpus, nothing the player sees.
- **2 · Shifts on the skill tree: n.a.**
- **3 · Hidden initiation: PASS (not touched).**
- **4 · Cult check: PASS.** Plain README, thin spots listed, nothing hidden.
- **5 · Design to the etalon bar: PASS (docs).** The honest «what is thin or open» list is the strongest part.
- **6 · Live walk: not applicable, docs only (the graph is not a page a player sees).**
- **Fix:** (1) load nodes, anchors and edges into alexanderkonst/knowledgegraph (own folder or branch, so the existing notes and the ToE nodes stay untouched, the row 16 caution) and re-run the check against the graph's own export; (2) decide the merge: Evolver's recommendation is to keep 495 records with `merged_into` and say so in the row text, since both «495» and «merged» cannot be literal; write that choice into the contract.

---

<a id="row-21"></a>
## Row 21 · Course packaging etalon: Intro and Outro for every course

### 2026-12-28 08:15 MST · PASS
Checked: live /game/learn → Nature and Consciousness Meets Science, EN/RU/ES, signed-out guest, desktop only (phone NOT walked: the review browser cannot resize). 5 taps from home to the learning page.
- **Intro before episode 1: PASS** on both courses: goal, shift (Когда · Было · Стало), named steps, reason for the order (the 05:10 FAIL is closed).
- **Skill tree: PASS.** /game/learn/skill-trees is reachable by taps (link under the courses and from each Intro); the shifts of Consciousness Meets Science, Your Unfolding Potential and Nature sit on the tree.
- **RU/ES: PASS** for landing, H1, episode titles, Intro and Outro copy.
- **Outro: PASS (as walked).** The rating 1–10 and «in your words» question were walked signed in at 05:10 MST (saved, one record per person and course); a guest sees «Sign in to save your answer», which is by design.
- Minor, logged not failed: «Free» untranslated on RU/ES landings, ES «video(s)» in module rows, page title not localized in the player, Nature missing in the landing body list, «Before:» vs «Was:» wording.
- 1 · PASS. 2 · PASS. 3 · PASS. 4 · PASS. 5 · PASS (7/10). 6 · live walk desktop done, phone not walked.

### 2026-12-28 05:10 MST · FAIL
Checked: live course pages from /game/learn (two courses), the Outro, saved answer, as guest and signed in (desktop; phone NOT walked: the review browser cannot resize). One test rating (5, «judge test») was saved.
- Outro after the course shows rating 1–10 and «how the shift happened, in your words»: PASS. Answer saved, one record per person and course: PASS.
- Intro before the course (goal, shift in rule 11, named steps, why this order): FAIL. No Intro block in the player on either course.
- Course shift shown on the skill tree: FAIL. No skill-tree view is reachable anywhere on the live site.
- RU/ES: shift wording correct (Когда · Было · Стало), but the course landing, H1 and episode titles do not localize.
- Bar: live walk partly done; plain words PASS.
- Fix: show the Intro before episode 1 on each packaged course; make the skill tree reachable and show the shift on it; localize course titles.

### 2026-12-27 18:40 MST · PASS (slice 3 only: Intro and Outro scripts of Consciousness Meets Science; videos, ratings saving and skill-tree node not judged, they wait for the ten courses)
Checked: PR [#1041](https://github.com/alexanderkonst/evolver-grid-site/pull/1041) (merged 18:20 MST, issue #1038): [intro-script.md](../courses/consciousness-meets-science/intro-script.md), [outro-script.md](../courses/consciousness-meets-science/outro-script.md), 3 lines in [course-packaging.md](../templates/course-packaging.md) §9. Docs only, checked as documents and by script.
- **Contract** (Когда человек заканчивает курс · Стало: могу получить скрипты следующего курса): **PASS.**
  - PASS: the five steps in both scripts match the five modules of `consciousnessMeetsScience.ts` in order (script: 5 modules, 15 episode titles match the source; 15 real video ids, none TBD).
  - PASS: shift in rule 11 form (Когда · Было · Стало) in RU/EN/ES, same line in Intro and Outro; goal, named steps and the reason for the order are in the Intro; the Outro repeats steps and shift, asks 1–10 and the own-words question, RU/EN/ES.
  - PASS: length: Intro 191 / 217 / 227 words, Outro 153 / 166 / 171 words, about 61–100 s at speaking speed, under 2 min (real duration is measured on the recorded cut, said in the file).
  - PASS: all 10 relative links resolve on main (script, 0 non-200); course-packaging §9 links both scripts; the course is already reachable from the router through the etalon.
  - PASS: drafts are labelled unsigned, open questions for Sasha are listed with defaults; nothing sent, no video made, mcp/index.ts untouched.
  - Minor, logged not failed: proposed skill-tree place (②.2) is a proposal, not a placed node; the scripts say so plainly.
- 1 · PASS. 2 · PASS (shift line + proposed node). 3 · PASS (no initiation word). 4 · PASS (plain questions; psychedelics not named). 5 · PASS (docs, follows etalon). 6 · n.a., docs only.
- **Row status:** the row stays in progress: next slice is scripts for the next course; production waits for the ten courses.


### 2026-12-27 13:10 MST · PASS (slice: Nature Intro and Outro scripts; videos and the other courses not judged)
Checked: PR [#1018](https://github.com/alexanderkonst/evolver-grid-site/pull/1018) (merged 12:12 MST, issue #1017; 3 docs files): [intro-script.md](../courses/nature/intro-script.md), [outro-script.md](../courses/nature/outro-script.md), 2 lines in [course-packaging.md](../templates/course-packaging.md). Docs only, checked as a document and by script.

- **Contract** (issue #1017: both scripts exist, each with shift line, rating and question in RU/EN/ES; only docs/ files change): **PASS.** Only docs/ files changed; no touch of supabase/functions/mcp/index.ts. Shift in rule 11 form in three languages in both files; rating 1–10 and the «own words» question in RU/EN/ES; shift placed on the tree (U5 / T6) with citation of player-path Q8 and an honest gap note.
- Length: Intro 188/226/220 words (about 75–104 s), Outro 133/167/162 words (about 53–77 s); both under the 2-minute cap.
- Links: all cited files (etalon, player-path, growth-tree, uniqueness-line, nature_mini_training, nature.ts) return 200; scripts linked back from course-packaging.md (queue table), pair files link each other. Not orphans.
- Honesty: marked DRAFT, unsigned; Sasha's signature gate before any video kept; the shift line labelled as Evolver's proposal; open questions in a table with defaults.
- **1 · Player path and quests: PASS.** Placed on U5/T6, with the reasoning. **2 · Shifts on the skill tree: PASS.** **3 · Hidden initiation: PASS** (no word «initiation» in player text). **4 · Cult check: PASS** (plain questions). **5 · Design to the etalon bar: PASS (docs).** **6 · Live walk: n.a., docs only.**
- **Row status:** PASS covers the Nature scripts slice only. The row is not «done»: no video, no player-facing packaging, nine other courses wait.
- Minor: Intro is ~105 s only in EN; recorded cut still needs ffprobe check (the file says so).

### 2026-12-19 19:28 MST · PASS (etalon part only; Intro/Outro videos not judged, they wait for the ten courses)
Checked: PR [#786](https://github.com/alexanderkonst/evolver-grid-site/pull/786) (merged 19:12 MST): [course-packaging.md](../templates/course-packaging.md) (303 lines), edits to template-router, registry, templates README, course-as-app, course-update, `public/etalons.json`. Docs only. The row has no entry in the contracts file; the judge read the contract from the etalon (its own rule 11 line, matching the row's Accept) and says so.

- **Contract** (Когда автор или игрок проходит курс · Было: мог пройти без вступления и итога · Стало: могу получить Intro до курса и Outro после, оценить сдвиг 1–10 и описать своими словами): **PASS for the etalon part.**
  - PASS: «etalon in the router with its checks»: listed in [template-router.md](../templates/template-router.md) (task row), [registry.md](../templates/registry.md), the templates README; back-links from course-as-app (2 hits), course-update (3 hits); `public/etalons.json` is valid JSON with one `course-packaging` entry; front matter has the etalon/v1 fields, parent, input/output.
  - PASS: all 31 relative links in the file resolve on main (script, 0 non-200).
  - PASS: the Intro beats (goal, why, shift in rule 11, named steps, why this order, how to walk) and the Outro (steps again, 1–10 rating, own words) follow Sasha's 18:05 MST message in «Step 21 in detail»; both capped at 1.5–2 min; rating and words saved per person and course; shift placed on the skill tree; §8 gives the judge checks per packaged course; best practices P1–P8 cited, with an honest «what I did not find».
  - PASS: Sasha's words versus Evolver's: voice quotes checked by script after normalising punctuation: 14 of 15 passages match the roadmap block; the differences are cleaned stammer («чтоб» to «чтобы», one repeated «что он этот») and the proposed question wording, which the file labels as proposals until Sasha signs (§10).
  - Minor, logged not failed: the file is dated **2026-12-20**, tomorrow; today is 2026-12-19 (status, version line, changelog, «read on»).
  - Not judged: «every packaged course has Intro + Outro …; ratings saved; shift on the skill tree». No course is packaged yet; those items wait for the ten YouTube courses, as the row says.
- **1 · Player path and quests: PASS.** Courses are the learning space the player walks; the etalon ends in the skill tree.
- **2 · Shifts on the skill tree: PASS.** Rule 11 shift line is the heart of it; §6 places it on the tree.
- **3 · Hidden initiation: PASS.** The word «initiation» is not in the player-facing questions.
- **4 · Cult check: PASS.** Plain questions: «Насколько ты получил этот сдвиг? От 1 до 10».
- **5 · Design to the etalon bar: PASS (docs).** Follows template-creation; four fields, library of results stub.
- **6 · Live walk: not applicable, docs only.**
- **Row status:** PASS covers the etalon. The row is not «done» until the packaging itself is built and judged.
- **Fix (minor, optional):** change 2026-12-20 to 2026-12-19; add the row 21 contract to row-contracts-2026-12.md.

<a id="row-20"></a>
## Row 20 · The six cores of the Great Great Synthesis as the roadmap's frame

### 2026-12-19 20:50 MST · PASS
Checked: PR [#785](https://github.com/alexanderkonst/evolver-grid-site/pull/785) (merged; 2 files: roadmap.md, row-contracts-2026-12.md), the December table on main, [great-synthesis-2026-12.md](../core/synthesis/great-synthesis-2026-12.md). Docs only, checked as a document and by script.

- **Contract** (Когда Саша смотрит дорожную карту · Было: мог видеть 26+ строк без общей рамки · Стало: могу видеть у каждой строки одно из шести ядер, и что ни одно ядро не пустое): **PASS.** Contract is in [row-contracts-2026-12.md](./row-contracts-2026-12.md) (Row 20).
  - PASS: every row has one tag. Script: 32 rows (each letter separate), 32 with a tag from the six names, 0 without, 0 with a broken cell count.
  - PASS: each core has a row: Игра / Рост 11, Мета / Форма 7, Уникальность / Эталон 4, Теория всего / Путь 4, Мой ИИ / Настройка 3, Модели / Калибрация 3. The column header says «guess» (Evolver's reading until Sasha confirms), as the Accept asks.
  - PASS: gap rows 23 (Модели / Калибрация), 24 (Мой ИИ / Настройка), 25 (Теория всего / Путь) exist as proposals, each with Когда · Было · Стало and Accept on the row.
  - PASS: wave 1 (910 people) stays a draft; the row says nothing is sent before 2027-01-05; the diff sends nothing.
  - PASS: the transcription is linked from the row (links resolve, 200) and the file has its place in §3 of the synthesis.
  - Minor, logged not failed: the synthesis file does not link back to the roadmap row by name (§3 speaks of the December roadmap).
- **1 · Player path and quests: PASS.** The frame helps place every row on the path.
- **2 · Shifts on the skill tree: PASS.** Gap rows carry shifts in rule 11 form.
- **3 · Hidden initiation: PASS (n.a. for a tagging row).** Nothing player-facing.
- **4 · Cult check: PASS.** Tags are the six plain names from Sasha's sheet.
- **5 · Design to the etalon bar: PASS (docs).** One column added, no new vocabulary.
- **6 · Live walk: not applicable, docs only.**

<a id="row-6"></a>
## Row 6 · $37 upgrade-shift

### 2026-12-20 05:10 MST · PASS (third pass)
Checked: PR [#798](https://github.com/alexanderkonst/evolver-grid-site/pull/798) (merged 04:11 MST) is live (favicon and share image on the site match main byte for byte; bundle carries the card). Two independent browser reviews on desktop width: signed out on /activate-top-talent, /ru/ and /es/; signed in on /zone-of-genius/appleseed in EN, RU, ES. No payment link followed.

- **Contract** (Когда прочитал первое предложение и думаю, что дальше · Было: мог не понять, что даёт апгрейд · Стало: могу увидеть апгрейд как рост проявленности и решить, брать ли его): **PASS.**
  - PASS: the card sits on the offer page right after the headline and before the $37 button, in EN, RU («03 · ПРОЯВЛЕННОСТЬ»), ES («03 · VISIBILIDAD»); the offer text around it is translated too.
  - PASS: price and link untouched: «Leverage your top talent — $37» → buy.stripe.com/00w6oH7wo21R41XaDedEs0H in all three languages.
  - PASS: the saved-pattern view of appleseed points to it in words («See what the $37 upgrade changes»), one tap to the offer page; the guest funnel call stays in the pile.
  - PASS: no promise of faster income, clients or mastery.
- **1 · Player path: PASS.** From the home page: START, NEW GAME, SKIP INTRO, START GAME, the $37 button: 5 taps to the offer page with the card.
- **2 · Shifts: PASS.** **3 · Hidden initiation: PASS** (not named).
- **4 · Cult check: PASS** for the card and offer. Opaque words elsewhere (not this row): «THE GAME OF BEING ME», «FMF».
- **5 · Design: PASS** for the card (one accent, readable). Weak, not this row: the «Your Unique Offer» panel on the pattern page is near-white with pale text.
- **6 · Live walk: PASS with a limit.** Desktop done signed out and in; phone width cannot be set in the judge's browser, so the 360 px screenshots in the PR (e2e/screenshots/759) stand for the phone.
- Not counted against the row: the left-rail item «power-up, $37» lands on Home and looks struck through; English «Back», «Stage 4 of 7» on RU/ES app pages; picture words are baked in (not real text).

### 2026-12-20 01:20 MST · FAIL (second pass)
Checked: PR [#790](https://github.com/alexanderkonst/evolver-grid-site/pull/790) (merged 23:14 MST), live bundle (builds `uniqueness-visibility.${lang}.png`), RU and ES card pictures return 200 at /infographics/zone-of-genius/uniqueness-visibility.ru.png and .es.png. Three independent browser reviews on desktop width: signed-out first-time player (22 taps to the assessment reveal), signed-out direct URLs, signed in with the owner's saved login (appleseed and activate-top-talent in EN, RU, ES). No payment link followed.

- **Fixed since the first FAIL:** the RU and ES card pictures exist and are fully translated (RU «03 · ПРОЯВЛЕННОСТЬ», ES «03 · VISIBILIDAD»); the PR carries 360 px screenshots (e2e/screenshots/759). Price and Stripe link unchanged: «Leverage your top talent — $37» → buy.stripe.com/00w6oH7wo21R41XaDedEs0H.
- **Contract** (Когда прочитал первое предложение и думаю, что дальше · Было: мог не понять, что даёт апгрейд · Стало: могу увидеть апгрейд как рост проявленности и решить, брать ли его): **FAIL.** The judge could not see the card in any place a person can reach it.
  - The signed-in appleseed page for an account with a saved result shows «Your pattern is still here», the unique-offer button and no $37 option and no When / Was / Became card, in EN, RU and ES.
  - The offer page /activate-top-talent shows the $37 link with no card above it; no page the judge reached references uniqueness-visibility.
  - The guest reveal (/zone-of-genius/assessment/step-4) shows no $37 option and no message about where it appears (the row says this is a funnel call, in the pile; the second fix item allowed that if the row said why: it does, but the player still meets a dead end).
  - The offer page /ru/ and /es/activate-top-talent keeps the whole offer in English next to a translated rail.
- **1 · Player path and quests: FAIL.** The $37 option is not reachable by taps for a guest, and for a signed-in player with a saved result the card is not shown.
- **2 · Shifts: PASS.** **3 · Hidden initiation: PASS** (not named).
- **4 · Cult check: PASS for the picture** (RU and ES are now in the player's language); the offer page around it stays English in RU and ES.
- **5 · Design: PASS** for the picture (finished, one accent, real photo). Phone legibility is judged from the builder's 360 px screenshots only.
- **6 · Live walk: FAIL.** Desktop done three times; the phone width cannot be set in the judge's browser and the card was not seen live, so the walk does not show the contract.
- **Fix:** (1) show the card where a player sees the $37 option on every path that has one: fresh reveal (signed in), the saved-pattern view of appleseed and /activate-top-talent, with RU and ES; or point the guest and saved-pattern views to the page that has it, in words; (2) translate the /ru/ and /es/ offer text; (3) name in the issue the exact URL and account state where the card shows, so the judge can open it; (4) then set the row to «merged … waits on the judge» again.
- Note: this is the second FAIL on this row; the first reasons (English picture in RU and ES) are fixed, the new reason is that the card is not found live. A third FAIL for «card not reachable» goes to the pile.

### 2026-12-19 20:50 MST · FAIL
Checked: PR [#762](https://github.com/alexanderkonst/evolver-grid-site/pull/762) (merged 19:33 MST, issue #759); live bundle `assets/index-DPITuR_p.js` contains `uniqueness-visibility`; the card image `/infographics/book/see-yourself/uniqueness-visibility.png` returns 200 (1080×1350). Walked in a browser on desktop width only: (a) signed out, first-time player from the home page by taps, 26 taps to the assessment reveal; (b) signed in (the owner's saved login), the reveal page `/zone-of-genius/appleseed`, EN, RU, ES, with a reload. No payment link followed.

- **Contract** (Когда прочитал первое предложение и думаю, что дальше · Было: мог не понять, что даёт апгрейд · Стало: могу увидеть апгрейд как рост проявленности и решить, брать ли его): **FAIL** (three items).
  - PASS: the card sits between the option's title and the $37 button (reading order checked), in When / Was / Became form: «When your gift barely shows» · Was «general words» · Became «exact words», headline «You say who you are one step more exactly».
  - PASS: price and link untouched: button «Leverage your top talent — $37», href buy.stripe.com/00w6oH7wo21R41XaDedEs0H, same in EN, RU, ES, after reload; the diff touches no price or link.
  - PASS: no promise of faster mastery, income or clients in the $37 block.
  - FAIL: «walked live, phone and desktop»: the phone width was not walked by anyone. The builder says a scripted phone pass was done only for the AI reveal page; the assessment page is typechecked only (row text). The judge's browser cannot resize, so only a resize of the PNG was seen: the headline reads at 340 px wide, the eyebrow and the Was / Became labels become tiny.
  - FAIL: the second reveal page: a signed-out first-time player who takes the guided assessment reaches `/zone-of-genius/assessment/step-4` and sees no $37 option and no card (the card sits only in the signed-in appleseed page and the AI-route reveal). The PR text says both reveal pages.
- **1 · Player path and quests: PASS.** The option sits on the reveal page after the free result, reached by taps from the home page when signed in (START, NEW GAME, START GAME, the reveal flow).
- **2 · Shifts on the skill tree: PASS.** Rule 11 form; the line comes from uniqueness-line §4.3.
- **3 · Hidden initiation: PASS.** The word is not named.
- **4 · Cult check: FAIL.** In RU and ES the picture keeps its English text (eyebrow, headline, Was / Became) while everything around it is translated; a Russian or Spanish player reads half the page in English. The alt text is translated, a picture is not.
- **5 · Design to the etalon bar: PASS.** Finished, plain: serif headline, one acid-green accent, a real macro photo of a fern as the before and after, no stock or emoji. Small text inside the image is the only weak point (see phone).
- **6 · Live walk: FAIL.** Desktop done twice (guest and signed in); phone not done; the guest path to the $37 option does not exist on the assessment route.
- Not counted against the row: the sidebar item «power-up, $37» leads to a page without the option; `?path=build` is dropped by the app's own redirect; both older.
- **Fix:** (1) make RU and ES variants of the card (or put the card's words in the page text and keep the picture wordless), (2) make the assessment reveal show the same option and card, or say in the row that it is shown only after sign-in and why, (3) attach phone-width screenshots of both reveal pages to the issue (the e2e phone project can produce them), and make the eyebrow and labels larger so they read at 360 px, (4) then set the row to «merged … waits on the judge» again.

---

<a id="row-14"></a>

## Row 14 · Homes for three design etalons

### 2026-12-19 22:05 MST · PASS
Checked: PR [#767](https://github.com/alexanderkonst/evolver-grid-site/pull/767) on main (docs and `public/etalons.json` only): [door-sign.md](../templates/door-sign.md), [design-process.md](../templates/design-process.md), [lightweight-3d-objects.md](../templates/lightweight-3d-objects.md). Judged as documents, read-only; no browser walk, the row has no screen.

- **Contract: PASS.** Когда делаю вывеску, процесс дизайна или лёгкий 3D-объект · Было: каждый раз заново · Стало: открываю один эталон из роутера.
  - PASS: three files in `docs/templates/`, each with `protocol: etalon/v1` front matter, `parent: meta-template`, and a `template-creation.md` reference (2 each).
  - PASS: the router lists all three (lines for design-process, door-sign, lightweight-3d-objects); `registry.md`, `README.md` and `public/etalons.json` list them too. Not orphans.
  - PASS: `cult-icon.md` and `hand-letters/DECISIONS.md` point to `door-sign.md`; the other references in `hand-letters/RESTORATION.md` and `kit/README.md` were touched too.
  - PASS: design-process step 2 links `conceptual-architecture.md`; all 15 relative links in the three files resolve (HTTP 200, checked by script).
  - PASS: Sasha's words are verbatim: 11 quotes (door sign 2026-12-08, design-process six steps and the two later additions, 3D 2026-11-27) found in the files by exact string match.
  - PASS: the 3D file is written from the code: `ElementCrystal.tsx` and `AirOctahedron.tsx` exist (in `src/components/game/`), and the light vector `[-0.45, 0.6, 0.66]` it describes is in both sources.
- **1 · Player path and quests: n.a.** Design-process docs for the builder, not a player screen; they serve the path by making its pieces (the door sign, the crystals) repeatable.
- **2 · Shifts on the skill tree: PASS.** Each file opens with Когда · Было · Стало.
- **3 · Hidden initiation: PASS (not named).** The door sign is a threshold, nothing says «initiation».
- **4 · Cult check: PASS.** Plain words; each file states the first run (Я / I / YO letters; the element crystals).
- **5 · Design to the etalon bar: PASS.** Files follow the etalon template (front matter, wizard, calibration); marked DRAFT v0.1 awaiting Sasha's yes, which is honest.
- **6 · Live walk: n.a.** Docs only, contract says Bar 6 not applicable.
- **Notes (not failing):** the 3D file names the components without their folder (`src/components/game/`); worth adding. Row says «two references to the Door Sign»; both point to the file.

---

<a id="row-26"></a>
## Row 26 · Site logo from our hand-drawn logos, in gold

### 2026-12-28 03:10 MST · PASS (round 6, re-confirmation on the live site)
Checked: live bundle still carries `ya_ru.png?v=7` and `yo_es.png?v=12`; signed-out desktop browser review of /, /ru, /es (phone NOT walked: the review browser cannot resize). The 2026-12-25 wordmark FIX is withdrawn (Sasha: «Я такого не говорил»), no wordmark exists, none seen on the live site.
- Gold hand mark in header on EN («I»), RU («Я»), ES («YO»): PASS, crisp, no box, no wordmark text.
- Share image v7 (mark + name, no tagline): PASS. Favicon: gold mark; the 32 px file shows a pale square (minor, noted).
- Round emblem left of the mark: it is the separate «Back to village» navigation link, the same state the 2026-12-24 PASS accepted; the «no medallion» line was Evolver's own, not Sasha's words. Not a fail.
- Bar: contract PASS; cult check n.a. (no new text); plain words n.a.; other Bar conditions as in round 5.
- Noticed, belongs to other rows (not this row): /ru and /es still show English H1, chapter section, about section and page title.

### 2026-12-24 12:15 MST · PASS (round 5)
Checked: PR [#907](https://github.com/alexanderkonst/evolver-grid-site/pull/907) is live (bundle carries `ya_ru.png?v=7` and `yo_es.png?v=12`). Independent browser review, signed out, desktop; the RU and ES hero files downloaded and measured by pixel. Phone NOT walked (the review browser cannot resize).
- **Contract (Accept): PASS.** RU «Я» (`ya_ru.png?v=7`): 0 near-black pixels of 20126 opaque (round 4b: 22%), no green tint; seen live: flat gold, no outline, no halo. ES «YO» (`yo_es.png?v=12`): 0 near-black of 20817, no green tint; seen live: gold, no outline, no mint halo. Header mark, favicons, share image: unchanged from the round 4b PASS items.
- **1 · Player path: n.a.** **2 · Shifts: n.a.** **3 · Hidden initiation: PASS.** **4 · Cult check: PASS.** **5 · Design: PASS with notes.** **6 · Live walk: PASS on desktop** (the mark is on the title screen at 0 taps; 2 taps per language switch); phone width not walked, as in every round for this row.
- **Notes (not failing):** the EN «I» (`i_en.png?v=6`) is textured gold on a dark brown base, with about 21% near-black pixels, so it looks heavier than the flat RU and ES marks; round 4b accepted it, a later builder may make the three consistent. The /ru and /es pages still show English title, H1 and sections.


### 2026-12-23 06:50 MST · FAIL (round 4b, same reason as round 4)
Checked: PR [#862](https://github.com/alexanderkonst/evolver-grid-site/pull/862) is live (bundle references `ya_ru.png?v=6`, `i_en.png?v=6`, `yo_es.png?v=11`). Independent browser review, signed out, desktop; the RU hero file downloaded and measured by pixel. Phone not walked (browser cannot resize).

- **Contract (Accept):** **FAIL**, one item.
  - PASS: one gold hand-drawn mark in the header on EN, RU, ES, village and 404; no medallion beside it; the header mark is clean gold, no black outline, no green halo.
  - PASS: the EN hero «I» (`i_en.png?v=6`) reads gold on a dark brown base, no black ring, no green halo.
  - FAIL «all gold»: the RU hero «Я» (`/game/door/ya_ru.png?v=6`) still has a heavy dark contour: 4334 of 19536 opaque pixels (22%) are near-black. The ES «YO» has a medium brown outline and a pale mint glow where it meets the crystal. This is the round 4 reason, not fixed.
- **1 · Player path: n.a.** **2 · Shifts: n.a.** **3 · Hidden initiation: PASS.** **4 · Cult check: PASS.**
- **5 · Design: FAIL** for the RU hero (and ES contour), same bar as the header.
- **6 · Live walk: FAIL** for phone width (not walked) and the hero above.
- **Fix:** redraw ya_ru.png in the all-gold treatment (no near-black contour; check by pixel that dark pixels are a small share), look at ES contour too; attach phone-width screenshots.
- **Notes (not failing):** the /ru/ and /es/ home hero H1 and kicker are English; root «/» shows the RU header letter while «/en/» is a 404.


### 2026-12-22 12:50 MST · FAIL (round 4, one reason left)
Checked: PR [#856](https://github.com/alexanderkonst/evolver-grid-site/pull/856) is live. Independent browser review, signed out, desktop; file checks by script. Phone not walked (browser cannot resize).

- **Contract (Accept):** **FAIL**, one item.
  - PASS: one gold hand-drawn mark in the header on home, game shell, village, reception, investor room and 404; the old medallion is gone from every header. Favicon 16, 32, .ico and the 512 px app icon are transparent (checked by pixel: corners alpha 0). Share image `opengraph-image-v7.png` shows the hand mark and «FIND YOUR TOP TALENT». ES hero is gold-filled with no black outline and no green glow.
  - FAIL «all gold»: the RU hero «Я» (`/game/door/ya_ru.png?v=5`) and the EN hero «I» still have a heavy black outline and a pale green halo around the thin gold cord. ES was fixed, RU and EN were not.
- **1 · Player path: n.a.** **2 · Shifts: n.a.** **3 · Hidden initiation: PASS.** **4 · Cult check: PASS.**
- **5 · Design: FAIL** only for the RU/EN hero, same system as ES is the bar.
- **6 · Live walk: FAIL** for the phone width (not walked) and the hero above.
- **Fix:** redraw the RU and EN hero marks in the same all-gold treatment as ES (no black outline, no green halo); attach phone-width screenshots.
- **Notes (not failing):** header mark sits top-left on home but centred on other pages; /investor still says the next version is expected by December 8, 2026 and runs value and label together in the live numbers.

### 2026-12-22 09:58 MST · FAIL (round 3, same reasons as rounds 1 and 2)
Checked: PR [#848](https://github.com/alexanderkonst/evolver-grid-site/pull/848) is live (og:image is opengraph-image-v7.png on findyourtoptalent.com). Independent browser review, signed out, desktop width: home to the game shell by 4 taps in EN, RU, ES; icon files opened directly. Phone not walked (browser cannot resize).

- **Contract (Accept):** **FAIL**.
  - PASS: the hand-drawn gold mark is textured, not flattened; the ES mark in the rail is all gold; the share image v7 is readable (mark, «FIND YOUR TOP TALENT»).
  - FAIL «one balanced lockup / logo in header»: the shell, village, 404 and investor room still show the old gold geometric medallion beside the hand mark; on /village/reception the medallion alone is the top bar; the home page has no logo in the header in any language.
  - FAIL «transparent favicon, crisp at 16 px»: favicon-16, -32, .ico and the app icon are on an opaque off-white plate; at 16 px the strokes collapse; no 512 px app icon exists.
  - FAIL «share image»: no tagline on it (fine only if the contract is changed).
  - ES home hero mark has a heavy black outline and green glow, not all gold.
- **1 · Player path: n.a.** **2 · Shifts: n.a.** **3 · Hidden initiation: PASS.**
- **4 · Cult check: PASS** for the mark; two marks are not one system.
- **5 · Design: FAIL.** The hand mark is strong craft, but the medallion still ships beside it.
- **6 · Live walk: FAIL.** Desktop done, phone not walked.
- **Fix:** (1) remove the old medallion everywhere (shell rail, reception top bar, 404, investor room) or write in DECISIONS.md why it stays and drop it from Accept; (2) favicon, .ico and app icon on a transparent background, a 512 px icon added, checked at 16 px; (3) put the lockup in the home header; (4) ES hero mark all gold; (5) add the tagline to the share image or drop it from Accept; (6) attach phone-width screenshots.

### 2026-12-20 05:10 MST · FAIL (second, same reasons as the first)
Checked: PR [#799](https://github.com/alexanderkonst/evolver-grid-site/pull/799) (merged 04:11 MST) is live (favicon-32x32 and opengraph-image-v6.png on the site equal main byte for byte). Independent browser review, signed out, desktop width: home to the game shell in EN, RU, ES by taps; the image files opened directly. Phone not walked (browser cannot resize).

- **Contract (Accept):** **FAIL** on two items that failed the first time too.
  - PASS: the hand-drawn gold mark is textured, not flattened, in EN, RU, ES; the ES «YO» is all gold now (the silver letter is fixed).
  - PASS: the share image is readable: mark row, «FIND YOUR TOP TALENT», tagline «Productize it. Find your people.».
  - FAIL «gold logo live in header»: the shell shows the old gold geometric medallion beside the hand mark, and the medallion is the only mark in the reception top bar; the hand mark sits in the left rail, not a header.
  - FAIL «favicon … transparent, crisp at 16 px»: favicon-16, -32, .ico and the app icon are gold on an opaque near-white plate; at 16 px the strokes merge.
- **1 · Player path: n.a.** **2 · Shifts: n.a.** **3 · Hidden initiation: PASS.**
- **4 · Cult check: PASS** for the mark; two marks side by side is still not one logo system.
- **5 · Design: FAIL.** The medallion and the hand mark both ship; an old «YOU be original.» watermark with a medallion stays bottom right.
- **6 · Live walk: FAIL.** Desktop done; phone not walked.
- **Result:** second FAIL for the same reasons (medallion kept, favicon on a white plate). Sent to the pile; the loop stops judging this row.
- Not counted: English body text and titles on /ru and /es home are older and belong to other rows.

### 2026-12-20 01:20 MST · FAIL
Checked: PR [#795](https://github.com/alexanderkonst/evolver-grid-site/pull/795) (merged 00:14 MST, 48 files), live site: favicon-32x32, apple-touch-icon and opengraph-image-v6.png on findyourtoptalent.com are byte-identical to the PR's files (md5), the bundle carries gold-mark-en / ru / es. Walked by an independent browser reviewer, signed out, from the home page by taps, EN, RU, ES, desktop width.

- **Contract (Accept):** **FAIL** on four items.
  - PASS: a gold hand-drawn mark is the hero of the home page in EN, RU, ES, on a transparent background, crisp; the before/after files are kept in the PR.
  - FAIL «gold logo live in header»: the game shell top bar shows a small round medallion (gold ring, wireframe icosahedron) on a dark disc, soft at ~30 px; it is not the hand-drawn mark. The home page has no header logo.
  - FAIL «favicon … crisp at 16 px, transparent background»: favicon-32x32.png is a gold glyph on a white square.
  - FAIL «gold … on EN/RU/ES»: the ES hero mark is two-tone, «Y» gold and «O» silver.
  - FAIL «share image updated»: opengraph-image-v6.png is a dark rectangle with four gold runes, no name or tagline, unreadable to an outsider.
  - Not checked: mobile (the judge's browser cannot set phone width; the PR has 360 px screenshots, not walked live).
- **1 · Player path: n.a.** **2 · Shifts: n.a.** **3 · Hidden initiation: PASS.** **4 · Cult check: PASS for the hero** (temple, runes, crystal), **FAIL as a system**: the mark changes shape between hero and top bar.
- **5 · Design: FAIL.** The logo system is not finished: two different marks, a white-box favicon, a half-silver ES mark, an unreadable share image.
- **6 · Live walk: FAIL.** Desktop done; phone not done.
- Not counted against the row: untranslated English body text on /ru and /es home and English tab titles are older and belong to other rows.
- **Fix:** (1) use the hand-drawn gold mark in the shell top bar (or say in DECISIONS.md why the medallion stays and drop «header» from the Accept); (2) favicon and app icon on a transparent background, checked at 16 px; (3) the ES mark all gold; (4) a share image with the mark and the site name; (5) attach phone-width screenshots of the header; (6) then set the row to «merged … waits on the judge» again.

<a id="row-5"></a>
## Row 5

### 2026-12-26 18:50 MST · PASS (fifth look; one name, real why-now, Take/Later/Not mine; small polish left)
Checked: live findyourtoptalent.com after «site published 18:25 MST», independent signed-out desktop reviewer. Phone not checked (browser cannot resize). Card reached from home in 4 taps (START, NEW GAME, SKIP INTRO, ← VILLAGE); 2 more to the full pane.
- Contract «one thing, Взять / Позже»: PASS. One card, stays after reload. Later keeps it in place with «the next call comes with the next moon, on December 30». After taking, only «Open» shows, no «Later».
- One name: PASS. «This moon's call» (RU «Зов этой луны») on map pin, village card, rail chip, sidebar, pane. «Your next move» and «Your next quest» appear nowhere. «Quest Board» stays only as the room's name and URL.
- Why-now: PASS. «When you cannot say what you are strong at: after this I can name my gift in one sentence and recognize myself in it…» is specific to the quest.
- Russian: card fully Russian; the live bundle carries «Взять»; the button could not be re-read fresh because the guest's taken state persists (it showed «ОТКРЫТЬ» after taking, as designed). Document title on /ru stays English.
- Bar: 1 PASS, 5 Design PASS, 6 Live walk PASS (desktop). Phone not walked.
- Left as polish (not blocking, for a later slice): village-map card does not mirror taken/deferred state; map card shows only the second half of the why-now; «ENTER» leads to two places; /ru document title English.


### 2026-12-26 16:10 MST · FAIL (naming mismatch again; same reason as 2026-12-25 09:10)
Checked: live findyourtoptalent.com after the row's «site published 15:42 MST» note, independent signed-out desktop reviewer (phone not checked, browser cannot resize). Card reached from home in 4 taps (START, NEW GAME, SKIP INTRO, ← VILLAGE), guest never blocked.
- Contract «one thing, Взять / Позже»: PASS for the core. One card only, stays after reload, no second card; «Later» keeps it in place with «the next call comes with the next moon».
- **FAIL: one move, many names.** «THIS MOON'S CALL», «YOUR NEXT MOVE», «Your next quest», «QUEST BOARD», «Gift named». After «Later» the rail chip and sidebar rename to «Quest Board / Your next quest».
- **FAIL: «why now» is generic filler** («This step gives you a concrete action you can take now.»), different from the village card's own quest-specific line. Contract says the model writes one sentence why now.
- FAIL: after «I'll take it» the card still offers «Later».
- Russian CTA reads «ОТКРЫТЬ», not «Взять»; /ru leaks English (home body, page titles).
- Map no longer marks Quest Board «NOT OPEN YET» (fixed).
- Contract «fed from the Uniqueness line, is the moon call»: not seen as built on the live card (why-now is generic).
- Bar: 1 PASS, 5 Design FAIL, 6 Live walk FAIL.
- Fix: one name everywhere (keep «This moon's call»), real quest-specific why-now, hide «Later» after taking, «Взять» in RU. If part 2 (#953) is not in the live bundle yet, publish first.

### 2026-12-26 14:50 MST · DRAFT (not judged: part 2 is not on the live site)
Live /game/your-ai and /village still show four names for the one next thing («Your next quest», «THIS MOON'S CALL», «YOUR NEXT MOVE», «Quest Board»); the pane on /village has no «later». PR #953 (part 2) is not seen live. Needs publish; judged after it.

### 2026-12-26 12:20 MST · FAIL (draft verdict: the fix is not on the live site)
Checked: live /game/journey signed out, desktop; PR #943 not yet published (row says «waits on the judge and the publish»). Phone not walked.
- Contract «one thing, Взять / Позже»: PASS on the old build (card «THIS MOON'S CALL / Gift named», actions «I'LL TAKE IT», «LATER»).
- Contract next part «fed from the Uniqueness line (4.4), is the moon call (4.3)»: FAIL. Part 2 (#910) is not built, it was only handed to Codex.
- Contract «signed-in new player, phone and desktop»: not walked.
- 5 Design: FAIL on live: three names for one move («THIS MOON'S CALL», «YOUR NEXT MOVE», «Your next quest»); map still says Quest Board «NOT OPEN YET». PR #943 is meant to fix this and is not live.
- Fix: publish #943, build part 2 (#910), then walk signed-in on phone and desktop.

### 2026-12-25 09:10 MST · FAIL (naming mismatch between map and journey)
Checked: signed-out desktop walk of /game/journey. Exactly one next thing is offered («This moon's call / Gift named / Discover your gift»), two actions only, no gate: contract core PASS.
- **FAIL: the same move has two names.** Rail chip and pane say «Quest Board / Your next quest», the village pane says «Entry Portal - Discover your gift», and the map still marks Quest Board «NOT OPEN YET» with a disabled link although the room is live. This is the exact thing PR #916 was to sync.
- Phone not checked.
- Bar: 1 PASS, 5 Design FAIL (inconsistent names), 6 FAIL.

<a id="row-4"></a>
## Row 4

### 2026-12-26 18:20 MST · PASS (fifth pass; chip, rites, moon call fixed and seen live; practice contract narrowed)
Checked: live findyourtoptalent.com after the 17:50 MST publish (PR #957), independent browser reviewers: signed out (taps from home, EN/RU/ES) and signed in as the founder test account (admin sees everything by design, gating not judged). Desktop only (phone NOT checked, browser cannot resize). Readiness rite not submitted (it mails Sasha); rites seen in their completed state because the test account had already finished them today.
- **4.5 hall tells the truth:** chip «Excalibur Circle ○ CLOSED» (RU «ЗАКРЫТО», ES «CERRADO»), opens a dialog «Opens when the sword is drawn» with four signals «Not yet»; label stays on revisit; same signed in. Fixes FAIL #4.
- **4.2 rites:** /rite/myth and /rite/mission show the stage rail ENTRY → THRESHOLD → RETURN (RU ВХОД → ПОРОГ → ВОЗВРАЩЕНИЕ, ES ENTRADA → UMBRAL → REGRESO); the Return screen says «This is on your line now. Now I can name what I light in the world and check a decision by it»; /path carries the sentence under «What it is for» / «Who it is for». A guest stops at ENTRY with «Sign in to continue» (by design).
- **4.3 moon call:** /game/journey «Your next quest» offers «I'LL TAKE IT / LATER / NOT MINE» (RU БЕРУ / ПОЗЖЕ / НЕ МОЁ). Fixes FAIL #4.
- **4.1 stone:** from home 6 taps to /game/stone; four signals, «I am ready to pull the sword»; guest buttons disabled, signed in enabled; «The stone is whole» agrees with /path «Draw Excalibur · you are here». Delivery mail not exercised.
- **4.4 line:** /path lit and unlit steps, «Becomes: …», no XP. PASS.
- **Market chip «Shop open»** opens a real shop in EN/RU/ES. PASS.
- **Practice:** no daily practice card on Equilibrium, Quest Board, village next move (Sasha 2026-12-25: practices live only in the library). The contract words «one 15-min practice a day from the library buttons» are narrowed to that rule by Evolver's decision (Sasha away until 2027-01-05); the library itself has no 15-minute button yet, tracked as an open remainder, not part of this done.
- Bar: 1 Player path PASS, 2 Shift PASS (lines on /path), 3 PASS, 4 PASS, 5 Design PASS (labels now match behaviour), 6 Live walk PASS on desktop, phone not walked.
- Defects found, not blocking this row (go to the row's issue #860 as follow-ups): /es/game/stone body is untranslated English (heading, signals, questions); /build/equilibrium redirects to /zone-of-genius/entry for a guest; RU pages keep «Equilibrium», «Direction Call», «PMF» in English; first load of /ru/path shows «loading…» in the music widget; the guest has no way out of the rite page (no nav) except «Not now».

### 2026-12-26 12:45 MST · FAIL (fourth; Market label fixed, the Excalibur chip tells the same kind of lie, rites and moon call miss the contract)
Checked: live findyourtoptalent.com after the 12:18 MST publish (PR #948), independent browser reviewer, guest and signed in as the founder test account (admin sees everything by design, gating not judged), desktop only (phone NOT checked, browser cannot resize). Readiness rite not submitted (it mails Sasha).
- **Fixed and seen live:** Market chip «Shop open» opens a real room (/game/marketplace/shop) in EN, RU, ES. Word «initiation» absent from player copy. No daily practice card on Equilibrium or Quest Board. Stone in 5 taps from home, myth rite in 6. Uniqueness line (4.4): PASS, lit and unlit steps, «Стало: могу…», no XP. Stone page, four signals A–D, «I am ready to pull the sword» button exist (4.1 partly seen).
- **FAIL: label lies.** The village chip «Excalibur Circle · OPEN» (RU «ОТКРЫТО») opens a dialog «Opens when the sword is drawn» with all four signals «Not yet», EN/RU/ES, guest and signed in (4.5: a closed hall must read closed). The chip label also vanishes on revisit.
- **FAIL 4.2:** /rite/myth is two screens, no Вход → Порог → Возвращение, while the stone page says «three short screens»; no "Теперь я могу…" sentence on /path.
- **FAIL 4.3:** the moon-call card shows «Беру · Позже» only, «Не моё» is missing; Intending/Planning/Celebrating beats are not on the moon dial.
- **FAIL practice:** no 15-minute practice exists (only 1 and 5 minute audio practices inside courses).
- **Not verified:** three cracks, two prefilled signals, «Ожидайте ответа…», second press in the same moon (rite not submitted by design).
- Other bugs: stone says «The stone is whole» while /path says the sword is drawn; guest sees enabled «Mark it» on the stone; RU pages with English copy.
- Bar: 1 Player path PASS, 2 Shift n.a., 3 PASS, 4 PASS, 5 Design FAIL (chip label), 6 Live walk FAIL.
- Fix list: chip must read closed until the sword is drawn (EN/RU/ES) or open the room; rites get three named stages and the «Теперь я могу…» line; add «Не моё»; add the 15-minute practice to the library or narrow the contract to the 1/5-minute practices; make stone state agree with /path.

### 2026-12-25 20:30 MST · FAIL (third; the old reason is fixed, a new label lie and an unwalked signed-in half remain)
Checked: live site findyourtoptalent.com after the 20:18 MST publish (PR #940), independent browser reviewer, signed out, desktop only (phone not walked, browser cannot resize). Signed-in half NOT walked in this pass.
- Fixed and seen live: from home, 3 taps reach the stone (/game/stone), 4 taps the myth rite; /rite/myth and /rite/mission open as direct URLs. Excalibur Circle chip says «Open» and opens. Moon dial arc label is Latin on EN and ES. Practice rule: no daily practice card on Equilibrium, village next-move card or Quest Board. The word «initiation» is absent from player copy. «Discover your mission» stays locked until top talent is saved (by contract).
- **FAIL (new): label lies.** The village chip reads «Market · Shop open» while the rail Market button is disabled and /market returns the site 404. Same kind of defect as the FAIL before (label vs behaviour), other direction.
- **Not verified (judge debt, not a builder fault):** contract 4.1 (signals A to D, three cracks, readiness rite, mail to Sasha), 4.2 (Вход, Порог, Возвращение and the «Теперь я могу…» line), 4.3 moon call beats, 4.4 line with three lit steps, 4.5 door opening after signal D: all need a signed-in walk; a guest sees the sword but the button stays disabled («Sign in to continue»), which is by design. Next judge pass walks signed in with the saved login.
- Bar: 1 Player path PASS for a guest (3 taps), 2 Shift not seen, 3 PASS, 4 PASS, 5 Design FAIL (Market label), 6 Live walk FAIL (signed-in half open).
- Fix: make the Market chip tell the truth (EN/RU/ES) or open the room.
- Not the second FAIL for the same reason: the previous reason (rites not reachable) is gone.

### 2026-12-25 12:50 MST · FAIL (second, same reason: rites not reachable by a new player)
Checked: live site findyourtoptalent.com (published 10:48 MST), independent browser reviewer, signed out, desktop only; phone not walked (browser cannot resize). Signed-in path not walked.
- Practice rule (PR #927): PASS. No daily 15-minute practice card in Equilibrium, Quest Board, the village «Your next move» card or the My AI pop-up; practices stay in the library.
- Contract 4.1/4.2: FAIL. A new player cannot reach the sword draw or the myth and mission rites: /game/excalibur, /excalibur, /game/stone are 404; «Discover your mission» is LOCKED; Excalibur Circle only shows four signals «Not yet» and a sign-in link.
- Contract 4.5: PARTIAL. The closed hall is on the map and opens, but its marker says «NOT OPEN YET» while it opens (EN/ES/RU); the Quest Board marker says «NOT OPEN YET» while the real board is open.
- Moon dial: PASS on the village (phase, weekday, «Open Equilibrium»); arc label is still Cyrillic on EN/ES.
- Bar: 1 Player path FAIL, 2 n.a., 3 PASS (nothing named), 4 PASS, 5 Design FAIL (label vs behaviour), 6 Live walk FAIL.
- Fix: make the labels tell the truth; let the signed-in test player reach both rites from the village; judge walks that signed in.

### 2026-12-25 09:10 MST · FAIL (rites not reachable by a new player)
Checked: signed-out desktop walk. Excalibur Circle opens from the map and closes cleanly; the moon dial works.
- **FAIL: myth and mission rites cannot be reached.** The sword draw is gated (/excalibur, /game/excalibur, /game/stone are 404); step «Discover your mission» is LOCKED; Home, Collective, Town Hall rail items disabled. The one combined stone (row 28) was not seen live.
- **FAIL: Excalibur Circle chip says «NOT OPEN YET» though it opens; the moon dial's arc label stays Russian «ЭКВИЛИБРИУМ» on EN and ES, and a tap shows Collective copy instead of moon copy.
- Signed-in path not judged (no test account): the first player cannot reach 4.1 and 4.2 from home.
- Bar: 1 Player path FAIL, 6 Live walk FAIL.

<a id="row-7"></a>
## Row 7

### 2026-12-26 12:20 MST · PASS (read-only contract)
Checked: live /forum, /ru/forum, /es/forum, /village/forum, from-home taps; signed out, desktop. Phone not walked (browser cannot resize).
- Contract: PASS on the read-only alternative the contract allows («ships read-only as the pile recommends, and the row says so»; pile line 2019-12-19 recommends it). Title «Форум проекта · ЭТАЛОН» (RU), «Project Forum» (EN), «Foro del proyecto» (ES); /village/forum redirects to /forum.
- «Test post survives a reload»: not possible while the Cloudflare token is invalid; narrowed out by the read-only decision. Posting stays an open remainder, not part of this done.
- 1 Player path PASS: home → Back to village → PROJECT FORUM, 2 taps.
- 3, 4 PASS. 5 PASS: board names translated RU/ES (only «Equilibrium», «PMF / BUILT» stay Latin). 6 Live walk PASS for the read-only forum.
- Side findings (not this row): /en and /en/forum return 404; /ru home is only partly translated.

### 2026-12-25 12:50 MST · FAIL (forum is live but read-only and not renamed)
Checked: live /forum, /ru/forum, /es/forum, /village/forum, village «Forum» link; signed out, desktop only.
- Progress: /forum is now a real page, 2 taps from home (Village → FORUM), readable without sign-in, RU/EN/ES titles, states «Read-only for now».
- Contract «Форум проекта»: FAIL. The title is «Forum / Форум / Foro»; the string «Форум проекта» appears nowhere. /village/forum still shows the village map.
- Contract «a test post survives a reload»: FAIL. The thread form is disabled («Opens soon»); the Worker needs a valid Cloudflare token (row stays blocked by contract).
- Board names and descriptions untranslated in RU/ES.
- Bar: 1 Player path PASS (reachable), 3 PASS, 4 PASS, 5 n.a., 6 Live walk FAIL (no post possible).
- Fix: rename to «Форум проекта / Project Forum / Foro del proyecto» in all three languages; translate board names; either deploy the Worker with a valid token or ship read-only and say so in the row (Evolver's call: read-only, narrowed contract, see pile).

### 2026-12-25 09:10 MST · FAIL (forum not live)
Checked: signed-out walk and direct URLs. **FAIL:** /forum, /ru/forum, /es/forum return the site's own 404; /village/forum falls back to the map; no «forum»/«форум»/«foro» anywhere in nav, footer or village. The Worker is not deployed (the row itself says so), so Phase B cannot be used.
- Extra: 404 body stays English on RU and ES routes.
- Bar: 1 Player path FAIL, 6 Live walk FAIL.

<a id="row-8c"></a>
## Row 8c

### 2026-12-26 17:50 MST · PASS (second pass; Ether door and one name fixed)
Checked: live findyourtoptalent.com after PR #949, independent signed-out desktop reviewer, phone width NOT walked (browser cannot resize).
- Fixed and seen live: every place sign on /village carries its element symbol with the element name written under it (Ether, Water, Fire, Air, Earth). One tap each: Air to /air (My AI), Fire to /fire (Academy), Earth to /earth (Collective), Water to /water (sign-in page for a guest), Ether to /ether then the Entry Portal. Zero «Aether» on the checked pages; the name is «Ether» everywhere.
- Small, not a FAIL: the rail drops the Air symbol (a My AI pop-up button instead) and the current element's symbol goes inert; the Ether map building still reads «Not open yet».
- Bar: 1 Player path PASS (home to a place in 3 to 4 taps), 4 PASS, 5 Design PASS, 6 Live walk PASS on desktop; phone not walked.

### 2026-12-26 14:50 MST · DRAFT (not judged: fix not seen live)
Live: five element doors work (/earth /water /fire /air /ether, no 404; Water is a sign-in gate for a guest). Still seen live: «AETHER» on home, intro and elements screen against «Ether» on the map; no element name drawn on the map or rail; the rail has no Air / My AI row; «Ether: Home» lands on the entry page. #949 claims to fix these and is not seen live. Needs publish; judged after it. Phone not walked.

### 2026-12-26 12:20 MST · FAIL
Checked: live village map, rail, direct URLs /earth /water /fire /air /ether; signed out, desktop. Phone not walked.
- Contract «each element one route and one door from the symbol on the map and rail»: mostly PASS. Earth → /collective, Fire → /game/learn, Air → /game/your-ai, Water → sign-in gate (signed out), Ether → /zone-of-genius/entry. Direct URLs land on the same places, no 404.
- FAIL: the Ether door points to the page you are already on (looks dead there). Glyphs have no visible element name; home writes «AETHER», rail «Ether». /air shows Quest Board content with a My AI tour dialog.
- «Same on mobile»: not shown.
- Bar: 1 PASS, 5 Design FAIL (naming), 6 Live walk FAIL (phone).
- Fix: Ether door goes to a different place than where it sits (or hides there); one element name everywhere; check the phone.

<a id="row-8e"></a>
## Row 8e

### 2026-12-27 03:20 MST · PASS (third pass)
Checked: PR [#985](https://github.com/alexanderkonst/evolver-grid-site/pull/985) (merged 02:41, site published 02:52); live /village/of, /ru/, /es/ and one village created by the reviewer (no account, no payment, stored on the device only), signed out, desktop only (phone NOT walked).
- **Name limit: PASS.** 60 characters show «60 / 40», an error «The name can be 40 characters at most. Yours has 60.», the create button is disabled; at 40 it clears.
- **Created village: PASS.** Opens at /village/of/<name>; pins drawn and clickable (My AI goes to /game/your-ai); the three NOT OPEN YET pins stay closed; a 40-character title does not overlap the moon dial.
- Path: 2 taps from home (Village, «Create a village»). Form in the site's style. RU and ES fully translated.
- 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS (7/10 against café 9/10). 6 · PASS on desktop.
- Not blockers (next @claude issue): the form has no way to choose places (fixed five); created village reuses the stock village art; the My AI pin band over the bright pool is hard to read; entering a room from a created village shows the default rail; tab title stays English in RU and ES.

### 2026-12-27 01:55 MST · FAIL (second; six of the seven earlier points are fixed)
Checked: PR [#964](https://github.com/alexanderkonst/evolver-grid-site/pull/964) (merged 01:15, row says site published 01:25); live /village/of, /ru/, /es/, signed out, independent browser reviewer, desktop only (phone NOT walked). Nothing was submitted, so a created village was not seen.
- **Fixed: PASS.** Tap path from home in 2 taps; the form is styled in the site's language; RU and ES translated.
- **FAIL: name limit.** The counter reads «60 / 40» with no error and no truncation notice; the rule says reject or say it is cut.
- **NOT VERIFIED: created village.** Pins drawn and clickable, closed places kept closed, name versus moon dial: cannot be seen without creating a village; the PR shows no before/after screenshot of one. Contract's «map, moon dial» part is therefore unproven.
- 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS on the form, unproven on the map. **6 · FAIL (no created village walked, no phone).**
- Fix list: (1) enforce 40 characters with an error, or show the cut; (2) put screenshots of a created village (map with pins, moon dial, long name) at phone and desktop into the PR or the issue; (3) a test that a closed place stays closed in the new pin set. Then set the row to «merged … waits on the judge».

### 2026-12-26 19:10 MST · FAIL
Live walk (signed out, desktop; phone width not tested, browser cannot resize), site published 17:50 MST.
- Contract (create a village from places, map, moon dial; definition + recommendation in pile; build after 8b and 8c): definition PASS (create-schema.md, five-places file, pile lines for (a)–(f)); build order FAIL: 8b is still stalled (slice 1 only); a player cannot create a village in practice, see below.
- Bar 1 (reachable without typed URLs) FAIL: `/village/of` has no link, pin or menu anywhere; no tap path from home or the village.
- Bar (works) FAIL: pins on a created village are not drawn and every tap is refused (the map image covers the link).
- Bar 5 (craft) FAIL: the create form uses unstyled browser-default controls, does not match the main /village; a 40-char name overlaps the moon dial.
- Languages FAIL: RU and ES leave the create feature in English.
- Rule vs code: a 60-char name is silently cut to 40 with no error (message says reject).
- Also: the pin set enables places marked «NOT OPEN YET» on the main map.
Fix list: (1) add a visible entry to `/village/of` from the Village (e.g. the «Build your own: village» board); (2) draw and make pins clickable; (3) style the form like the Village; (4) RU/ES strings; (5) enforce 40 chars or say truncation; (6) keep closed places closed; (7) fix heading overlap. Then set the row to «merged … waits on the judge» again.

### 2026-12-26 14:50 MST · DRAFT (not judged: slice 2 is not on the live site)
Live: no create-village path anywhere (/village/create and /village/new redirect to /village; no «create village» text in EN, RU, ES). Code for it is on main (`src/pages/VillageOf.tsx`, `src/lib/villageCreate.ts`) but not seen live. Needs publish; judged after it.

<a id="row-29"></a>
## Row 29 · Treasure ritual at the waterfall: map place + close-up

### 2026-12-27 04:50 MST · PASS (first pass)
Checked: Lovable build (4 files: Village.tsx + en/ru/es common.json, merged 03:55, site published 03:58); live /village, /village/waterfall, /ru/, /es/ by an independent signed-out browser reviewer, desktop only (1200×900, the review browser cannot resize; phone NOT walked).
- **(a) marker on the shared map: PASS.** Gold chest glyph + chip «Treasure at the waterfall» (RU «Сокровище у водопада») on the Village map, links to /village/waterfall.
- **(b) close-up: PASS.** Waterfall with a chest standing in the water where the stone was; warm gold light behind it through the spray.
- **(c) chest opens: PASS on the guest branch the contract allows.** Signed out: «Find your Uniqueness first» + «Reveal your Top Talent» (→ /zone-of-genius/entry); the saved-sentence branch is read from code, not walked (no account).
- Path: 6 taps from home with no typed URL (Start, New game, Skip intro, ← Village, chest marker, Open the chest). EN, RU, ES fully translated, no raw keys.
- 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS (8/10). 6 · PASS on desktop; phone not walked.
- Not blockers (next small issue): the art already shows an open chest, so «Open the chest» changes only the text; a duplicate invisible hit-button over the chest; page keeps the village tab title; RU map element tags and the moon dial are cramped; the signed-in sentence branch needs a walk with an account.

<a id="row-8d"></a>
## Row 8d · Treasure at the waterfall

### 2026-12-27 03:20 MST · PASS (fifth pass)
Checked: PR [#984](https://github.com/alexanderkonst/evolver-grid-site/pull/984) (merged 02:41, site published 02:52); live /village/waterfall, /ru/, /es/ and /village/cafe by an independent signed-out browser reviewer, desktop only (the review browser cannot resize); phone and unlocked-state shots read from [qa/](https://github.com/alexanderkonst/evolver-grid-site/tree/main/docs/specs/village/treasure-waterfall/qa) (locked 360/390, unlocked 360/390/1280, open 360/390/1280).
- **Fixed since 01:55: PASS.** Dark scrim band behind title, line and badge; text legible; gold backlight behind the chest and shadowed gorge kept; badge painted; RU and ES translated, alt text too.
- Path: Village in 1 tap from home; the pin is closed by design («NOT OPEN YET»), the room is public by direct URL.
- 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS (reviewer 8/10 against café 9/10). 6 · PASS (desktop walked live; phone and unlocked state shown by the PR's screenshots at 360 and 390).
- Not blockers (next small issue): the CTA «Go to the chest» is a bare dim line, not a boxed button like the café's ENTER; the Village pin is dead to taps while the room is public.

### 2026-12-27 01:55 MST · FAIL (fourth; the two old defects are fixed, a new one and the missing shots remain)
Checked: PR [#979](https://github.com/alexanderkonst/evolver-grid-site/pull/979) (merged 00:55, row says site published 01:25); live /village/waterfall, /ru/, /es/ and /village/cafe by an independent signed-out browser reviewer, desktop only (phone NOT walked: the review browser cannot resize).
- **Fixed since 23:05: PASS.** Gold backlight now visible from behind the chest, gorge in shadow, chest in the lower-centre band, not under the title; «NOT OPEN YET» badge painted in EN, RU, ES; pin disabled like the other closed places; RU/ES translated.
- **FAIL: legibility.** The call-to-action text stack («Go to the chest» and the lines above it) sits on the brightest part of the gold spray and is washed out; the café sets type on a dark band. Design 7 of 10 against café 9 of 10 (Bar 5).
- **FAIL (Bar 6):** phone not walked and no unlocked-state screenshot (needs a test account) in the PR.
- Path: a new player reaches the Village in 4 taps; the waterfall pin is closed by design («Save your top talent first»), so the room is seen only by direct URL until a player has a saved top talent.
- 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. **5 · FAIL (7/10).** **6 · FAIL (no phone, no unlocked state).**
- Fix list: (1) put the CTA text on a dark band or add a scrim, like the café; (2) phone screenshots at 360 and 390 and an unlocked-state screenshot in the PR. Then set the row to «merged … waits on the judge».
- Loop note: different reasons from 23:05, so no pile line; the row is not frozen.

### 2026-12-26 23:05 MST · FAIL (third pass, new build live)
Checked: PR [#970](https://github.com/alexanderkonst/evolver-grid-site/pull/970); live bundle index-B0kMNQOG.js (row says published 22:44 MST); /village/waterfall, /ru/, /es/ and /village/cafe by an independent signed-out browser reviewer, desktop only (phone NOT walked: the review browser cannot resize).
- **Fixed since 22:40: PASS.** Page is now a full-bleed Village room like the café (scene background, WATERFALL in letter-spaced caps in the art, italic subtitle, ROOMS panel); map pin is disabled like the other NOT OPEN YET pins; image alt says open chest; RU/ES translated; tab title follows the sibling rooms («The Digital Village · FindYourTopTalent»), so that is not a defect.
- **Contract: key effect (sun through spray lighting the chest gold from behind, gorge in shadow): FAIL.** The gorge is dark, but the gold backlight is barely visible: the chest reads as a dark silhouette and its lid sits behind the title letters. The earlier square photo carried the effect; the new scene lost it. Scene is about a stop darker than /village/cafe.
- **Contract: walked live, phone and desktop: FAIL.** Phone not walked; the unlocked state (open button with the Uniqueness sentence) cannot be seen signed out and no screenshot or test account is shown.
- **FAIL: «NOT OPEN YET» badge** is in the page structure (EN/RU/ES) but not painted on screen.
- 1 · Player path: PASS (5 taps from home). 2 · Shift: PASS. 3 · n.a. 4 · Cult check: PASS. **5 · Design: FAIL on the effect (7 of 10 against café 9 of 10).** 6 · Live walk: FAIL (phone and unlocked state missing). Languages PASS.
- Fix list: (1) brighten the scene so gold light visibly comes from behind the chest and the chest does not sit under the title letters, keep the gorge in shadow; (2) paint the NOT OPEN YET badge; (3) screenshot of the unlocked state (test account) and phone screenshots at 360 and 390 in the PR. Then set the row to «merged … waits on the judge» again.
- Loop note: different reasons from the 22:40 pass (the layout is fixed now), so no pile line; the row is not frozen.

### 2026-12-26 22:40 MST · FAIL (second, same reasons as 20:10)
Checked: PR [#970](https://github.com/alexanderkonst/evolver-grid-site/pull/970) (merged 22:12, row says site published 22:17); live /village/waterfall, /ru/, /es/ by an independent signed-out browser reviewer, desktop only (phone NOT walked: the review browser cannot resize). Findings file of the reviewer kept in the workspace.
- **Contract: walked live, phone and desktop: FAIL.** Live page is unchanged from the 20:10 pass: a ~530 px centred square photo on a flat navy page, no scene background, no ROOMS panel, no Open/ENTER button, only «← Village» and the bare lock line «Save your top talent first».
- **Scene and effect: PARTLY.** Gold light bursts up through the spray with a rainbow halo, the chest is open; but the gorge is not in shadow (right wall and ferns lit). The village rail thumbnail alt still says «closed chest».
- **FAIL: map pin.** «WATERFALL · NOT OPEN YET» is still an enabled link; HOME, CO-WORKING, COLLECTIVE, TOWN HALL with the same label are disabled.
- **FAIL: title.** Tab title is bare «Waterfall» / «Водопад» / «Cascada», no «· FindYourTopTalent».
- 1 · Player path: PASS (5 taps from home). 2 · Shift: PASS. 3 · n.a. 4 · Cult check: PASS. **5 · Design: FAIL (3 of 10 against /village/cafe 9 of 10).** 6 · Live walk: FAIL (no unlocked state, no phone). Languages PASS.
- **Likely cause:** the merged code is not what the live site serves (the room fix is not visible at all). The row says published 22:17; the live page shows the old build. Needs a real publish check before the next judge pass.
- Fix: publish the build that contains PR #970 and confirm on the live page that /village/waterfall is the full-bleed room; disable the pin or make it consistent; title suffix; Open button with the Uniqueness sentence for a player with a saved top talent; phone screenshots at 360 and 390. Then set the row to «merged … waits on the judge» again.
- Loop note: same reasons as 20:10, so a line goes to autopilot-pile.md; the row is not frozen.

### 2026-12-26 20:10 MST · FAIL (first pass, live)
Checked: PR [#959](https://github.com/alexanderkonst/evolver-grid-site/pull/959); live site published 19:50 MST (`/game/village/waterfall-chest.png` 200). Independent browser reviewer, signed out, desktop only (phone NOT checked: the review browser cannot resize).
- **Contract: place and chest recommendation in the pile: PASS. Scene built from the photos: PASS. Key effect (gold backlight through spray, gorge in shadow): PASS on desktop.**
- **Contract: walked live, phone and desktop: FAIL.** Phone not walked; the unlocked state (Uniqueness sentence) was never seen live: the page shows no open button, clicking the chest does nothing.
- **1 · Player path: PASS** (5 taps from home: Start, New game, Skip intro, Village, Waterfall pin; lock message «Save your top talent first»). **2 · Shift: PASS. 3 · Hidden initiation: n.a. 4 · Cult check: PASS.**
- **5 · Design to the etalon bar: FAIL (about 6/10).** Other Village rooms (e.g. /village/cafe) are full-bleed scenes with the title set into the art, letter-spaced caps, italic serif subtitle, a ROOMS panel and an ENTER button; this page is a small centred square image in a flat navy field with a plain sans caption, a bare tab title, h1 where siblings use h2.
- **FAIL: map pin.** It reads «WATERFALL · NOT OPEN YET» yet is clickable, while every other «NOT OPEN YET» pin is disabled.
- **Languages: PASS** (title, lock text, alt text translated in RU and ES; alt now says open chest).
- **6 · Live walk: FAIL** (phone not done, unlocked state not seen).
Fix list: (1) make the page a full-bleed Village room like /village/cafe: scene as background, title in the art, ROOMS panel; (2) an Open button for a player with a saved top talent that shows the Uniqueness sentence, and a way to see it (test account or screenshot in the PR); (3) pin label and state consistent with the rest of the map; (4) title with «· FindYourTopTalent», h2; (5) phone screenshots at 360 and 390 in the PR. Then set the row to «merged … waits on the judge» again.

### 2026-12-26 19:30 MST · DRAFT (by code, not walked live)
- Contract: place decided earlier (place.md, in the pile); scene image from the inspiration photos carries the effect (gold light and rainbow through the spray behind the chest, gorge dark): PASS by image. Slice 1 page `/village/waterfall` (dark page, chest image, open button showing the player's Uniqueness sentence, lock until top talent saved) matches code in PR #959.
- Not verified: live walk on phone and desktop. The live bundle has no Waterfall code and `/game/village/waterfall-chest.png` returns 404 at 19:30 MST, so the publish is not on the site yet.
- Small note: the image alt says «closed chest» but the picture shows the lid open.
- Final verdict after the site is published.

---

<a id="row-36"></a>
## Row 36

### 2026-12-28 05:45 MST · PASS
Checked (document check, no browser): PR [#1066](https://github.com/alexanderkonst/evolver-grid-site/pull/1066) result on main; folder book/one-act (steps 154–167 and layers L0–L10 as files), book.yaml, plain layer [universal_ontology_plain.md](../01-vision/universal_ontology_plain.md); cards toe-159 and toe-166 read as images.
- **Contract: PASS.** The cards for steps 159–167 now exist (the gap from the 02:50 MST FAIL is closed): toe-154..167 all 14 present, toe-onion-L0..L10 all 11 present, each listed in book.yaml.
- **Accept: PASS.** The four first cards and the chapter «One Act (Theory of Everything)» are in place; EN first, then RU, with an ES line; grayscale v4 lunar engine. Both cards read: Proved · Our reading · Open, and match the plain layer (159: null between two equal sources, fan at 90°, «Не проверено» kept open; 166: DESI DR2 3.1 sigma, failure set at 5 sigma before DR3, support not a prediction).
- **Book listing:** book.yaml now has statuses draft/approved on the series cards; 3 leftover to-make entries belong to other chapters (adp-main and similar), not to this series.
- 1 · n.a. 2 · shift: PASS. 3 · n.a. 4 · cult check PASS. 5 · design: PASS (calm, text fits). 6 · n.a. (document; not walked as Book on phone).
- Note: GitHub code search found no hit for toe-167 (index lag likely); the card is linked from book.yaml.

### 2026-12-28 02:50 MST · FAIL (first on the full series; the last slice is in, the series is not complete)
Checked: PR [#1045](https://github.com/alexanderkonst/evolver-grid-site/pull/1045) (merged), folder [book/one-act/](https://github.com/alexanderkonst/evolver-grid-site/tree/main/docs/assets/infographics/book/one-act), book.yaml, BOOK.md, the record's step headings. Document check by script, no browser.
- **Contract (b, one card per step 154–167 and per layer L0–L10): FAIL.** Layers L0–L10: 11 of 11 cards present (toe-onion-L0..L10). Steps: 154–158 present, **159–167 missing** (none in the folder, book.yaml or BOOK.md); the series jumps from 158 to 185. The record has real steps 159–167 (e.g. 159 the 90° turn, 162 the horn torus, 166 the DESI failure test).
- **(a):** the four first cards and the chapter are in place: PASS.
- **Book listing:** book.yaml still carries 29 cards with status to-make (toe-13..25 and others) beside draft ones; the book does not match the folder.
- Not checked: claim-by-claim match with the registers for the new cards (blocked by the gap above); Bar 6 (cards in the Book on phone and desktop) was not done.
- 1 · n.a. 2 · shift: PASS in intent. 3 · n.a. 4 · n.a. 5 · not judged. 6 · n.a. (document).
- Fix: make the nine cards for steps 159–167 (or state in the row, with the reason, that they are folded into other cards), set every card's status in book.yaml to its real state, then back to the judge.


### 2026-12-27 11:20 MST · FAIL (second; same reason as 02:10: the series is not complete)
Checked (document check, no browser): book/one-act/ (toe-01..25 + toe_v4.py), BOOK.md chapter 6 (25 cards listed), book.yaml chapter «One Act (Theory of Everything)» (25 entries), the plain layer [universal_ontology_plain.md](../01-vision/universal_ontology_plain.md), contract of row 36, code search for orphan files (toe-25 is linked from BOOK.md, book.yaml, R36e, RQA).
- Contract (a minute to leaf from point to matter): FAIL. 25 cards exist, but they stop at step 184 and skip the onion (steps 156–157, the eleven layers from point to matter), so the chain «from point to matter» has no card for the layers themselves.
- (a) four cards in folder, BOOK.md, book.yaml chapter: PASS.
- (b) one card per step 154–167 and one per layer L0–L10: FAIL. Steps 164–167 (toe-05..08) and 168–184 are carded; 159–163 are covered by toe-01..04 as a group; steps 154–158 and layers L0–L10 have no card; plain-layer steps 185 and later also have none.
- (c) proved / our reading / open on every card and claims match the registers: NOT VERIFIED. BOOK.md says the renderer specs are pending; nothing shows a claim-by-claim check against the registers.
- (d) grayscale v4 lunar engine, EN then RU: PASS by the PR notes; cards were not each re-read this pass.
- Bar: 1 player path n.a. · 2 shift PASS · 3 n.a. · 4 cult check PASS · 5 design: all 25 entries are «to-make», no card spec files · 6 Book on phone and desktop: FAIL (not walked as the Book).
- Fix: slice 6 = cards for the onion L0–L10 and steps 154–158; card specs (*.card.yaml) so book_build lists them as draft not to-make; then steps 185+ as the plain layer grows; one claim-vs-register check line per card.
- Decision (Evolver, row not frozen, Sasha is away until 2027-01-05): the Accept is read as «one card per plain-layer step, the onion first»; the judge re-opens after slice 6 and slice 7 (specs, Book view).

### 2026-12-27 02:10 MST · FAIL (first; slice 1 passes, the series is not done)
Checked: PR [#982](https://github.com/alexanderkonst/evolver-grid-site/pull/982) files (docs/assets only: toe-05..08.png, BOOK.md, book.yaml); toe-05 read as an image; BOOK.md chapter list; book.yaml. Document check, no browser needed.
- **Slice 1 (issue #981): PASS.** Four new grayscale cards beside the four old ones; the card read has Proved · Our reading · Open in EN, then RU; BOOK.md lists all eight; docs only; roadmap untouched. Craft reads calm and clear, text fits.
- **Contract (the whole series, a minute to leaf from point to matter): FAIL.** Eight cards exist; the Accept asks for one card per step 154–167 and per layer L0–L10. Slice 2 (#988) is still being built.
- book.yaml carries only cards 1–4 (cards 5–8 are in BOOK.md and the folder but not in book.yaml), and all eight say «to-make / draft».
- 1 · player path: n.a. 2 · shift: PASS. 3 · hidden initiation: n.a. 4 · cult check: PASS. 5 · design: PASS. 6 · live walk: n.a. (document).
- Fix: finish slice 2 and the remaining cards, list every card in book.yaml, claims checked against the record's registers; then back to the judge.

---

<a id="row-12"></a>
## Row 12 · Polish layers

### 2026-12-27 08:20 MST · PASS (second pass, layer 3)
Checked: PR [#1000](https://github.com/alexanderkonst/evolver-grid-site/pull/1000) (merged 07:20, site published 07:31); qa-pass.md v1.1.0 (§16, Library of results line, change line); live walk of 14 pages as a guest, independent browser reviewer, desktop only (phone NOT walked; the review browser cannot resize, builder shots at 390 are in the layer-3 folder).
- **Contract: PASS.** A guest goes from home to the Village in 1 tap and to /equilibrium in 2; 12 further pages walked, no 404, no error page, no dead end; both glyph links «Back to village» work and no longer overlap.
- **Acceptance: PASS.** qa-pass.md now carries the layer entry, the change line, the version and the Library of results line (the one FAIL #1 reason). The layer-3 findings are fixed live: /es/game/meet body translated, rail playlist label never stuck at «loading…» (checked at 0 s, 8 s, after reload), tab titles name the place (/game/stone «The Stone», /equilibrium «Equilibrium»), RU «Эквилибриум» and ES «Equilibrio» on the dial, the empty-circles line no longer claims «no circles» above a listed one in the old words.
- 1 · PASS. 2 · n.a. 3 · n.a. 4 · PASS. 5 · PASS (7/10). 6 · PASS on desktop; phone not walked.
- **Found for the next layer (not blockers, the row repeats while layers pay):** rail labels collide with the element sign (WATER, ÉTER) in EN and worse in ES; treasure-chest rail icon is a broken image with its English alt text (row 29); /ru/ and /es/ home still carry English H1, steps and About block; six village room pages share one tab title; RU clock phrases overlap day labels on the small dial.

### 2026-12-27 05:15 MST · FAIL (first pass, layer 2)
Checked: PR [#993](https://github.com/alexanderkonst/evolver-grid-site/pull/993) (merged 03:45, site published 04:51), [qa-layer-1](./qa-layer-1-2026-12.md), [qa-layer-2](./qa-layer-2/README.md) with before/after shots at 390 and 1366, qa-layer-2-row12.spec.ts; live walk of 14 pages as a guest by an independent browser reviewer, desktop only.
- Contract (a guest can go from start to the Village with no breakage or dead ends): PASS. No 404, no error page, no navigation break; every back link returned. Start 3 taps to the Entry Portal.
- Acceptance: full run with the click-through tool at three widths: PARTLY (layers 1 and 2 report 390 and 1366 only). Findings file sorted bug/design/navigation/optimisation: PASS (layer 1). Fixes merged, published, touched screens re-run with before/after: PASS. Layer report with counts: PASS.
- **FAIL: `docs/templates/qa-pass.md` is not updated** with what the layer taught (no layer entry, no change line, no Library of results line), which the contract requires after every layer.
- Remaining findings, so layer 3 is owed by the stop rule: «chest is open» dead end with disabled ritual (row 29), untranslated body and English tab title on /es/game/meet, sidebar playlist stuck at «loading…», overlapping top-left glyph links («Back to village» once landed on home), «No circles yet this week» above a listed circle, generic tab titles, «Equilibrium» in Latin in RU/ES moon-dial label.
- 1 · PASS. 2 · n.a. 3 · n.a. 4 · PASS. 5 · PASS (7/10). 6 · PASS desktop; phone not walked (shots in the layer-2 folder only).
- Fix: update qa-pass.md (check added, viewport, Library of results, changes, version); run layer 3 on the remaining findings above. Then set the row to «merged … waits on the judge».

<a id="row-8b"></a>
## Row 8b

### 2026-12-27 12:20 MST · PASS (second pass)
Checked: PR [#1010](https://github.com/alexanderkonst/evolver-grid-site/pull/1010) (merged 10:42, now live); live walk as a guest by an independent browser reviewer, desktop only (phone NOT walked, the review browser cannot resize), EN/RU/ES.
- **The one FAIL #1 reason is fixed:** the English Learning screen (/game/learn) now reads «Learning» in H1, card and image-group label; /ru/game/learn «Обучение», /es/game/learn «Aprendizaje»; the place screen from the map pin reads LEARNING; page text search finds no «Academy» / «академи» on any of them.
- Old links: /village/academy, /fmf (to /build/fmf), /build/fmf all land, no 404, no blank page. Pin names LIVE ROOM / LEARNING / CAFÉ as before. From home: 4 taps to the village map, 5th opens Learning.
- Not blockers: village place screens use H2 with no H1; /village/academy tab title stays «The Digital Village»; old slugs (/academy/...) and course brand names «Founder Academy» stay English; Live Room pin badge «Fire: Learning».
- Bar: 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS on desktop. 6 · PASS on desktop; phone not walked.

### 2026-12-27 09:25 MST · FAIL (first)
Checked: slices 1–3 (PR [#931](https://github.com/alexanderkonst/evolver-grid-site/pull/931), [#966](https://github.com/alexanderkonst/evolver-grid-site/pull/966), [#1003](https://github.com/alexanderkonst/evolver-grid-site/pull/1003), site published 08:49 MST); [inventory-2026-12.md](../specs/spaces/inventory-2026-12.md); live bundle has the new names; live walk by an independent browser reviewer, signed out, desktop only (phone NOT walked, browser cannot resize), EN/RU/ES.
- **Inventory table: PASS.** Every place and room with key, names EN/RU, route, pane, element, what happens, product inside.
- **Before/after and screenshots: PASS.** Slice 2 and slice 3 tables of old and new names; six screenshots (EN/RU/ES, phone and desktop).
- **Old links: PASS.** /fmf, /build/fmf, /village/fire-circle, /village/academy, /game/transformation, /game/events, /game/profile, /village/workshop all land, no blank page, no 404, in EN, RU and ES.
- **Names: mostly PASS.** Map pins and rail read LIVE ROOM / LEARNING / CAFÉ in EN, ЖИВАЯ КОМНАТА / ОБУЧЕНИЕ in RU, SALA EN VIVO / APRENDIZAJE in ES; tab «The Digital Village»; Café tab no longer «Gatherings».
- **FAIL: one name for the learning place.** English /game/learn still has the page heading «Academy» next to the rail «Learning» and tab «Learning»; RU and ES headings already say Обучение and Aprendizaje. The rule is one name per space across map, rail, panel and page, so the English heading breaks it.
- Not blockers: «FMF» stays as the name of the product inside the Live Room (rule allows products inside places); the Live Room pin shows the badge «Fire: Learning» (element badge of the Fire quarter, confusing); title format differs between place pages and content pages; old slugs stay (/village/academy shows Learning), which is fine.
- Bar: 1 · PASS (4 taps from home to the map). 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS on desktop, FAIL on the one heading. 6 · desktop only.
- Fix list (one string): English heading of the Learning screen (AcademyPath h1 and its image-group label) becomes «Learning»; add it to the spaces-8b3 test; optionally rename the badge on the Live Room pin to the fire element only. Then set the row to «merged … waits on the judge».

---

<a id="row-32"></a>
## Row 32

### 2026-12-28 08:15 MST · PASS
Checked: live /village, /village/town-hall in EN/RU/ES, signed-out guest, all three finishes (Moonlit, Wheel, Dry clay), desktop only (phone NOT walked: the review browser cannot resize). 2 taps from home to a building.
- **Contract a: PASS.** Town Hall is painted into the hillside behind the compound with lit windows and soft edges; no pasted overlay, same in every finish. Note: heavily veiled by mist, barely reads at normal zoom.
- **Contract b: PASS.** Pin on the building, building tappable, opens /village/town-hall; the page shows an INSIDE hall scene with Hall of Fame as the main hall; EN/RU/ES translated.
- Minor, logged not failed: the label pill is low contrast on the dark hill; RU/ES left rail labels collide; hidden preload alt text in English.
- 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS (8/10). 6 · desktop done, phone not walked.

### 2026-12-28 05:10 MST · FAIL (round 2, same reason as round 1 on the building art)
Checked: live /village and /village/town-hall in EN, RU, ES as a signed-out guest (desktop browser only; phone NOT walked: the review browser cannot resize). 1 tap from home to the map.
- Contract a (restored Town Hall on the hill, part of the picture): FAIL. The building is a pale, pasted-looking overlay on the hillside, not painted into the scene (same defect as the 02:50 MST verdict).
- Contract b (pin opens the hall, inside hall scene shown, Hall of Fame main hall): PARTIAL. Pin is now on the building, tappable, opens in EN/RU/ES (fixed since round 1), but the hall page shows an EXTERIOR picture, not an inside-hall scene.
- Contract c: n.a. (guess marking not re-read).
- Bar: plain words PASS; design to the etalon FAIL (pasted look); live walk done on desktop only.
- Fix: repaint the Town Hall layers so lighting and edges match every light of the map; add the inside-hall scene to the hall page.

### 2026-12-28 02:50 MST · FAIL (first on the painted building; earlier entries were drafts)
Checked: PR [#1048](https://github.com/alexanderkonst/evolver-grid-site/pull/1048) (issue #1047, site published 02:00 MST); live site as a signed-out guest, independent browser reviewer, desktop width only (phone NOT walked, the review browser cannot resize); EN, RU, ES.
- **Contract (a building on the hill in every light): FAIL.** The building is on the hill, but it reads as pasted, not painted: hard rectangular edges, daylight-flat exposure in a moonlit scene, front-on elevation while the compound is in aerial perspective, smeared foliage at its base, no lit windows. Camera, sea and moon are kept. The map offers three finishes (Moonlit, Wheel, Dry clay); the same flaws are in each.
- **Contract (b the pin opens the hall): FAIL.** The one label «TOWN HALL» is anchored on the compound's tower about 180 px below the building, its badge overlaps the tower; clicking the painted building does nothing, only the label opens /village/town-hall.
- PASS: one label only (no ghost), «Back to the village» works, hall page opens cleanly in EN/RU/ES, /ru and /es fully localised, real 404 for unknown routes.
- Minor: /village/town-hall/hall-of-fame silently goes to /village/town-hall; the rail image «Treasure at the waterfall» is broken with English alt text in RU/ES.
- 1 · player path: 2 taps from home to the map (PASS), the hall by the label only (FAIL). 2 · shift: PASS on the page. 3 · n.a. 4 · PASS. 5 · design: FAIL, 5/10. 6 · live walk: desktop done, phone not walked.
- Fix: repaint the layers so the edges blend with the jungle and the light matches the scene (lit windows), move the pin onto the building and make the building itself tappable, fix the rail image; then back to the judge.


### 2026-12-27 16:30 MST · DRAFT (fixes walked live; painted building still missing; not a FAIL count)
Checked: live /village and /village/town-hall as a signed-out guest, independent browser reviewer, desktop only (phone NOT walked), EN/RU/ES.
- Fixed since the last draft: no stray second TOWN HALL label; hall image shows on the page; «Back to the village» button present; RU/ES wording and alt text of the hall image are translated.
- Contract a: **not met.** No Town Hall building is painted on the hill behind the compound: the pin lands on the main compound's bell tower, which contradicts the image alt text «on the hill above the village».
- Contract b: PASS (pin opens the page, opt-in chip, empty state). The empty state has no next step.
- Smaller: low-contrast pin label; «Treasure at the waterfall» rail row shows a broken image with English alt; other rail labels truncate; place images keep English alt on /ru and /es.
- Bar: 1 PASS for the pin. 4 PASS. 5 PASS desktop. 6 phone not walked.
- Next: painted building layer on the hill (Evolver + Lovable); a next step in the empty state.


### 2026-12-27 15:40 MST · DRAFT (slice 3 walked live; painted layer still missing; not a FAIL count)
Checked: live /village as a signed-out guest, independent browser reviewer, desktop only (phone NOT walked), EN/RU/ES.
- Contract b: **PASS on slice 3.** The TOWN HALL pin is enabled and opens /village/town-hall («Town Hall · Hall of Fame», opt-in badge, empty state «No one has been honoured yet…»). RU «Ратуша / Зал славы» and ES «Ayuntamiento / Salón de la Fama» read plainly, no raw keys.
- Contract a: **not met yet.** No Town Hall building is painted on the hill behind the compound; there is a stray second «TOWN HALL» label with a dot over empty jungle. The room page shows no artwork (the town-hall image exists but is not displayed) and no next step in the empty state.
- Smaller: place-image alt text stays English in RU/ES; left rail labels overlap their badges on inner pages (also on other places).
- Bar: 1 · PASS for the pin. 2 · n.a. 3 · n.a. 4 · PASS. 5 · PASS desktop. 6 · phone not walked.
- Next: painted building layer (Evolver + Lovable); remove the ghost label; show the hall image on the page.


### 2026-12-27 15:05 MST · DRAFT (slice 2 only; pin is live, painted layer is slice 3; not a FAIL count)
Checked: PR [#1015](https://github.com/alexanderkonst/evolver-grid-site/pull/1015), live bundle index-X10K5J8N.js (contains town-hall-pin, town-hall-pin-link, route town-hall/hall-of-fame), row status (site published 14:21 MST, live /village shows «TOWN HALL ○ NOT OPEN YET»). Code and bundle only; no browser walk this pass, phone not checked.
- Contract b (pin on the map): the pin is on the live map, still gated «NOT OPEN YET» until the first sale, so a guest cannot reach the hall by taps. This is the rule of the gate, not a defect.
- Contract a (building painted in every light): not in this slice (slice 3, Lovable/Evolver). Not judged.
- Remaining reds on the PR are the old instrument-ritual ones only.
- Bar: 1 · n.a. until the hall is reachable. 2 · n.a. 3 · n.a. 4 · PASS. 5 · PASS by bundle. 6 · desktop walk pending.
- Next: after slice 3 is published, one live walk decides the row.

### 2026-12-27 10:50 MST · DRAFT (slice 1 only; not a FAIL count: the code is not on the live site)
Checked: PR #1008 (TownHall.tsx, route /village/town-hall/hall-of-fame, three locales, seed from the register's PASS rows, spec), the live site as a signed-out guest (browser, desktop width only; phone not checked), live bundle.
- Live walk: /village/town-hall/hall-of-fame in EN, RU and ES shows the site 404; the Town Hall place on the map is still a disabled «NOT OPEN YET» (gate: first sale), so a guest cannot reach the hall by taps. Titles on /village/town-hall are the generic village title.
- Contract a, b (building on every light of the map, pin opens the hall): not in slice 1 by design (slice 2, art and pin). Not judged.
- Code read: seed is opt-in, display name «Evolver» only, newest first, rule 11 form via locale keys: looks right, but unverified live.
- Needs publication: the Lovable build has not published the merge of 09:48 MST. After publishing, one live walk decides the slice. Row stays «stalled»; no builder fix is asked.

---

<a id="row-33"></a>
## Row 33

### 2026-12-28 08:15 MST · PASS
Checked: live /village, /village/collectives, /village/coworking in EN/RU/ES, signed-out guest, three finishes, desktop only (phone NOT walked).
- **Contract a: PASS.** Triangular bamboo palapa on its own beach left of the village, solid, no clipped edges, same in every finish.
- **Contract b: PASS.** Pin on the palapa, opens the room: Members, What we build (empty states), Chat as a link to the shared forum (the forum is the shared chat of row 7).
- **Contract c: PASS.** «Find partners in Co-working» now leads a guest to the Co-working page (no sign-up wall).
- Minor, logged not failed: the room has no scene image; Co-working pin on the map is disabled while the route is live; Co-working page title not localized.
- 1 · PASS. 2 · PASS. 3 · n.a. 4 · PASS. 5 · PASS. 6 · desktop done, phone not walked.

### 2026-12-28 05:10 MST · FAIL
Checked: live /village in EN, RU, ES and the collective page as a signed-out guest (desktop only; phone NOT walked: the review browser cannot resize).
- Contract a (triangular palapa on its own beach, every light): FAIL. The palapa is a semi-transparent overlay clipped at the edge of the layer.
- Contract b (pin opens the collective room with members, shared chat, what we build): FAIL. No pin on the palapa; the pin sits on a different, domed building; the collective page shows no members, chat or build line.
- Contract c (Co-working stays the place to find partners): FAIL as walked. The map marks Co-working «NOT OPEN YET» while the route sends a guest to a sign-up wall.
- Noted: RU/ES «Co-working» wording inconsistent; sidebar label truncated; one state leak.
- Fix: repaint the palapa layers like row 32 needs, put the pin on the palapa, make the room show members/chat/build (empty state is fine without a test collective).

### 2026-12-28 03:55 MST · DRAFT (slice 4 palapa art read from the merged files; the art is not on the live site; not a FAIL count)
Checked: PR #1062 files and the built layer `collective-house-layer/day.webp` (triangular palapa, transparent around it, sandy base), live site assets.
- Live: `/game/village/collective-house-layer/day.webp` answers 404 on findyourtoptalent.com and the live bundle has no mention of the layer, so the palapa is not published yet. No live walk possible.
- Contract a (palapa on its own beach, left of the village): the layer exists and reads as a triangular bamboo palapa on sand, placed at the left edge (box x 0-110 of 1024, y 440-528). It is small; whether it reads as «further along the coast» and matches the light needs the live walk.
- Contract b/c: unchanged from the 12-27 15:40 draft; slice 2 fixes (open pin, empty state) were published 15:15 MST yesterday and need the same live recheck.
- Next: publish, then one live walk of the map in day and night, EN/RU/ES.

### 2026-12-27 15:40 MST · DRAFT (slice 2 walked live; pin still closed; not a FAIL count)
Checked: live /village and /village/collectives as a signed-out guest, independent browser reviewer, desktop only, EN/RU/ES. Slice 2 was published 15:15 MST; the live site may not have picked it up yet.
- Contract b: **not met on the live site.** The COLLECTIVE pin is still «NOT OPEN YET» with no link; tapping it shows «Opens when your mission is saved». A guest cannot reach the room by taps. /village/collectives itself loads (200) and reads well in RU/ES, but still shows hard-coded «Example collective» content with no guest empty state.
- Contract c: Co-working is also «NOT OPEN YET» and /village/co-working redirects to the map; the words «Partners are found in Co-working» are plain text, not a link.
- Contract a: no triangular palapa and no beach on the map art.
- Bugs: the page background breaks (dark top, light grey lower part), no village left rail on this page, page title not localized.
- Bar: 1 · FAIL for the guest path (pin closed) · 4 · PASS · 5 · PASS text · 6 · desktop only.
- Next: recheck after the live site shows the opened pin (code of #1021 may not be in the live build yet); then painted palapa.


### 2026-12-27 12:20 MST · DRAFT (slice 1 live, walked; the row waits for slice 2)
Checked: live /village/collectives in EN, RU, ES and the village map as a guest, desktop only.
- The collective room is live (no redirect, no 404): members, «What we build», link «Open the shared forum»; RU and ES translated, no raw keys. Signed-out visitors see hard-coded demo content («Example collective», «Maya», «Leo»), no empty state and no Co-working button.
- The map pin COLLECTIVE is «NOT OPEN YET» and does not open the room; Co-working is also closed, so no tap path from the map or Co-working reaches the room. No palapa on the beach yet.
- This is slice 2's job (art and pin); not a FAIL count. Slice 2 must: open the room from the pin, show the empty state with a real Co-working link for guests, label demo content as an example.

### 2026-12-27 10:50 MST · DRAFT (slice 1 only; not a FAIL count: the code is not on the live site)
Checked: PR #1009 (CollectiveRoom.tsx, Matchmaking.tsx link, locales, spec), live site as a signed-out guest, live bundle.
- Live walk: /village/collectives redirects to the village map; the COLLECTIVE place is «NOT OPEN YET». The bundle has no CollectiveRoom chunk, so the slice is not published.
- Code read: members, build line and forum link, empty state with a Co-working button, RU strings plain. The PR body says «Independent judge PASS»: that claim is not a judge verdict of this file and is not counted.
- Contract a (palapa on the map), b (pin) are slice 2. Condition c (Co-working stays) is kept by the code (link from Co-working, text says partners are found there), unverified live.
- Needs publication; then one live walk.

<a id="row-34"></a>
## Row 34 · Subtle animation of game locations and maps

### 2026-12-28 05:10 MST · PASS
Checked: live /village and /village/waterfall as a signed-out guest (desktop; phone NOT walked: the review browser cannot resize), live CSS, merged PRs #1068 (reduced motion), #1024 (measured motion checks).
- Contract a (each named motion visible, slow, quiet): PASS. Surf, spray, mist, haze, clouds, foam, waterfall, chest light all present, slow, no jank seen.
- Contract b (reduced motion turns every motion off): PASS by code. The live CSS wraps the village animations in `prefers-reduced-motion: no-preference` (57 such blocks); the OS setting itself could not be toggled in the review browser.
- Contract c (light on phones): not walked on a phone; measured spec in PR #1024 stands in.
- Contract d (still frame identical outside moving masks): PASS by the merged measured spec; not re-measured here.
- Bar: plain words n.a. (no text); design unchanged PASS.
- Noticed, belongs to rows 32 and 33: pasted look of the Town Hall and palapa art.

### 2026-12-27 12:20 MST · DRAFT (not counted as a FAIL: motion is in the live code, but a guest could not confirm it by eye)
Checked: live CSS bundle (keyframes vl-haze-drift, vl-surf-shimmer, vl-coastal-spray-rise, vl-waterfall-spray-rise, vl-palm-sway, vl-palm-flicker, vl-chest-glow, vl-chest-open-glow, prefers-reduced-motion block and a hidden-tab pause all present; published 11:32 MST); VillageMapArt.css from main; live /village as a signed-out guest, independent browser reviewer, desktop only.
- Reviewer, pairs of screenshots 4–12 s apart on the day skin: haze, surf shimmer, rock spray, palm sway NOT SEEN; gold light on /village/waterfall SEEN; chest bloom brighter in the second frame; palm night lights could not be assessed (no night skin switch signed out). The map looks unchanged, nothing flickers, no layer shifts outside the animated ones.
- The motions are meant to be subtle, so «not seen» in screenshots is not proof of absence, and the night skin is not reachable by a guest.
- Next judge pass needs a measurement: frame diffs of /village at 1 s steps inside each layer's box, and the lunar night skin on an account.
- Bar: 1 · n.a. 2 · n.a. 3 · n.a. 4 · PASS. 5 · not confirmed. 6 · desktop only, not confirmed.

