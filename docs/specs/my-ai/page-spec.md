# My AI page — spec v1.0

Status: approved concept (Sasha, 2026-12-06 16:36 MST: «ПОРАЗИТЕЛЬНО И ГЕНИАЛЬНО!! Делай спеку»). Source: `docs/02-strategy/my_ai_page_architecture.md` (v0.1, 6fb2c4c). Related: Technology 190 «The Site Is the Console» (`docs/01-vision/phase_shift_technology_library.md`), roadmap D11, D13, prism landings (`docs/02-strategy/prism_landings.md`).

## 1. Goal
One page that makes a visitor want to activate their own AI. It must be as short as the Etalon page (6 sections) and carry the evolutionary component, not a feature list.

**Success:** a visitor from any segment understands in under a minute (1) why this AI is theirs and no one else's, (2) that the site itself is the console, (3) that activation means revealing their signal; and presses «Activate My AI».

## 2. Core idea: three circles
My AI lives at the intersection. Without any one of them it is just another AI.

| Circle | What it is | Page role |
|---|---|---|
| **Your AI** | Hyper-personal. Knows your signal, holds memory and rhythm. Its console is the site itself: every page is a button. No separate console. | Uniqueness |
| **Models** | Frontier models available to everyone, companies included. A cheap model free, frontier for a fee, or bring your own. Commodity layer; we do not compete in it. | Access |
| **Activation** | Sasha's original work grounding metaphysics: the signal switches the AI on. | Evolutionary component |

## 3. Page skeleton (6 sections, fixed across segments)
1. **Hero.** Segment promise (headline + one sub line). Button «Activate My AI». Hero image.
2. **Three circles.** Overlap diagram (three circles, My AI at the center), one line per circle.
3. **Lead circle.** The segment's lead circle in depth, in the segment's language. 3–4 short points max.
4. **The console.** Live screenshots of the real site (buttons, memory, rhythm) with three captions. No mockups. Current sections Heart, Memory, Spells, Rhythm, Store, Pricing fold into this section or move to a depth page (`/ai/inside`).
5. **One proof.** One real example only (quote or before/after), with permission. Until it exists the section is hidden, not faked.
6. **Entry.** «Activate» = reveal your signal. Price in one line. «Launching January 2027.» Button «Activate My AI» → the signal reveal entry (game).

Rules for every variant: English; default design (D12); no byline; no competitor framing; no invented stats or testimonials; builder-written lines marked draft until Sasha approves.

## 4. Segment variants
Only hero, lead circle and example change. Sections 2, 4, 6 are identical.

| # | Segment | Arrives thinking | Lead circle | Hero | Depth (section 3) | Example (section 5) |
|---|---|---|---|---|---|---|
| 1 | Self-evolvers (players, consciousness) | "AI is cold and generic" | Activation | «An AI switched on by who you are.» | Signal switches on meta-cognition; AI as a mirror of evolution; practice held by rites and rhythm (moon, life thresholds) | A player's activation, before / after |
| 2 | Founders, solo builders | "I'm alone, I need leverage" | Your AI as a one-person company | «Your company of one, built on your signal.» | Offers from signal, own store, market quests, buttons instead of staff | Combo that became Power |
| 3 | Advanced AI users | "I already have Claude, why another?" | Your AI + Models | Draft (builder): «Your models already know the world. This one knows you.» | Gut, head and heart; understanding the person is an almost empty market | One question: a generic AI answer next to My AI's answer |
| 4 | Companies, teams | "What about my team?" | Models + an AI per person | «An AI for every person on your team, tuned to their gift.» | Roles follow gifts; bring your own model | Waits for first pilot (section hidden) |
| 5 | Evolutionary avant-garde, integral thinkers | "Grounded, or another wrapper?" | Activation as grounded metaphysics | «Metaphysics, grounded into an AI you can use.» | How a metaphysical signal becomes a working switch; link to the Etalon | — (hidden until real) |

**Default (main page `/ai`): segment 3, advanced AI users** (they are the ones searching for an AI page). Variants live at `/ai/self-evolvers`, `/ai/founders`, `/ai/teams`, `/ai/integral`.

**Route decision (Sasha asked for a recommendation, 2026-12-06 16:37 MST):** `/ai` is the canonical URL; `/myai` and `/my-ai` redirect to it. Why: shortest to say and type, no hyphen ambiguity, reads as «findyourtoptalent.com/ai», and the page title still says «My AI», so the personal word lives on the page while the URL stays clean.

## 5. Routing
- Each prism landing links to its matching variant: Regeneration → self-evolvers (until a village variant exists); Network states → founders; Consciousness → self-evolvers; Metacrisis & integral → integral; Unique business → founders.
- Etalon page links to the integral variant.
- In-game «My AI» door links to the self-evolvers variant.

## 6. Content still owed by Sasha
- Hero for segment 3 (draft in place).
- His phrasings to place: «Part of your signal profile», «The story you live by», «What you are here to do», «It is always one call away», closing line «Not an average answer. Yours.» → proposed homes: section 4 captions (first three), section 6 (last two).
- Price line.
- Proof items, later.

## 7. Build plan
1. Rebuild the existing Hark Page «My AI» to this skeleton, default = segment 3 (replaces the long current version).
2. Variants as separate Pages / routes after Sasha's walk of the default.
3. Port to findyourtoptalent.com via @claude issue once approved (no Lovable credits).
4. Console screenshots: captured from the live site; until captured, a clearly labelled placeholder.

## 8. Definition of done
- 6 sections, length ≈ Etalon page.
- Three-circle diagram present; activation visibly the evolutionary core.
- No section 5 unless real proof exists.
- Every link real; «Activate My AI» goes to the signal reveal entry.
- Builder copy marked draft in the doc; Sasha's lines used verbatim.

## 9. Publishing to findyourtoptalent.com/ai (v1.1, 2026-12-06 17:07 MST)
*Sasha, 2026-12-06 17:05 MST: «да, только оставляя новый каркас, хорошо организуя инфу. И как сделаешь, давай делай спеку чтобы страницу опубликовать на сайт.»*

**Source.** Hark Page «my-ai» (project ff85bb7a), v1.1: the five-section skeleton of §3 (section 5 Proof hidden) plus four pieces restored from the long version, each inside its section: «What activation switches on» (five capacities) under Three circles; «It shows up when it matters» (five ways) under Why yours; «Your spells» (Power, Combo, Superpower + the Roast × Integral synthesis example) in The console; «Free on a fast model. Frontier models for a fee, or bring your own.» in Entry. Not returned on purpose: the store block and the Power / Technique / Understanding comparison.

**Pattern.** Same as the prism landings (`docs/specs/prism-landings/spec.md` §3): a static page, no React, no DB, no AI calls.
- Files: `public/ai/index.html` + `public/ai/hero.webp` (from `my_ai_hero.png`, ≤1600 px). CSS/JS links point at the shared `public/prisms/hark.css`, `hark-hero.css`, `hark.js`; nothing else from the builder bundle is copied (charts, maps, shop, trip are unused).
- Routing: `public/_redirects` and `vercel.json` rewrite `/ai` and `/ai/` to `/ai/index.html`; 301 from `/myai`, `/my-ai`. The SPA catch-all exclusion must match `ai` only as a whole segment (`ai(?:/|$)`), because `/ai-os/*` is a live SPA route and must keep working.
- Head: title «My AI · FindYourTopTalent», meta description = the hero sub line, Open Graph image = hero, canonical `https://findyourtoptalent.com/ai`.
- Links: both «Activate My AI» buttons → `/` (same tab). No hark.com badge, no byline.
- Console section: the three «Screenshot coming» placeholders stay until real screenshots are captured from the live site (§7.4); no mockups.

**Doors into /ai once live.** The My AI card in «One whole, many doors» on the five prism pages gets the link `/ai` (now «launching January 2027, no link»). Etalon page and game door: later, with the variants (§5).

**Drafts to keep marked.** Builder lines still unapproved by Sasha: the hero box line «Yours and no one else's. Activation means revealing your signal.», the circles heading «Three circles. My AI is where they meet.», and the sub-block titles. Copy edits go straight into the static file.

**Deploy.** Vercel is blocked (e5372195); publish with the Publish button in Lovable (no chat prompt, no credits), as on 2026-12-06 17:05.

**Done when.**
1. `/ai`, `/ai/`, `/myai`, `/my-ai` show the page on desktop and at 390 px; `/ai-os` and `/ai-os/clarity` still open the AI OS library.
2. Hero image loads; both buttons go to `/`; no 404 in the network panel.
3. The five prism pages link their My AI card to `/ai`.
4. Section order and content match the Hark Page v1.1 verbatim.
