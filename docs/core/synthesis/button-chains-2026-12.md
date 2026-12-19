# Button chains: how the shift buttons stack, and what must be bought to unlock the next · 2026-12-19 (v0.1)

> **Generated.** Do not edit by hand: it is rebuilt by `scripts/modules-graph.ts` (with `scripts/button-chains.ts`) from three single homes: the **Requires** and **Price** columns of [technology-buttons-2026-12.md](./technology-buttons-2026-12.md), the `requires` / `price` fields of the [module registry](../../modules/registry/README.md), and the trunk and branches of [growth-tree-draft-2026-12.md](./growth-tree-draft-2026-12.md). Run `npm run modules:graph`.
>
> Origin: Sasha, 2026-12-19 05:05 MST, verbatim: «Тогда у нас появится карта того, как разные кнопки сдвига складываются в цепочки, какие нужно купить для анлока, и проставь цены на все модули». Issue #744. **Status: Evolver's proposal *(guess)*, waiting on Sasha's check.** Every price is a proposal; every requirement carries its evidence (B, L, T: [technology-buttons §0.6](./technology-buttons-2026-12.md)).

**Reading.** An arrow `A → B` means *B requires A*: solid = hard (B cannot run without A's result), dotted = soft (the usual way in). Price = USD, one-time, an integer step of the Fibonacci ladder (0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, …); `free` = 0. The free tier is whole (roadmap D11): a free item never hard-requires a paid one, and the generator fails if one does. The price rules and the list of live prices that are **not** on the ladder: [prices-2026-12.md](../../modules/prices-2026-12.md).

**Counts (from the data).** 214 technology buttons: 46 requirement edges (21 hard, 25 soft) join 64 of them into 19 chains; the other 150 are single presses. 206 modules: 21 hard and 6 soft module requirements; 55 modules carry a price above 0 (2 live prices kept from the product brief, 53 proposed). All 214 technology buttons together cost $765 at the proposed prices; 2 are free.

## 1. The trunk: T1 to T9 (the growth tree)

The trunk is the player's path; each node is carried by modules of the registry (the cheapest carrier is the one counted below). **To open it** counts every needed node once, so the number is the whole bill for that point of the path.

```mermaid
flowchart LR
  n_T1["T1 Дар назван<br/>Unique Gift · free"]
  n_T2["T2 Дар узнан людьми<br/>Unique Gift · free"]
  n_T3["T3 Жизнь видна целиком<br/>Quality of Life Map · free"]
  n_T4["T4 Известно, ради чего<br/>Unique Business · free"]
  n_T5["T5 Известно, для кого<br/>Mission Discovery · free"]
  n_T6["T6 Свой ритм<br/>Daily Loop · free"]
  n_T7["T7 Дар дошёл до человека<br/>FMF Session · $555"]
  n_T8["T8 Нашёл своих<br/>Matchmaking · free"]
  n_T9["T9 Мастерство упаковано<br/>🔘 Any method, one… · free"]
  n_T1 --> n_T2
  n_T1 --> n_T3
  n_T1 --> n_T4
  n_T4 --> n_T5
  n_T3 --> n_T6
  n_T1 --> n_T7
  n_T5 --> n_T7
  n_T7 --> n_T8
  n_T6 --> n_T9
  n_T7 --> n_T9
```

| Node | Carried by (the cheapest is counted) | Needs | Own unlock | To open it, all needed unlocks counted once |
|---|---|---|---|---|
| **T1** Дар назван | `unique-gift`, `onboarding` | none | free | free |
| **T2** Дар узнан людьми | `unique-gift` | T1 | free | free |
| **T3** Жизнь видна целиком | `quality-of-life`, `resource-mapping`, `holomap` | T1 | free | free |
| **T4** Известно, ради чего | `unique-business`, `initiation` | T1 | free | free |
| **T5** Известно, для кого | `mission-discovery`, `fmf-session` | T4 | free | free |
| **T6** Свой ритм | `daily-loop`, `equilibrium-watch-v2`, `equilibrium-clock-v1` | T3 | free | free |
| **T7** Дар дошёл до человека | `fmf-session` | T1, T5 | $555 | $555 (FMF Session $555) |
| **T8** Нашёл своих | `matchmaking`, `connections` | T7 | free | $555 (FMF Session $555) |
| **T9** Мастерство упаковано | `console-button`, `shift-offer` | T6, T7 | free | $555 (FMF Session $555) |

**T7 is the only paid step on the trunk, and only because its free carrier is missing:** the honest-story button is a gap in the growth tree (§5), so today the one carrier of T7 is the FMF Session. The shift itself (offer the gift to one living person) does not need a purchase; the bill above is the registry as it is, not the player's obligation. Because of the free-tier rule (D11), modules that follow T7 on the trunk list it as a *soft* requirement.
## 2. The nine branches ①–⑨

Each branch opens from a trunk node and, except ④, "can be walked in any order" (growth tree §2): so a branch has no requirement edges between its nodes, only the edge from its trunk node. ④ is the Excalibur test, cumulative by Sasha's design (A Моё → B Узнали → C Нужно → D Обмен).

### ① Самопознание (opens from T1)

```mermaid
flowchart LR
  n_T1(["T1"])
  n__2460_2e1["①.1 Картина из тестов<br/>Personality Tests · free"]
  n_T1 -.-> n__2460_2e1
  n__2460_2e2["①.2 Имя и его звучание<br/>The original energy… · $5"]
  n_T1 -.-> n__2460_2e2
  n__2460_2e3["①.3 Место на карте роста<br/>Professional… · free"]
  n_T1 -.-> n__2460_2e3
  n__2460_2e4["①.4 Тень и цвета души<br/>no module"]
  n_T1 -.-> n__2460_2e4
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ① Самопознание (any order) | Personality Tests (free) → The original energy of your name ($5) → Professional Development Map (free) | The original energy of your name $5 | 5 |

### ② Обучение (opens from T3)

```mermaid
flowchart LR
  n_T3(["T3"])
  n__2461_2e1["②.1 Одна практика<br/>Library · free"]
  n_T3 -.-> n__2461_2e1
  n__2461_2e2["②.2 Тренинг до результата<br/>The education store… · $3"]
  n_T3 -.-> n__2461_2e2
  n__2461_2e3["②.3 Источник в знание<br/>Any source woven… · $5"]
  n_T3 -.-> n__2461_2e3
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ② Обучение (any order) | Library (free) → The education store as one tree ($3) → Any source woven into what you know ($5) | The education store as one tree $3; Any source woven into what you know $5 | 8 |

### ③ Обряды (opens from T4)

```mermaid
flowchart LR
  n_T4(["T4"])
  n__2462_2e1["③.1 Переход, который…<br/>A passage that… · $13"]
  n_T4 -.-> n__2462_2e1
  n__2462_2e2["③.2 Один рабочий путь<br/>Destiny · free"]
  n_T4 -.-> n__2462_2e2
  n__2462_2e3["③.3 Лунный обряд<br/>no module"]
  n_T4 -.-> n__2462_2e3
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ③ Обряды (any order) | A passage that changes who you are, and holds ($13) → Destiny (free) | A passage that changes who you are, and holds $13 | 13 |

### ④ Личное дело: Excalibur (opens from T7)

```mermaid
flowchart LR
  n_T7(["T7"])
  n__2463_2e1["④.1 Дело на полстраницы<br/>Unique Business · free"]
  n_T7 -.-> n__2463_2e1
  n__2463_2e2["④.2 Моё<br/>A session that ends… · $8"]
  n__2463_2e3["④.3 Узнали<br/>One signal, every… · $5"]
  n__2463_2e4["④.4 Нужно<br/>Product Builder · free"]
  n__2463_2e5["④.5 Обмен<br/>Marketplace · free"]
  n__2463_2e1 -.-> n__2463_2e2
  n__2463_2e2 --> n__2463_2e3
  n__2463_2e3 --> n__2463_2e4
  n__2463_2e4 --> n__2463_2e5
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ④ Личное дело: Excalibur (ordered: A → B → C → D) | Unique Business (free) → A session that ends in clear direction ($8) → One signal, every profile ($5) → Product Builder (free) → Marketplace (free) | A session that ends in clear direction $8; One signal, every profile $5 | 13 |

### ⑤ Свои (opens from T8)

```mermaid
flowchart LR
  n_T8(["T8"])
  n__2464_2e1["⑤.1 Живая группа<br/>Events · free"]
  n_T8 -.-> n__2464_2e1
  n__2464_2e2["⑤.2 Быть найденным<br/>Founders Showcase · free"]
  n_T8 -.-> n__2464_2e2
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ⑤ Свои (any order) | Events (free) → Founders Showcase (free) | none (all free) | 0 |

### ⑥ Самоорганизация (opens from T8)

```mermaid
flowchart LR
  n_T8(["T8"])
  n__2465_2e1["⑥.1 Слово в общее<br/>A room beside each… · free"]
  n_T8 -.-> n__2465_2e1
  n__2465_2e2["⑥.2 Групповая структура<br/>Your structure, run… · $5"]
  n_T8 -.-> n__2465_2e2
  n__2465_2e3["⑥.3 Своё место<br/>no module"]
  n_T8 -.-> n__2465_2e3
  n__2465_2e4["⑥.4 Форма сотрудничества<br/>collaboration gift… · free"]
  n_T8 -.-> n__2465_2e4
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ⑥ Самоорганизация (any order) | A room beside each module (free) → Your structure, run by anyone, credited to you ($5) → collaboration gift taxonomy (free) | Your structure, run by anyone, credited to you $5 | 5 |

### ⑦ Лидерство (opens from T9)

```mermaid
flowchart LR
  n_T9(["T9"])
  n__2466_2e1["⑦.1 Вести круг<br/>collective… · free"]
  n_T9 -.-> n__2466_2e1
  n__2466_2e2["⑦.2 Позвать автора<br/>Your work, seen as a… · $5"]
  n_T9 -.-> n__2466_2e2
  n__2466_2e3["⑦.3 Опека над модулем<br/>no module"]
  n_T9 -.-> n__2466_2e3
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ⑦ Лидерство (any order) | collective architecture v0.1 (free) → Your work, seen as a part of the whole ($5) | Your work, seen as a part of the whole $5 | 5 |

### ⑧ Автор мастерства (opens from T9)

```mermaid
flowchart LR
  n_T9(["T9"])
  n__2467_2e1["⑧.1 Инсайт в форму<br/>Transcriber · free"]
  n_T9 -.-> n__2467_2e1
  n__2467_2e2["⑧.2 Метод как кнопка<br/>The template of… · free"]
  n_T9 -.-> n__2467_2e2
  n__2467_2e3["⑧.3 Доказать сдвиг<br/>Your change, in your… · $5"]
  n_T9 -.-> n__2467_2e3
  n__2467_2e4["⑧.4 Улучшать по…<br/>«увидеть потенциал… · free"]
  n_T9 -.-> n__2467_2e4
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ⑧ Автор мастерства (any order) | Transcriber (free) → The template of templates (free) → Your change, in your own story ($5) → «увидеть потенциал для роста!» (see the potential for growth) (free) | Your change, in your own story $5 | 5 |

### ⑨ Видеть целое (opens from T3)

```mermaid
flowchart LR
  n_T3(["T3"])
  n__2468_2e1["⑨.1 Со всех позиций<br/>One reading from… · free"]
  n_T3 -.-> n__2468_2e1
  n__2468_2e2["⑨.2 Нота целого<br/>Holomap · free"]
  n_T3 -.-> n__2468_2e2
  n__2468_2e3["⑨.3 Теория целиком<br/>universal ontology · free"]
  n_T3 -.-> n__2468_2e3
```

| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |
|---|---|---|---|
| ⑨ Видеть целое (any order) | One reading from every position (free) → Holomap (free) → universal ontology (free) | none (all free) | 0 |

## 3. Module requirements (the registry's `requires` and `requires_soft`)

Only edges with evidence are written: the trunk's **Needs** column of the growth tree, the Excalibur order of ④, the product brief's ladder (PMF's «Я знаю, кто я и что даю» is the result of FMF) and the console-button register (conceptual architecture follows the one-sentence prism). A trunk edge that would make a free module wait for a paid one is written as **soft** (free tier is whole). All other 180 modules have no requirement.

```mermaid
flowchart LR
  n_application_2dloop["An application in your…<br/>$8"]
  n_conceptual_2darchitecture["📐 The structure and…<br/>free"]
  n_connections["Connections<br/>free"]
  n_console_2dbutton["🔘 Any method, one press…<br/>free"]
  n_daily_2dloop["Daily Loop<br/>free"]
  n_ecosystem_2doffer["A proposal that fits…<br/>$8"]
  n_equilibrium_2dclock_2dv1["Equilibrium v1.x Clock…<br/>free"]
  n_equilibrium_2dwatch_2dv2["Equilibrium Biologic…<br/>free"]
  n_evolution_2dportal["Evolution Portal…<br/>$55"]
  n_fmf_2dsession["FMF Session<br/>$555"]
  n_founder_2dcockpit["Founder Cockpit 'landing'<br/>free"]
  n_holomap["Holomap<br/>free"]
  n_holonic_2dprism["The whole thing in one…<br/>free"]
  n_initiation["A passage that changes…<br/>$13"]
  n_marketplace["Marketplace<br/>free"]
  n_matchmaking["Matchmaking<br/>free"]
  n_mission_2ddiscovery["Mission Discovery<br/>free"]
  n_pmf["PMF 'formerly Build…<br/>$1111"]
  n_product_2dbuilder["Product Builder<br/>free"]
  n_quality_2dof_2dlife["Quality of Life Map<br/>free"]
  n_resource_2dmapping["Resource Mapping<br/>free"]
  n_shift_2doffer["An offer that names the…<br/>$8"]
  n_signal_2deverywhere["One signal, every profile<br/>$5"]
  n_testimonial_2dclips["Clients saying it in…<br/>$5"]
  n_unique_2dbusiness["Unique Business<br/>free"]
  n_unique_2dgift["Unique Gift<br/>free"]
  n_signal_2deverywhere --> n_application_2dloop
  n_holonic_2dprism -.-> n_conceptual_2darchitecture
  n_fmf_2dsession -.-> n_connections
  n_daily_2dloop --> n_console_2dbutton
  n_fmf_2dsession -.-> n_console_2dbutton
  n_quality_2dof_2dlife --> n_daily_2dloop
  n_signal_2deverywhere --> n_ecosystem_2doffer
  n_quality_2dof_2dlife --> n_equilibrium_2dclock_2dv1
  n_quality_2dof_2dlife --> n_equilibrium_2dwatch_2dv2
  n_product_2dbuilder --> n_evolution_2dportal
  n_mission_2ddiscovery --> n_fmf_2dsession
  n_product_2dbuilder --> n_founder_2dcockpit
  n_unique_2dgift --> n_holomap
  n_unique_2dgift --> n_initiation
  n_product_2dbuilder --> n_marketplace
  n_fmf_2dsession -.-> n_matchmaking
  n_unique_2dbusiness --> n_mission_2ddiscovery
  n_fmf_2dsession --> n_pmf
  n_product_2dbuilder --> n_pmf
  n_signal_2deverywhere -.-> n_product_2dbuilder
  n_unique_2dgift --> n_quality_2dof_2dlife
  n_unique_2dgift --> n_resource_2dmapping
  n_daily_2dloop --> n_shift_2doffer
  n_fmf_2dsession -.-> n_shift_2doffer
  n_fmf_2dsession --> n_signal_2deverywhere
  n_fmf_2dsession --> n_testimonial_2dclips
  n_unique_2dgift --> n_unique_2dbusiness
```

## 4. Technology buttons: the chains the requirement edges make

#### Chain K1 · from 5 Unique Gift

```mermaid
flowchart LR
  n_t5["5 Unique Gift<br/>free"]
  n_t6["6 Unique Businesses<br/>$8"]
  n_t8["8 One Acorn<br/>$5"]
  n_t56["56 Externalized…<br/>free"]
  n_t65["65 The Epicenter Broadcast<br/>$5"]
  n_t83["83 The Integrated Founder…<br/>$5"]
  n_t5 --> n_t6
  n_t6 -.-> n_t8
  n_t5 --> n_t56
  n_t8 --> n_t65
  n_t5 -.-> n_t83
  n_t6 -.-> n_t83
```

#### Chain K2 · from 9 Two Questions

```mermaid
flowchart LR
  n_t9["9 Two Questions<br/>$3"]
  n_t10["10 Möbius Strip of Purpose<br/>$3"]
  n_t9 --> n_t10
```

#### Chain K3 · from 13 I Focus the Lens

```mermaid
flowchart LR
  n_t13["13 I Focus the Lens<br/>$3"]
  n_t14["14 Effort Focused, Not…<br/>$3"]
  n_t13 -.-> n_t14
```

#### Chain K4 · from 15 Complete Seeing (26 Perspectives)

```mermaid
flowchart LR
  n_t15["15 Complete Seeing '26…<br/>$5"]
  n_t16["16 Reading the Emergence<br/>$5"]
  n_t17["17 Shadow Layer<br/>$1"]
  n_t18["18 Tension Mapping<br/>$3"]
  n_t20["20 Perspectiveless Center<br/>$3"]
  n_t29["29 12 → 36 → 108 → ∞<br/>$5"]
  n_t30["30 Dual Prediction Engine<br/>$5"]
  n_t32["32 Per-Founder Holomaps<br/>$5"]
  n_t37["37 Dodecahedral Artifact<br/>$8"]
  n_t43["43 The Holonic Roast<br/>$2"]
  n_t15 -.-> n_t16
  n_t15 -.-> n_t17
  n_t15 -.-> n_t18
  n_t15 --> n_t20
  n_t15 -.-> n_t29
  n_t16 -.-> n_t30
  n_t15 -.-> n_t32
  n_t15 -.-> n_t37
  n_t15 -.-> n_t43
```

#### Chain K5 · from 19 The Seven Stages

```mermaid
flowchart LR
  n_t19["19 The Seven Stages<br/>$5"]
  n_t84["84 Predicting Where a…<br/>$5"]
  n_t171["171 Acting from All Stages…<br/>$2"]
  n_t19 -.-> n_t84
  n_t19 -.-> n_t171
```

#### Chain K6 · from 39 Playbooks Take You Back to Yourself

```mermaid
flowchart LR
  n_t39["39 Playbooks Take You Back…<br/>$5"]
  n_t40["40 The Recursive Proof<br/>$5"]
  n_t39 -.-> n_t40
```

#### Chain K7 · from 41 Structure × Depth (Divine Marriage)

```mermaid
flowchart LR
  n_t41["41 Structure × Depth…<br/>$1"]
  n_t42["42 Dimensions Are…<br/>$1"]
  n_t41 -.-> n_t42
```

#### Chain K8 · from 57 Campfire Networking

```mermaid
flowchart LR
  n_t57["57 Campfire Networking<br/>$5"]
  n_t58["58 The Resonance Metric<br/>$5"]
  n_t57 -.-> n_t58
```

#### Chain K9 · from 59 Input-Output Measurement Inversion

```mermaid
flowchart LR
  n_t59["59 Input-Output Measurement…<br/>$5"]
  n_t60["60 The PageRank Principle<br/>$8"]
  n_t185["185 The Visible Shift<br/>$3"]
  n_t209["209 The Road Shortens, Not…<br/>$3"]
  n_t59 --> n_t60
  n_t59 -.-> n_t185
  n_t185 -.-> n_t209
```

#### Chain K10 · from 63 The Seven Number-Prisms

```mermaid
flowchart LR
  n_t63["63 The Seven Number-Prisms<br/>$1"]
  n_t66["66 The 27th Perspective<br/>$3"]
  n_t63 --> n_t66
```

#### Chain K11 · from 70 The Resonance Field

```mermaid
flowchart LR
  n_t70["70 The Resonance Field<br/>$1"]
  n_t71["71 The Weak Tie Resonance…<br/>$5"]
  n_t70 -.-> n_t71
```

#### Chain K12 · from 76 The Return to Center and 78 The Planetary Holomap and 169 The Template of Templates

```mermaid
flowchart LR
  n_t76["76 The Return to Center<br/>$3"]
  n_t78["78 The Planetary Holomap<br/>$5"]
  n_t169["169 The Template of Templates<br/>$3"]
  n_t177["177 Market Maps as X-ray of…<br/>$5"]
  n_t180["180 Gather the Leaders into…<br/>$3"]
  n_t181["181 Holomethodology of Phase…<br/>$5"]
  n_t182["182 The Holo-Trinity: See ·…<br/>$3"]
  n_t76 --> n_t177
  n_t78 --> n_t177
  n_t177 --> n_t180
  n_t78 --> n_t181
  n_t169 --> n_t181
  n_t181 --> n_t182
```

#### Chain K13 · from 89 Self-Description Quality and 92 Signal Legibility as Provision

```mermaid
flowchart LR
  n_t89["89 Self-Description Quality<br/>$2"]
  n_t92["92 Signal Legibility as…<br/>$3"]
  n_t91["91 The Self-Organizing…<br/>$8"]
  n_t92 --> n_t91
  n_t89 -.-> n_t91
```

#### Chain K14 · from 118 The Seer Invariant

```mermaid
flowchart LR
  n_t118["118 The Seer Invariant<br/>$2"]
  n_t138["138 The Faculty Precedes the…<br/>$3"]
  n_t118 -.-> n_t138
```

#### Chain K15 · from 120 The Formed Edge

```mermaid
flowchart LR
  n_t120["120 The Formed Edge<br/>$3"]
  n_t111["111 The Network of Sovereigns<br/>$5"]
  n_t116["116 The Geometry That…<br/>$5"]
  n_t120 --> n_t111
  n_t111 --> n_t116
```

#### Chain K16 · from 168 A Unique Particle of Yourself and 175 The Era of AI Companions and 179 AI Is Imitation

```mermaid
flowchart LR
  n_t168["168 A Unique Particle of…<br/>$5"]
  n_t175["175 The Era of AI Companions<br/>$2"]
  n_t179["179 AI Is Imitation<br/>$1"]
  n_t183["183 Signal Authorship<br/>$3"]
  n_t168 --> n_t183
  n_t175 --> n_t183
  n_t179 --> n_t183
```

#### Chain K17 · from 176 We Are the Interface

```mermaid
flowchart LR
  n_t176["176 We Are the Interface<br/>$3"]
  n_t178["178 The Workstream Wall<br/>$2"]
  n_t176 --> n_t178
```

#### Chain K18 · from 187 The Packaged Shift

```mermaid
flowchart LR
  n_t187["187 The Packaged Shift<br/>$8"]
  n_t188["188 Holonic App Store<br/>$2"]
  n_t190["190 The Site Is the Console<br/>$1"]
  n_t203["203 The Vote After the Path<br/>$3"]
  n_t187 -.-> n_t188
  n_t187 --> n_t190
  n_t188 -.-> n_t203
```

#### Chain K19 · from 208 The Match and the Return Loop

```mermaid
flowchart LR
  n_t208["208 The Match and the Return…<br/>$5"]
  n_t210["210 Agency by Proof<br/>$5"]
  n_t208 -.-> n_t210
```


| Chain | Buttons in order | Paid unlocks (USD) | Total, USD |
|---|---|---|---|
| K1 · 6 buttons | 5 Unique Gift → 6 Unique Businesses → 8 One Acorn → 56 Externalized Self-Recognition → 65 The Epicenter Broadcast → 83 The Integrated Founder Stack | 6 $8; 8 $5; 65 $5; 83 $5 | 23 |
| K2 · 2 buttons | 9 Two Questions → 10 Möbius Strip of Purpose | 9 $3; 10 $3 | 6 |
| K3 · 2 buttons | 13 I Focus the Lens → 14 Effort Focused, Not Scattered | 13 $3; 14 $3 | 6 |
| K4 · 10 buttons | 15 Complete Seeing (26 Perspectives) → 16 Reading the Emergence → 17 Shadow Layer → 18 Tension Mapping → 20 Perspectiveless Center → 29 12 → 36 → 108 → ∞ → 30 Dual Prediction Engine → 32 Per-Founder Holomaps → 37 Dodecahedral Artifact → 43 The Holonic Roast | 15 $5; 16 $5; 17 $1; 18 $3; 20 $3; 29 $5; 30 $5; 32 $5; 37 $8; 43 $2 | 42 |
| K5 · 3 buttons | 19 The Seven Stages → 84 Predicting Where a System Shifts Next → 171 Acting from All Stages at Once | 19 $5; 84 $5; 171 $2 | 12 |
| K6 · 2 buttons | 39 Playbooks Take You Back to Yourself → 40 The Recursive Proof | 39 $5; 40 $5 | 10 |
| K7 · 2 buttons | 41 Structure × Depth (Divine Marriage) → 42 Dimensions Are Perspectives | 41 $1; 42 $1 | 2 |
| K8 · 2 buttons | 57 Campfire Networking → 58 The Resonance Metric | 57 $5; 58 $5 | 10 |
| K9 · 4 buttons | 59 Input-Output Measurement Inversion → 60 The PageRank Principle → 185 The Visible Shift → 209 The Road Shortens, Not the Ripening | 59 $5; 60 $8; 185 $3; 209 $3 | 19 |
| K10 · 2 buttons | 63 The Seven Number-Prisms → 66 The 27th Perspective | 63 $1; 66 $3 | 4 |
| K11 · 2 buttons | 70 The Resonance Field → 71 The Weak Tie Resonance Principle | 70 $1; 71 $5 | 6 |
| K12 · 7 buttons | 76 The Return to Center → 78 The Planetary Holomap → 169 The Template of Templates → 177 Market Maps as X-ray of the Inner Turn → 180 Gather the Leaders into Guilds → 181 Holomethodology of Phase Shifts → 182 The Holo-Trinity: See · Aim · Act | 76 $3; 78 $5; 169 $3; 177 $5; 180 $3; 181 $5; 182 $3 | 27 |
| K13 · 3 buttons | 89 Self-Description Quality → 92 Signal Legibility as Provision → 91 The Self-Organizing Human Network | 89 $2; 92 $3; 91 $8 | 13 |
| K14 · 2 buttons | 118 The Seer Invariant → 138 The Faculty Precedes the Fidelity | 118 $2; 138 $3 | 5 |
| K15 · 3 buttons | 120 The Formed Edge → 111 The Network of Sovereigns → 116 The Geometry That Compounds Trust | 120 $3; 111 $5; 116 $5 | 13 |
| K16 · 4 buttons | 168 A Unique Particle of Yourself → 175 The Era of AI Companions → 179 AI Is Imitation → 183 Signal Authorship | 168 $5; 175 $2; 179 $1; 183 $3 | 11 |
| K17 · 2 buttons | 176 We Are the Interface → 178 The Workstream Wall | 176 $3; 178 $2 | 5 |
| K18 · 4 buttons | 187 The Packaged Shift → 188 Holonic App Store → 190 The Site Is the Console → 203 The Vote After the Path | 187 $8; 188 $2; 190 $1; 203 $3 | 14 |
| K19 · 2 buttons | 208 The Match and the Return Loop → 210 Agency by Proof | 208 $5; 210 $5 | 10 |

## 5. The five suites (the v0.1 chains of technology-buttons §3.2), priced

The five suites are *orders* of buttons ([button-suites.md](./button-suites.md)), not requirement edges: a suite's step N does not require step N−1 unless an edge in §4 says so. Priced here so that Sasha sees what each route costs if all its buttons are unlocked.

| Suite | Buttons in order | Paid unlocks (USD) | Total, USD |
|---|---|---|---|
| Suite A · From a desire to the first client | 9 Two Questions → 10 Möbius Strip of Purpose → 5 Unique Gift → 6 Unique Businesses → 8 One Acorn → 65 The Epicenter Broadcast → 52 Ritual Conversion Architecture → 53 The MEET Principle → 185 The Visible Shift | 9 $3; 10 $3; 6 $8; 8 $5; 65 $5; 52 $8; 53 $3; 185 $3 | 38 |
| Suite B · Out of the loop | 11 One Lie, Four Wounds → 12 Mirror That Stops the Wheel → 13 I Focus the Lens → 14 Effort Focused, Not Scattered → 152 The Effort That Hides the Question → 151 Same Hands, Different Direction | 11 $3; 12 $3; 13 $3; 14 $3; 152 $3; 151 $3 | 18 |
| Suite C · See, aim, act | 63 The Seven Number-Prisms → 15 Complete Seeing (26 Perspectives) → 19 The Seven Stages → 17 Shadow Layer → 25 Navigation, Not Dashboard → 84 Predicting Where a System Shifts Next → 164 Forecasting the Next Shift by the Invariant → 181 Holomethodology of Phase Shifts → 182 The Holo-Trinity: See · Aim · Act | 63 $1; 15 $5; 19 $5; 17 $1; 25 $1; 84 $5; 164 $5; 181 $5; 182 $3 | 31 |
| Suite D · The shop loop | 186 Technologies → Template → Living Product → 187 The Packaged Shift → 188 Holonic App Store → 203 The Vote After the Path → 209 The Road Shortens, Not the Ripening → 213 Phenomenology as Proof → 204 The Etalon Grows by Its Own Use → 210 Agency by Proof | 186 $8; 187 $8; 188 $2; 203 $3; 209 $3; 213 $5; 204 $5; 210 $5 | 39 |
| Suite E · A network forms | 89 Self-Description Quality → 92 Signal Legibility as Provision → 91 The Self-Organizing Human Network → 120 The Formed Edge → 111 The Network of Sovereigns → 116 The Geometry That Compounds Trust → 110 Terms-First Openness | 89 $2; 92 $3; 91 $8; 120 $3; 111 $5; 116 $5; 110 $3 | 29 |

## 6. What this map shows *(counted by the generator)*

- 19 technology chains and 150 single presses: most of the library is a set of independent shifts, not a ladder. That is the result of the rule «A requires B only when A's Было is B's Стало or the source says so»; if Sasha wants more chains, the proposal is to add edges by his reading, not by mine.
- The paid unlocks of the modules sit on the product ladder of the brief (FMF, PMF) and on the etalons that make deliverables; the whole free tier (the gift reveal, the screens of the game, the console's core buttons) stays at 0.
