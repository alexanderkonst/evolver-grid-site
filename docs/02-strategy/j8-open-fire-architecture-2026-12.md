# J8 «Meet Sasha first»: roast and new architecture

Status: Evolver's draft, 2026-12-20 13:20 MST, on Sasha's ask. Roadmap row 27. Kind: his decision (no 1:1 calls for every player) + Evolver's architecture *(guess where marked)*.

## Sasha's words (verbatim, 2026-12-20 13:14 MST)
«Meet Sasha first - эта идея что игроку нужно встретить Сашу оч странная и я не хочу чтобы каждый игрок созванивался со мной, это безумие. Продумай как это сейчас у нас, почему именно так реализовано, в чем глубинное ЗАЧЕМ, и прожарь. Сделай новую концептуальную архитектуру и обнови. Поставь это документированно в роадмэп.»

## 1. How it is now
- Journey step 8 (`src/data/journeyModules.ts`, id `webinar`, J8), place Academy: headline «Meet Sasha first», button «Book a time with Sasha» → his personal 1-hour cal.com page (`FMF_MEET_FIRST_URL` in `src/data/fmfSession.ts`). Done when the player presses «I met Sasha». Next step: FMF (J9).
- Every player who walks the path is sent to a private hour with Sasha before FMF.

## 2. Why it was built this way (history)
- J8 was born as **the webinar**: «a live room of peers · show up live · you heard and were heard, in real time · first live event» ([game_of_being_you.md](./game_of_being_you.md) §14, line «8 Webinar»). The Nov 4 2026 webinar was its only instance.
- On 2026-11-25 the past Nov 4 surfaces were removed (#469). The step kept its id `webinar`, and the empty slot was filled with a generic booking link to meet Sasha (`FMF_MEET_FIRST_URL`, «undated»). It was a stopgap that became the design; nobody decided «every player calls Sasha».
- [product-map.md](../templates/product-map.md) still lists J8 as «waits for Sasha's plan», with no shift.

## 3. The deep WHY of step 8
Before a person commits money and three days (FMF), they need:
1. **Trust in a living person and a living circle**, not a website.
2. **A fit check both ways**: is this for me, am I ready.
3. **Being heard once**, a real question answered.
4. **One step they choose themselves**, so FMF starts from motion, not from a pitch.
Sasha's hour was a way to give all four. It is one way, and it does not scale.

## 4. Roast
- **Does not scale.** Every player becomes an hour of Sasha's life. 100 players = 100 hours, before anyone paid. The founder turns into the bottleneck of his own game.
- **Breaks the game's promise.** The game says the person finds themselves; step 8 says «first, go to the boss».
- **Dead end now.** Sasha is off to 2027-01-05; the step points to a calendar he does not keep.
- **Wrong signal.** A free private hour before a $-priced circle teaches «the real value is talking to Sasha», which cheapens FMF and the paid session.
- **Self-reported done.** «I met Sasha» is one button; nothing is checked, nothing stays.
- **Name and code lie.** id `webinar`, place Academy, text «Meet Sasha», link «co-working». Three different ideas in one step.
- **Twin of J9.** Both end in «one step to take» (the open point (d) in §14 «J8 and J9 choices are near-twins»).

## 5. New architecture: «Before FMF: video, questions, ready?»

Sasha 2026-12-20 13:34 MST: «что за открырый огонь, be real». Name «open fire» dropped as fluff (same fate as the parked «Fire Circle»). Plain name only.
One-to-many, always open, Sasha appears where one hour serves many.

| Layer | What the player does | Who carries it | Sasha's time |
|---|---|---|---|
| A. Hear the story | Watches one short recorded talk: why this game exists and what FMF changes (from his ten trainings) | recording, unlisted video | 0 (once) |
| B. Ask anything | Asks My AI (Evolver) any question about the method, FMF, price, fit; answers come from the corpus, with the honest «I don't know, it goes to Sasha's pile» | My AI | 0 |
| C. Group call (optional) | A free 45-min group call once per moon cycle, only if a host other than Sasha exists; without a host this layer is off, on the FMF Planning day (dates from `fmfSession.ts`), many players at once, cameras optional | Sasha or a host from the collective | 45 min per moon for everyone |
| D. Readiness rite | Answers «Am I ready to commit to FMF?» → **Да** opens J9; **Пока нет** keeps the door, retry once per moon (same mechanic as rite 4.1) | the game | 0 |

- **Done when:** A watched + D answered. B and C are open, not required, so a player is never blocked on a calendar.
- **Shift (rule 11):** Когда я думаю, вступать ли в круг · Было: мог только поверить сайту или просить час у основателя · Стало: могу сам увидеть, спросить и решить, готов ли я.
- **Sasha 1:1** stays only as the paid session in the shop. Never a journey step.
- **J8 ≠ J9:** J8 ends in a decision (ready / not yet); J9 ends in a real step for the week. The twin is gone.
- **During the leave:** A, B, D work with no Sasha. C is off.

## 6. What changes in the build
1. `journeyModules.ts` step 8: new headline, silhouette, verb, quest; link to the talk, not to cal.com; done = talk + rite.
2. Rename id `webinar` → `open-fire` with a redirect from the old path *(guess)*; tests follow.
3. `FMF_MEET_FIRST_URL` no longer used in the journey; keep the constant only for the paid session if the shop needs it.
4. Open fire dates from the FMF moon dates, one source.
5. Product map: J8 gets its shift line.
6. Judge checks the six-check bar: path, shift, hidden initiation, cult check, design, browser walk.

## Built 2026-12-20 (issue #816, Evolver)
- `src/data/journeyModules.ts` step 8: headline «Know if you are ready for FMF», no link to cal.com; the task is the rite in `src/components/game/ReadyForFmf.tsx`, data in `src/data/j8Readiness.ts`.
- Done = «I watched it» + «Yes». «Not yet» is kept on the device until the next Planning day, then the question reopens. B (Ask My AI, `/game/your-ai`) is always one tap away; C is coded and off (`J8_GROUP_CALL = null`) until a host other than Sasha exists.
- `FMF_MEET_FIRST_URL` is deleted. The FMF page bridge «Want to meet me first?» became «Not sure yet?» and points to this step; the page's pending CTA falls back to this step too.
- Left out on purpose: the id rename `webinar` → `open-fire` (touches the victory rows and six tests; the name «open fire» was dropped anyway), and a server-side «not yet» (device only for now).
- Layer A is a stand-in: the 6-minute methodology overview already on the Private Session page (English). Which talk is the real one stays in the pile.

### Fix after the judge FAIL 2026-12-20 20:50 MST ([verdict](./judge-verdicts.md#row-27))
- **Signed out, «Yes» opens FMF.** J8 (`webinar`) is a guest-playable step (`GUEST_STEP_IDS` in `src/lib/guestModule.ts`): «Yes» and the 1–10 are kept in this browser, the step's outro shows, and its «Open FMF →» link goes to step 9. The «Save your character» card comes after, under the outro, and carries the answer into the account when the link is opened.
- **RU/ES.** The card (`village.guestSave.*`) and the FMF page body (`fmfPage.*`, dates through `formatFmfDates(d, lng)`) are translated; `src/data/__tests__/j8Locales.test.ts` fails if a key is missing or still English.
- **Learn path.** `/game/learn` carries a card for step 8 under the book card (`data-testid="academy-j8"`).
- **«Next on your path: FMF…»** on the step 8 Intro is a link to step 9 (`DOOR_STEPS` in `src/data/moduleOpens.ts`).
- **Label.** The caption reads the real length, `5:50` (`J8_TALK.length`), not «6 min».
- **My AI on step 8.** The instrument (the rail's «Open your instrument») is on for `/game/journey/quest/webinar`, for a guest too (`GameShellV2`).

## Open (to pile, not to Sasha during leave)
- Which recorded talk is layer A (from the ten trainings).
- Who hosts the open fire when Sasha does not.
- Final name of the step.
