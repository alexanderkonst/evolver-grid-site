# Prism landings on findyourtoptalent.com — spec v1.0

Status: live rollout approved (Sasha, 2026-12-06 16:48 MST: «Пожалуйста выбери им urls, сделай спеку и выкати их на сайт»). Concept: [`docs/02-strategy/prism_landings.md`](../../02-strategy/prism_landings.md). Roadmap: Focus December, prism landings block; D12.

## 1. The presentation standard (Sasha, 2026-12-06 16:48 MST)
> «Мы можем такую подачу информации взять как эталон того, как информация упорядочена, подана, направлена, сформулирована, энергетически ощущается, и самое главное, ТОЧНО нацелена в конкретную большую субкультуру людей.»
> *Translation:* "We can take this way of presenting information as the standard (etalon) for how information is ordered, presented, directed, worded, how it feels energetically, and above all how it is PRECISELY aimed at one specific large subculture."

The prism landing is the reference for every public page that speaks to one audience (D12 default page design). Its rules:
1. **One subculture per page.** The whole system, seen through the one aspect that subculture already cares about.
2. **Their language first.** Recognition opens with what they already believe, in their words, before anything of ours.
3. **Order:** Hero → Recognition → Where it stalls → The missing piece → How it works (3 steps) → What you get → One whole, many doors → Entry.
4. **One idea per section,** a heading that carries the idea alone, at most two short paragraphs.
5. **One action.** One button («Play now»), repeated at the end; no competing calls.
6. **Nothing unearned.** No byline, prices, statistics or testimonials until real ones exist; nobody framed as a competitor.
7. **Calm, precise energy.** Default Hark-style design: one strong hero image, generous space, no decoration that does not carry meaning.

## 2. URLs
| Prism | URL | Why this path |
|---|---|---|
| Regeneration and ecovillages | `/regeneration` | The word the movement uses for itself |
| Network states and decentralization | `/network-states` | The community's own term |
| Consciousness growth | `/consciousness` | Short, the subculture's core word |
| Metacrisis and integral thinkers | `/metacrisis` | The term that community gathers around |
| Unique business and founders | `/unique-business` | `/founders` is taken by an existing page; this is Sasha's own name for the prism |

Related faces: game `/`, system `/etalon`, AI `/ai` (spec: [`my-ai-page/spec.md`](../my-ai-page/spec.md)).

## 3. Implementation (v1, live)
- Static pages, same pattern as `/karime/bluelotus`: `public/<slug>/index.html` + `public/<slug>/hero.webp`; shared design files in `public/prisms/` (`hark.css`, `hark-hero.css`, `hark.js`).
- Routing: `public/_redirects` and `vercel.json` serve each path before the SPA catch-all. No React, no DB, no AI calls.
- Source: the five Hark Pages approved 2026-12-06 16:31 MST, ported verbatim, with these fixes: «built by hark» badge removed; the extra «Next step / Play now» block in the Network States hero removed; links made internal (`/`, `/etalon`); title, description, Open Graph and canonical tags added.
- Builder-written lines (step labels, section headings, footer) remain drafts until Sasha rewrites them.

## 4. Next
- Sasha's walk on desktop and phone; copy edits go straight into the static files.
- Proof section: later, from Sasha's own strongest conversations.
- My AI door on each page links to `/ai` once that page is live.
- Village variant of Regeneration (players choose their village) when the game has villages (D6, D7).
- Invitations route each person to the prism that fits them (`outreach_strategy_2026-07.md` §10c).

## 5. Definition of done
- All five URLs return the page (not the SPA) on desktop and 390 px.
- No hark.com badge; one button; hero image loads; `/etalon` link works.
