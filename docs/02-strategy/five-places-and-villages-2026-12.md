> **SUPERSEDED 2026-12-29** by the v2 list in [game_spaces.md](./game_spaces.md), taken from Sasha's sketch (Sasha 2026-12-29 20:41 MST).

# Five places, five elements, and what a village is (v0.1, docs only)

> **DRAFT v0.1.** 2026-12-22, Evolver (Claude), issue [#850](https://github.com/alexanderkonst/evolver-grid-site/issues/850) (taken over from @gemini-cli after three 429/503 failures). Roadmap rows **8c** (step one) and **8e** (step one). **Template:** conceptual-architecture (structure before look). **Shift check:** unknown. *(guess)* = Evolver's reading, not Sasha's. Sasha's words are quoted verbatim with the time. Roadmap.md is not edited here; the rows move when Sasha says yes.
>
> **Sources read:** roadmap rows 8b, 8c, 8e and «Step 8b in detail»; the 2026-12-19 05:27 MST entry (his order of spaces); GoBY §25.14 «Five quarters» in [game_of_being_you.md](./game_of_being_you.md); `src/data/villagePlaces.ts` and `src/data/placeRooms.ts` (the places, their elements and routes today); [shop-of-shops.md](../specs/shop/shop-of-shops.md); [business-model.md](./business-model.md); project map 2.6, 2.7, 3.1. The synthesis inventory (1.7 MB) was searched, not read whole: its element rows are GB04 and GB45, both the same canon as §25.14.

---

## Part 1 · Row 8c, step one: the five main places and their elements

> **Контракт.** **Когда** я думаю, куда идти в игре · **Было:** мог встретить много пространств без главного списка · **Стало:** могу назвать пять главных мест и стихию каждого.

### 1.1 Sasha's words (verbatim)

- 2026-12-19 06:29 MST: «Кстати что с элементами делать? Предлагаю каждому элементу один адрес, и будет прикольный простой способ придти в 5 главных мест. Поставь такую задачу, начав с определения этих мест.»
- 2026-12-19 05:27 MST, his order of the spaces: **collective, matchmaking, Equilibrium, AI console, learning, Форум проекта, shop.** (Seven names; the game wants five.)
- 2026-11-25 (GoBY §25.14, rule 1): an element is a quarter of the map, never a door. **This part changes that rule in one narrow way** (see 1.5): an element gets one *address* (a short route) that leads to the quarter's main place. The quarter stays a quarter.
- 2026-12-19 06:02 MST: «Ни к чему напыщенность такая… неясно про что мы вообще». So every name below is a plain place name.

### 1.2 What already stands (the element canon, 2026-11-25)

| Element | Meaning (GoBY §25.14) | Places in `villagePlaces.ts` today |
|---|---|---|
| Ether | the path | Entry Portal, Home, Quest Board |
| Air | mind | My AI |
| Water | cycles and connection | Café, Co-working (and the time ring with the moon phase) |
| Fire | transformation, your own education | Academy, FMF |
| Earth | structure | Collective (key `workshop`), Market, Town Hall |

The meaning of each element is Sasha's and is kept as is. Only the choice of *one place per element* is new.

### 1.3 The proposal: five places, one element each *(guess)*

| # | Element | The place | From his seven | Route now (kept) | Short address *(guess)* | One line of reasoning *(guess)* |
|---|---|---|---|---|---|---|
| 1 | **Ether** (the path) | **Home**, with Equilibrium at its centre | Equilibrium | `/build/equilibrium` (the room) · `/game/me/overview` (Home) | `/ether` | Ether is the path, and Home is where the hero's path is kept (§25.14). Equilibrium is the player's own clock on the real moon: a person's rhythm *is* their path through time. It is the one place every player has before anything else opens. |
| 2 | **Air** (mind) | **My AI** (the AI console) | AI console | `/game/your-ai` | `/air` | The canon already puts My AI in Air: the instrument the player carries, the mind that recommends the one next thing. No competing candidate. |
| 3 | **Water** (cycles and connection) | **Matchmaking** (Café + Co-working: meet, then collaborate) | matchmaking | `/game/collaborate/matches` (Find Collaborators) · `/game/meet` (Café) | `/water` | Water is connection. Matchmaking is where a person finds a person. `/water` lands on Find Collaborators; the Café (events) is one door inside it. |
| 4 | **Fire** (transformation, your own education) | **Learning** (the Academy) | learning | `/game/learn` | `/fire` | Fire is transformation through one's own education. The Academy is the courses; FMF stays a product inside it (the 8b rule: a place is named for what it is, never for a product). |
| 5 | **Earth** (structure) | **Collective** (the Founder Collective, with the workshop tools) | collective | `/collective` | `/earth` | Earth is structure: where a business takes a form that bears weight (canvas, session design, marketing, distribution). The collective is founders with working businesses; the Workshop is its tool-room. |

**What does not become a main place, and where it goes** *(guess)*:

- **Shop** stays the Shop hall *inside the Market, which is in the Earth quarter* (`/game/marketplace/shop`, row 8, done). It is reached from the Earth quarter and from the Village map, as today. It is a sixth door, not a fifth place, because a shop is what a person makes *after* structure exists; first the business form (Earth), then the shelf.
- **Форум проекта** (decided name, 2026-12-19 05:27) stays the project space in the level-1 panel, outside the five: it is the project's meeting board for everyone, not a quarter of a person's own world. It needs no element address.
- **Equilibrium also sits in Water** by the canon (the time ring). The proposal puts the *room* under Ether (Home) and leaves the *time ring on the map* in Water, as today. One thing is moved nowhere: no code change is implied by this.

### 1.4 The short routes *(guess)*

| Route | Lands on | Old route (must keep working) |
|---|---|---|
| `/ether` | Home → Equilibrium room | `/build/equilibrium`, `/game/me/overview` |
| `/air` | My AI | `/game/your-ai` |
| `/water` | Find Collaborators | `/game/collaborate/matches`, `/game/meet` |
| `/fire` | Academy | `/game/learn` |
| `/earth` | Founder Collective | `/collective` |

Rules for the build (step two, not now): redirects only, no old link breaks (the 8b rule); one tap from the element symbol on the Village map and in the rail, same on mobile (the 8c accept line); the element symbol is the quarter's solid and colour already in `VILLAGE_ELEMENTS`.

### 1.5 One rule changes, and it needs Sasha's yes

GoBY §25.14 rule 1 says an element is **never a door**. His 06:29 message asks for one address per element, which *is* a door for each element. Evolver reads the two together as: the quarter stays a quarter on the map (you can still tap any place directly), and the element symbol becomes a **shortcut to the quarter's main place** *(guess)*. This is one choice in the pile (1.6), not a question here.

### 1.6 Open choices (in the pile, not asked)

Two choices that only Sasha can make are in [autopilot-pile.md](./autopilot-pile.md) (2026-12-22 entries), each with Evolver's recommendation: (a) the five places as in 1.3 and Shop/Форум outside the five; (b) the element symbol as a shortcut, replacing the «never a door» rule.

---

## Part 2 · Row 8e, step one: what a village is, who creates one, how a new one is born

> **Контракт.** **Когда** я думаю, что значит «создать деревню» · **Было:** слово «деревня» есть, а кто её создаёт и как рождается новая, нигде не записано · **Стало:** знаю, что такое деревня, кто её создаёт и как новая рождается из нынешней.

### 2.1 Sasha's words (verbatim)

- 2026-12-19 06:46 MST: «И задачу создавать деревни.»
- Project map 2.6 «Деревни и пространства в них (по лейт-мотивам Heroes III): цифровая деревня, дом / пространство»; 2.7 «Создать своё: деревня, приложение, магазин»; 3.1 «Я → пара → деревня → регион → сеть деревень и регионов».
- 2026-11-24, in GoBY §25.14 rule 5: «весь проект интегрируется … в одно — игру, соц сеть, цифровой двойник поселений, магазин итд». Anything new is a place inside the world.

Sasha has said no more on villages than the above. Everything below is *(guess)* until he reads it.

### 2.2 What a village is *(guess)*

**A village is one shared map of places, with one circle of residents, one moon, and one shop hall.** In the code the existing Village is exactly this set:

| Part | In the existing Village | What it means for a new village |
|---|---|---|
| **Places** | the eleven places of `villagePlaces.ts`, each in one element's quarter, each open or closed by what the resident has done | a village chooses which places it has; the five main places (Part 1) are the **minimum** *(guess)* |
| **Map** | the Village map, quarters by element | the same map shape; a village's name and its places' names are the only things that differ at first |
| **Moon dial** | the Equilibrium clock on the real sky | **one sky for all villages**: the moon is not copied; a village has its own *events* on the shared moon *(guess)* |
| **Shop** | the Shop hall, a *wing* per settlement ([shop-of-shops.md](../specs/shop/shop-of-shops.md) §4: «a wing = the shops of one settlement») | a new village opens its own wing: the shops of its residents first |
| **Residents** | the people with a Home in it | a village is the circle of people who stand in its map |

A village is **not** a separate site or app (GoBY §25.14 rule 5). It is the same world, entered through its own map.

### 2.3 Who creates one *(guess)*

| Creator | What they get | Why this one *(guess)* |
|---|---|---|
| **A player** | a small village around their own Home: a few residents they invited, the five main places, a wing in the Shop | the holarchy step «Я → пара → деревня»: a person or a pair is the smallest village |
| **A collective** | a village for its members: the Collective place becomes the village's Earth, with the members' shops in its wing | the Founder Collective already exists as a place (`/collective`) and already has members and an admin view (`collectiveAdminCopy.ts`) |
| **An author with their shop** | a village around a body of work: the shop is the village's Shop wing, the courses are its Academy, the author's people are residents | an author is the case that carries revenue; the shop spec already treats «a person's store» as a filter by author |

The three are one mechanism with three starting seeds. They differ in who the first residents are, not in what a village is.

### 2.4 How a new village is born from the existing Village *(guess)*

The new village is a **copy of the template, not a clone of the data**:

1. **Seed.** The creator names the village and picks the seed (player, collective, author). Nothing else is asked at the start.
2. **Places.** The village starts with the five main places (Part 1) open to its steward and closed to everyone else by the same lock rule as today (`closed` event → open). More places are switched on from the existing list.
3. **Map.** The same quarters by element; the village's own name on top; the place names stay the plain names.
4. **Moon dial.** The shared sky. The steward may add events on it; the village does not get a private moon.
5. **Shop.** One empty wing, named for the village, with «Open my shop» at its door for each resident.
6. **First residents.** Invited by link, as in the Resonant Invites of the moonshot pre-prompt; each resident's own Home is theirs, and is not copied from the village.
7. **Network.** The village is a *node*. The licence rule of the business model (10% of revenue as a licence condition; [business-model.md](./business-model.md)) reaches a village the same way it reaches any node *(guess; Sasha's business model, not changed here)*.

### 2.5 What this does not decide

- The data model (a `villages` table, residents, stewards): doc-to-data schema drafted in [create-schema.md](../specs/village/create-schema.md) (v0.1, docs only; no `supabase/` migration yet, awaits Sasha's yes and a task card).
- Whether the five main places are fixed or a village can swap them: in the pile.
- What a village is called to a player (the word «деревня» stays; the 8b rule bans grand names).

### 2.6 Open choices (in the pile, not asked)

In [autopilot-pile.md](./autopilot-pile.md) (2026-12-22): (c) the minimum village is the five main places plus one Shop wing, with one shared moon.

---

## Next, after Sasha's yes

| Step | Row | Waits on |
|---|---|---|
| Five element addresses, redirects, symbols on map and rail | 8c step two | 8b done; his yes on the pile choices (a) and (b) |
| Task card and build for creating a village | 8e step two | 8c; his yes on (c) |

*Template: conceptual-architecture (structure and content before look), followed for the shape only; I read its section list, not its full §1 form.*
