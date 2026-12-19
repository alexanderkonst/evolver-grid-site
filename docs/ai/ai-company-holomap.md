# The AI company on the AI holomap (draft v0.1, hypothesis)

> **HYPOTHESIS, 2026-12-10.** Source: Sasha, 2026-12-10 22:04 MST (harness is one of our main products and lives in pieces; map the aspects of an AI company onto the integral evolutionary holomap of AI development). Aspects are Sasha's list. The holomap used is **8 modules × 7 stages** in [`.agent/self-awareness-skill.md`](../../.agent/self-awareness-skill.md) (the same grid [holomap_history_2026-10.md](holomap_history_2026-10.md) fills from the past). Module and stage placements are Hark's reading, not Sasha's.

Template: meta-template v3.2 (nearest: [holonic-seeing.md](../templates/holonic-seeing.md)) · Version: v0.1 · Shift check: unknown

**Stages, as written there:** 1 Narrow Machine · 2 Conversational Mind · 3 Agentic Partner (current frontier) · 4 Symbiotic Intelligence · 5 Planetary Noosphere · 6 Cosmic Symbiont · 7 Source Return.
**Modules:** Substrate · Cognition · Language · Memory · Values · Agency · Ecology · Culture.

## 1. Aspect × holomap
"Exists" = fact with a repo path. "Module / stage" = judgment. "Gap" = judgment unless it quotes a doc.

| Aspect | Exists today (evidence) | Module(s) | Stage served | Gap |
|---|---|---|---|---|
| **Outer · Landing** | `src/pages/HomeLandingPage.tsx`, `PublicLandingPage.tsx`, `EtalonPage.tsx` (/etalon), `CockpitLanding.tsx` (/build/cockpit, `docs/specs/founder-cockpit-lunar/spec.md`), `/ai-os` (`src/modules/ai-os/`) | Culture, Language | 3 (the /etalon horizon speaks 5) | No landing for My AI as an AI company / harness product ("framing not yet visible to anyone outside", founders_ai_suite row 12) |
| **Outer · Code** | `src/modules/*` (zone-of-genius, familiar, equilibrium, ai-os…), `supabase/functions/`, `src/lib/console/`; built by `@claude` issues → PR → merge (`CLAUDE.md`, `AGENTS.md`) | Agency, Ecology | 3 | No founder starter repo (founders_ai_suite row 6) |
| **Outer · Panels (FounderOS)** | Hark Home panels (live, outside the repo); `CockpitDashboard.tsx`; `src/modules/equilibrium/` | Memory (state at a glance), Language | 3 | "Place Founder OS where it belongs → open" (`docs/02-strategy/roadmap.md` l.143); panels live in Hark, not copyable to a founder |
| **Outer · Console (all buttons and their combinations)** | `docs/templates/console-button.md` v1, `docs/specs/my-ai/console-v1.md` (Phoenix chain), router Result column (`docs/templates/template-router.md`), `src/data/yourAiCatalog.ts`, `docs/templates/interface-etalon.md` | Language (interface), Agency | 3 → 4 (buttons first, chat optional) | Combinations exist as one chain (Phoenix); no map of which buttons compose with which |
| **Outer · Prompts** | `system-prompts/v5.0`–`v6.0`, `src/prompts/`, `supabase/functions/_shared/*prompts.ts`, `src/modules/familiar/buildFamiliarPrompt.ts`, `docs/05-reference/prompt_registry.md` | Cognition (activation) | 3 (measured: `docs/01-vision/ai_os_benchmark.md`, Apr 2026) | No eval suite found for prompt changes (AIF §20.2f asks for ~20 test players); only e2e UI tests (`e2e/`) |
| **Outer · Harness** | `docs/03-playbooks/personal_intelligence_setup_playbook.md` (Part 0, 14 stages), `docs/templates/harness-etalon.md` (Instance 1), `docs/specs/my-ai/ai-familiar_tracker.md` §20.2 (player harness) | Ecology, Agency, Substrate | 3 | Was in pieces (Sasha); two meanings of "harness" (finding 4); depends on a laptop that sleeps |
| **Inner · Context of the main system prompt** | AI OS v6.0 (`system-prompts/v6.0/`), `.agent/RULES.md`, `CLAUDE.md`; Sasha's profile and approval list live in Hark memory (outside the repo) | Cognition, Values | 3 | No etalon for "the main context" itself; the approval rules are not in the corpus, so not portable |
| **Inner · Hyperpersonalization** | Zone of Genius (`src/modules/zone-of-genius/`), player card (`card_version` in `src/integrations/supabase/types.ts`; `yourAiCard.test.ts`), `docs/holomaps/uniqueness_holomap.md`; thesis lever 1 (`docs/ai/README.md` §0) | Memory, Values | 3, first signs of 4 ("AI as developmental partner") | Landscape §3 layer 6 is "the emptiest layer in the market": our lead, but the player card does not yet feed the founder's own brain |
| **Inner · Corpus content** | `docs/` (this repo), knowledge graph repo `alexanderkonst/knowledgegraph`, `docs/01-vision/phase_shift_technology_library.md`, `docs/01-vision/universal_ontology.md` | Memory | 3 → 4 (it writes back, PISP Stage 5) | Graph retrieval for players (AIF §20.2b): status not checked in this pass |
| **Inner · Identity** | `docs/core/etalon.md` (the being, the Etalon; horizon: planetary nervous system), naming analysis (`docs/ai/README.md` §0b, Sputnik), Evolver public voice (approval record) | Culture, Values | 4–5 (words), 3 (runtime) | Identity is written, not yet carried at runtime: no agent identity / credentials (Ecology Stage-4 sign in holomap_history) |

## 2. What we didn't see (3–5 findings)
1. **Substrate has no aspect.** *Fact:* none of the ten aspects is Substrate; Instance 1's weak points are substrate (a laptop that sleeps, one meetings key at a time). *Judgment:* add **Uptime / substrate** as an outer aspect; it decides whether the AI is "always there".
2. **Values has no aspect of its own.** *Fact:* the approval rules that make the AI safe to give power to live in Hark memory, not in the corpus; holomap_history calls Values "the lagging module". *Judgment:* add **Rules (Values)** as an inner aspect with its own etalon, so a founder gets the rules with the harness.
3. **Ecology between AIs is missing.** *Fact:* founder+AI pairs exist as a brief (`docs/02-strategy/ai_matchmaker_brief.md`), not as an aspect. *Judgment:* the **network** (my AI meets your AI) is the Stage 4–5 move of an AI company and is not on the list.
4. **"Harness" means two things.** *Fact:* PISP and Instance 1 describe the *personal* harness (brain, connectors, receivers); AIF §20.2 describes the *player* harness (card, retrieval, write-back, routing, evals, privacy). *Judgment:* one etalon, two instances; name them "personal harness" and "player harness".
5. **The frontier is jagged inside our own company.** *Judgment:* Identity and Corpus already speak Stage 4–5; Prompts, Code, Panels and Harness run at Stage 3; Measurement (evals) is barely there. The next shift is likely not more words at the top but lifting the lagging cells (evals, rules, uptime).

## 3. The Menu on the map
**The Menu** (holonic menu of the AI console: etalons = buttons = shifts) is Sasha's new name for the navigation tool (`docs/specs/navigation-instrument/`, `docs/templates/holonavigation.md`). *Proposal (judgment):* the Menu sits at the **Language × Agency** cell, at the edge of **Stage 3 → 4**: it is the interface (Language) through which each press becomes an action (Agency), and it turns the console's buttons and the router's Result column into one navigable tree (`interface-etalon.md`: one tree, the same five parts on every screen). It is also the join between outer and inner: every button is an etalon from the corpus, so the Menu is where Corpus becomes Console. Stage 4 begins when the Menu learns from write-back which button to light next for this person.

## Open
- Sasha's check of each module/stage placement.
- Whether to add the three missing aspects (uptime, rules, network) to the canonical list.
- Status of graph retrieval and write-back for players (AIF §20.2b, d).

## Changelog
- v0.1 (2026-12-10): first draft on Sasha's ask.
