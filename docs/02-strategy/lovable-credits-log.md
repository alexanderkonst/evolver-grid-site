# Lovable credits log

One line per Lovable message: date, row, mode, credits as Lovable shows them, result. Rules: `agents-modus-operandi.md`, section «Lovable: 150 credits».

| Date (MST) | Row | Mode | Credits | Result |
|---|---|---|---|---|
| 2026-12-22 ~20:30 | 19 / Equilibrium | Build | not recorded | daily 15-min practice card, commit d060a7501, published |
| 2026-12-23 05:19 | 30 / UBB one button | Build | 136 → 134 | applied migration 20261223090000_business_dna.sql + deployed 3 edge functions, commit fa43875b5; publish started |
| 2026-12-24 11:40 | 35 / chest keys migration | Chat then Build | 131 → 131 (0.90 used) | migration NOT applied (rejected MCP), no site change; publish of row 26 done |
| 2026-12-25 13:14 | 4 / R4g-1 chip, arc label, moon tap | Chat then Build | 126 → 102 (~24 used) | built first try, commit 88d2752, published 13:37 MST; daily cap 25 reached |
| 2026-12-26 19:45 | 8d / waterfall chest alt text | Build | 99.8 → 99.7 (0.70 used) | alt text fixed in EN/RU/ES locale files only, published 19:50 MST, live /village/waterfall verified |
| 2026-12-26 20:25 | 35 / chest_keys migration | Build | 99.7 → ~99.5 | migration APPLIED (RLS on, chest_key_owner) |
| 2026-12-26 20:28 | 28 / Excalibur stone always visible | Build | ~99.5 → 99.3 | ExcaliburView.tsx + en/ru/es locales; published 20:30 MST |
| 2026-12-26 21:21 | 19 / BiologicClock judge-fix list | Build | 99.2 → 94.3 | one amber dot, 44px crown, moon inlay, Year ring, RU/ES strings; commit 7e265e7 (4 files only); published 21:25 MST |
| 2026-12-27 01:50 | 31 / violet haze composite | Build | 90.4 → 87.2 | VillageMapArt.tsx + haze/morning.png + haze/golden.png; published 01:57 MST |
| 2026-12-27 03:55 | 29 / waterfall treasure ritual | Chat then Build | 87.0 → 80.6 (~6.4 used) | Village.tsx + en/ru/es common.json only; published 03:58 MST, live /village/waterfall verified |

| 2026-12-27 07:22 | 34 / haze drift | Build | 80.3 → 78.3 | VillageMapArt.tsx + VillageMapArt.css only; reduced motion off |
| 2026-12-27 07:26 | 34 / waterfall shimmer + chest glow | Build | 78.3 → 77.0 | Village.css only; published 07:31 MST, live /village and /village/waterfall verified |
| 2026-12-27 08:26 | 34 / surf shimmer + Lunar palm lights | Build | 76.8 → 73.3 | VillageMapArt.css + VillageMapArt.tsx only (commit 99880d1); published 08:49 MST, live /village verified |
| 2026-12-27 09:21 | 34 / waterfall mist + palm sway | Build | 73.2 → 68.7 | src/components/game/VillageMapArt.css + .tsx only (commit cdd3c9721); published ~09:53 MST, live /village verified |
| 2026-12-27 10:47 | 34 / spray on coastal rocks | Build | 68.6 → 66.6 | VillageMapArt.css + VillageMapArt.tsx only (commit 99be3753f); publish started, confirmation not seen |
| 2026-12-27 11:26 | 34 / phone-light pause of ambient motion | Build | 64.9 ← 66.6 | VillageMapArt.tsx + VillageMapArt.css only (commit 0ba424417); published 11:32 MST, live /village loads |
| 2026-12-27 14:55 | 32 / Town Hall hall page at /village/town-hall | Build | 62.4 → 53.0 | 13 files incl. tests (src/pages/TownHall.tsx, villagePlaces.ts, en/ru/es common.json); commit 18eb409; published 15:06 MST, live page verified |
| 2026-12-27 15:50 | 32 / Town Hall hero + stray label | Build | 52.9 → 48.7 | 5 files (TownHall.tsx, VillageMapArt.tsx, en/ru/es common.json), commit 44c87e3; published 15:57 MST, live page verified |
| 2026-12-27 20:20 | 34 / haze drift + lunar glow flicker | Build | 48.5 → 48.5 (2 daily credits) | VillageMapArt.css only (commit f355713bc); published 20:22 MST, live /village loads |
| 2026-12-27 21:53 | 34 / cloud shadows drift | Build | ~48.5 → see Lovable (floor 20 held) | VillageMapArt.css only (commit c95d15d16); published 21:53 MST, live /village verified |
| 2026-12-27 22:25 | 21 / course_outro_answers table + helper | Build | 48.2 → 46.8 (1.3 daily credits at 0) | supabase migration + src/lib/courseOutroAnswers.ts only (commit daa41e03d); no screen changed, publish not needed |
| 2026-12-28 00:43 | 34 / shoreline foam drift | Build | 46.6 → 44.1 | VillageMapArt.css only (commit da5a85428); publish started, confirmation not seen; live /village loads |
| 2026-12-28 02:00 | 34 / waterfall mist drift | Build | 44.1 → 42.4 | VillageMapArt.css only (commit 5206ebb5a); published 02:00 MST, live /village verified |

| 2026-12-28 02:22 | 34 / chest light grows on open | Build | 42.4 → 39.8 | ChestKey.tsx + ChestKey.css only (commit 21de4c59d); published 02:36 MST, /village and /village/waterfall load |
| 2026-12-28 02:50 | 32 / Town Hall pin on building, tappable, rail image | Build | 39.8 → 31.6 | 4 files (commit b6d51645b); publish stuck at 79%, not live yet |
