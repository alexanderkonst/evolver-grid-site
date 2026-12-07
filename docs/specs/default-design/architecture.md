# Default page design: conceptual architecture (v0.1)

> Hark, 2026-12-06 17:10 MST, on Sasha's request («Давай дизайн попробуем собрать типовой используя наши плейбуки и изыскания по новые типы цифрового дизайна»). Roadmap D12 (first priority). Made with [`docs/templates/conceptual-architecture.md`](../../templates/conceptual-architecture.md) v1. Status: draft for Sasha; builder wording is draft until he approves.

## 0. The whole in one sentence
**Every page is one transformation aimed at one kind of person: it names the result in their language, lets one real object carry the feeling, asks for one act, and nothing on it is decoration or unearned.**

Why now: AI slop crept into the pages (D12) because each page was designed from scratch by whoever built it. A default turns the standard into something every builder (Hark, Claude Code, the Hark page builder) applies without thinking.

## 1. Sources (what this stands on)
| Source | What it gives the default |
|---|---|
| Prism landings standard, `specs/prism-landings/spec.md` §1 (Sasha, 2026-12-06 16:48: «эталон того, как информация упорядочена, подана, направлена, сформулирована, энергетически ощущается… ТОЧНО нацелена») | Order of information, one subculture per page, one action, nothing unearned |
| Module form §12, Landing and Final copy law (Sasha, 2026-11-03) | The result is named, the button speaks in the player's voice, nothing else on the landing; the final screen names the essence and «first time in your life» |
| Bloom, `01-vision/new_ui_paradigm_vision.md` (8 primitives, Stage 8; Part B.1 rules) | The look as law: material, depth, form, color, light, motion, sound, typography, proportion |
| Cult interfaces synthesis, `02-strategy/research/your-ai-interface/cult-synthesis-v0.md` | The object is the interface: one living thing carries state, not chrome around it |
| Iconic mechanics synthesis, `02-strategy/research/iconic-mechanics/synthesis.md` | A number only where it mirrors a real act; no vanity counts, no feed |
| Meta-template §9 + console buttons | Every page that does work is a button: icon + result + input |
| My AI page spec (`specs/my-ai/page-spec.md`) and the Etalon page | Short (5–8 sections) wins; depth goes to a second page, not a longer first one |

## 2. Five layers (top governs bottom)
1. **Intent**: who the page is for and the one shift it makes in them.
2. **Structure**: the page type and its fixed section order (§4).
3. **Content**: the words, by the copy law (§3.2).
4. **Form**: primitives and tokens (§3.3).
5. **Code**: one shared kit (§5).

Sasha's playbook line, already in AI OS: «The Playbook governs screens. Screens govern UI.» Here: intent governs structure, structure governs content, content governs form. Design never starts at layer 4.

## 3. Laws

### 3.1 Structure laws
1. **One person, one shift.** Each page names one audience (a subculture, a player at a stage, a founder) and one result.
2. **Their language first.** Open with what they already believe, in their words.
3. **One idea per section.** The heading carries the idea alone; at most two short paragraphs or one list of ≤5 items.
4. **One action.** One primary button naming the result in the reader's voice («Find my top talent», «Activate My AI»), repeated once at the end. At most one quiet alternative line.
5. **Short first page.** 5–8 sections. Depth lives behind one link («Go deeper»), never in a longer page.
6. **The whole as doors.** Each page shows the other faces of the system as small doors, never as an explanation.

### 3.2 Copy law
- Name the result; never «Start», «Continue», «Learn more».
- Second person, warm, plain. No urgency, scarcity, countdowns, fear.
- No internal words (module codes, model names, PR language) on the surface.
- **Nothing unearned:** no statistic, testimonial, price or proof until a real one exists; the slot is hidden, never faked.
- No competitor framing; nobody described as failing.
- Builder-written lines are marked draft until Sasha approves them.

### 3.3 Form law (Bloom, applied to pages)
| Primitive | Default |
|---|---|
| Material | One real object under real light per page (the hero): stone, water, topaz, paper, a little gold. No generic stock, no illustrations of «AI». |
| Depth | Hero as a place (foreground act, middle world, far sky); sections flat and calm. No drop-shadow card stacks. |
| Form | Organic only in the hero image; layout itself is quiet and rectangular. |
| Color | Color is a whisper: neutral base, one accent for the one action. No gradients behind text, no neon, no glow outlines. |
| Light | The one action is the one lit thing on the screen. |
| Motion | Slow (breath 4–15 s) or none; fast only in direct answer to the reader's act; `prefers-reduced-motion` respected. |
| Sound | None on pages. |
| Typography | One serif or sans for meaning, one mono for labels; small type, large negative space. |
| Proportion | One spacing scale for the whole site. |

**Anti-slop list (fails review on sight):** emoji in headings; three-column «feature» grids with icons; vague superlatives (revolutionary, unleash, supercharge); invented stats; fake testimonials; badges «built by»; a second CTA competing with the first; decorative gradients and glows; stock photos of laptops and handshakes; more than one hero image; walls of text.

## 4. Page types (the defaults)
Each type is one fixed order of sections. A new page picks a type; a new type needs Sasha's yes.

| Type | For | Sections (fixed order) | Live example |
|---|---|---|---|
| **A. Audience landing (prism)** | one subculture, the whole seen through its lens | Hero → Recognition → Where it stalls → The missing piece → How it works (3 steps) → What you get → One whole, many doors → Entry | `/regeneration`, `/network-states`, `/consciousness`, `/metacrisis`, `/business` |
| **B. System page** | anyone who wants the kernel | Hero (thesis) → Steps (numbered, with honest status markers: tested / not yet) → Traction (real numbers only) → Entry | `/etalon` |
| **C. Product page** | one product, one segment | Hero → The idea in one diagram → Why it is yours (lead) → How it works (the console / the object) → Proof (hidden until real) → Entry with price line | `/ai` (spec ready) |
| **D. Module landing and final** | a player at one step of the game | Landing: result named + one image + one button; Final: essence named again + one line «first time in your life» + one button back | Entry Portal, Top Talent |
| **E. Course landing** | a mini-training | per `templates/course-landing.md` | `/academy/<slug>` |
| **F. Personal page (stall, profile)** | one person or business | Name → their uniqueness in their clients' words → promise → signature offer → one action (claim / book) | San Pancho stalls preview |

## 5. Kit (one code base)
- **Static pages** (types A–C, F): `public/<slug>/index.html` + `hero.webp`, shared `public/prisms/hark.css | hark-hero.css | hark.js`. Rename `public/prisms/` to `public/kit/` when a fourth page type uses it (one pass, links rewritten).
- **In-game screens** (D, E): existing Lunar skin tokens (`src/index.css`, `theme-tokens.css`, `lunarWorld.ts`); no parallel theme.
- **One generator path:** Hark page builder → port verbatim into `public/` → fixes list (badge out, links internal, head tags) → publish. Recorded in `specs/prism-landings/spec.md` §3.

## 6. How a new page is made (the default flow)
1. Run the Conceptual Architecture button (Design suite in AI OS) on the brief: one person, one shift, page type, sections with content.
2. Sasha's yes to the architecture when the page is public-facing.
3. Hero image: one real object under real light; sketch first, his yes, then final.
4. Build with the kit; mark builder lines draft.
5. Calibration ([`templates/calibration.md`](../../templates/calibration.md)): the anti-slop list, 390 px, one action, every link real.

## 7. Open for Sasha
- Is the anti-slop list complete? It is the fastest lever against slop.
- Type F (personal page) is new here; confirm it belongs in the defaults.
- Serif or sans for meaning on public pages (game uses paperback serif; pages today use Geist sans).
