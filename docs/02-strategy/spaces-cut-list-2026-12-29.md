# Spaces cut list · aligning the live game to the nine approved spaces

> **Status: proposal, Evolver, awaits Sasha's yes.** Nothing here is built or changed yet. Core flow (entry and the village map, including which pins it shows) needs Sasha's explicit yes per change (Sasha's core-flow rule of 2026-11-01; the 2026-12-19 design grant covers quality, not removing or merging places).
> Written 2026-12-29 by Evolver. Every mapping below is Evolver's guess unless it quotes Sasha.

## The decision this serves

Approved list (Sasha 2026-12-29 21:00 MST, verbatim): «Дом, Обучение, Кафе, Коллектив (Коллектив Суверенных Фаундеров), Магазин, Афиша, Площадь, ИИ, Галерея.» Full list and EN names: [game_spaces.md](./game_spaces.md).
Sasha on the live site: «мы там запутались и построили лишнего.»

Sources read: [inventory-2026-12.md](../specs/spaces/inventory-2026-12.md) (snapshot `72a29292a`), `src/data/villagePlaces.ts`, `src/data/placeRooms.ts`, `src/lib/railPlaces.ts`, `src/pages/Village.tsx`, `src/App.tsx` at today's main, and the live map at https://findyourtoptalent.com/village (fetched 2026-12-29 21:05 MST).

**The inventory is behind main.** It lists 11 place keys. Main now has 12 (`waterfall`, «Treasure at the waterfall», was added after it), plus three extra map pins outside the registry: Excalibur circle, Collectives house (`/village/collectives`) and Town Hall · Hall of Honor. The map also shows two links: Create a village (`/village/of`) and Project Forum (`/forum`). So a visitor sees 15 doors for 9 approved spaces.

## Cut table

Action words: **keep** (stays, maybe renamed) · **merge into X** (rooms move, pin goes) · **hide** (route lives, no pin or rail door) · **remove** (route and code go; none proposed yet, hiding first is reversible).

| Live key | Shown name EN / RU | Route | → Space | Action | What moves where | Risk |
|---|---|---|---|---|---|---|
| `village` | The Digital Village / Цифровая деревня | `/village` | (the map itself) | keep | Pins cut from 15 to 9; rail cut from 10 to 9 | **Core flow.** Map art, pin spots, rail order, `railPlaces.ts` panes all change |
| `reception` | Entry Portal / Входной портал | `/village/reception` → `/zone-of-genius/entry` | none (the gate, outside the nine) | keep as gate, hide from rail | Stays the first door for a guest; not counted as a space | **Core flow (entry).** `RECEPTION` is where signed-out visitors land; every «Start» link points here |
| `house` | Home / Дом | `/village/house` + `/game/me/overview` | **Дом** | keep | Gains Uniqueness (from `waterfall`), Excalibur access (from `hall`), and quests if Sasha says yes (open item) | Low. Name already matches |
| `waterfall` | Treasure at the waterfall / (no RU yet) | `/village/waterfall` | Дом | merge into Дом | Room «Your Uniqueness» already opens `/game/me/overview`; becomes a Дом room | Medium. Chest is part of the reveal story (row 8 slice work); chest copy keys `village.closed.waterfall`, `chestKeyCopy` |
| `quest-board` | Quest Board / Доска квестов («This moon's call» on the map) | `/village/quest-board` + `/game/journey` | Дом (Sasha: «В дом?», open) | hold until the quests item is answered | If yes: board becomes a Дом room; `PLACE_BY_PANE.journey` re-points | **Core flow adjacent.** The map's «ENTER» next-move card reads the board; 5 quests link from it |
| `oracle` | My AI / Мой ИИ | inline on `/village`, data route `/game/your-ai` | **ИИ** | keep and rename to AI / ИИ | Becomes a real rail place; Oracle Reading ($37) stays an item inside | Medium. `/village/oracle` returns to the map and `/game/your-ai` mounts the board (known broken doors, inventory §«Doors that miss»); «My AI» also names `/ai-os` |
| `cafe` | Café / Кафе | `/village/cafe` + `/game/meet` | **Кафе** (people) and **Афиша** (events) | keep name, move contents | Events rooms (Browse Events, My RSVPs, Create Event) move to Афиша; Кафе takes the people rooms from `coworking` | Medium. Today Кафе *is* events; `/game/events` redirects to `/game/meet`; pane `meet` splits |
| `coworking` | Co-working / Коворкинг | `/village/coworking` + `/game/collaborate/matches` | Кафе | merge into Кафе | Find Collaborators, Connections, Messages → Кафе. People Directory → parked for the directory item | Medium. Unlock rule (top talent + mission + assets) must move or drop; `/game/teams`, `/game/matches` redirects keep working |
| `fire-circle` | Live Room (was FMF) / (no RU) | `/village/fire-circle` + `/build/fmf` | Афиша (as the recurring event) | merge into Афиша | FMF windows (`FMF_WINDOWS`) become Афиша's first listed event; `/build/fmf` page stays | Medium. Quest links say «Open the Live Room» (QuestModule, journeyModules); the live-now banner on the map |
| `academy` | Learning / Обучение | `/village/academy` + `/game/learn` | **Обучение** | keep | Nothing moves | Low |
| `workshop` | Collective / Коллектив | `/village/workshop` + `/collective` | **Коллектив** | keep and rename to «Коллектив Суверенных Фаундеров» (map label may stay short) | Founder Collective + UBB tools stay; gains co-op ventures (`/game/coop`) from the old Town Hall | Low. Copy keys `village.closed.workshop`; short label vs full name is a design call |
| `market` | Market / Рынок | `/village/market` + `/game/marketplace` | **Магазин** | keep and rename to Shop / Магазин | Shop room becomes the front door; Overview and My Products stay | Low. Name clash: place and room both «Shop»; `SHOP_ROUTE` open-door rule stays |
| `town-hall` | Town Hall / Ратуша | `/village/town-hall` (Hall of Honor) | **Площадь** (the building is painted as a plaza) | keep pin, rename to Plaza / Площадь | Hall of Honor stays on Площадь (Sasha's sketch 2026-12-28: «ВЕЧЕ: HALL OF FAME, FORUM (BY MODULE)»; corrected by Evolver 21:10 MST); Площадь also gets the public square things: Collectives house, Create a village, maybe the forum | Medium. `/village/town-hall/hall-of-fame` redirect, Town Hall layer art, phone pin spot |
| `hall` (pin) | Excalibur circle / Круг Экскалибура | `/village` + `/zone-of-genius/excalibur` | Дом | hide pin | Access check becomes a Дом item next to the deeper profile | **Core flow (map).** Tied to the reveal; route stays |
| Collectives house (pin) | Collectives house | `/village/collectives` | Площадь (guess; Коллектив is the other candidate) | hide pin, room under Площадь | `CollectiveRoom` page stays | Low. One link in `Matchmaking.tsx` |
| Hall of Honor (pin) | Town Hall · Hall of Honor | `/village/town-hall/hall-of-fame` | Площадь | merge into Площадь (one pin) | Stays the Plaza's hall, per Sasha's sketch | Low; second pin for one place goes away |
| Create a village (link) | Create a village | `/village/of` | Площадь | keep as link on Площадь | None | Low |
| Project Forum (link) | Project Forum / Форум | `/forum`, `/village/forum` → `/forum` | open item | keep as is until answered | None yet | Low |

Not places, stay where they are: the Equilibrium dial on the map (a Дом room already; its spot on the map is map layout, so core flow), the «Chat with us» button.

## Count after the cut

Nine pins and nine rail doors: Дом, Обучение, Кафе, Коллектив, Магазин, Афиша, Площадь, ИИ, Галерея. The Entry Portal stays as the gate a guest walks through first, outside the nine (needs Sasha's yes: is the gate a pin on the map or only the title screen's door?).

## Spaces with no live place yet (to build)

| Space | What exists to seed it | What is missing |
|---|---|---|
| **Афиша** | Cafe's events rooms (`/game/meet`, RSVPs, create), FMF windows, `/events/community/:id` | Its own pin, scene art, route `/village/afisha` (name guess), rail pane |
| **Галерея** | nothing live (Art Gallery, «Плюс» 2.12) | What else hangs there (players' artifacts? infographics? shifts?) is Sasha's call; scene art; route |
| **Площадь** | Town Hall pin and plaza art, Collectives house, Create a village | Its own function: what a player *does* on the square. Depends on the forum answer |
| **ИИ** | Inline Oracle, `/game/your-ai`, `/ai-os` | A real place page; fix the two broken doors |

Renames only (no build): Кафе (contents change), Коллектив (full name), Магазин, Площадь.

## Open items kept visible (answers are Sasha's)

Reasoning on these lives in [spaces-meta-study-2026-12-29.md](./spaces-meta-study-2026-12-29.md); not repeated here.

1. **Quests.** Sasha: «В дом?» The table holds `quest-board` until he answers. It drives the map's next-move card, so the answer touches core flow.
2. **Forum.** Sasha: «склоняюсь к отдельному». Separate means a tenth door or a link outside the nine; on the Plaza means Площадь gets its function. `/forum` stays live either way.
3. **Directory (yellow pages with a «write» button).** Today's People Directory room (`/game/collaborate/people`) plus Messages is the seed. Candidates: Кафе or Площадь.
4. **Is a space missing.** Sasha asked it himself; nothing in the cut table needs a tenth place except possibly the forum.

## Order to build, once Sasha says yes

1. Renames and room moves inside data files (`villagePlaces.ts`, `placeRooms.ts`, `railPlaces.ts`, locales). Old URLs keep redirects; nothing is removed.
2. Hide the extra pins (Excalibur, Collectives house, Hall of Honor, Waterfall, Co-working, Live Room) on the map. Core flow: before/after kept, Sasha walks it.
3. Build Афиша, then Галерея, then Площадь (after the forum answer). ИИ door fixes go with step 1.
4. Refresh [inventory-2026-12.md](../specs/spaces/inventory-2026-12.md) from main.
