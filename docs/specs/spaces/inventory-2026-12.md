# Where players can go · December 2026

[Row 8b, slice 1](../../tasks/R8b1.md) · [Roadmap, points 1 and 3](../../02-strategy/roadmap.md) · source snapshot `72a29292a`

The map has eleven place keys. Ten also appear on the level-1 rail. Each rail place has a Village view at `/village/<key>`. The second route is the registry destination. Oracle opens inline. Room ownership is written as `place / room`. A repeated URL means two labels or ways in. Rooms inherit their parent’s element. The pane column gives the rail assignment for places and the shell selection for routes. **J/B** means Journey by default, Build if already there. A dash means no explicit mapping or label in these sources.

Names come from the EN and RU locale files, then the source fallback. A single title applies in both locales. For routes without a title rule, the module column identifies the screen. Route families represent their descendants unless a room, title or shell rule singles one out. Keys for routes without a registry ID are lookup labels for this table. Arrows indicate redirects.

| Key | Shown name EN / RU | Route | Pane | Element | What happens there | Product or module inside | Proposed rename (guess) |
|---|---|---|---|---|---|---|---|
| `village` | The Digital Village / Цифровая деревня | `/village` | — | — | Choose a place or follow the next move | Village map | — |
| `reception` | Entry Portal / Входной портал | `/village/reception` + `/zone-of-genius/entry` | journey | ether | Discover a strength | Zone of Genius | — |
| `house` | Home / Дом | `/village/house` + `/game/me/overview` | grow | ether | Review your character and saves | Character sheet | — |
| `quest-board` | Quest Board / Доска квестов | `/village/quest-board` + `/game/journey` | journey | ether | Choose the next step or real-world quest | Journey and quests | — |
| `oracle` | My AI / Мой ИИ | `/village` + `/game/your-ai` | — | air | Ask the AI on the map | AI instrument | — |
| `cafe` | Café / Кафе | `/village/cafe` + `/game/meet` | meet | water | Meet people at events | Events | — |
| `coworking` | Co-working / Коворкинг | `/village/coworking` + `/game/collaborate/matches` | collaborate | water | Find partners | Matchmaking | — |
| `fire-circle` | FMF / FMF | `/village/fire-circle` + `/build/fmf` | build | fire | Join the three-day online session | Founder-Market Fit | Session room / Зал встреч |
| `academy` | Learning / Обучение | `/village/academy` + `/game/learn` | learn | fire | Choose a course | Courses | — |
| `workshop` | Collective / Коллектив | `/village/workshop` + `/collective` | build | earth | Build a business with other founders | Founder Collective and UBB | — |
| `market` | Market / Рынок | `/village/market` + `/game/marketplace` | buysell | earth | Browse shops and manage offers | Marketplace | — |
| `town-hall` | Town Hall / Ратуша | `/village/town-hall` + `/game/coop` | journey | earth | Build ventures after a first sale | Co-op | — |
| `hall` | Excalibur circle / Круг Экскалибура | `/village` + `/zone-of-genius/excalibur` | journey | — | Check access to a group or individual session | Excalibur circle | — |
| `forum` | Forum / Форум | `/etalon/forum` | — | — | Browse boards and threads | Etalon forum | — |
| `house / me-overview` | Character / Персонаж | `/game/me/overview` | grow | ether | View your crystal, mission and save file | Character | — |
| `house / equilibrium` | Equilibrium / Equilibrium | `/build/equilibrium` | grow | ether | View your body clock | Equilibrium | — |
| `house / my-artifacts` | My Artifacts / Мои артефакты | `/my-artifacts` | grow | ether | View everything you have saved | My Artifacts | — |
| `house / settings` | Settings / Настройки | `/game/settings` | grow | ether | Change language, skin and privacy | Settings | — |
| `cafe / browse` | Browse Events / События | `/game/meet` | meet | water | View the events happening in the village | Browse Events | — |
| `cafe / my-rsvps` | My RSVPs / Мои записи | `/game/meet/my-rsvps` | meet | water | View the events you said yes to (signed in) | My RSVPs | — |
| `cafe / create` | Create Event / Создать событие | `/game/meet/create` | meet | water | Create an event (signed in) | Create Event | — |
| `coworking / genius-match` | Find Collaborators / Найти партнёров | `/game/collaborate/matches` | collaborate | water | Find people whose gifts fit your work | Find Collaborators | — |
| `coworking / connections` | Connections / Связи | `/game/collaborate/connections` | collaborate | water | View the people you are connected with | Connections | — |
| `coworking / people` | People Directory / Каталог людей | `/game/collaborate/people` | collaborate | water | View every resident, found by their gift | People Directory | — |
| `coworking / messages` | Messages / Сообщения | `/game/collaborate/messages` | collaborate | water | View your conversations with partners | Messages | — |
| `academy / academy` | Learning / Обучение | `/game/learn` | learn | fire | View the courses of the Academy | Academy | — |
| `academy / dormant-potential` | Your Unfolding Potential / Твой Раскрывающийся Потенциал | `/grow/activate-your-dormant-potential` | learn | fire | Open a course that wakes your dormant potential | Your Unfolding Potential | — |
| `academy / consciousness-meets-science` | Consciousness Meets Science / Сознание и наука | `/grow/consciousness-meets-science` | learn | fire | Open a course where consciousness meets science | Consciousness Meets Science | — |
| `academy / nature` | Nature / Природа | `/grow/nature` | learn | fire | Open a mini-training that aligns you with natural rhythms | Nature | — |
| `workshop / founder-collective` | Founder Collective / Founder Collective | `/collective` | build | earth | Join other founders by invitation | Founder Collective | — |
| `workshop / ubb-canvas` | Canvas / Канвас | `/ubb` | build | earth | Map uniqueness, myth, tribe, pain and promise | UBB · Canvas | — |
| `workshop / ubb-session` | 1st Session Design / Дизайн первой сессии | `/ubb/session` | build | earth | Design a first paid session | UBB · 1st Session Design | — |
| `workshop / ubb-marketing` | Marketing / Маркетинг | `/ubb/marketing` | build | earth | Package the offer and plan checkout | UBB · Marketing | — |
| `workshop / ubb-distribution` | Distribution / Дистрибуция | `/ubb/distribution` | build | earth | Plan distribution and delivery | UBB · Distribution | — |
| `workshop / ubb-communications` | Communications / Коммуникации | `/ubb/communications` | build | earth | Choose channels and draft outreach | UBB · Communications | — |
| `workshop / ubb-landing-page` | Landing Page / Лендинг | `/ubb/landing-page` | build | earth | Build a landing page for the offer | UBB · Landing Page | — |
| `market / shop` | Shop / Магазин | `/game/marketplace/shop` | buysell | earth | View the shops of the village, and the way to open yours | Shop | — |
| `market / overview` | Overview / Обзор | `/game/marketplace` | buysell | earth | View your shop, and the shops of other residents | Overview | — |
| `market / my-products` | My Products / Мои продукты | `/game/marketplace/my-products` | buysell | earth | View the products you sell | My Products | — |
| `market / shop-open` | Open my shop / Открыть мой магазин | `/game/marketplace/shop/open` | buysell | earth | Draft a shop sign and listing | Shop editor | — |
| `reception / find-top-talent` | Start by finding your top talent / Начни с поиска своего главного таланта | `/zone-of-genius/entry` | journey | ether | Start character creation | Top Talent | — |
| `house / discover-mission` | Discover your mission / Открой свою миссию | `/mission-discovery` | grow | ether | Identify your mission | Mission | — |
| `house / assess-qol` | Assess your quality of life / Оцени качество своей жизни | `/quality-of-life-map/assessment` | journey | ether | Record a baseline | Quality of Life | — |
| `house / map-assets` | Map your assets / Составь карту своих активов | `/asset-mapping` | journey | ether | List available resources | Assets | — |
| `workshop / build-business` | Build a business off your top talent / Построй бизнес на своём главном таланте | `/ubb` | build | earth | Write a uniqueness phrase and tagline | UBB Canvas | — |
| `quest-board / webinar` | Know if you are ready for FMF / Реши, идёшь ли ты на FMF | `/game/journey/quest/webinar` | journey | ether | Watch the talk | Quest Board · webinar | — |
| `quest-board / mastermind` | FMF: Discover Founder-Market Fit in Three Days / FMF: найди свой Founder-Market Fit за три дня | `/game/journey/quest/mastermind` | journey | ether | Attend FMF | Quest Board · mastermind | — |
| `quest-board / mastery-practice` | Twenty-one days of practice, done / Двадцать один день практики пройден | `/game/journey/quest/mastery-practice` | journey | ether | Practise the skill | Quest Board · mastery-practice | — |
| `quest-board / first-price` | Name your price to a real client / Назови свою цену настоящему клиенту | `/game/journey/quest/first-price` | journey | ether | Set a price | Quest Board · first-price | — |
| `market / first-sale` | Receive your first payment for being you / Получи первую оплату за то, что ты — это ты | `/game/journey/quest/first-sale` | journey | earth | Record a sale made outside the game | Quest Board · first-sale | — |
| `root` | — | `/` | journey | — | Enter the game | RootRoute | — |
| `start` | Onboarding | `/start` | — | — | Take the tour | Onboarding | — |
| `quiz` | Where Are You | `/quiz` | — | — | Check your transition stage | Transition quiz | — |
| `quiz2` | Top Talent Diagnostic | `/quiz2` | — | — | Take the diagnostic | Genius quiz | — |
| `zone-of-genius` | Top Talent | `/zone-of-genius` → `/zone-of-genius/entry` | journey | — | Start the assessment | Legacy entry | — |
| `game.journey.start` | Quest Board | `/game/journey/start` → `/zone-of-genius/entry` | journey | — | Start the assessment | Legacy entry | — |
| `genius-offer` | Genius Offer | `/genius-offer` → `/zone-of-genius/entry` | journey | — | Start the assessment | Legacy entry | — |
| `zone-of-genius.assessment` | Top Talent | `/zone-of-genius/assessment` | journey | — | Answer assessment questions | Zone of Genius | — |
| `zone-of-genius.result` | Top Talent | `/zone-of-genius/result` | journey | — | Reveal the card | Zone of Genius | — |
| `zone-of-genius.appleseed` | Top Talent | `/zone-of-genius/appleseed` | journey | — | Read the saved profile | Appleseed | — |
| `zone-of-genius.excalibur` | Top Talent | `/zone-of-genius/excalibur` | journey | — | View the deeper result | Excalibur | — |
| `activate-top-talent` | — | `/activate-top-talent` | journey | — | Activate the talent | ActivateTopTalent | — |
| `game` | Game | `/game` → `/game/journey` | journey | — | Enter the board | Journey | — |
| `journey` | — | `/journey` | — | — | Open the journey page | JourneyPage | — |
| `game.journey.quest.:questId` | Quest Board | `/game/journey/quest/:questId` | journey | — | Complete one of the five quests above | QuestModule | — |
| `game.next-move` | Next Move | `/game/next-move` → `/game/journey` | journey | — | Return to the board | Legacy daily loop | — |
| `game.next-move-v2` | Next Move | `/game/next-move-v2` → `/game/journey` | journey | — | Return to the board | Legacy daily loop v2 | — |
| `home` | — | `/home` | — | — | View the landing page | HomeV2Page | — |
| `home2` | — | `/home2` | — | — | View the alternate landing page | HomeLandingPage | — |
| `game.me` | Home | `/game/me` → `/game/me/zone-of-genius` | grow | — | Read the character profile | Zone of Genius | — |
| `house / mission` | Home | `/game/me/mission` | grow | ether | Read the saved mission | ProfileMissionSection | — |
| `house / quality-of-life` | Home | `/game/me/quality-of-life` | grow | ether | Review saved life ratings | Quality of Life | — |
| `house / zone-of-genius` | Home | `/game/me/zone-of-genius` | grow | ether | Explore the deeper profile | Zone of Genius | — |
| `game.profile` | Home | `/game/profile` → `/game/me` | grow | — | Follow the old profile link | Profile | — |
| `settings` | — | `/settings` → `/game/settings?tab=profile` | grow | — | Edit the profile | Settings | — |
| `quality-of-life-map` | Quality of Life | `/quality-of-life-map` | journey | — | Explore life areas | Quality of Life map | — |
| `equilibrium` | — | `/equilibrium` | — | — | Read the clock stage | ClockStagePage | — |
| `preview.equilibrium-v2` | — | `/preview/equilibrium-v2` | — | — | Preview the body clock | Equilibrium V2 | — |
| `sasha` | — | `/sasha` | grow | — | Read the founder profile | Public profile | — |
| `ai-os` | My AI | `/ai-os` | — | — | Explore AI tools | AI OS | — |
| `ai-os.work-with-us` | My AI | `/ai-os/work-with-us` | — | — | Compare plans | AI OS pricing | — |
| `playbook` | Playbook | `/playbook` | J/B | — | Read the business guide | Playbook | — |
| `path` | Path | `/path` | J/B | — | Explore the business path | PathPage | — |
| `dashboard` | Dashboard | `/dashboard` | J/B | — | Follow venture progress | Venture dashboard | — |
| `ignite` | Private Founder-Market Fit Session | `/ignite` | J/B | — | Explore a private session | Ignite | — |
| `products` | — | `/products` | J/B | — | Browse offers | Products | — |
| `products.crossing` | — | `/products/crossing` | J/B | — | Read the offer | The Crossing | — |
| `products.vector` | — | `/products/vector` | J/B | — | Read the offer | The Vector | — |
| `products.pmf` | — | `/products/pmf` | J/B | — | Read the build offer | BuildContainer | — |
| `build.karime` | — | `/build/karime` | build | — | Read the offer | KarimeOffer | — |
| `build.karime.intake` | — | `/build/karime/intake` | build | — | Complete intake | KarimeIntake | — |
| `build.cockpit` | Founder Cockpit | `/build/cockpit` | build | — | Enter the founder tools | Cockpit landing | — |
| `build.cockpit.dashboard` | Founder Cockpit | `/build/cockpit/dashboard` | build | — | Inspect the dashboard | Cockpit dashboard | — |
| `build.cockpit.offers` | Offers Board | `/build/cockpit/offers` | build | — | Review offers as admin | Cockpit offers | — |
| `built-by-you.commercial-os` | Commercial OS | `/built-by-you/commercial-os` | build | — | Open commercial tools | Commercial OS | — |
| `game.build` | Collective | `/game/build` → `/ubb` | build | — | Open the canvas or use builder subpages | Business builder | — |
| `marketplace.create-page` | — | `/marketplace/create-page` | — | — | Edit a public page | PublicPageEditor | — |
| `my-page` | — | `/my-page` | — | — | Edit a public page | PublicPageEditor | — |
| `game.collaborate` | Co-working | `/game/collaborate` → `/game/collaborate/matches` | collaborate | — | Find partners | Matchmaking | — |
| `game.teams` | Co-working | `/game/teams` → `/game/collaborate` | collaborate | — | Follow the old teams link | Matchmaking | — |
| `game.matches` | Co-working | `/game/matches` → `/game/collaborate/matches` | collaborate | — | Follow the old matches link | Matchmaking | — |
| `game.events` | Gatherings | `/game/events` → `/game/meet` | meet | — | Browse events | Café | — |
| `events.community.:communityId` | — | `/events/community/:communityId` | — | — | See one community’s events | CommunityEvents | — |
| `grow` | — | `/grow` → `/game/learn` | learn | — | Browse courses | Learning | — |
| `game.transformation` | Training / Обучение | `/game/transformation` → `/game/learn` | learn | — | Return to courses | Learning | — |
| `game.learn.genius-assessment` | Character Creation | `/game/learn/genius-assessment` | learn | — | Assess talents | Genius assessment | — |
| `game.learn.qol-assessment` | Save Point / Level | `/game/learn/qol-assessment` | learn | — | Rate life areas | Quality of Life | — |
| `game.learn.qol-results` | Save Point / Level | `/game/learn/qol-results` | learn | — | Read the ratings | Quality of Life | — |
| `game.learn.today` | Daily Quests | `/game/learn/today` | learn | — | Do today’s practice | TodaysPractice | — |
| `game.learn.paths` | Skill Tree | `/game/learn/paths` | learn | — | Pick a growth path | TransformationGrowthPaths | — |
| `library` | Library | `/library` | learn | — | Browse practice steps | Library | — |
| `skills` | — | `/skills` | — | — | Browse growth paths | GrowthPathsPage | — |
| `growth-paths` | — | `/growth-paths` | — | — | Browse growth paths | GrowthPathsPage | — |
| `game.path.:pathId` | — | `/game/path/:pathId` | path | — | Open one growth path | GrowthPathsPage | — |
| `mini-trainings.ai-as-a-mirror` | Mini-training · AI as a Mirror | `/mini-trainings/ai-as-a-mirror` | — | — | Practise reflection | AI as a Mirror | — |
| `mini-trainings.ai-that-knows-you` | Mini-training · AI That Knows You | `/mini-trainings/ai-that-knows-you` | — | — | Personalise AI | AI That Knows You | — |
| `resources.personality-tests` | Personality Tests | `/resources/personality-tests` | — | — | Browse tests | Resources | — |
| `resources.zog-intro-video` | ZoG Intro | `/resources/zog-intro-video` | — | — | Watch the introduction | Resources | — |
| `intelligences` | Multiple Intelligences | `/intelligences` | — | — | Explore intelligence types | Multiple Intelligences | — |
| `holomap` | Morphogenetic Holo Map | `/holomap` | — | — | Explore the map | MorphogeneticHolomap | — |
| `founders` | The Originals — Founders | `/founders` | — | — | Browse founders | FoundersIndex | — |
| `the-originals` | — | `/the-originals` | — | — | Open the members’ page | TheOriginalsPage | — |
| `sandra` | — | `/sandra` | — | — | Open a signed-in session | SandraIgnition | — |
| `sergey` | — | `/sergey` | — | — | Open a signed-in session | SergeyIgnition | — |
| `oyi` | — | `/oyi` | — | — | Open a signed-in session | OyiIgnition | — |
| `contact` | Contact | `/contact` | — | — | Get in touch | ContactNew | — |
| `feedback` | — | `/feedback` | — | — | Give feedback | FeedbackPage | — |
| `game.test-nav` | — | `/game/test-nav` | test-nav | — | Test navigation while signed in | TestNavigation | — |

The shell calls the entry and reveal **Top Talent**, the board **Quest Board**, and the learning hub **Training / Обучение**. The title for `/game/your-ai` is **My AI** even though the route opens the board.

## Where the names and doors disagree

- **Product as place.** The map, rail, both locales and page title call `fire-circle` **FMF**. Its only room is the fallback door to the three-day Founder-Market Fit session. The private offer at `/ignite` is separate. The guess above leaves the decision to keep, merge or remove the place open.
- **Two names for one place.** `academy` defaults to Academy in both data files, reads Learning on the English map and rail, and gets Training as its page title. Russian uses Обучение for both. Collective opens Founder Collective, while its Canvas has the page title Collective. The Café’s old events link says Gatherings. The Village title drops “The” in the shell.
- **One name for two destinations.** My AI labels both the Village instrument and the AI OS tools. Founder Cockpit covers the landing page and dashboard. Save Point / Level covers the assessment and its results. Top Talent covers entry, results, Appleseed and Excalibur. Shop covers the public hall and the editor.
- **Shared panes lose the place.** Reversing `journey` yields Quest Board, including for Entry Portal and Town Hall. Reversing `build` yields Collective, including for FMF. Path overrides restore the highlight for `/zone-of-genius`, `/game/coop` and `/build/fmf`. Town Hall also resolves to Build on a direct URL despite Journey on rail selection. Home’s quality and asset steps resolve to Journey, as does Market’s first-sale quest.
- **Places without a separate rail door.** Oracle opens inline. The Excalibur circle has a separate map pin and access check. Shop is a room, reachable directly from the closed Market pin. The forum index exists at `/etalon/forum`. In this snapshot the proposed [level-1 forum link](https://github.com/alexanderkonst/evolver-grid-site/pull/930) to `/forum` is absent from Village and the router. The current locale says Forum / Форум.
- **Doors that miss their target.** `/village/oracle` returns to the map. The Oracle data destination `/game/your-ai` mounts JourneyPage with the Quest Board enabled. The static Canvas door disappears because the generated build-business step already targets `/ubb`. The two public-page addresses mount the same editor without a static Market room. Shell prefixes `/built-by-you`, `/events/community`, `/game/path` and `/game/journey/quest` need a child segment. No unmatched static room destination was found in the router. Sign-in gates, progress locks and redirects were checked separately from missing routes.

## How to trace a row

The [map registry](../../../src/data/villagePlaces.ts), [rail and reverse pane lookup](../../../src/lib/railPlaces.ts), [level-1 controls](../../../src/components/game/SpacesRail.tsx), [Village pins](../../../src/pages/Village.tsx) and [shell selection](../../../src/components/game/GameShellV2.tsx) establish the entrances. The [static rooms](../../../src/data/placeRooms.ts) and [room resolver](../../../src/lib/placeRooms.ts) combine with the [board](../../../src/lib/questBoard.ts). All five Journey steps and five real-world quests also appear on the board. The deeper Oracle reading is an access rule, with no independent URL in the registry.

The [shell rules](../../../src/lib/shellRoutes.ts) describe layout coverage. The [title rules](../../../src/lib/pageTitles.ts), [English](../../../src/locales/en/common.json), [Russian](../../../src/locales/ru/common.json) and [router](../../../src/App.tsx) supply labels and destinations. This is a source inventory. A registered route alone does not establish live access.

## Slice 2 · done

The place is Live Room. FMF remains the session offered there. Both `/village/fire-circle` and `/build/fmf` keep their routes.

| File | Key | Old | New |
|---|---|---|---|
| `src/locales/en/common.json` | `rail.build.founderMastermind.label` | `FMF` | `Live Room` |
| `src/locales/en/common.json` | `village.place.fire-circle.name` | `FMF` | `Live Room` |
| `src/locales/en/common.json` | `village.place.fire-circle.line` | `Your FMF circle.` | `Your live session.` |
| `src/locales/en/common.json` | `village.live.fire-circle` | `Live now: FMF, Monday to Wednesday.` | `Live now: Live Room, Monday to Wednesday.` |
| `src/locales/en/common.json` | `village.module.webinar.outro.nextLink` | `Open FMF` | `Open the Live Room` |
| `src/locales/en/common.json` | `village.module.mastermind.link` | `Open the FMF page` | `Open the Live Room` |
| `src/locales/en/common.json` | `familiar.map.do.fire-circle` | `Join your FMF circle.` | `Enter the Live Room.` |
| `src/locales/en/common.json` | `instrument.ritual.line.fire` | `Fire is lit. Learning and FMF are open to you.` | `Fire is lit. Learning and the Live Room are open to you.` |
| `src/locales/en/common.json` | `waterFace.fmf.go` | `Open FMF` | `Open the Live Room` |
| `src/locales/en/common.json` | `fmfPage.seoTitle` | `FMF: {{tagline}} \| Find Your Top Talent` | `Live Room: {{tagline}} \| Find Your Top Talent` |
| `src/locales/ru/common.json` | `rail.build.founderMastermind.label` | `FMF` | `Живая комната` |
| `src/locales/ru/common.json` | `village.place.fire-circle.name` | `FMF` | `Живая комната` |
| `src/locales/ru/common.json` | `village.place.fire-circle.line` | `Твой круг FMF.` | `Твоя встреча онлайн.` |
| `src/locales/ru/common.json` | `village.live.fire-circle` | `Идёт сейчас: FMF, с понедельника по среду.` | `Живая комната открыта с понедельника по среду.` |
| `src/locales/ru/common.json` | `village.module.webinar.outro.nextLink` | `Открыть FMF` | `Открыть Живую комнату` |
| `src/locales/ru/common.json` | `village.module.mastermind.link` | `Открыть страницу FMF` | `Открыть Живую комнату` |
| `src/locales/ru/common.json` | `familiar.map.do.fire-circle` | `Присоединись к своему кругу FMF.` | `Войди в Живую комнату.` |
| `src/locales/ru/common.json` | `instrument.ritual.line.fire` | `Огонь зажёгся. Обучение и FMF открыты для тебя.` | `Огонь зажёгся. Обучение и Живая комната открыты для тебя.` |
| `src/locales/ru/common.json` | `waterFace.fmf.go` | `Открыть FMF` | `Открыть Живую комнату` |
| `src/locales/ru/common.json` | `fmfPage.seoTitle` | `FMF: {{tagline}} \| Find Your Top Talent` | `Живая комната: {{tagline}} \| Find Your Top Talent` |
| `src/locales/es/common.json` | `rail.build.founderMastermind.label` | `FMF` | `Sala en vivo` |
| `src/locales/es/common.json` | `village.place.fire-circle.name` | `FMF` | `Sala en vivo` |
| `src/locales/es/common.json` | `village.place.fire-circle.line` | `Tu círculo FMF.` | `Tu sesión en directo.` |
| `src/locales/es/common.json` | `village.live.fire-circle` | `En vivo ahora: FMF, de lunes a miércoles.` | `Sala en vivo abierta de lunes a miércoles.` |
| `src/locales/es/common.json` | `village.module.webinar.outro.nextLink` | `Abrir FMF` | `Abrir la Sala en vivo` |
| `src/locales/es/common.json` | `village.module.mastermind.link` | `Abrir la página de FMF` | `Abrir la Sala en vivo` |
| `src/locales/es/common.json` | `familiar.map.do.fire-circle` | `Únete a tu círculo FMF.` | `Entra en la Sala en vivo.` |
| `src/locales/es/common.json` | `instrument.ritual.line.fire` | `El Fuego se enciende. Aprendizaje y FMF están abiertos para ti.` | `El Fuego se enciende. Aprendizaje y la Sala en vivo están abiertos para ti.` |
| `src/locales/es/common.json` | `waterFace.fmf.go` | `Abrir FMF` | `Abrir la Sala en vivo` |
| `src/locales/es/common.json` | `fmfPage.seoTitle` | `FMF: {{tagline}} \| Find Your Top Talent` | `Sala en vivo: {{tagline}} \| Find Your Top Talent` |
| `src/data/villagePlaces.ts` | `fire-circle.name` | `"FMF"` | `"Live Room"` |
| `src/data/villagePlaces.ts` | `fire-circle.line` | `Your FMF circle.` | `Your live session.` |
| `src/data/villagePlaces.ts` | `fire-circle.live.line` | `Live now: FMF, Monday to Wednesday.` | `Live now: Live Room, Monday to Wednesday.` |
| `src/components/game/SectionsPanel.tsx` | `founder-mastermind.label` | `"FMF"` | `"Live Room"` |
| `src/lib/pageTitles.ts` | `/build/fmf` | `"FMF"` | `"Live Room"` |
| `src/modules/familiar/possibilityMap.ts` | `fire-circle` | `Join your FMF circle.` | `Enter the Live Room.` |
| `src/components/game/QuestModule.tsx` | `webinar.outro.nextLink` | `Open FMF` | `Open the Live Room` |
| `src/data/journeyModules.ts` | `mastermind.quest.link.label` | `Open the FMF page` | `Open the Live Room` |
| `src/pages/Mastermind.tsx` | `eyebrow` | `FMF · ${FMF_TAGLINE}` | `Live Room · ${FMF_TAGLINE}` |
| `src/pages/Mastermind.tsx` | `title` | `FMF: ${FMF_TAGLINE}` | `Live Room: ${FMF_TAGLINE}` |
| `src/pages/Mastermind.tsx` | `seoTitle` | `FMF: ${FMF_TAGLINE} \| Find Your Top Talent` | `Live Room: ${FMF_TAGLINE} \| Find Your Top Talent` |
| `src/pages/Mastermind.tsx` | `eyebrow` | `FMF · ${tagline}` | `${room} · ${tagline}` |
| `src/pages/Mastermind.tsx` | `title` | `FMF: ${tagline}` | `${room}: ${tagline}` |

## Slice 3 · done

[Issue #1002](https://github.com/alexanderkonst/evolver-grid-site/issues/1002). The rule from the roadmap: a space is named for what it is as a place. The slice-1 mess list named four places that went by two names. Each now has one name on the map, the rail, the panel and the tab, in EN, RU and ES. **No route changed**, so no new redirect was needed; the three legacy links (`/game/events`, `/game/transformation`, `/game/profile`) and `/fmf` → `/build/fmf` already redirect and are checked by the new test.

| Place | One name EN / RU / ES | Was | Where it changed |
|---|---|---|---|
| `academy` | Learning / Обучение / Aprendizaje | Academy (map fallback, panel row, room, Fire shortcut), Training (tab), Академия and Academia (Fire shortcut) | `villagePlaces.ts`, `placeRooms.ts`, `elementRoutes.ts`, `SectionsPanel.tsx`, `pageTitles.ts`, `pageTitles.training` and `village.elementShortcut.fire` in the three locale files |
| `cafe` | Café / Кафе / Café | Gatherings (tab of the old `/game/events` link) | `pageTitles.ts` |
| `house` | Home / Дом / Casa | Профиль and Perfil (rail row) | `rail.me.profile.label` in `ru` and `es` |
| `village` | The Digital Village / Цифровая деревня / La Aldea Digital | Digital Village (tab, dropped «The») | `pageTitles.ts` |
| `workshop` | Collective / Коллектив / Colectivo | already one name; Founder Collective is the product inside | none |

Not changed, on purpose:

- The onboarding tour step titles («Training», «Расти», «Crece»): the tour is the core flow, untouched in meaning and copy.
- The legacy `GameShell` nav (`gameShell.nav.*`): no import of `GameShell.tsx` was found, so the player does not see it; flagged for the pile if it comes back.
- Product names inside the places (Founder Collective, Academy as a course catalogue heading in `AcademyPath`, `courseSales`, `journeyChoices`, Investor Room copy): product or page copy, not the place name.
- Merging or removing a place: goes to the pile, not decided here.

Check: `e2e/tests/spaces-8b3.spec.ts` (desktop project, 390 and 1280 px, EN/RU/ES). Screenshots: `docs/specs/spaces/slice-3/spaces-8b3-<lang>-<phone|desktop>.png`.
