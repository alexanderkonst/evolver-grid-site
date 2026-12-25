# Village Create Schema (v0.1, docs only)

> **DRAFT v0.1, docs only.** 2026-12-25 · Issue [#850](https://github.com/alexanderkonst/evolver-grid-site/issues/850) · Roadmap row **8e**, first slice (doc-to-data schema, derived from PR [#858](https://github.com/alexanderkonst/evolver-grid-site/pull/858)).
>
> **Template:** `conceptual-architecture v1.0` · **Version:** v0.1 · **Shift check:** unknown.
> **Kind:** specification (data schema, before any `supabase/` migration or `src/` code).
> **Status:** draft proposal *(guess)* until Sasha reviews and approves.
>
> **Scope:** docs only. No `src/`, no `supabase/`, no `roadmap.md`, no Stripe or payment wiring.

---

## 0. Contract (Rule 11)

Quoted from [row-contracts-2026-12.md](../../02-strategy/row-contracts-2026-12.md) (Row 8e; contract wording stays a guess until Sasha approves):

> **Когда** хочу создать свою деревню *(guess: игрок, коллектив или автор с магазином)* · **Было:** мог жить только в одной общей Деревне · **Стало:** могу создать свою из мест, карты, лунного циферблата и магазина существующей.

This slice delivers the schema needed to turn [five-places-and-villages-2026-12.md](../../02-strategy/five-places-and-villages-2026-12.md) Part 2 into a future database migration and UI form.

---

## 1. The whole in one sentence

A new village is one lightweight record pointing at the existing Village template (places, 1024×1024 map frame, shared real moon dial, and one Shop wing), seeded by a player, a collective, or an author, with no user data cloned.

---

## 2. Sasha's words (verbatim)

- **2026-12-19 06:46 MST:** «И задачу создавать деревни.»
- **2026-11-24** (GoBY §25.14, rule 5): «весь проект интегрируется … в одно — игру, соц сеть, цифровой двойник поселений, магазин итд»
- **Project map:** 2.6 «Деревни и пространства в них (по лейт-мотивам Heroes III): цифровая деревня, дом / пространство»; 2.7 «Создать своё: деревня, приложение, магазин»; 3.1 «Я → пара → деревня → регион → сеть деревень и регионов».
- **2026-12-19 05:05 MST** (shop price ladder): «цифры ставим золотым сечением, то есть дроп даун с интеджер цифрами в порядке fibonacci sequence».
- **2026-12-16 19:35 CST** (`docs/canon/glossary.md`): «Называем образовательное пространство „обучение“.» (EN `Learning`, ES `Aprendizaje`, confirmed 2026-12-16 21:20 MST.)

Every schema field, default, enum value, and constraint below that does not quote Sasha or an existing code file is *(guess)*.

---

## 3. Sources read

| Source | What it gives this schema |
|---|---|
| [five-places-and-villages-2026-12.md](../../02-strategy/five-places-and-villages-2026-12.md) (PR #858) | Five main places, three creator types, definition of a village, 7-step birth flow |
| [row-contracts-2026-12.md](../../02-strategy/row-contracts-2026-12.md) (Row 8e) | Contract and acceptance checks for creating villages |
| [glossary.md](../../canon/glossary.md) | Canon RU / EN / ES terms (`Обучение / Learning / Aprendizaje`, `My AI` trademark note) |
| [`src/data/villagePlaces.ts`](../../../src/data/villagePlaces.ts) | `VillagePlaceKey` (11 places), `ElementKey` (5 quarters), `VILLAGE_ELEMENTS`, `VILLAGE_MAP` (1024×1024, `focus`), `x`/`y` pins |
| [`src/lib/placeState.ts`](../../../src/lib/placeState.ts) | `PlaceRule`, `PlaceStateName`, `PlaceRequirement`, `PlaceLive` (lock rule) |
| [`src/lib/villageLight.ts`](../../../src/lib/villageLight.ts) | `LightOfDay` (`morning` / `day` / `golden` / `night`), `LIGHT_FILES` |
| [`src/lib/villageSky.ts`](../../../src/lib/villageSky.ts) | `VillageMoonPhase`, `getVillageSky()` (single real-moon sky) |
| [`src/lib/moonDial.ts`](../../../src/lib/moonDial.ts) | `BeDo`, `DialSector`, `EqPhaseName` (from `src/modules/equilibrium/phasePlan.ts`) |
| [`src/lib/returnToVillage.ts`](../../../src/lib/returnToVillage.ts) | `VILLAGE_MAP_PATH = "/village"` (root village route) |
| [shop-of-shops.md](../shop/shop-of-shops.md) | Shop wing model (one wing per settlement), laws S1–S6 (`daily_rotation`, default skin `lunar`) |
| [`src/lib/shopPrices.ts`](../../../src/lib/shopPrices.ts) | `PRICE_LADDER` (`0 … 6765`), `PRICE_WAYS` (`ai`, `author`, `container`) |
| [`src/lib/shopDraft.ts`](../../../src/lib/shopDraft.ts) | Existing local draft shape and text length limits (`SHOP_NAME_MAX = 32`, `SHOP_HEADLINE_MAX = 70`) |
| [`supabase/migrations/20261125210100_collective_members.sql`](../../../supabase/migrations/20261125210100_collective_members.sql) | Existing `collective_members` table (`user_id`, `invited_by`, `uniqueness_line`, `offers`, `seeks`, `site_url`) |
| [business-model.md](../../02-strategy/business-model.md) (F5, Ring 3) | Licence condition for node/village (10% above \$1,000/month free tier; unchanged here) |
| `src/locales/{ru,en,es}/common.json` | Existing RU / EN / ES display labels for `village.*` and `shop.*` |

---

## 4. Person and shift

- **Who:** a player, a collective steward, or an author with a shop *(guess)*.
- **Stuck point:** the word «деревня» exists across docs, but there is no single data shape defining what a village holds when created or what gets reused from the main Village.
- **Result:** a builder or judge can read one table, check every field name in RU / EN / ES, verify what is copied vs shared vs never cloned, and write the migration/form without inventing fields.

---

## 5. Village-create schema (all fields with RU / EN / ES names)

Labels pulled from `src/locales/{ru,en,es}/common.json` or `docs/canon/glossary.md` are marked **`(existing)`**. Proposed new labels are marked **`(draft)`**.

### 5.1 Core identity (`village`)

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `id` | `uuid` | Yes | Generated (`gen_random_uuid()`) | Идентификатор деревни *(draft)* | Village ID *(draft)* | ID de la aldea *(draft)* |
| `slug` | `string` (lowercase `a-z0-9-`, 3–40 chars, unique) | Yes | Derived from `name`; reserved: `main`, `root`, `default`, `village` | Адрес деревни *(draft)* | Village slug *(draft)* | Slug de la aldea *(draft)* |
| `name` | `string` (1–40 chars, plain name per 8b rule) | Yes | Entered by creator (no grand titles) | Название деревни *(draft)* | Village name *(draft)* | Nombre de la aldea *(draft)* |
| `line` | `string \| null` (max 70 chars, matches `SHOP_HEADLINE_MAX`) | No | `null` | Короткая строка *(draft)* | Short line *(draft)* | Línea breve *(draft)* |
| `status` | `"draft" \| "active" \| "archived"` | Yes | `"active"` on create *(guess)* | Статус *(draft)* | Status *(draft)* | Estado *(draft)* |
| `template_key` | `string` | Yes | `"digital-village-v1"` (the existing Village) | Шаблон деревни *(draft)* | Village template *(draft)* | Plantilla de la aldea *(draft)* |
| `parent_village_id` | `uuid \| null` | No | `null` (or main Village ID once seeded) | Родительская деревня *(draft)* | Parent village *(draft)* | Aldea origen *(draft)* |
| `created_by` | `uuid` (`auth.users.id`) | Yes | Authenticated creator | Создатель *(draft)* | Created by *(draft)* | Creada por *(draft)* |
| `created_at` | `timestamptz` | Yes | `now()` | Дата создания *(draft)* | Created at *(draft)* | Fecha de creación *(draft)* |
| `updated_at` | `timestamptz` | Yes | `now()` | Дата обновления *(draft)* | Updated at *(draft)* | Fecha de actualización *(draft)* |

### 5.2 Creator type and stewardship (`creator`)

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `creator_type` | `"player" \| "collective" \| "author"` | Yes | Selected at creation | Тип создателя *(draft)* | Creator type *(draft)* | Tipo de creador *(draft)* |
| `creator_ref` | `string \| null` | Conditional | `user_id` for `player`; collective ID/key for `collective`; author shop slug for `author` *(guess)* | Связь с создателем *(draft)* | Creator reference *(draft)* | Referencia del creador *(draft)* |
| `steward_ids` | `uuid[]` (≥ 1) | Yes | `[created_by]` | Хранители *(draft)* | Stewards *(draft)* | Guardianes *(draft)* |

**Creator type values (RU / EN / ES):**

| Enum value | RU | EN | ES | Starting seed *(guess)* |
|---|---|---|---|---|
| `player` | Игрок *(draft)* | Player *(draft)* | Jugador *(draft)* | Small circle around one player's `Home`: 5 main places + empty Shop wing |
| `collective` | Коллектив *(existing, `village.place.workshop.name`)* | Collective *(existing)* | Colectivo *(existing)* | Collective members from `collective_members` as initial residents; Earth place is the Collective; member shops appear in the wing |
| `author` | Автор с магазином *(draft)* | Author with shop *(draft)* | Autor con tienda *(draft)* | Author's existing shop linked as first storefront in the Shop wing; `Learning` (`academy`) holds their courses; followers enter as residents |

### 5.3 Places (`places[]`)

Each entry configures one place from `VILLAGE_PLACES` in [`src/data/villagePlaces.ts`](../../../src/data/villagePlaces.ts). No new route or module is invented here.

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `place_key` | `VillagePlaceKey` | Yes | Key from `VILLAGE_PLACES` (11 values) | Место *(existing, `village.placesNav`)* | Place *(existing)* | Lugar *(existing)* |
| `element` | `ElementKey` (`ether` / `air` / `water` / `fire` / `earth`) | Yes | Read from `VILLAGE_PLACES[place_key].element` (not editable at birth) | Стихия / квартал *(existing, `village.quarter.<key>.name`)* | Element / quarter *(existing)* | Elemento / barrio *(existing)* |
| `enabled` | `boolean` | Yes | `true` for the 5 main places *(guess; see pile (c))*; `false` for optional places until switched on | Включено *(draft)* | Enabled *(draft)* | Activado *(draft)* |
| `is_main` | `boolean` | Yes | `true` for the 5 main places in PR #858 | Главное место *(draft)* | Main place *(draft)* | Lugar principal *(draft)* |
| `route_ref` | `string` | Yes | Read from `VILLAGE_PLACES[place_key].to` (reuses existing route) | Маршрут *(draft)* | Route *(draft)* | Ruta *(draft)* |
| `lock_rule_ref` | `PlaceRule` key / override (`"template"`) | Yes | `"template"` (reuses `placeState()` lock rule verbatim) | Правило открытия *(draft)* | Unlock rule *(draft)* | Regla de apertura *(draft)* |
| `label_override` | `{ ru?: string; en?: string; es?: string } \| null` | No | `null` (uses `village.place.<key>.name` by default; see open choices) | Своё название места *(draft)* | Custom place name *(draft)* | Nombre propio del lugar *(draft)* |
| `pin_x` | `number` (`0–100`) | Yes | Copied from `VILLAGE_PLACES[place_key].x` | Координата X *(draft)* | Pin X *(draft)* | Posición X *(draft)* |
| `pin_y` | `number` (`0–100`) | Yes | Copied from `VILLAGE_PLACES[place_key].y` | Координата Y *(draft)* | Pin Y *(draft)* | Posición Y *(draft)* |
| `display_order` | `integer` (≥ 0) | Yes | Order in `VILLAGE_PLACES` | Порядок *(draft)* | Display order *(draft)* | Orden *(draft)* |

**Existing place names (RU / EN / ES, from `src/locales/{ru,en,es}/common.json`):**

| `place_key` | Quarter (`ElementKey`) | Main 5 (PR #858, *guess*) | RU | EN | ES |
|---|---|---|---|---|---|
| `house` | `ether` (Квартал эфира / Ether quarter / Barrio del éter) | Yes (with Equilibrium) | Дом *(existing)* | Home *(existing)* | Casa *(existing)* |
| `oracle` | `air` (Квартал воздуха / Air quarter / Barrio del aire) | Yes | Мой ИИ *(existing; trademark note below)* | My AI *(existing)* | Mi IA *(existing)* |
| `coworking` | `water` (Квартал воды / Water quarter / Barrio del agua) | Yes (with `cafe`) | Коворкинг *(existing)* | Co-working *(existing)* | Coworking *(existing)* |
| `academy` | `fire` (Квартал огня / Fire quarter / Barrio del fuego) | Yes | Обучение *(existing, canon)* | Learning *(existing, canon)* | Aprendizaje *(existing, canon)* |
| `workshop` | `earth` (Квартал земли / Earth quarter / Barrio de la tierra) | Yes | Коллектив *(existing)* | Collective *(existing)* | Colectivo *(existing)* |
| `reception` | `ether` | Optional at birth | Входной портал *(existing)* | Entry Portal *(existing)* | Portal de entrada *(existing)* |
| `quest-board` | `ether` | Optional at birth | Доска квестов *(existing)* | Quest Board *(existing)* | Tablero de misiones *(existing)* |
| `cafe` | `water` | Optional (linked inside Matchmaking) | Кафе *(existing)* | Café *(existing)* | Café *(existing)* |
| `fire-circle` | `fire` | Optional at birth | FMF *(existing)* | FMF *(existing)* | FMF *(existing)* |
| `market` | `earth` | Reached via `shop` wing | Рынок *(existing)* | Market *(existing)* | Mercado *(existing)* |
| `town-hall` | `earth` | Optional at birth | Ратуша *(existing)* | Town Hall *(existing)* | Ayuntamiento *(existing)* |

*Note from [glossary.md](../../canon/glossary.md):* `My AI` / `Мой ИИ` / `Mi IA` is a pointer to the person's side of the Console (Пульт / The Console / El Control), not a product name or logo (Snap trademark reg. 8394635).

### 5.4 Map (`map`)

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `map.template_key` | `string` | Yes | `"digital-village-map-v1"` (`VILLAGE_MAP`) | Шаблон карты *(draft)* | Map template *(draft)* | Plantilla del mapa *(draft)* |
| `map.frame_width` | `integer` | Yes | `1024` (matches `VILLAGE_MAP.width`) | Ширина кадра *(draft)* | Frame width *(draft)* | Ancho del marco *(draft)* |
| `map.frame_height` | `integer` | Yes | `1024` (matches `VILLAGE_MAP.height`) | Высота кадра *(draft)* | Frame height *(draft)* | Alto del marco *(draft)* |
| `map.focus_x` | `number` (`0–100`) | Yes | `50` (`VILLAGE_MAP.focus.x`) | Фокус по X *(draft)* | Focus X *(draft)* | Foco X *(draft)* |
| `map.focus_y` | `number` (`0–100`) | Yes | `40` (`VILLAGE_MAP.focus.y`) | Фокус по Y *(draft)* | Focus Y *(draft)* | Foco Y *(draft)* |
| `map.night_image` | `string` | Yes | `"/game/village/map.webp"` (`VILLAGE_MAP.image`) | Ночная карта *(draft)* | Night map *(draft)* | Mapa nocturno *(draft)* |
| `map.lights` | `Record<Exclude<LightOfDay, "night">, string>` | Yes | Reuses `LIGHT_FILES` (`morning`, `day`, `golden`) | Свет дня *(draft)* | Light of day *(draft)* | Luz del día *(draft)* |
| `map.alt` | `{ ru: string; en: string; es: string }` | Yes | Reuses `village.map.alt` until overridden | Описание карты *(draft)* | Map alt text *(draft)* | Texto alternativo del mapa *(draft)* |
| `map.elements` | `ElementKey[]` | Yes | `["ether","air","water","fire","earth"]` (`VILLAGE_ELEMENTS`) | Кварталы стихий *(draft)* | Element quarters *(draft)* | Barrios elementales *(draft)* |

### 5.5 Moon dial (`moon_dial`)

The sky is **shared across the entire world** (one real moon via `getVillageSky()` and `getLunarState()`). A new village never copies or overrides the moon phase. It may only attach its own events to the shared cycle.

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `moon_dial.enabled` | `boolean` | Yes | `true` | Лунный циферблат *(existing, `village.dial.aria`)* | Moon dial *(existing)* | Dial lunar *(existing)* |
| `moon_dial.sky_source` | `"shared"` (literal) | Yes | `"shared"` (immutable; reads `getVillageSky()`) | Общее небо *(draft)* | Shared sky *(draft)* | Cielo compartido *(draft)* |
| `moon_dial.finish` | `"moonlit" \| "wheel" \| "dry"` | Yes | `"moonlit"` (matches `village.clock.finishName`) | Отделка часов *(existing, `village.clock.finish`)* | Dial finish *(existing)* | Acabado del reloj *(existing)* |
| `moon_dial.be_do_enabled` | `boolean` | Yes | `true` (`be` / `do` sectors in `moonDial.ts`) | Режим «Быть / Делать» *(existing, `village.dial.be` / `do`)* | BE / DO sectors *(existing)* | Sectores SER / HACER *(existing)* |
| `moon_dial.events` | `VillageMoonEvent[]` | Yes | `[]` at birth | События на луне *(draft)* | Moon events *(draft)* | Eventos lunares *(draft)* |

**`VillageMoonEvent` fields:**

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `id` | `uuid` | Yes | Generated | Идентификатор события *(draft)* | Event ID *(draft)* | ID del evento *(draft)* |
| `title` | `string` (1–64 chars) | Yes | — | Название события *(draft)* | Event title *(draft)* | Título del evento *(draft)* |
| `phase` | `EqPhaseName` (`Planning` / `Planting` / `Clearing` / `Gathering` / `Seeing` / `Leading` / `Harvesting` / `Celebrating`) | Yes | Matches `village.dial.phase.*` | Фаза луны *(existing, `village.dial.phase.*`)* | Moon phase *(existing)* | Fase lunar *(existing)* |
| `window_from` | `timestamptz` | Yes | ISO timestamp with offset (`PlaceLive.from`) | Начало *(draft)* | Starts at *(draft)* | Inicio *(draft)* |
| `window_until` | `timestamptz` | Yes | ISO timestamp > `window_from` (`PlaceLive.until`) | Конец *(draft)* | Ends at *(draft)* | Fin *(draft)* |
| `place_key` | `VillagePlaceKey \| null` | No | `null` | Место события *(draft)* | Event place *(draft)* | Lugar del evento *(draft)* |
| `visibility` | `"residents" \| "public"` | Yes | `"residents"` *(guess)* | Видимость *(draft)* | Visibility *(draft)* | Visibilidad *(draft)* |

### 5.6 Shop wing (`shop`)

Follows [shop-of-shops.md](../shop/shop-of-shops.md) §4–§7: a village does not build a separate store engine; it opens one **wing** inside the shared Shop hall.

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `shop.enabled` | `boolean` | Yes | `true` | Магазин *(existing, `shop.title`)* | Shop *(existing)* | Tienda *(existing)* |
| `shop.wing_slug` | `string` (unique, matches `slug`) | Yes | Same as `village.slug` | Адрес крыла *(draft)* | Wing slug *(draft)* | Slug del ala *(draft)* |
| `shop.wing_name` | `string` (1–40 chars) | Yes | `village.name` (default subtitle: `shop.hall.wing`) | Крыло магазинов *(existing, `shop.hall.wing`)* | Shop wing *(existing)* | Ala de tiendas *(existing)* |
| `shop.default_skin` | `"lunar"` (plus future player theme) | Yes | `"lunar"` ([shop-of-shops.md](../shop/shop-of-shops.md) law S6) | Облик по умолчанию *(draft)* | Default skin *(draft)* | Aspecto por defecto *(draft)* |
| `shop.open_my_shop_enabled` | `boolean` | Yes | `true` (`shop.hall.open`) | Кнопка «Открыть мой магазин» *(existing, `shop.hall.open`)* | «Open my shop» button *(existing)* | Botón «Abrir mi tienda» *(existing)* |
| `shop.ranking_mode` | `"daily_rotation"` (literal) | Yes | `"daily_rotation"` (no ranking by money, votes, or clicks; law S3) | Порядок витрин *(draft)* | Storefront order *(draft)* | Orden de escaparates *(draft)* |
| `shop.price_ladder` | `readonly number[]` | Yes | `PRICE_LADDER` (`0 … 6765`, read-only reference) | Лестница цен *(existing, `shop.hall.ladder`)* | Price ladder *(existing)* | Escalera de precios *(existing)* |
| `shop.seed_author_shop_slug` | `string \| null` | No | Set when `creator_type = "author"`, else `null` | Первый магазин автора *(draft)* | Seed author shop *(draft)* | Tienda inicial del autor *(draft)* |

### 5.7 Residents and invites (`residents`)

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `invite_mode` | `"link" \| "open" \| "steward_only"` | Yes | `"link"` *(guess)* | Способ приглашения *(draft)* | Invite mode *(draft)* | Modo de invitación *(draft)* |
| `invite_code` | `string \| null` (unguessable token) | No | Generated when `invite_mode = "link"` | Код приглашения *(draft)* | Invite code *(draft)* | Código de invitación *(draft)* |
| `resident_role` | `"steward" \| "resident"` | Yes | Creator gets `"steward"` | Роль жителя *(draft)* | Resident role *(draft)* | Rol del residente *(draft)* |
| `resident_user_id` | `uuid` (`auth.users.id`) | Yes | `[created_by]` at birth | Житель *(draft)* | Resident *(draft)* | Residente *(draft)* |
| `joined_at` | `timestamptz` | Yes | `now()` | Дата входа *(draft)* | Joined at *(draft)* | Fecha de entrada *(draft)* |

### 5.8 Network node and licence metadata (`node`)

Refers to [business-model.md](../../02-strategy/business-model.md) F5 (not changed here; no payment wiring).

| Field | Type | Required | Default / Source | RU | EN | ES |
|---|---|---|---|---|---|---|
| `node.kind` | `"root" \| "village"` | Yes | `"village"` (`"root"` reserved for the existing main Village) | Тип узла *(draft)* | Node kind *(draft)* | Tipo de nodo *(draft)* |
| `node.licence_model` | `"f5-node-10pct-above-1000"` | Yes | Reference to [business-model.md](../../02-strategy/business-model.md) F5 | Условие лицензии *(draft)* | Licence condition *(draft)* | Condición de licencia *(draft)* |

---

## 6. How a new village is born from the existing Village

Creating a village is a **template instantiation, not a data clone**.

| Layer | Copied from template | Shared (never copied) | Created fresh | Never cloned (forbidden) |
|---|---|---|---|---|
| Identity | `template_key = "digital-village-v1"` | — | `id`, `slug`, `name`, `line`, `created_by`, `created_at` | Existing Village's `slug` or reserved routes |
| Creator | — | `auth.users` IDs, `collective_members` (read ref only) | `creator_type`, `creator_ref`, `steward_ids` | Private profile fields or emails |
| Places | `place_key`, `element`, `pin_x`, `pin_y`, `display_order`, `route_ref` | `placeState()` lock logic, `JOURNEY_MAIN`, module pages | `enabled` (5 main on by default), optional `label_override` | Player completion states, `journey_victories`, unlocks |
| Map | `frame_width` (1024), `frame_height` (1024), `focus_x/y`, `elements` | Base map renders (`map.webp` + `LIGHT_FILES`) until custom art exists | Localized `alt` if renamed | Hardcoded coordinates outside `0–100` |
| Moon dial | Default `finish` (`"moonlit"`), `be_do_enabled` | Real moon math (`getVillageSky()`, `getLunarState()`) | Empty `events[]` array | Private/forked moon phases |
| Shop | `default_skin = "lunar"`, `ranking_mode = "daily_rotation"` | Shop hall engine, `PRICE_LADDER` (`0 … 6765`) | One empty wing (`wing_slug`, `wing_name`), or seeded with author's shop ref | Other residents' shops, orders, drafts, or Stripe keys |
| Residents | — | Each resident's own `Home` and save file | Creator row (`steward`), optional `invite_code` | Another village's roster or personal saves |

**Birth sequence (7 steps, matching PR #858 §2.4):**

1. Validate `name`, `slug` (not reserved, unique), and `creator_type` (`player` | `collective` | `author`).
2. Create the `village` row (`status = "active"`, `template_key = "digital-village-v1"`, `parent_village_id` pointing to main Village).
3. Add `created_by` to `steward_ids` and insert the first resident row with `resident_role = "steward"`.
4. Seed `places[]` from `VILLAGE_PLACES` with `lock_rule_ref = "template"`: enable the 5 main places (`house`, `oracle`, `coworking`, `academy`, `workshop`); keep the rest `enabled = false` until switched on.
5. Attach `map` pointing to `VILLAGE_MAP` (1024×1024) and `LIGHT_FILES` (`morning` / `day` / `golden` / `night`).
6. Attach `moon_dial` with `sky_source = "shared"` and `events = []`.
7. Create the Shop wing (`wing_slug = slug`, `wing_name = name`, `default_skin = "lunar"`, `ranking_mode = "daily_rotation"`). If `creator_type = "author"` and `seed_author_shop_slug` is provided, link that existing shop as the wing's first storefront; otherwise the wing opens with the empty-wing state (`shop.hall.empty` + «Open my shop»).

---

## 7. Example payload at birth (anonymized)

```json
{
  "slug": "north-slope",
  "name": "North Slope",
  "line": "A small circle building together.",
  "status": "active",
  "template_key": "digital-village-v1",
  "parent_village_id": null,
  "creator_type": "player",
  "creator_ref": "00000000-0000-0000-0000-000000000001",
  "steward_ids": ["00000000-0000-0000-0000-000000000001"],
  "places": [
    { "place_key": "house",     "element": "ether", "enabled": true,  "is_main": true,  "route_ref": "/game/me/overview",          "lock_rule_ref": "template", "label_override": null, "pin_x": 90, "pin_y": 57, "display_order": 1 },
    { "place_key": "oracle",    "element": "air",   "enabled": true,  "is_main": true,  "route_ref": "/game/your-ai",              "lock_rule_ref": "template", "label_override": null, "pin_x": 36, "pin_y": 53, "display_order": 3 },
    { "place_key": "coworking", "element": "water", "enabled": true,  "is_main": true,  "route_ref": "/game/collaborate/matches",  "lock_rule_ref": "template", "label_override": null, "pin_x": 83, "pin_y": 30, "display_order": 5 },
    { "place_key": "academy",   "element": "fire",  "enabled": true,  "is_main": true,  "route_ref": "/game/learn",                "lock_rule_ref": "template", "label_override": null, "pin_x": 51, "pin_y": 33, "display_order": 7 },
    { "place_key": "workshop",  "element": "earth", "enabled": true,  "is_main": true,  "route_ref": "/collective",                "lock_rule_ref": "template", "label_override": null, "pin_x": 89, "pin_y": 39, "display_order": 8 }
  ],
  "map": {
    "template_key": "digital-village-map-v1",
    "frame_width": 1024,
    "frame_height": 1024,
    "focus_x": 50,
    "focus_y": 40,
    "night_image": "/game/village/map.webp",
    "lights": {
      "morning": "/game/village/light/morning.webp",
      "day": "/game/village/light/day.webp",
      "golden": "/game/village/light/golden.webp"
    },
    "alt": {
      "ru": "Цифровая деревня сверху в сумерках…",
      "en": "The Digital Village from above at dusk…",
      "es": "La Aldea Digital vista desde arriba al atardecer…"
    },
    "elements": ["ether", "air", "water", "fire", "earth"]
  },
  "moon_dial": {
    "enabled": true,
    "sky_source": "shared",
    "finish": "moonlit",
    "be_do_enabled": true,
    "events": []
  },
  "shop": {
    "enabled": true,
    "wing_slug": "north-slope",
    "wing_name": "North Slope",
    "default_skin": "lunar",
    "open_my_shop_enabled": true,
    "ranking_mode": "daily_rotation",
    "seed_author_shop_slug": null
  },
  "invite_mode": "link",
  "node": {
    "kind": "village",
    "licence_model": "f5-node-10pct-above-1000"
  }
}
```

Delta for the other two creator types:
- **`collective`:** set `"creator_type": "collective"`, `"creator_ref": "<collective-id>"`, and add existing `collective_members.user_id` rows as residents (stewards keep admin role).
- **`author`:** set `"creator_type": "author"`, `"creator_ref": "<author-shop-slug>"`, and set `"shop.seed_author_shop_slug": "<author-shop-slug>"`.

---

## 8. Invariants (testable rules)

| # | Rule | Check |
|---|---|---|
| V1 | One real moon across all villages | `moon_dial.sky_source` is locked to `"shared"`; schema rejects any custom moon phase offset |
| V2 | Minimum five main places at birth *(guess; pile (c))* | Creation fails if fewer than the 5 `is_main` places are enabled (`house`, `oracle`, `coworking`, `academy`, `workshop`) |
| V3 | No user-data cloning | Birth copies template structure only; `residents` starts with the creator (plus explicit collective refs if `collective`); zero `zog_snapshots`, `mission`, or `journey_victories` copied |
| V4 | Same map frame geometry | `map.frame_width === 1024` and `map.frame_height === 1024`; every `pin_x`, `pin_y` stays in `0–100` |
| V5 | Shop obeys Shop-of-Shops laws S3 and S6 | `shop.ranking_mode === "daily_rotation"` (no ranking by money/votes/clicks); `shop.default_skin === "lunar"`; prices reference `PRICE_LADDER` only |
| V6 | Existing routes and lock rules stay intact | `route_ref` comes from `VILLAGE_PLACES`; `lock_rule_ref = "template"` reuses `placeState()` |
| V7 | Reserved slugs protected | `slug` rejects `main`, `root`, `default`, `village` and any existing duplicate |
| V8 | No payment wiring in this feature | Zero Stripe keys, checkout flows, or price edits inside village creation |
| V9 | Plain naming (8b rule) & canon glossary | Uses `Обучение / Learning / Aprendizaje` for `academy`; never uses `My AI` as a brand/logo |

---

## 9. Acceptance checks

### A. For this docs-only schema slice (issue #850)

- [ ] Every core part from roadmap row 8e and PR #858 is represented: **places**, **map**, **moon dial**, **shop**, **creator type** (`player` / `collective` / `author`), **residents/invites**, **node/licence**, and **how a new village is born from the existing Village**.
- [ ] Every field and enum value has **RU / EN / ES** names, reusing existing keys from `src/locales/{ru,en,es}/common.json` and `docs/canon/glossary.md` where present, and marking new labels `*(draft)*`.
- [ ] Every type, constant, and path cited matches the real repo (`VILLAGE_PLACES`, `VILLAGE_MAP`, `LIGHT_FILES`, `getVillageSky`, `EqPhaseName`, `PlaceRule`, `PRICE_LADDER`, `collective_members`).
- [ ] Sasha's words are quoted verbatim with ISO date/time; Evolver's guesses are marked `*(guess)*`.
- [ ] Valid anonymized example JSON payload matches the schema fields and invariants V1–V9.
- [ ] Docs only: no changes in `src/`, `supabase/`, or `docs/02-strategy/roadmap.md`.
- [ ] Passes `anti-ai-style.md` checks (no banned phrases, no gendered Russian verbs in new copy).

### B. For the future build slice (after Sasha's yes + rows 8b, 8c)

- [ ] Migration creates the tables with RLS: public read for `active` public fields (or residents-only for private events); steward-only updates; creator insert validated against invariants V1–V8.
- [ ] Creating a village via the form works for all three `creator_type` seeds (`player`, `collective`, `author`) and lands on the new village map with its own name, the 5 main places, the shared moon dial, and its Shop wing.
- [ ] Switching back to the root Village (`/village`) works and shows zero leaked state or changed routes.
- [ ] Honest judge (roadmap row 15) walks live on phone (390 px) and desktop (1280 px) as tester and first-time player, checks all six Bar conditions, and writes PASS or FAIL with reasons.

---

## 10. Open for Sasha (in the pile, not asked here)

Existing choices in [autopilot-pile.md](../../02-strategy/autopilot-pile.md): **(a)** five main places set, **(b)** element symbol as shortcut, **(c)** minimum village at birth (5 main places + 1 Shop wing + 1 shared moon).

New schema-level choices added to [autopilot-pile.md](../../02-strategy/autopilot-pile.md) *(2026-12-25)*:
1. **Multi-village limit:** can one player create/join multiple villages at once, or one home village + many visited? *(guess: create 1, join many).*
2. **Custom place names:** may a steward rename places (`label_override`) or do place names stay locked to the canon names for clarity? *(guess: locked to canon in v1, `label_override` stays `null`).*
3. **Reserved slugs list:** confirm `main`, `root`, `default`, `village` stay reserved for the existing Village. *(guess: yes).*

---

*Template change: none.*
