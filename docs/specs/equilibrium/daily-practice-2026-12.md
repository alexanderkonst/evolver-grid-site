# Equilibrium · Daily 15-Minute Practice Spec (v0.1)

`Template: game-action-chain v0.1 · Version: v0.1 · Shift check: unknown`

> **Status:** Draft spec for roadmap row 4 ([issue #871](https://github.com/alexanderkonst/evolver-grid-site/issues/871)). Docs only. Everything not directly quoted from the repo or issue is marked *(guess)* and waits for Sasha's check.
>
> **Roadmap anchor:** `docs/02-strategy/roadmap.md`, row 4 — *"plus one 15-min practice a day from the library buttons in Equilibrium"*.
>
> **Parent etalon:** [game-action-chain.md](../../templates/game-action-chain.md) (Day loop, C1 one next move, C2 verb with an answer, C6 absence costs nothing). Lunar math and phase order: [lunar_wisdom_map.md](./lunar_wisdom_map.md), [phase_verbs.md](./clock/phase_verbs.md), `src/lib/equilibrium-cycles/index.ts`, `src/modules/equilibrium/phasePlan.ts`.

---

## 1. Shift (rule 11)

- **RU (verbatim from issue #871):**
  **Когда** я открываю Равновесие в начале дня · **Было: мог** увидеть часы и фазы луны, но не знал, что делать сегодня 15 минут · **Стало: могу** взять одну практику на 15 минут из кнопок библиотеки и отметить «Сделал».
- **EN:**
  **When** I open Equilibrium at the start of the day · **Before: I could** see the clock and moon phases, but did not know what to do for 15 minutes today · **After: I can** take one 15-minute practice from the library buttons and mark "Done".

**Hidden rite check (Bar 3):** The word «initiation» / «инициация» never appears in player-facing copy.

---

## 2. Where it lives & source-of-truth note

- **Page placement *(guess)*:** Render the daily practice card on **`/build/equilibrium`** (`src/modules/equilibrium/EquilibriumV2Page.tsx`), right below the `BiologicClock` / phase header, and link to it from the game when the player taps today's practice slot. Keep `/equilibrium` (`src/pages/ClockStagePage.tsx`) as the clean full-screen clock stage with no extra buttons.
- **Ambiguity between two "libraries" in the repo:**
  1. **`LIBRARY_ITEMS` (`src/modules/library/libraryContent.ts`)** — 27 playable YouTube practice cards rendered on `/library` and `/game/learn/library` (`src/pages/Library.tsx`) and reused by `/game/learn/today` (`src/pages/spaces/transformation/TodaysPractice.tsx`). This exists in code today, has teachers, durations, categories, and a working `VideoModal`.
  2. **214 technology buttons (`docs/core/synthesis/technology-buttons-2026-12.md`)** — referenced in `game-action-chain.md` §6 and Sasha's 2026-12-19 05:05 message (*«у нас есть библиотека с кнопками прикольная!»*). These live only in Markdown today; there are no interactive screens for them in `src/`.
- **Spec choice for v1 *(guess)*:** Pick from **`LIBRARY_ITEMS`** so «Начать» opens a working practice today with zero new content authoring. Once technology buttons gain interactive screens, they can join the same phase-pool interface.

---

## 3. What the player sees

One calm card. No menu, no alternative picker, no streak counter, no XP badge, no guilt text.

### States

1. **Ready (not yet done today):**
   - Eyebrow: neutral moon phase name via `moonPhaseName()` (`src/lib/moonPhaseNames.ts`, never raw astronomical names like *Waxing Gibbous*) + phase verb from [phase_verbs.md](./clock/phase_verbs.md) (e.g., RU: *«Новолуние · отпускай»* / EN: *«New Moon · release»*).
   - Title: the selected practice's `title` from `LIBRARY_ITEMS`.
   - Meta line: `durationLabel` (exact length from the repo, e.g., `15 min`) and `teacher` when present (omitted when absent, e.g., `feel-high-naturally`).
   - One-line intent cue *(guess)*: *"One practice for today."* / *"Одна практика на сегодня."*
   - Primary button: **«Начать»** (EN: *Start*). Opens the existing `VideoModal` exported from `src/pages/Library.tsx` directly over the page *(guess; avoids losing place on Equilibrium)*.
   - Secondary button: **«Сделал»** (EN: *Done*). Immediately marks today complete with the current local calendar date. Available without forcing the video to play to the end (offline or re-watched practices still count).

2. **Done today:**
   - Same practice title, calm check mark, and date label: **«Сделал · 2026-12-23»** (localized short date format *(guess)*).
   - Optional single-line field *(guess)*: **«Что заметил?»** (placeholder: *"Optional, one line"* / *"По желанию, одна строка"*, max 280 chars). Leaving it blank is complete and saves fine.
   - Quiet action link *(guess)*: **«Открыть снова»** (re-opens `VideoModal` for the same practice).
   - No confetti, no XP popup, no «Day Streak» flame.

3. **Skipped day / returning after days away:**
   - Shows today's lunar-phase practice in the **Ready** state.
   - No *"you missed X days"*, no counter reset, no amber/red warning.

4. **Phone (390 px) & desktop (1280 px):**
   - Full-width stacked buttons on 390 px (minimum 44 px tap height *(guess)*).
   - Side-by-side buttons on ≥ 640 px.
   - Never overlaps the shell header or `BiologicClock`.

---

## 4. How the practice is picked (lunar-phase rule)

Pure, synchronous, deterministic — **no AI call and no QoL snapshot required** (works for guests and users who have not completed the QoL assessment, unlike `useSuggestedPractices` in `src/hooks/useSuggestedPractices.ts`).

### Selection formula *(guess)*

1. Read `lunar = getLunarState(now)` from `src/lib/equilibrium-cycles/index.ts`.
   - `lunar.segmentIndex` is `0–7` (0 = New Moon … 7 = Waning Crescent).
   - Map to cycle position `1–8` with the existing formula in `src/modules/equilibrium/phasePlan.ts`:
     `position = ((segmentIndex + 2) % 8) + 1`.
2. Compute `phaseDayIndex` (0-based local day offset inside the current phase) using only `getLunarState`: start at `localMidnightMs(now)` and step back by `86_400_000` ms while `getLunarState(t).segmentIndex === lunar.segmentIndex` (bounded by 5 steps since each 45° phase spans ~3.27–4.20 days; count the steps back) *(guess)*.
   - **Alternative simpler formula *(guess)*:** `localDayNumber = Math.floor(Date.UTC(y, m, d) / 86_400_000)` and `localDayNumber % pool.length`. The step-back version is preferred because day 0 of every phase always shows `pool[0]`.
3. Pick **one** practice from the phase's ordered pool below:
   `itemId = PHASE_PRACTICE_POOL[segmentIndex][phaseDayIndex % pool.length]`.
   - Day 0 of every new lunar phase always surfaces `pool[0]` (the primary practice).
   - Subsequent days inside the same ~3.3–4.2-day phase rotate cleanly through the pool so the player does not see the same item back-to-back.
4. Resolve `itemId` from `LIBRARY_ITEMS` in `src/modules/library/libraryContent.ts`.
   - If a referenced ID is ever removed from `LIBRARY_ITEMS`, fall back to `rewire-brain-15min` (a 15-min item) or `LIBRARY_ITEMS[0]`.

> **Duration honesty note:** Only **4** of the 27 items in `src/modules/library/libraryContent.ts` have `durationMinutes: 15` (`rewire-brain-15min`, `chakra-activation`, `deep-release`, `psychic-clearing-archangel-mikael`). Every phase below uses real existing items and **shows the item's true `durationLabel`** (2–20 min) rather than mislabeling a 5-min or 20-min video as "15 min". Copy *"15 min"* refers to the daily practice slot target; the card displays the video's real length *(guess)*. `energy-to-start-your-day` is omitted because it shares YouTube ID `errP3gH9OlE` with `energy-1`.

### Lunar phase → library buttons mapping *(all choices guessed; all IDs/titles verified from `src/modules/library/libraryContent.ts`)*

Ordered by Equilibrium cycle position (`PHASE_PLAN` order, 1–8):

| Pos | `PHASE_PLAN` / Clock word | Engine `segmentIndex` · Display name | Verb (`phase_verbs.md`) | Ordered pool (`id` — exact `title`, teacher, duration, category) |
|---|---|---|---|---|
| 1 | Planning / Intending | `6` · Fading Half *(Last Quarter)* | `notice` / *замечай* | 1. `clarity-focus-20min` — *Clarity & Focus* (Christopher August, 20 min, `breathEnergy`)<br>2. `heart-coherence-stress-relief` — *Heart Coherence for Stress Relief* (Sandy, 10 min, `breathEnergy`)<br>3. `bashar-reality-wisdom-1` — *Learn about Reality – Wisdom Nugget* (Bashar, 2 min, `realityWisdom`) |
| 2 | Planting / Planning | `7` · Fading Crescent *(Waning Crescent)* | `note` / *записывай* | 1. `rewire-brain-15min` — *Rewire Brain* (Sandy, **15 min**, `breathEnergy`)<br>2. `violet-emerald-flame-intuition` — *Violet and Emerald Flame of Intuition* (Stephanie Kojec, 20 min, `activations`)<br>3. `bashar-reality-wisdom-2` — *Wisdom Nugget* (Bashar, 2 min, `realityWisdom`) |
| 3 | Clearing / Clearing | `0` · New Moon *(New Moon)* | `release` / *отпускай* | 1. `deep-release` — *Deep Release* (Sandy, **15 min**, `breathEnergy`)<br>2. `psychic-clearing-archangel-mikael` — *Psychic Clearing with Archangel Mikael* (Stephanie Kojec, **15 min**, `spiritualGuidance`)<br>3. `vagus-nerve-reset-anxiety` — *Vagus Nerve Reset to Stop Anxiety* (Sandy, 5 min, `breathEnergy`) |
| 4 | Gathering / Resourcing | `1` · Growing Crescent *(Waxing Crescent)* | `receive` / *принимай* | 1. `spirit-of-money-activation` — *Money Activations – Working With The Spirit of Money* (Ariel Gatoga, 20 min, `moneyAbundance`)<br>2. `manifest-unexpected-money` — *Manifest UNEXPECTED Money* (Sri Akarshana, 20 min, `moneyAbundance`)<br>3. `regulate-nervous-system-8min` — *Regulate Your Nervous System* (Sandy, 8 min, `breathEnergy`) |
| 5 | Seeing / Clarifying | `2` · Growing Half *(First Quarter)* | `see` / *смотри* | 1. `soul-activation-christopher` — *Soul Activation* (Christopher August, 20 min, `breathEnergy`)<br>2. `black-panther-journey` — *Black Panther* (Stephanie Kojec, 20 min, `animalSpirits`)<br>3. `heart-coherence-breathing` — *Heart Coherence Breathing* (Sandy, 5 min, `breathEnergy`) |
| 6 | Leading / Prepping | `3` · Almost Full *(Waxing Gibbous)* | `equip` / *снаряжайся* | 1. `chakra-activation` — *Chakra Activation* (Sandy, **15 min**, `breathEnergy`)<br>2. `energy-2` — *Energy* (Sandy, 10 min, `breathEnergy`)<br>3. `boost-life-force-energy` — *Boost Life Force Energy* (Sandy, 8 min, `breathEnergy`) |
| 7 | Harvesting / Harvesting | `4` · Full Moon *(Full Moon)* | `reap` / *пожинай* | 1. `unity-breath` — *Unity Breath* (Drunvalo Melchizedek, 10 min, `activations`)<br>2. `energizing-breath-of-fire` — *Energizing Breath of Fire* (Sandy, 5 min, `breathEnergy`)<br>3. `feel-better-fast-energy-boost` — *Feel Better Fast \| Daily Energy Boost* (Sandy, 5 min, `breathEnergy`) |
| 8 | Celebrating / Celebrating | `5` · Past Full *(Waning Gibbous)* | `thank` / *благодари* | 1. `heart-meditation-drunvalo` — *Heart Meditation* (Drunvalo Melchizedek, 20 min, `activations`)<br>2. `feel-better` — *Feel Better* (Sandy, 8 min, `breathEnergy`)<br>3. `feel-high-naturally` — *Feel High Naturally* (no teacher, 5 min, `breathEnergy`) |

### What about the 3 unused items in `LIBRARY_ITEMS`?

- `use-breath-relax-energize` (5 min, `breathEnergy`)
- `energy-1` (8 min, `breathEnergy`)
- `energy-to-start-your-day` (8 min, `breathEnergy`, duplicate YouTube ID `errP3gH9OlE` of `energy-1`)

All three remain reachable on `/library` and `/game/learn/library`.

---

## 5. What is saved

### Existing persistence in the repo (checked, not enough on its own)

- **`mark-practice-done` edge function** (`supabase/functions/mark-practice-done/index.ts`): updates `game_profiles.practice_count`, `last_practice_at`, `xp_total`, `level`, and `xp_<path>`. It does **not** record *which* `practice_id` was completed or per-day history, and it returns `+10 XP`.
- **`equilibrium_cycle_entries` table** (`supabase/migrations/20261116180000_equilibrium_cycle_entries.sql`): stores per-cycle dated rows with RLS (`user_id = auth.uid()`), `cycle_start`, `phase` (`1–8`), `tag`, and `text`. Its `CHECK` constraint currently allows only `'clearing'`, `'resource'`, `'celebration'`, `'focus_snapshot'`, `'strategy_snapshot'`, `'workstream_snapshot'`.

### Record shape for each completed day *(guess)*

```ts
export interface DailyPracticeLog {
  /** Local calendar date when marked done, e.g. "2026-12-23". */
  date: string;
  /** Exact ID from LIBRARY_ITEMS (src/modules/library/libraryContent.ts). */
  practiceId: string;
  /** Snapshot of LIBRARY_ITEMS[].title at completion time. */
  practiceTitle: string;
  /** Engine lunar index (0–7) from getLunarState().segmentIndex. */
  lunarPhaseIndex: number;
  /** Semantic cycle position (1–8) from PHASE_PLAN. */
  lunarPhasePosition: number;
  /** Current cycle start (ISO UTC, snapped to the minute via cycleStartMs()). */
  cycleStart: string;
  /** UTC ISO timestamp when «Сделал» was pressed. */
  doneAt: string;
  /** Optional single-line «что заметил» note (max 280 chars). */
  note?: string | null;
}
```

### Storage plan *(guess)*

1. **v1 without migration (ships immediately, works for guests and signed-in users):**
   - Persist a dictionary keyed by `date` (`YYYY-MM-DD`) in `localStorage` under `eq_daily_practice_v1:<userId | "guest">`.
   - Pressing «Сделал» writes today's entry synchronously. Pressing again on the same date is idempotent (updates only `note` when edited; does not overwrite `doneAt` or create duplicates).
   - Keep `mark-practice-done` **not** triggered from this card so no XP or streak UI leaks into Equilibrium *(guess — confirm with Sasha whether `game_profiles.practice_count` should still increment silently without showing XP)*.
2. **Optional follow-up with migration (held for Sasha per repo migration guard):**
   - Additive change to `equilibrium_cycle_entries.kind` allowing `'daily_practice'`, storing `practiceId` in `tag` and `practiceTitle` (or `"<practiceTitle> — <note>"`) in `text`, reusing existing RLS, `cycle_start`, and `useCycleEntries`.
   - Syncing to the database lets Harvesting / Celebrating show the completed practices of the current moon across devices.

---

## 6. Out of scope

- Building interactive screens for the 214 technology buttons in `docs/core/synthesis/technology-buttons-2026-12.md`.
- AI-personalized daily selection (the lunar-phase rule covers v1 deterministically).
- Editing `src/pages/ClockStagePage.tsx` (`/equilibrium` full-screen clock stage).
- Editing `PracticeComplete.tsx` (retains legacy XP / streak copy outside this card).
- Push notifications or reminders (beats stay quiet and never nag).
- Any database migration (proposed above as optional follow-up only).

---

## 7. Acceptance checks

For the builder and the honest judge (roadmap row 15) on phone (390 px) and desktop (1280 px):

1. **One practice, not a menu:** Opening `/build/equilibrium` shows **exactly one** daily practice card with neutral lunar phase name (`moonPhaseName`), phase verb, practice title, real `durationLabel`, and teacher (when present). No list of alternates and no raw astronomical phase names appear on the card.
2. **Lunar rule matches repo items:** Advancing the clock across all 8 `segmentIndex` values (0–7) changes the card to an item in that phase's pool in §4, and every resolved `practiceId` exists in `LIBRARY_ITEMS` (`src/modules/library/libraryContent.ts`). On day 0 of each phase, `pool[0]` is shown.
3. **«Начать» opens the real practice:** Pressing «Начать» opens `VideoModal` with the selected practice's YouTube video; closing it returns the player to Equilibrium with no loss of state.
4. **«Сделал» saves with date:** Pressing «Сделал» updates the card to «Сделал · <today's date>» and persists the `DailyPracticeLog` record (`date`, `practiceId`, `practiceTitle`, `lunarPhaseIndex`, `lunarPhasePosition`, `cycleStart`, `doneAt`). Reloading the page preserves the done state and date.
5. **Idempotency & optional note:** Reloading or tapping again on the same local date does not duplicate the entry or overwrite `doneAt`. Entering an optional 1-line note saves and restores across reload; leaving it blank is allowed.
6. **New day resets cleanly, absence is free:** On the next local calendar date, the card shows the new day's pick in **Ready** state. Advancing the clock 14 days forward shows today's pick with no «missed», no penalty, no streak reset, and no guilt copy.
7. **No XP, no streak, no forbidden words:** Neither the card nor its done state shows XP, points, streaks, flames, rankings, or the word «initiation» / «инициация».
8. **Works without QoL snapshot / as guest:** A user with no QoL snapshot (or signed out in preview/guest state where the page is reachable) still sees one deterministic practice and can mark «Сделал».
9. **Layout & tap targets:** At 390 px and 1280 px, the card does not overlap the shell header or `BiologicClock`, and buttons fit cleanly without horizontal overflow.

---

Template change: none
