# Live inventory of places, 2026-12-28 (from the player walk, guest view unless noted)
For docking with Sasha's first-panel menu, hero's path and site structure (Sasha 09:29 MST), and with the shifts / modules / products map. State as a guest sees it on build assets/index-D3A0KP5-.js.

| Place (as named on the map / rail) | Route | Guest state | What is actually there | Jobs filter line it fails |
|---|---|---|---|---|
| Title screen | `/` | live | START → menu NEW GAME / LOAD GAME / ABOUT (→ /investor) / CODE (→ GitHub); below the fold the five elements and the 5-step path | 1 (ABOUT, CODE), 4 (RU/ES English) |
| Intro | `/village/reception` dialog | live, fragile | ~40 s cinematic; lost on reload; not in RU/ES | 5, 4 |
| Entry Portal (Reception) | `/village/reception` | live | broken instruction sentence; two CTAs | 2, 4 |
| Top talent reveal | `/zone-of-genius/entry` | live (paste screen) | «Which way?», then ~14k-char prompt | 2, 4, 6 |
| Village map | `/village` | live | 13 places, 4 locked; labels hard to read on mist; phone: 3 tappable pins | 1, 5 |
| This moon's call / Quest board | `/village/quest-board`, `/game/journey` | live, strongest | one call, why now, three answers | passes most; names drift (3) |
| Treasure at the waterfall | `/village/waterfall` | live, locked chest with a way | best lock in the game | passes most |
| Café | `/village/cafe` → `/game/meet` | live, empty | no circles; only a $222 FMF card; tour × broken | 1, 6 |
| Live Room | `/village/fire-circle` → `/build/fmf` | live | a sales page for FMF $222 | 1, 3 |
| Learning | `/village/academy` → `/game/learn` | live | courses, skill trees, book; ladder with prices, «videos in production», «Ask on Telegram»; book part 6 has 0 cards | 1, 2 |
| Grow course | `/academy/…` → `/grow/…` | live | free mini-training, 49 videos, first lesson «2 · Understand» | 5 |
| Equilibrium | `/equilibrium` | live | most beautiful screen; no words; back goes to title | 2, 6 |
| Market / Shop | `/village/market` → `/game/marketplace/shop` | live | «AN EXAMPLE, NOT A REAL SHOP» | 1, 3 |
| Town Hall + Hall of Fame | `/village/town-hall` | live, empty | «No one has been honoured yet…»; wrong sidebar | 1, 3 |
| Collectives House | `/village/collectives` | live, empty | no members, no art; CTA to locked Co-working | 1, 3, 6 |
| Forum | `/forum` | live, empty, read-only | internal spec index; another visual product | 1, 3, 4 |
| Stone / Excalibur Circle | map popover | closed | «Opens when the sword is drawn»; Stone has no pin | 1, 2 |
| Home | rail / `/game/me/*` | locked for guest (but Settings unlocks it) | for a player: crystal, mission, save file | 3 |
| Co-working | `/village/coworking` → `/game/collaborate/*` | locked for guest | signed in: matches empty vs 24+ in directory | 1, 6 |
| Collective | — | locked | — | 1 |
| My AI | map popup | dead | opens nothing | 6 |
| Settings | `/game/settings` | live | skins, export PDF, licence text; changes rail to Home | 3, 4 |
| Sign in / up | `/auth` | live | plain form; Sign in opens Sign up; no return | 3, 6 |
| Create a village | `/village/of` | live | not walked | — |
| 404 | any unknown | live, excellent (except `/village/*`) | «This page is not in the village» | passes |

Count for the menu decision: 25 places a guest can meet; 5 work well (quest board, waterfall, map art, 404, grow course); 9 are locked, empty or dead; 4 lead outside the game (investor, GitHub, sales page, Telegram).
