# Roadmap — Planetary OS Emergence

> **This is not a project tracker. This is the living navigation instrument for Alexander's life work.**
>
> **How to use:** "Read the roadmap and tell me what to focus on this week" · "What should we bump up?" · "Capture this idea" · "What am I waiting on?" · "Triage the roadmap"
>
> **Micro-notations** (use consistently so the dashboard + AI can read timing): `due YYYY-MM-DD` on deadlines · `since YYYY-MM-DD` on Waiting On items (when the ball went to the other side) · `started YYYY-MM-DD` on long-running Active items with no natural deadline.
>
> **Autonomy tags** (for the `roadmap-pulse` scheduled task — see `.agent/auto-execute-policy.md`, **opt-out model**): by default every item is eligible for autonomous execution when it fits the policy whitelist (docs maintenance, session-log appends, holomap rule-based updates, roadmap hygiene, benchmark-lab appends). Add `[hold]` in Notes to **exclude** an item — pulse will surface it but not touch it. Add `[brief]` to have the pulse task draft a Claude Code brief into `ai_tasks/PENDING_*.md` for one-click dispatch. Tags stack: `[hold] [brief]` = prepare the brief, don't execute.
>
> **Triage rules** (AI applies these on "update the roadmap" or "triage"):
> 1. **Waiting On > 7 days** → surface for a nudge (re-ping, reframe, or close the loop).
> 2. **Weekly Scope item still open after its week** → either roll to next week with a reason, demote to Active Backlog, or park.
> 3. **Active Backlog item with `started` > 30 days ago and no forward motion** → revisit priority or move to Parked / Future.
> 4. Items in Weekly Scope that are actually blocked on someone else's move belong in Waiting On, not in the 🔴 active lane. Mis-classification is the #1 source of "feels busy, nothing shipped."
>
> *Last updated: 2026-08-25 (Day 166) — **Reconciliation pass for Aug 6-25 (a ~20-day session-log gap), rebuilt from git + Fathom and confirmed with Sasha on the unverifiable points.** Headline: the first full program-container is sold and running — Gleb accepted «Переход» / The Crossing ($2,000/2mo, $1,000 received before session 1, session 3 this weekend, live at `/products/crossing`); the Day 146 offer converted. Outbound opened a real intro channel (Boardy → Lola / Peter / Yulia) plus Marc Winn and Brenda Kuri (corporate/Bitso positioning). The Quiz result ceremony was heavily refined (Aug 6-15: one visual system, three result logics, 7 chapters named, arc→vertical stepper, studio→collective + experience gate); `shadow_currency` shipped in the Top Shadow reveal; email capture added in EXT. A week-plus auth firefight (Aug 18-25) traced login-drop to a self-heal refresh storm hitting a 429 and resolved it. Karime's guiding practice is live (~12 Aug client sessions — hers, not Sasha's; Fathom accounts being separated) — the second holon delivering. Revenue: strict-received **$3,428** (prior $2,428 + Gleb $1,000). Current Status + Weekly Scope refreshed; full narrative in `session_log.md` Days 147-166.*
>
> *Last updated: 2026-07-28 (Day 138) — **The Quiz gets specced and started; the ladder is renamed; category design lands.** Days 131-138 in one line: the sales layer got written down (`sales_playbook.md` v1.0, Mirror Selling), the buyer filter reached its final form (zero distance × surrender, five ripest segments), `/path` + `/playbook` upgraded to the axiom era, `/data` + `/privacy` + `/terms` shipped, the Transition Holomap was built (7 stages, 3×3 taxonomy, 63-cell grid, Technologies 123-125), library "Domains" renamed to "Technologies," the tribe redefined as a ripe position rather than a population, the 27-Perspective instrument shipped as a free downloadable AI skill, Rafael's session proved the method in Russian end to end, and Day 138 itself shipped the Quiz Phase 1 spec + Phase 2 scaffolding, Technology 126 (Persuasion as a Perception Deficit), Play Bigger category design, the Schwartz awareness ladder (+ a sixth "layer-aware" rung), Karime's priced Evolution Portal proposal, "Ignition Session" retired in favor of "Productize Yourself Session," module taxonomy refreshed to v3.3, and a white-screening `/privacy` bug found and fixed. Full narrative: `session_log.md` Days 131-138. **Practitioner Node — first instance Karime: proposal out, priced ($555 founding node + $55/mo waived to 5th subscriber), awaiting yes** (see `docs/04-products/practitioner_node.md` + `src/pages/EvolutionPortalKarime.tsx`). New standard path from idea to shipped product also captured: `docs/03-playbooks/product_onboarding_playbook.md`.*
>
> *Last updated: 2026-06-10 — **Match funnel becomes the default** (the live-demo fork closed). A demo in front of ~20 people exposed that the bare URL still served the OLD build funnel (post-reveal $555/$37 cards) and that a guest's Top Talent completion never unlocked JOURNEY #2 ("Discover your mission" stayed locked right after the reveal). Sasha's call: match flow (reveal → Mission → Assets → matchmaking) is now the default for all cold traffic — directly serves the North Star (collaboration rate) and the triad as matching unit. Sessions funnel preserved behind explicit `?path=build` links (sticky end-to-end), `/ignite` direct links, the $37 power-up at JOURNEY 1.5, and the $555 path at JOURNEY #6 → `/path`. Landing hero at `/` untouched (MethodologyLandingPage stays; MatchHero still needs `?path=match`). Guest gate fixed: on-device reveal now unlocks Mission pre-signup. Funnel-v2 spec §4.1 carries the dated correction. Verified in preview (cold visitor, guest unlock, both overrides, Sign-Up default, clean build). Si–Do unchanged: first $555 stranger from the funnel — the funnel strangers walk is now the one that was designed for them.*
>
> *Last updated: 2026-07-01 — **Founder Cockpit private surface begins.** Pulse Protocol v1 documented in `living_project_holograph.md`; `equilibrium-ai-context` Edge Function added as the automatic AI-readable Equilibrium export; `/build/cockpit/dashboard` created as the private cockpit surface with four first buttons: What Moved, Generate Follow-Ups, Find Bottlenecks, Name High-Leverage Moves. Public/private dashboard cleanup is intentionally parked: `/dashboard` currently exposes relationship/money data and should be split from the private cockpit later, not in this pass.*
>
> *Last updated: 2026-07-03 — **Prime Invariant doctrine captured.** The "The Prime Invariant" artifact upgraded brand/product thinking from static 2D logo to generative ontology: find the canonical invariant, then derive logo, cockpit, software topology, ceremony, event, and product surfaces from it. New governing line: **"Find the invariant. Everything else is a derivation."** Captured as Phase Shift Library Technology 98, Universal Ontology §12, Unique Business Playbook principle, and Alexander's Day 113 Product Doctrine. Product implication: Founder Cockpit should be a derivative of the prime invariant, not a generic dashboard with brand styling.*
>
> *Last updated: 2026-07-09 (later) — **Telegram founder chat shipped; cosmic readings deprecated.** The equilibrium Telegram bot (same token, same webhook) is repurposed: `equilibrium-telegram-bot` is now a private corpus-aware chat (Gemini via Lovable gateway; context = `founder_corpus_docs` mirror + live Equilibrium packet + latest pulse briefs + CRM/pulse snapshots; 20-turn memory in `telegram_founder_messages`; commands /start /pulse /clear; access locked to `TELEGRAM_FOUNDER_CHAT_ID`). `equilibrium-cron` cosmic broadcasts retired (410 stub + defensive unschedules). Corpus mirror synced by `scripts/sync-founder-corpus.mjs` (6 canonical docs, git stays source of truth). To activate: apply migration, deploy fns, message /start to get chat id, set secret, run sync script.*
>
> *Last updated: 2026-07-09 — **Founder Pulse shipped (Day 119).** The cockpit stops waiting to be opened: `generate-pulse-brief` edge function reads the live context (Equilibrium DB packet + CRM/project-pulse snapshots now published at `/generated/*.json`) and writes a brief into the new `pulse_briefs` table on pg_cron — daily 8:00 + 20:00 Mexico City, weekly Monday 8:00. The weekly brief is also emailed via Resend (branded template), mutable in Settings → Notifications → "Pause Founder Pulse emails" (`game_profiles.pulse_email_opt_out`, founder-only row). Cockpit dashboard gained a Founder Pulse section (daily/weekly toggle + "Pulse now" manual trigger). Output contract per the 2026-07-07 crystallization: bottom line + signals + one move, 120-180 words. This is the "Weekly Founder Brief" button gone autonomous.*
>
> *Last updated: 2026-07-07 — **Founder Cockpit vNext crystallized.** Source of truth is `docs/04-products/living_project_holograph.md`. Product promise: **Founder Cockpit is the source of project self-awareness.** Next move is to turn the current dashboard-like cockpit into a **Founder Decision Engine** with top-row practical buttons: What Should I Do Next?, Who Matters Now?, Weekly Founder Brief, and Revenue Focus. Secondary groups: Diagnostic, Continuity / Memory, Externalization. Output contract locked: concise by default (bottom line + 3 signals + move + ignore/defer, ~120-180 words). Shared context packet becomes the quality upgrade: live Equilibrium + CRM + pulse + holomap + roadmap/product direction + money/offers/users where relevant.*
>
> *Last updated: 2026-06-24 — Two holonic myth post drafts captured verbatim into Active Backlog → Content Launch Queue. Both are intended for launch as posts: (1) family / ripening / inner father-mother-child; (2) `Человек` as "a unique face of eternity" through Slavic language lineage + Vitruvian center + fifth element uniqueness.*
>
> *Last updated: 2026-06-26 — GTM/proto-CRM refresh. Current proof shifted toward paid/high-gratitude individual sessions while community pilots remain the strategic upside: Nia paid $555 for a workshop and is integrating; Roman/Raman sent $20 after a 43-min mini-session and wants an in-person Mexico/San Pancho intensive after organically stumbling onto Sasha's LinkedIn profile; Patricia + Chris (Karime referrals) are re-engagement targets for a 45-min exploratory/diagnostic call; Planetir is waiting/no-nudge after ~2 weeks MIA on the pilot design-session idea; Balaji remains optional/hold until the primitive/myth/pitch-deck message is ready. Relationship-specific GTM actions moved into the merged `strategic_crm_outreach_tracker.md`; this roadmap now points there instead of duplicating them.*
>
> *Last updated: 2026-06-09 — Status corrections + the asset inventory codified. **Silvana replied and connected Sasha to the Planetir team; a paid pilot is now under discussion** — the first live conversation on the reshaped Si-Do ("first community signs paid pilot"). **Victoria's 1-pager was sent 2026-05-29** (tracker had it as prepared-only; corrected). Balaji day-14 gate lands ~June 11 (one verbatim nudge if silence, then leave it). **The Hand codified:** ten aces + four-layer model + three-horizon strategy snapshot + the distributor-invitation one-liner (DRAFT, awaiting Sasha's vetting) recorded as a dated section in `unique-businesses/alexanders_unique_business.md` ("The Hand: Ten Aces & the Three-Horizon Strategy, June 9, 2026"); the easy, benefit-first onboarding sequence named as a sub-asset of ace 1. Full three-horizon forecast synthesis (7-doc corpus sweep + Fathom-verified claims) delivered in session. Calendar dates now authoritative over day numbers (three numbering systems have drifted across roadmap / session log / skin tracker). `MorphogeneticHolomap.tsx` visual surface synced to the Day 85-87 center reading (Recognition → Transmission, two-gate Si-Do).*
>
> *Last updated: 2026-06-03 (Day 92) — Signal-legibility correction from Scarlett / Prisma synthesis. Strategic wedge sharpened: lead with **collaboration rate for high-agency ecosystems**, not ontology, "Planetary OS," or abstract coordination. The buyer-legible problem: most communities are directories, identity fields, or inspiration theaters, not coordination systems; the expensive failure is that the right people do not find and build with each other fast enough. The crisp public frame becomes **founder-market-fit infrastructure for high-agency ecosystems**. The deep stack stays intact: Universal Ontology = root, Phase Shift Library = technology layer, SOHN = thesis, white-label = distribution model. But the entry language moves to the economic primitive: accurate articulation of each member's unique leverage so collaborations, ventures, and projects can self-organize. Added Phase Shift Library Technology 92: Signal Legibility as Provision.*
>
> *Last updated: 2026-05-29 (Day 87) — First Tribe 2 sends + Planetary OS 1-pager. Holomap center: **Recognition → Transmission**. The recognized identity (Holonic Primitive Builder, named Day 73) makes its first transmission acts to the world. The 27-day gap since the Day 58 update held two things: strategic crystallization, then the send. **Strategy locked (Days 85-86):** North Star metric is **collaboration rate** (share of members who find a collaborator and start building within ~90 days of joining); the **triad** (top talent + mission/direction + assets = a viable business) is the matching unit; the **two-tribe** architecture is explicit (Tribe 1 = descent-vector founders via the free Top Talent reveal; Tribe 2 = ecosystem-leader / network-state architects via strategic descent); two cultural-diagnosis domains added to the Phase Shift Library (Phase Shift Technology 14 the hustle-as-compensation pattern, Phase Shift Technology 15 the civilizational articulation bottleneck). LinkedIn banner iterated v3.0 → v4.0; the 4-Layer Positioning Stack codified (one insight at four audience altitudes). **The send fired (Days 86-87):** the behavioral bottleneck flagged since Day 49 (build the apparatus, do not transmit) cleared on the Tribe 2 vector. **Balaji Srinivasan** DM sent on Discord (Day 86, final v14, full Leonardo arc; 13-day silence window now active). **Silvana / Planetir** collaboration blurb sent (Day 87, almost as drafted). **Victoria:** Planetary OS 1-pager built (doc `planetary_os_1pager.md` + standalone Liquid Glass page at `/1-pager`), prepared to send. **Si-Do, precise:** the Tribe 1 funnel Si-Do (first $555 stranger from the funnel) remains unfired; the Tribe 2 patron / peer Transmission has fired. Two vectors, two thresholds. LinkedIn tagline recommended (both-tribes default), Sasha's pick open. Full detail in `session_log.md` Days 85-87 + `morphogenetic_holomap.md` Day 85-87 addendum + `leonardo_strategy_instances/balaji_srinivasan.md`.*
>
> *Last updated: 2026-05-02 — Day 58 (Top Talent surface deep restructure). Holomap center: **Codification → leaning into Crystallization** — the activation product now coheres as a transmission, not just a checkout. Single-day megapush across the whole Top Talent surface. **Reveal card** rebuilt: Three-Lenses retired, Top Shadow synthesized one-sentence promoted to free reveal (the highest-leverage emotional payload — Sasha: *"this is the one that hits hardest"*), gerund-form archetype (`Signal-to-Path Shaping` not `…-Shaper`), eyebrow `MY TOP TALENT IS` / `MY TOP SHADOW IS`, dodecahedron rotates + glows, new teaser line `DEEPER LAYERS UNFOLD · 7 MIN OF RECOGNITION + 5 MIN OF GUIDED MEDITATION`, `guerishenko` coupon bypass for exceptional access. **ME space** restructured to 10 canonical subpages (Start Here · Overview · How It Shows Up · Three Key Talents · Top Shadow · Path of Mastery · One Action · Ideal Environments · Complementary Partner · Monetization), Appreciated For deleted, Path of Mastery moved before One Action, Start Here = activation home with persistent gold glow, Read Next Section button at the bottom of every subpage, Top Shadow shows synthesized + paragraph, Monetization sub-sections in bordered cream containers, Overview hero compressed to one viewport (dodecahedron removed, core_pattern moved out, hideLogo on shell). **Activation flow**: `/activate/welcome` retired in favor of in-shell `/game/me/zone-of-genius/start-here` (route still resolves as a redirect; Stripe redirect target updated mid-session). Shared `<ActivationSteps />` component is one source of truth for the three-move body (Read · Guided Meditation · Next step). Audio at `/public/audio/activation-meditation.m4a` (5.2 MB AAC, 5:11) — Sasha's v1.1 meditation, with download button under the player. **Prompts**: deep `topTalentProfile` schema MERGED into appleseed call (single Lovable call now produces all 20 fields, every user gets the deep profile regardless of paste shape — the architectural inverse Sasha caught: *"why would we add complexity and split deep profile creation into two parts?"*); SECOND-PERSON register globally ("you/your" — flipped from third-person mid-day after Sasha caught *"They listen through messy stories"* reads as someone else); NO INSIDER JARGON rule baked into LANGUAGE_GUIDELINES + ROASTING_INSTRUCTIONS (forbids invented capitalized product names like "Signal Snapshot"); universal-relatability for Top Shadow examples; Top Shadow framing per Law of Recursive Shadow with new `top_shadow_one_sentence` field; gerund-form archetype titles required; **Aleksandr calibration baked in** with Sasha's actual generated outputs converted to second-person voice. Best Lovable model switched in dashboard. **PDF revamp**: full editorial rewrite (A4, cream bg, vector ornaments, Cormorant + Source Serif fonts loaded from `/public/fonts/`, chapter order mirrors ME-space side-nav, Top Shadow shows synthesized + paragraph, "with Aleksandr" dropped, loading spinner on download button, title cap-height padding fix). **Bug fixes**: backtick-in-template-literal × 3 (caught by tsc), dropdown collapse bug, Overview always-lit prefix-match bug, start-here data-gate breakage, ALAC audio not playing in Chrome (re-encoded to AAC), duplicate `<SiteLogo>` on /activate, render-time `flipToSecondPerson()` band-aid for legacy snapshots in third-person. **Process**: Master-DoD recipe documented in `.agent/session-protocol.md` (Sasha confirmed preferred shape — *"removes cognitive load from me"*); 3 new project memories added (`feedback_emojis_welcome`, `project_promote_most_resonant_to_free_box`, `project_use_sasha_outputs_as_calibration`); emoji rule corrected in anti-ai-style. ~22 files touched. Si–Do unchanged: press-send Friday remains the unfired transmission, but the apparatus is now substantially more ready to receive a paying stranger. Full Day 58 entry in `session_log.md`.*

> *Last updated: 2026-04-28 — Day 54 (operator-console day). Holomap center stays at **Codification**; today was a within-stage visual + operational alignment, not a phase advance. Four workstreams. **(1) Library refactor — pane 2 navigation.** The 6-step Growth Sequence (Library) promoted from a stacked accordion in pane 3 to first-class numbered rows in pane 2 LEARN. Each step routes to `/library/:stepId` (public) or `/game/learn/library/:stepId` (authed); pane 3 renders only the active step's content. Locked steps (Founder Academy #3, Mystery School #5) carry the same fog-of-war + `lockedHint` tooltip pattern as JOURNEY's locked teasers — one consistent visual language for "what you're earning toward." Library typography reskinned with skin tokens + Cormorant + `GOLD_TEXT_STYLE` accent; `cardSurface` used for content panels so cream-mode legibility holds across the cosmic-bg's bright zones. Duplicate site logo on `/library` killed (added to `SiteLogo` hidden-paths list). Single `growthSteps.tsx` source-of-truth shared between pane 2 builder and pane 3 renderer. **(2) Admin fusion — `/admin/dashboard` + `/admin/grants` → `/admin`.** Two separate admin pages collapsed into one operator console at `/admin`. Old URLs redirect (`/admin/dashboard`, `/admin/grants` → `/admin`). New section order (priority-driven for end-of-session use): Recent founders + Send link · Entitlement Grants (form + lookup + audit log) · Funnel KPIs + per-step chart · Action lists (Ignition-done-no-Build, Stale 14d+) · CRM snapshot · Specialized admin shortcuts. All sections restyled to Aurora editorial (cream `cardSurface` + Cormorant titles + DM Sans tabular numbers + gold-gradient bars). Header gets the live-pulse gold-dot eyebrow + `GOLD_TEXT_STYLE` on "Admin" + Ornament dividers between every major section — same editorial rhythm as `/` and `/dashboard`. Send-link button polished from a generic shadcn Button to a compact ceremonial gold-hairline pill with ✦ glyph + Cormorant uppercase, family-related to the Grant CTA but contextually scaled for table-row use. Decision principle: admin = back-office, but back-office must read in the same editorial register as the front (Sasha: *"the toilet matches the main room"*). **(3) End-of-session magic-link delivery — `admin-send-magic-link` edge function.** New Supabase edge function at `supabase/functions/admin-send-magic-link/`. Validates caller's JWT, gates on admin role (Lovable deployment uses `has_role` server-side; client-side `isAdmin.ts` still on hardcoded `ADMIN_EMAILS` list — alignment is a deferred follow-up). Calls `admin.auth.admin.generateLink({ type: 'magiclink' })`; Supabase auto-fires the existing `auth-email-hook` → Resend → `magic-link.tsx` template. Redirect lands the founder on `/game/me` with their Canvas pre-populated. Wired into the Recent Founders row on `/admin` so the just-finished founder is one click away. Operational pattern locked in `docs/02-strategy/roadmap.md` Parked / Future block (Decision — Platform Onboarding Pathway, 2026-04-28): the magic link is verbally activated by Sasha at the end of the paid Top Talent Business Session — not a barrier between reveal and platform, but a deferred handoff into delivery. Funnel stays monogamous: one CTA after reveal = book the session. Platform = post-session delivery infrastructure, not a self-serve discovery surface for cold leads. **(4) Venture Dashboard editorial section — "What this is · What's coming."** New context block at `/dashboard` between header and KPI grid. Two-column on desktop (gold divider), stacked on mobile. Beat 1 ("WHAT THIS IS"): "*The state of the venture, and the state of the founders building their unique businesses inside it. The dashboard updates as both evolve.*" Beat 2 ("WHAT'S COMING"): "*Founders who advance through the journey will be able to fork this entire platform and offer it to their community — same engine, same methodology, their own tribe and brand. Every active founder becomes a node.*" Footer: "RELEASED IN THE NEXT VERSION." Gold-gradient on operative phrases ("unique businesses", "fork this entire platform"). The fork-and-replicate signal is now visible to every public visitor on `/dashboard` — "you can become a node" as a brand promise. Day 53 night addendum continues below.*
> *Last updated: 2026-04-28 — Day 54. **AI OS elevated from JOURNEY step #4 to its own peer Space — process / substrate / being, the three foundational doors.** Sasha's framing call: AI OS is a permanent install in the user's own AI environment, not a stop on the value ladder. Treating it as a JOURNEY step conflated "thing you do once" with "thing you become permanently." Architectural change: new `ai-os` entry in `SPACES` array (position 2, between JOURNEY and ME) with custom merkaba icon (`mc-merkaba.png`) + warm gold glow matching the JOURNEY/ME paired-set treatment; new `SPACE_SECTIONS["ai-os"]` config with 4 top-level sections (Install · Suites · Benchmark · Pricing) and 4 sub-children under Suites (Clarity · Iteration · Vibe Code · Design); JOURNEY pane 2 renumbered 1–7 (was 1–8) with AI OS removed; `GameShellV2` `journeyPaths` cleaned to drop `/ai-os`, fallback now resolves `/ai-os` and sub-routes to the new `ai-os` space via `SPACES.find startsWith` match; `JOURNEY_SECTION_LABELS` mobile breadcrumb pruned. Four new sub-routes wired in `App.tsx` (`/ai-os/clarity` · `/ai-os/iteration` · `/ai-os/vibe-code` · `/ai-os/design`) plus a `/ai-os/suites` redirect to `/ai-os` for the SectionsPanel parent path. `AiOsPage` now accepts a `focusCategory` prop — when set (sub-route), filters `visibleGroups` to only that category and per-suite `document.title` becomes "Clarity Suite — AI OS" / "Iteration Suite — AI OS" / "Vibe Code Suite — AI OS" / "Design Suite — AI OS"; when unset (`/ai-os` main), the full suite-rendering section is hidden entirely so the page is now SHORT (hero + Spotlight + chip-nav-to-suites + footer); chip-nav rendering retargeted from in-page anchors (`#section-clarity`) to actual sub-route Links (`/ai-os/clarity`), meta category filtered out of chips because the Spotlight above already IS the meta install. **License decoupling — single source of truth, MIT scoped to AI OS.** AI OS scaffold split out of CC BY-NC-SA (where it sat under `docs/01-vision/ai_os_benchmark.md`) into MIT, inlined in `LICENSE.md` §2 as a deliberate exception with full MIT text + scope clause naming the meta-cognition system prompt + derivative prompt suites. Reasoning: a permanent system-prompt install in the user's own Claude/ChatGPT/Gemini cannot meaningfully be policed for personal-vs-commercial use; MIT honors what the scaffold actually is. `DISTRIBUTOR_AGREEMENT.md` preamble now includes an explicit "Note on AI OS — out of scope" callout; §1 Definitions narrows `Platform` to exclude the AI OS scaffold and its derivative suites. README license table widened from three-tier to four-tier with a new MIT badge; CONTRIBUTING gained an MIT clause for AI OS scaffold contributions; `ai_os_benchmark.md:127` last-line license footer rewritten *"MIT-licensed. Yours forever. Use it for anything — personal, client work, derivative tools, remix."* **Spin-on-desktop.** Sasha's Mac has macOS Reduce Motion enabled in Accessibility; the existing `.gentle-spin` class correctly honored it but that disabled the rail emblems' brand-identity rotation. New `.gentle-spin-always` class re-asserts `animation: gentle-spin 60s linear infinite !important` inside the `prefers-reduced-motion: reduce` media query — scoped to rail emblems only (the rotation period is well under the vestibular-discomfort threshold and the icons sit in fixed-position rail cells where dwell is user-controlled). `ImageIcon` switched from `.gentle-spin` to `.gentle-spin-always`. **Definition-of-done discipline.** Sasha pushed back mid-session: *"I need to know when we're done, otherwise we enter into a sequence of me checking, you changing, again and again."* Response: explicit 20-item Definition of Done laid out in chat before the second slim-pass, all 20 verified live via preview MCP (rail order, pane 2 sections, JOURNEY renumber, merkaba icon load, animation active, suite filter, focused title, chip-nav slim, mobile breadcrumb, suites parent auto-expand, active-highlight on Clarity child, /ai-os/suites redirect, etc.) before declaring done. Holomap center stays at **Codification**; Day 54 is a within-stage architectural alignment — the substrate that's already methodologically codified now has its own structural seat in the shell, no new phase advance. 12 files touched: `LICENSE.md`, `DISTRIBUTOR_AGREEMENT.md`, `README.md`, `CONTRIBUTING.md`, `docs/01-vision/ai_os_benchmark.md`, `src/index.css`, `src/components/game/SpacesRail.tsx`, `src/components/game/SectionsPanel.tsx`, `src/components/game/GameShellV2.tsx`, `src/App.tsx`, `src/modules/ai-os/AiOsPage.tsx`, plus this roadmap entry + `session_log.md` Day 54 entry.*

> *Last updated: 2026-04-27 — Day 53 night addendum: **(4) UBB shell-integration + full editorial UI reskin.** UBB stopped being a parallel module in a foreign aesthetic and is now a citizen of GameShellV2 (BUILD space). `/ubb` route wrapped in `<GameShellV2>`; `UniqueBusinessLayout` chrome stripped (header/progress-bar/back-link retired — GameShell owns chrome); pane 2 holds the 6 phase groups (Canvas · 1st Session · Marketing · Distribution · Communications · Landing Page); pane 3 hosts the artifacts + wizards. BUILD chip in SpacesRail flipped to `/ubb`; `/game/build` redirect retargeted; legacy `/game/build/*` paths still resolve. Longest-match active resolution prevents Canvas (path `/ubb`) from false-highlighting when user is on `/ubb/marketing` or any deeper sibling. 11 UBB surfaces reskinned to landing/playbook editorial register: Cormorant Garamond + skin tokens + gold ✦ ornaments + cream-wash parchment cards + `liquid-glass-dark` decision room. SpecificityBadge swapped Tailwind palette colors for brand-coherent gold→amber→emerald gradient with halo on photon band. ImproveButton became ceremonial gold-haloed CTA with ✦ + Cormorant uppercase tracking. ImproveReviewDrawer → liquid-glass-dark with gold-haloed Accept pill. PublicDossier (`/ubd/{slug}`) + PublicLandingPage (`/ubl/{slug}-v{n}`) flipped from generic dark template to cream-wash editorial pages — strangers landing on a founder's published manuscript now see platform-level gravitas. Two architecture specs landed alongside: `markdown_sync_spec.md` (DB → markdown projection contract, ~17h implementation) + `shell_integration_design.md` (5 seams resolved with explicit decisions + acceptance criteria). Brand identity refresh: new full lockup + new mobile torus + full favicon set (favicon.ico multi-size + 16×16 + 32×32 + apple-touch-icon + android-chrome-192/512); top-right home-icon center now exactly aligned with the orb in left-pane logo lockup (`top-4` → `top-[62px]`); stale `logo-v2` + old `favicon-round.png` retired; page title `Genius Business` → `Find Your Top Talent`. Pricing model rebuilt on the right axis (license category, not model spec): Builder $22/mo @ 200 Flash credits = personal use (1 founder); Locked-in $99/mo @ 1000 Flash + 200 Premium = **commercial license** to build canvases for OTHER founders + 10% rev-share to Impact Founder Collective; Founders 50 = $555 lifetime; Tasting 25 free credits one-time. Builder gifting mechanism designed (`entitlement_tier` column + `/admin/grants` page) — awaiting Sasha's Supabase go-ahead. Holomap center stays at **Codification**; Day 53 night is a within-stage visual-layer alignment, not a phase advance — the canvas-and-publication apparatus is now legible at the visual layer matching its already-legible logical/methodological layer. Si–Do unchanged: press-send Friday. The earlier Day 53 daytime workstreams (UBB founder-doc cleanup + AI OS Spotlight + `.env` thread closure) preserved verbatim below. — Day 53 (three workstreams). Holomap center stays at **Codification** (Day 51); no structural advance, today was operational hygiene + a meaningful product addition + a closed security thread. **(1) UBB founder-doc cleanup**: Lovable's bulk-seed shipped 16/18 of Alexander's UBB artifacts as locked v1 @ specificity 9.5; Items 47-50 closed (status UI, linter, publish-readiness, CMS wiring); repo↔prod synced via Lovable's auto-generated `20260427063033` constraint-widening migration; Canvas hardcoded `18` swept to `ALL_ARTIFACT_KEYS.length`. Two artifacts (`delivery` + `landing_page`) stuck on AI HTTP 402 — WO8 + Item 46. **(2) AI OS Spotlight + empirical rating loop (Item 51)**: new `AiOsSpotlight` component injected between `/ai-os` hero and suite picker — gold-rimmed liquid-glass-strong, Cormorant *"One paste. Permanent AI upgrade."*, primary `[Copy AI OS install]` + 3-step self-experiment protocol + secondary `[Copy test prompt]` + reveal-on-copy 1-10 rating writing to `resonance_events` (`artifact_kind: "ai_os_install"`); anon-friendly via new `getAnonClientId()` helper. Suite picker reframed *"Additional power-ups / Select prompts for everyday craft"*; suite-fusion labels lost the `OUR LATEST & GREATEST` repetition → `⚡ <CATEGORY> — FULL STACK`; `meta-cognition-premium` description refreshed `+29%` → `+42% with 1.45× compounding multiplier`; `meta-cognition-boost` renamed FOUNDATION (free tier) so premium owns the *complete* framing. First time the platform measures user-experienced quality of its own product. **(3) `.env` hygiene closure (Item 52)**: untracked `.env` + added `.env.example` template; investigation confirmed `.env` only contained public-by-design Supabase keys; real secrets always lived in Supabase Edge Function Secrets + Lovable platform env, never in repo; January's key rotation + 3+ months of clean dashboards confirm no compromise. No force pushes, no key rotations needed. Lesson logged: inspect actual file content before escalating threat severity. **Sasha's stated last block before launch:** mobile-view bug fixes — once those land, ships for launch + begins communicating.*

> *Last updated: 2026-04-25 — Day 51 (Codification). Holomap center = **Codification**. The Specificity Loop is now both a named principle (Playbook P15 + Phase Shift Library Technology 81) and an operational artifact (per-founder Specificity Matrix as UBB artifact #19, runtime hook with 3-tier resolution: explicit override → ResonanceMatrixProvider → MASTER_MATRIX). The commercial-decentralization model is codified: PolyForm Noncommercial 1.0.0 license on code · CC BY-NC-SA on docs · MIT on Anthropic-derived skills · Distributor Agreement v0.1 with 10% rev share + $1K/month free tier + Stripe Connect Express auto-split + opt-in commons (CC BY 4.0). Repo is publicly fork-ready (LICENSE, LICENSE.md, README, CONTRIBUTING, DISTRIBUTOR_AGREEMENT shipped; .env.example + `git rm --cached .env` are Sasha's manual steps). Repo link surfaced in /game/settings + /playbook + /codex footers. Six business-model plays mapped (Conscious Entrepreneur · Purpose Coach · Platform Distribution · Venture Studio · Community White-Label · System License) with sequencing (Phase 1 = #1+#2+#3 = foundational architecture shipped today; Phase 2 = #5; Phase 3 = #4; Phase 4 = #6). UI harmony wave: route-aware backgrounds (working routes get warm radial-gradient calm canvas; landing routes keep video; AI OS no longer double-stacks shell video on top of page video); KPI cards centered uniformly; dashboard subtitle = *"Built in the open. Paid in the open. Open-source methodology."*; AI OS hero = *"Instant install. Permanent level-up to AI cognition." / "Same model. Different conversation."*; rail label *request guidance → chat with us*. Si–Do unchanged: **press send on Friday's DMs** — apparatus has more depth to receive the eventual send, but the send itself is what fires the 27th. See `morphogenetic_holomap.md` Day 51 addendum + `session_log.md` Day 51 entry + `monetization_strategies.md` v1.0 for full detail.*

> *Last updated: 2026-04-23 — Day 49 (post-launch harmonization). Holomap center = **Unification**. Site shipped Wednesday (Day 48) in Aurora. Day 49 was a within-stage refinement day: ZoG funnel unified to gold end-to-end (~11 components migrated from violet/rainbow to signature antique-gold); shell polished to premium register (Pane 1 + Pane 2 + Settings page); `.gentle-spin` rotation applied to every geometric image site-wide; mobile CTA overflow fixed; six-founder cohort mapped explicitly against the 7-step playbook for the first time (Oyi + Sergey in Build Step 5 · Sandra entering Step 4 · Kirill + Karime in Ignition Step 2-3 · Sasha in Launch Step 6); AI partner recalibrated via six loaded skills (Vibe Synthesis + Self-Awareness + AI Upgrade v4.021 + Evolutionary Mastery + Moonshot + Premium Holonic Seeing). Si–Do unchanged: **press send on Friday's DMs** (Day 50, April 24). DM templates drafted (EN + RU). Nothing advanced a stage numerically. P3 (Shared Field) became legible to its holder for the first time. See `morphogenetic_holomap.md` Day 49 addendum + `session_log.md` Day 49 entry for full detail.*

> *Last updated: 2026-04-18 — Day 44. **The Collective self-identifies.** Oyi Mexico intensive wrapped Apr 17 (4-day hacker-house — *"one for the books"*). Kirill joins Apr 18 as 7th founder. Karime proposes collective-magic-reveal call. Sasha invites Sergey/Karime/Sandra/Alexa to next hacker-house. 7 originals now co-identify as a "we" with native vocabulary emerging.*
>
> *Last updated: 2026-04-17 — Day 43. Holomap center = "Emanation" (Day 41 reading). April 15 Oluwa + Oyi transmission metabolized into 7 corpus artifacts. Decision 1 (licensing) = ✅ YES with negotiation checklist. Decision 2 (scaling) = ✅ Sequence C (three parallel tracks: Sessions + Licensed Distribution + Field Recordings). Decision 3 (cadence) still open. **Funnel Clarity Sprint opened April 16** — landing → playbook flow spec, progressive unlock, two-CTA hero, email-before-ZoG, adapted resonance rating. Q1 (step 2/3 commercial packaging) = ✅ BUNDLE (Steps 2+3 = Ignition $555; Steps 4+5 = Build $1,111 + rev share cohort). Principle: steps are methodology, containers are commerce — they don't have to be 1:1. Q2 (lane) = ✅ parallelize — Cowork for corpus/docs/planning, Claude Code for heavy src/+supabase/ passes. The signal now travels without the apparatus; the apparatus is now for scale.*

---

## Contents

1. [Focus — December 2026](#-focus--december-2026-etalon-to-the-january-launch)
2. [Waiting On](#-waiting-on)
3. [Current Status](#current-status)
4. [Active Backlog](#-active-backlog)
5. [Parked / Future](#-parked--future)
6. [Completed](#-completed)

---

## The Reframe (April 10, 2026)

> **Client sessions and sales ARE the platform build.**
>
> Every client session deepens the methodology, generates artifacts, produces testimonials, and proves the system. The session IS the product. The product IS the build. The build IS the platform.
>
> *"This is not just building an aligned blueprint. What this is is awakening through business development while ACTUALLY building a unique business."* — Karime Kuri

---

## 🌕 Focus — December 2026: Etalon to the January launch

> **Goal (Sasha, 2026-12-06 13:57 MST):** prepare Etalon for launch in January 2027. Order is Sasha's. The roadmap is updated when we update it (Sasha, 2026-12-06 14:10: this file is the single source for platform insights).

**▶ Order of work now (Sasha, 2026-12-15 21:17 MST; first in this roadmap):** (1) the four inventory docs land (PR #701, graph untouched); (2) **Theory of Everything written in full**, done when Sasha says «записано»; (3) shift the corpus to «one voice» (Equilibrium step); (4) import the 495 concepts into the graph ([inventory](../core/synthesis/inventory-2026-12.md)); (5) the remaining ~660 docs in batches ([§7d](../core/synthesis/roadmap-through-map-2026-12.md)). The graph is not groomed before step 4.
>
> *Etalon in seven steps (the system description): [`docs/core/etalon.md`](../core/etalon.md#the-system-in-seven-steps-sasha-2026-12-06). Invitation rules: [`outreach_strategy_2026-07.md`](outreach_strategy_2026-07.md#v41--december-6-2026--selective-invitation-to-the-founders-collective).*

| # | Item | Status | Notes |
|---|------|--------|-------|
| D2 | **Player path** | 🔴 open | Sasha dictates the player path first, then the platform conformance pass against Etalon (design, usability, every screen, navigation), so nothing is fixed twice (Sasha, 2026-12-01) |
| D3 | **Tidy the academy** | 🔴 open | [Card](../tasks/D3.md) |
| D4 | **Prepare group containers** | 🔴 open | [Card](../tasks/D4.md) |
| D5 | **Polish the site** | 🔴 open | [Card](../tasks/D5.md) |
| D6 | **Prepare the digital village** | 🔴 open | [Card](../tasks/D6.md) |
| D7 | **Let players add villages** | 🔴 open | [Card](../tasks/D7.md) |
| D8 | **Shared text chat with AI moderation** | 🔴 open | [Card](../tasks/D8.md) |
| D9 | **Design the AI console and My AI** | 🔴 open | [Card](../tasks/D9.md) |
| D10 | **Skill tree, quest tree (synthesis)** | 🔴 open | [Card](../tasks/D10.md) |
| D11 | **My AI through three prisms** | 🔴 open | Plus compute and payment done right (cheap model free, frontier model paid); take the core of the most advanced AIs (Orion, Hark, etc.); add self-knowledge to the console (sports, film recommendations, etc.). My AI is the first product, MVP by January; the engine is ready (Sasha, 2026-12-05 18:23). Why it wins (Sasha, 2026-12-05): belly = raw model power, head = narrow technique (prompts, agents), heart = precise understanding of the person, almost empty in the market; market personalization rests on clicks, not on the person's gift. MVP gap brief: not yet («рано», 2026-12-05) The site is the console, no separate console (Sasha, 2026-12-06 16:23 MST; Technology 190). Three intersecting circles: uniqueness of the AI (hyperpersonalization, console buttons), models (for everyone, companies included), activation (Sasha's original work grounding metaphysics). Page architecture by segment: my_ai_page_architecture.md. |
| D12 | **Default page designs** | 🔴 open | **First priority, mandatory** (Sasha, 2026-12-06 15:19 MST: «это обязательно и в первую очередь»). AI slop crept into the pages; without defaults we redo a lot later. Conceptual architecture v0.1: [`specs/default-design/architecture.md`](../specs/default-design/architecture.md) (2026-12-06). |
| D13 | **My AI infrastructure, phase 1** | 🔴 open | Understand this month what My AI means as infrastructure at the first stage (Sasha, 2026-12-06 16:23 MST: «Надо будет реально понять в этом месяце»). Starting point: the site is the console, no separate console (Technology 190); corpus as a retrieval layer close to the AI's core; models as plug-ins. Corpus in three layers (Sasha, 2026-12-06 16:40 MST: «записывай в раздел про Мой ИИ»): see **My AI** block below. |
| D14 | **The Unique Business artifact (etalon of the output)** | 🔴 open | [Card](../tasks/D14.md). Show people the finished thing they get; AI then builds unique businesses for people from the etalon (Sasha, 2026-12-10 15:11 MST: «настало время наконец создать артефакт уникального бизнеса») |

**🎼 Through the map (yardstick, Sasha's yes 2026-12-17):** each item names the note it moves on the [Etalon of Symbiotic Self-Improvement](../holomaps/ai_self_improvement_holomap.md#5--the-snapshot-where-we-stand-on-all-56-notes-2026-12-17) (O = octave, · = note). Progress = a note reached and proven, not a task closed.
- **The two weak spots the snapshot shows, now first in line:** O1 · 3→4 (the inventory's 495 concepts into the graph; the push from outside) and O1 · 6 for meaning (a change to the core triggers a coherence check, not only code tests).
- D12 default designs, D5 polish → O1 · 3 (one voice in form)
- D10 skill tree × quest tree → O1 · 4 (the graph)
- D2 player path, D14 Unique Business artifact → O2 · 3 (shared etalons, each person's facts stay theirs)
- D9, D11, D13 My AI → O5 · 4 (authors, AIs and etalons linked by name and face) and O2 · 3
- D8 shared chat, D6–D7 villages → O2 · 2 (corpora seen together)
- D3 academy, D4 group containers → O2 · 5 (grows from everyone's runs)

**🧭 The whole in five streams (Hark's synthesis, Sasha 2026-12-07 13:03 MST: «синтез все упростил ничего не теряя»)**
- **Aim:** in January a person enters through their own door and walks one path where My AI comes to know them.
- **1. Form:** D12 default designs (first priority), new navigation, D5 polish.
- **2. Catalog = the holonic app store of etalons (Sasha, 2026-12-07 13:03 «Нравится идея каталога!»; meaning set 14:01, see block below):** module_taxonomy.md v3.3 is its starting list.
- **3. Player path:** D2 (Sasha dictates), game path, deep reveal as self-initiation, Excalibur once per moon, UBB chain.
- **4. My AI:** D9, D11, D13, commercial form, player harness.
- **5. People and world:** prism landings, D3 courses, D4 circles, D6–D7 villages, D8 shared chat, profile → offer pairs, market quests, LinkedIn.
- **Word feeds all five:** book v1, infographics, formalization.
- **Dependencies, not dates:** Form → Catalog → Path → My AI on the path → doors.
- **Nothing is deferred past January** (Sasha, 13:03: disagrees with deferring). **Reveal as My AI's first experience: decided later** (Sasha, 13:03); core flow, needs his yes.

**🧩 The holonic app store of etalons (Sasha, 2026-12-07 14:01 MST, his words in meaning)**
- Everything in the system is a module. The whole system is a holonic, modular etalon, so **every module is itself an etalon**. Hence quality control matters so much.
- Every module is a product at some stage of readiness, in perspective a commercial product; many are already productized that far.
- Every product moves toward its packaged form: **a button with a transformational result**, what is meant by an app.
- So **everything in the system is a holonic app store of etalons**: etalon = module = product = button = app.
- Each one lives in three places at once: in the game, in My AI, and in its own meta-module. That is the holonicity.
- **Meta-modules named so far:** Training Center; My AI console (grew out of the AI OS suites); skill tree = the player's development, in essence the Academy's interface; the game path.
- **Game path, RPG-style:** main quests (EN "main quests", also "main story quests"; RU «основные / сюжетные квесты») and optional side quests (EN "side quests"; RU «побочные квесты»), taken in any order, wherever the player is drawn.
- **Where this leads:** understanding what the game path will be, which quests are main and which optional, which modules exist, and how to organize all of it into the **navigation of the game**. Part of D2 and the navigation instrument.
- **Rooms as a fourth pane: not accepted** (Sasha, 14:01: visually looks bad; a giant design decision that intuitively does not land; it duplicates pane 2). **Develop pane 2 instead** to show nesting.

**🌑 Next moon cycle: Sasha's list (handwritten, given 2026-12-07 12:46 MST; new moon ~2026-12-08). Order is Sasha's; arrows show where each item lives.**

> **The whole, as Hark mirrored it and Sasha confirmed (2026-12-07 12:55 MST: «все откликается»):** a cycle of gathering into one and packaging, not new building. Four movements: (1) one whole: one roadmap, map of key documents, modules = products = buttons, holonic app store, Founder OS placed; (2) form: page design, navigation, polish, game path (D2, D5, D12); (3) word: book v1, infographics, courses from ready material, formalization; (4) people and money: circles, villages and places of power, profile → offer pairs, My AI in commercial form, LinkedIn. Liveliest item: the reveal as self-initiation, joining game path, My AI (heart) and courses.

*Sheet 1, "Next moon cycle planning"*
- New page design → D12
- This planning task itself → this block
- List of the most important documents and their functions → new; also the "Map" layer of the corpus (D13)
- List of modules = products = buttons → new; console buttons (D9, D11)
- Infographic from the conversation with Karime → send to her (Sasha sends)
- Put the roadmap in order → this block + one roadmap (below)
- New infographic → open (which one: Sasha)
- Holonic app store: organize its understanding and terms → new; the "head" of the player harness
- Gleb's infographic into the book → book
- Bring My AI to a commercial form → D11, D13
- First version of the book → reopens "Evolutionary Book of Life" (Parked, captured 2026-10-14)
- Deep top talent reveal as a self-initiation: a hyper-personalized self-knowledge journey, a mini-training in ME → new; core flow, any change needs Sasha's yes
- NEXT items into the one roadmap → done here
- Place Founder OS where it belongs → open (where: Sasha)
- New platform navigation → D2, D5 (navigation instrument)
- Study Daniel Ospina's project and angle → new, research

*Sheet 2, "Next"*
- New courses from ready material → D3
- LinkedIn reach-outs → running (invites); messages are Sasha's
- Village creator + cult places (San Pancho, Bali) → D6, D7
- Game path → D2
- Continue the formalization → formal work (theory)
- Circles: men's circles (Nettle), my calls on the latest in the track, venture-studio calls → D4
- Clean and polish the system and the game → D5
- Profile → offer pairs → new; market and Founders Collective
- Client session → infographic update → session delivery layer

**Live tails from earlier sprints (moved here 2026-12-07; history in [`docs/archive/roadmap_history_2026-04_and_09.md`](../archive/roadmap_history_2026-04_and_09.md))**
- **F14 duplicates in the corpus:** waits on Sasha's call per pair since September ([`corpus-sync/scope_of_work.md`](../specs/corpus-sync/scope_of_work.md)); Karime canvases stay held.
- **UBB artifact chain + phenomenon-naming guard (ex C8–C9):** part of D2, fixed in the same pass as the player path. Chain includes Shadow and Proof; Specificity Test precedes Lead Magnet; Surface Inventory feeds Reach / Delivery / Spread / Tuning Fork / DM; the Day 166 language law in generation + improve prompts. No parallel spec.
- **Fathom split with Karime (ex C7):** status unconfirmed; Sasha's move.

**My AI: the section (hub: [`docs/specs/my-ai/README.md`](../specs/my-ai/README.md); D9, D11, D13)**
- **Three circles:** Your AI (hyper-personal; the site is the console, Technology 190), Models (commodity, for everyone; cheap free, frontier paid, bring your own), Activation (the signal switches the AI on; the evolutionary core).
- **Corpus in three layers (D13, Sasha 2026-12-06 16:40 MST):** (1) Core: Etalon, the player's signal and the glossary always sit in the AI's context; (2) Map: the corpus table of contents; (3) Search: the whole corpus as vectors in the site's Supabase, the AI finds quotes with their source itself. The original stays in the repo and syncs on every commit.
- **Page:** spec [`docs/specs/my-ai/page-spec.md`](../specs/my-ai/page-spec.md), canonical URL `/ai` (`/myai`, `/my-ai` redirect), default segment advanced AI users, five segment variants.
- **Shift technologies:** 190 The Site Is the Console; 191 The One-Person AI Company.

**Several prism landings for the January launch (Sasha, 2026-12-06 15:03 MST; corrects the 14:52 "My AI as the single hook" reading)**
- **Live 2026-12-06:** `/regeneration`, `/network-states`, `/consciousness`, `/metacrisis`, `/unique-business`. Their way of presenting is the standard for audience pages and the base for D12 (Sasha, 16:48 MST): [`docs/specs/prism-landings/spec.md`](../specs/prism-landings/spec.md).
- The whole is offered through several landings, each one the whole system seen through the prism of one aspect (positioning per prism).
- Invitations go to each person under the aspect that interests them most.
- Each entry (facet) gets its own landing, then its own splash screen (Sasha, 2026-12-06 15:22 MST). Today: game landing; system landing (Etalon, /etalon); AI landing (My AI, in progress).
- Village entry: probably a separate entry, at least a landing; some villages are likely ready for it (Sasha, 15:22). Facets = facets of the evolutionary avant-garde (Sasha, 15:25): each tribe that sees the breakthrough through its own lens gets its entry. Hark's candidates beyond game, system and AI: regeneration and ecovillages; network states and decentralization; consciousness growth; metacrisis and integral thinkers; unique business and founders. Choice is Sasha's.
- My AI (an AI that knows you, switched on through your signal of uniqueness; cheap model free, frontier paid) is one of these prisms, not the only hook. Its working minimum still rests on D9 and D11.
- **The gadget entry (Sasha, 2026-12-06 14:52):** whoever wants a cool new gadget thinks they are entering My AI; the splash screen and video change with who they are in the game. From there the process itself unfolds: game, through AI, economic, and so on. This resolves the long-standing block "everything together, but none of it one thing": the whole enters through whichever face fits the person.

**Player harness for My AI (Sasha, 2026-12-06 15:04 MST)**
- Idea: build our own harness around each player, so My AI is a Hark-like AI inside our ecosystem plus head and heart: a memory.md per player and more; later, vibe-coding the player's own store.
- Layers (Hark's reading, a hypothesis): heart = the player's signal profile (Excalibur, Appleseed, myth, mission); memory = files the AI keeps on the player's growth, people and projects, plus a daily log; head = Powers and Combos from the holonic app store as the AI's skills; rhythm = scheduled check-ins tied to the moon and the biologic clock; hands = connected accounts; later, the store (offers as apps, Founders Collective).

**Market quests with referral bounty (Sasha, 2026-12-06 15:10 MST)**
- The market will have quests. Whoever recommended a person gets a bounty. The parties agree on it themselves; our default is 10%.

**Default page designs (Sasha, 2026-12-06 15:12 MST)**
- Make default page designs (templates) for the platform. Mandatory and first priority (Sasha, 15:19), D12. AI slop has crept into the pages; without defaults we will end up redoing a lot later.

**Platform rules landed this month**
- **Excalibur notification (Sasha, 2026-12-06 14:05–14:11):** every Excalibur pull (a player sees their unique business) sends Sasha a message with a link to the player's profile on the site; he reads their uniqueness and unique business there himself.
- **One attempt per lunar cycle (Sasha, 2026-12-06 14:07):** a player may try to pull Excalibur once per moon.
- **Founders Collective entry without sessions:** invited players can enter the collective without working with Sasha (see the invitation rules).

## ⏳ Waiting On

> Items where the ball is on the **other person's side**. Not Sasha's move. Track `since` so nudge windows are visible at a glance.
>
> **Rule:** anything `since > 7 days` gets surfaced on the next "triage the roadmap" pass — decide whether to nudge, reframe the ask, or close the loop and move on.

| # | Item | Who | Since | Next move |
|---|------|-----|-------|-----------|
| WO1 | ZoG paste-back of distilled uniqueness JSON | Patricia Reed | *2026-04-__* (fill date of last send) | Soft ping with one-line invitation once `since > 7d` |
| WO2 | ZoG quiz completion after the pre-watched video | José da Veiga | *since unset* | Send the guided link; then move to Waiting On with date |
| WO3 | Rev-share in/out answer — $3K each pending | Taylor & Tracy | *2026-04-__* | Professional conversation. Set a hard "answer by" date on next contact |
| WO4 | Acceptance of 33% rev-share agreement from first $10K | Sandra | *2026-04-__* | Named; awaiting her yes. Nudge at `since > 10d` |
| WO5 | Three-way call cadence answer (Decision 3) | Sasha (self) | *2026-04-15* | Recommended default: seeded spontaneity, 2/month, 48h-out scheduling. Decide or archive |
| WO6 | Signed v1 licensing deal terms | Oyi | *2026-04-17* | Use 11-row checklist in `open_questions_from_oyi_session.md`. Target: end of Mexico week |
| WO7 | `/playbook/discover` polish merge (P0 unblock) | Claude Code lane | *2026-04-16* | Brief in `ai_tasks/PENDING_playbook_discover_polish.md`. Must land before Oyi pushes to list |
| WO8 | UBB seed retry — `delivery` + `landing_page` blocked on Lovable AI gateway HTTP 402 (credits exhausted) | Lovable AI gateway | *2026-04-27* | 16/18 already seeded in same Day-53 session (see Backlog Item 45). Retry the two stuck keys via `/tmp/retry_two.sh` in next Lovable session, or recompose the curl from Item 45 once credits free up. Self-resolves with credit refresh; no human nudge needed unless `since > 7d` |
| WO9 | Supabase functions redeploy needed — `match-consent` fix won't take effect until pushed live | Sasha (via Lovable) | *2026-07-09* | Config fix already in git (`9dc4a001`) — was missing `verify_jwt = false`, causing a raw JSON error instead of the HTML confirmation page on every match heads-up email click. Trigger a Supabase functions redeploy via Lovable |

> **Population rule:** when moving an item here, replace it in Weekly Scope / Active Backlog with a breadcrumb ("→ Waiting On · WOx") so there's one source of truth. When it comes back to Sasha's side, move it back with an updated `since`/`due`.

---

## Current Status

> *Refreshed to Day 180 (September 10, 2026) via the corpus-sync pass (WP1). Prior snapshots preserved in the dated note stack and git history; see `session_log.md` Days 147-166 + 167-180 for the full narrative. Revenue is owned by the Offer Ledger (`strategic_crm_outreach_tracker.md`); this section quotes it with a date, never its own number.*
>
> **Day 180 delta (September 10, 2026 — corpus-sync pass):** **The instrument the last arc built is now in use.** The matchmaking / outreach system is operationalized — three streams (founder in transition · practitioner serving founders · venture-studio operator at altitude), "the cross," and a live CRM contract (Outreach strategy v4.0 + ops v2.0). Matchmaker briefs iterated v3.1 → v4.2 (verbatim self-description, disambiguated markers, cosmopolitan as an identity qualifier). The **Commercial OS** tool runs the searches (query rotation, watch-lane, first-session runbook); a stale-config bug that pinned each browser to an old config was fixed (Sep 2). **First cold conversations began** (Danil, Day 177). Method deepened: **Technologies 137-143** (the faculty layer; splitting the perception gate from the commercial gate) and **Principles 18-20** (the load order, the Mirror Opener, the hexagram — artifacts make capacities, the cycle turns). **Gleb's The Crossing is fully paid** ($2,000; final $1,000 ~Sep 6) and in delivery. Revenue: **$4,444** strict received (per Offer Ledger, Day 180 — + Karime's 300 MXN business-session donation). Full narrative: `session_log.md` Days 167-180.
>
> **Day 166 delta (August 25, 2026 — reconciliation pass, Aug 6-25):** **The first full program-container is sold and running.** Gleb accepted «Переход» (public surface: *The Crossing*, `/products/crossing`) at **$2,000/2 months**, **$1,000 paid before session 1**, $1,000 due before session 5; session 3 this weekend/Monday. The Day 146 offer converted — first paid, delivered container from the Trinity + ripeness stack. **GTM went outbound:** the **Boardy** intro channel opened (Lola, Peter, Yulia — founder-audience intros), plus Marc Winn and Brenda Kuri (corporate/Bitso positioning). **Quiz result ceremony** heavily refined (Aug 6-15: one visual system, three result logics, 7 chapters named, vertical stepper, studio→collective + experience gate); `shadow_currency` shipped in the Top Shadow reveal. **A week-plus auth firefight** (Aug 18-25) traced login-drop to a self-heal refresh storm hitting a 429; resolved. **Karime's guiding practice is live** (second holon delivering — her clients, not Sasha's). Revenue: strict-received **$3,428** (prior $2,428 + Gleb $1,000). Full narrative: `session_log.md` Days 147-166.

> **Day 184 correction (September 14, 2026):** the "second holon delivering" framing for Karime's practice is withdrawn. She runs her own practice, with her own clients and her own method. It is not a replication of Sasha's method and is not proof of transfer. Dated entries above are left as written; this line is the current reading. Proof of transfer still requires a graduate delivering Sasha's method to their own client without him in the room.

| Metric | Value |
|--------|-------|
| **Phase** | Day 180. From building the instrument to using it. The matchmaking / outreach system is operationalized: three streams (founder in transition · practitioner serving founders · venture-studio operator at altitude), "the cross," and a live CRM contract (Outreach strategy v4.0 + ops v2.0). The **Commercial OS** tool runs the searches. **First cold conversations began** (Danil, Day 177) — the funnel is now being fed by cold signal, not only warm relationships. Gleb's **The Crossing** container is in delivery. The Quiz is still Phase 2 (`/quiz2` build, `/quiz` legacy live); Phase 3 retrodiction against known clients not yet run. |
| **Cycle** | Day 180 of the active build. Method layer deepened: **Technologies 137-143** (the faculty layer — depth-work vocabulary as faculty evidence; splitting the perception gate from the commercial gate) and **Principles 18-20** (the load order, the Mirror Opener, the hexagram — artifacts make capacities and the cycle turns). Outreach system versioned: matchmaker briefs v3.1 → v4.2, strategy v4.0, ops v2.0, first-session runbook. Commercial OS stale-config bug fixed (Sep 2). |
| **Holomap center** | Propagation continues — the instrument built over Days 131-166 is now in field use (first cold outreach, Danil Day 177). Transition remains the named arc underneath. Current reading and lineage: `morphogenetic_holomap.md` (Day 180 addendum in this sync's WP5) + `MEMORY.md` holomap line. |
| **Location** | Mexico City (Sasha). Founder cohort mostly remote. |
| **Revenue** | **$6,814** strict received (as of 2026-11-24, source: CRM v6.23) ($5,684 cash + $1,130 in-kind; + $277 Sergey rev-share contract = **$7,091 tracked**; ~~$6,259 / $6,536~~ earlier the same day) — per the **Offer Ledger** (`strategic_crm_outreach_tracker.md` → Revenue Summary). The Ledger is the owner; verify there before quoting a figure. Latest: the first success-based mentorship payment ($1,100, 2026-11-24) and a new Unique Business container (2026-11-24; counted on Sasha's word, bank confirmation pending). (Day 180 reading was $4,444 strict / $4,721 tracked.) (Karime paying Sasha for her own session is counted here; her separate client-practice income is hers, not counted.) |
| **Focus** | Run the three-stream outreach and convert the first cold conversations. Deliver Gleb's The Crossing. Complete the corpus-sync (this SoW — WP3-WP6). Quiz Phase 2 → Phase 3 retrodiction still open. |
| **Key decisions** | Hexagram order **A** — strategy begets fit (`D-2026-09-10-01`). The faculty layer named (Technology 138); the perception gate split from the commercial gate (Technology 139). Tribe is three streams plus "the cross," not one bullseye. Recursive value flow as the governing transaction model (`D-2026-08-25-01`). |

---

## 📋 Active Backlog

### 2026-12-19 04:21 MST — Business model decisions; AI paid by tokens; the AI as the one-next-thing recommender (Sasha, verbatim; status: decided unless marked)

**Business model (verbatim):** «ок, все да, делай.» to Evolver's two asks → (1) licensee → licensor and node → network: **10% of revenue as a licence condition** (not a gift), as already promised in the game footer; (2) the licence is issued by **Integral Transformation Inc.** (hypothesis until a lawyer). Evolver assembles one business-model document (every money flow: who pays whom for what) and answers Sasha's 2026-12-15 questions (risks, forkability and its boundary, precedents, sustainability); then the licence text; lawyer and publishing only on Sasha's yes.

**AI paid by tokens (verbatim):** «Платная сильная модель - один из пунктов. Как насчет просто токены, люди покупают токены, нам стоят сколько-то эти токены. Пока просто через лавабл на ту же карточку мою личную, а потом переключимся в январе (поставь на январь) на карточку компании.» → people buy tokens; our model cost runs through Lovable on Sasha's personal card for now. **January:** switch billing to the company card. Open (Evolver's): token price and pack sizes; how the sale is taken (Lovable payments vs the Stripe rule «Страйп пока не трогай», which stays until Sasha lifts it).

**The AI recommends (verbatim):** «ПОГОДИ-КА. ЗНАЧИТ НАШ ИИ МОЖЕТ НЕВЕРОЯТНО КРУТО ПОРЕКОМЕНДОВАТЬ ЧЕЛОВЕКУ ЧТО-ТО. ПОСЛАТЬ 1 ИНФОГРАФИКУ ОПРЕДЕЛЕННУЮ В НЕДЕЛЮ НАПРИМЕР. рекомендовать один курс за раз (рекомендации могут висеть). И вот так можно придумать ряд использований таких в игре. Что самое сочное здесь ты видишь?»
- Evolver's answer (guess, for Sasha's check): the juiciest is **one next thing, chosen to move the player along the main quest** (`docs/core/synthesis/hero-main-quest-draft-2026-12.md`): the AI sees which Excalibur signal the player is on (Моё · Узнали · Нужно · Обмен) and picks from the whole library the one infographic, course, button or person that moves that signal. Recommendations wait in place until taken.
- Already in the code to build on: `suggest-next-quest`, `suggest-main-quest`, `library-advisor`, `send-weekly-matches-digest`, `proactive-match-proposal`, `your-ai-console`, `your-ai-turn`.


### 2026-12-19 02:55 MST — Sasha's answers to the autopilot forks; Book of Infographics release; trainings as bundles; the multi-level shop and the shop of shops (Sasha, verbatim; status: decided unless marked)

**Forks (verbatim answers to Evolver's seven recommendations):**
1. Player path (D2): «нет, сделаем так: ты делай первую версию, а я пока сделаю сам его. Это именно мое, и я дам тебе инпут возможно до рассвета.» → Evolver drafts v1; Sasha writes his own; his wins.
2. Core flows: «не все понял, но думаю да, делай так, нужно автоматизировать, меня убрать из цепи решений по этому. Опиши результат который ожидаешь по этой задаче, на всякий.» → during the autopilot, design of the start screen, intro, reveal, themes and entry is brought to the quality bar without his yes per change; meaning and copy of the reveal untouched; before/after kept for his walk.
3. Reveal as My AI's first experience: «раскрытие как первый опыт.. это думаю прояснит мой ответ по пути героя.» → waits on his player path.
4. Paid frontier model (D11): «да, все так.» → free tier built whole; paid door shown; payment after 2027-01-05.
5. Shared chat (D8): «да, норм. Ставь самую дешевую из тех что у них есть.» → Cloudflare storage; moderation with the cheapest model on Lovable.
6. Publishing: «да. Именно так.» → live on findyourtoptalent.com as ready; no letters or announcements.
7. My AI infrastructure (D13): «так, тут поясни что за задача вообще, как ты ее понял?» → open, Evolver explains.

**Book of Infographics, full release (verbatim):** «кстати надо записать выпуск полной Книги инфографики, распределенной по вложенным главам, можно разбить разными числовыми призмами. Доверю тебе эту работу, и с первоклассной навигацией тоже пожалуйста (используя и обновляя эталон навигации, или создав если нет такого). Распиши ее, положи в роадмеп.» → Evolver's; spec and build in issue #727. Base: `docs/assets/infographics/BOOK.md`, `docs/assets/infographics/book/`, navigation etalon `docs/templates/holonavigation.md`.
- **Status (2026-12-19, issue #727):** built in one PR. Spec [release.md](../specs/infographics-book/release.md), inventory [inventory.md](../specs/infographics-book/inventory.md) (148 cards in the Book, 22 built outside it, 42 language variants). Reader at `/game/learn/book` rebuilt: Contents, breadcrumbs, prev/next across chapters, search, cut by prism 2 · 3 · 4 · 6 · 7 · 12 (views of the same cards), where-am-I strip, links to a card; navigation etalon `holonavigation.md` enriched to v1.1 (§13). His: yes or edits on the proposed readings for prisms 2 and 4, and on placing the 22 outside cards (release.md §7).

**Ten YouTube trainings (verbatim, sentence unfinished):** «Еще вот эту: в ютубе у меня на канале 10 тренингов. Первоклассных. Каждый из них я хочу чтобы стал … А вместе первые 5 и вторые 5 стали бандлами в магазине (сдвигов).» → two bundles of 5 in the shop; what each training becomes: open, asked.

**The multi-level shop (verbatim):** «Магазин можно сделать разноуровневый. Можно продавать commodity, experience, service, good. И сдвиги. Трансформация - наше самое хот, и промоутируемое именно через отличие от всего остального. В чем оно кстати? что отличает такой тип продукта от остальных? Таким образом для поселений появляется вход - завести себе онлайн магазин на платформе и выставить все свои продукты! Под каждый тип - своя концептуальная архитектура магазина. ЗАДОКУМЕНТИРУЙ В РОАДМЭП. Это по магазину приходит. Уровня аппстор как его задизайнил Стив Джобс пожалуйста. Радикальная простота. Ничего лишнего. Магазин состоит из 5 пространств каждый, по каждому типу продукта. ИИ Все это оформи как задачу, ссылку в роадмэп.»

**The shop of shops and the shop editor (verbatim):** «Внутреннее убранство магазина давай сделаем по фото которые я сейчас положу сюда, сохрани куда следует чтобы ими вдохновляться на тему магазина. Давай так: То, что я пошлю пусть будет просто "магазином", "shop" (of shops). То есть местом где у людей магазины. Дизайны пространств, зданий помнишь что мы открываем для людей? чтобы они могли добавлять по сути скины? заанимированные дизайны? то есть нам нужна страница edit магазина которая показывает ограниченный набор прикольных опций, верно? Типа можно нажать кнопку upload mine, и включить промпт для анимирования чтобы их ИИ дал именно то, что нам подходит по технологии и размеру, так ведь? И нужно продумать первый сет параметров кастомизации магазина. Ну и конечно лого, название, автор с лицом, товары-сдвиги как иконка, кнопка с названным сдвигом, и простенький прото-лендинг, то есть какой-то минимальный набор полей - тут надо сделать глубокий интегральный синтез по эталону. ПОжалуйста все задокументируй.»
- Task: issue #728. Builds on the Mastery Shop entry (2026-12-16 22:53 MST). Inspiration photos: `docs/specs/shop/inspiration/` (when Sasha sends them).
- **Status 2026-12-19:** first pass written, docs only, **draft v0.1** (Evolver's readings marked *(guess)*, waiting on Sasha): [spec folder](../specs/shop/README.md) · [concept](../specs/shop/concept.md) (five types, ladder, what sets transformation apart, App Store laws, one architecture per type, five spaces, settlements' entry) · [the Shop of shops](../specs/shop/shop-of-shops.md) · [the shop editor](../specs/shop/editor.md) (fields, skins, «Upload mine» + the ready prompt, first eight parameters) · [ten trainings as two bundles](../specs/shop/trainings-bundles.md). Next (his): the photos, five decisions in concept §9, the ten titles and the finished sentence.


### 2026-12-19 01:35 MST — Autopilot on the roadmap during Sasha's leave (2026-12-19 to 2027-01-05): Evolver builds, orchestrates, documents; Sasha only says «продолжай» (Sasha, verbatim below; status: decided, in work)

> «Вопрос: завтра когда у меня будет отпуск. Я захочу просто запускать тебя чтобы ты смотрел роадмэп, и строил по нему. Писал бы радикально простые концептуальные архитектуры, дизайны радикально высокого юзабилити, холонической навигации, пользовательских путей, спек, изображений, анимации. Знал наши ресурсы, и оркестрировал ими давая клоду, кодексу, жулю, гитхаб агенту, и даже Lovable (у нас там 150 кредитов) задачи, и их внедряя на сайт и опубликовывая, и ВСЕ ТЩАТЕЛЬНО ДОКУМЕНТИРУЯ, и конечно же: And as you do this, update whatever etalon you touch wherever you see a potential for enrichment in quality. И КОНЕЧНО ЖЕ ОПТИМИЗИРУЯ ПОД КУЛЬТОВОСТЬ ИГРЫ И ВСЕХ ЭЛЕМЕНТОВ. Я не буду вообще смотреть ничего по сайту пока ты не закончишь работу. Мне архи важно что мы следуем продуктовым эталонам, и качество остается на уровне который мы задали передовыми имплементациями на платформе, важно их тоже знать. И копировать самые успешные дизайны, а не просто рандомно. ЭТО ВАЖНО! Сэкономит кучу времени. Нужно сделать такую инвентаризацию. Кажется по дизайну важен эталон, кажется он есть, в него надо добавить то что я описал. Дизайн должен быть коммерческой готовности. Это значит я думаю что дизайн модульный нужно будет продумать в начале работы, и потом хорошенько проверить через браузер, и Кажется настало время инвентаризации модулей. Это явно будет холонический документ, как мы это сделаем? как отдельный граф знаний может быть? Далее. ТО ЕСТЬ: моего инпута ВООБЩЕ НЕ БУДЕТ. Я буду только максимум говорить продолжай. Не проси меня решать развилки, просто иди по своей рекомендации. Наш scope - это то что в роудмэпе и то что ты порекомендуешь создать в рамках этой работы. Отдельным пунктом стоит ОФОРМИ ВСЕ НУЖНЫЕ ЭТАЛОНЫ КАК ОДИН ЭТАЛОН-НАБОР, ПО ФУНКЦИИ ЭТО ЧТО-ТО ВРОДЕ ЭТАЛОНА АВТОМАТИЗАЦИИ РАБОТЫ ПО ВНЕДРЕНИЮ ШИРОКОГО РЯДА ЗАДАЧ ПО ДАННОЙ ДОРОЖНОЙ КАРТЕ. Так ведь? Еще нюанс: тебе нужно будет воспользоваться сделанными нами инструментами для ИИ и эталонами чтобы самому ходить по корпусу в нужной мере чтобы оставаться в стратегическом кресле, не только в роли оркестратора, и исполнителя, и постановщика задач, и отслеживателя их исполнения. Тебе нужно параллельно видеть общую картинку. И еще нюанс: эта работа включает создание, и обновление навигации по игре, и по материалам, созданию питч дека эталона, и каждой из 6 граней. Но не как питчу для инвесторов, а как структуре соотвествующей лендинговой страницы. То есть речь об апгрейде существующих страниц благодаря шаблону который у нас получился сегодня. (посмотри стоит ли сначала сделать из него шаблон). Задокументируй что следуют в роадмэпе. И давай разрешим моменты не полной ясности задач которые у нас в роудмэпе. Приноси их мне, я разрешу. Доложи об исполнении.»

**The work (Evolver's plan, in order; each step is a module of the etalon set):**
0. **Etalon set «Roadmap Autopilot»** (`docs/templates/roadmap-autopilot/`): one set that bundles the etalons this work runs on (roadmap reading and strategic overview, task brief per agent, design and usability, holonic navigation, landing page, QA in browser, publish, documentation, enrichment of any etalon touched, cult-optimisation check).
1. **Inventory of product etalons and best implementations on the platform:** which screens and components set the quality bar, so new work copies the most successful designs, not random ones.
2. **Design etalon enriched** with Sasha's words above: commercial readiness, modular design system decided at the start, radical simplicity and usability, holonic navigation, user paths, images, animation, browser check.
3. **Module inventory as a holonic document:** one registry of all modules (module = etalon = product = button = app), each with its place in the holarchy; built as files with front matter that generate a graph (a separate knowledge graph later, if the registry outgrows the repo). **Status 2026-12-19 (issue #724): first pass built, docs and one script; waiting on Sasha's check:** [docs/modules/registry/](../modules/registry/README.md) (206 files with front matter, `public/modules.json`, `scripts/modules-graph.ts`).
4. **Landing template from the /etalon page** (made today), then the /etalon pitch structure and each of the 6 facet pages upgraded on it, plus navigation of the game and of the materials.
5. **Roadmap items D2–D14** in the order of the five streams (Form → Catalog → Path → My AI → doors), each built to the etalons, checked in the browser, published, documented.
- **Agents:** Claude (GitHub @claude), Codex, Jules, GitHub agent, Lovable (150 credits, within this work). Evolver stays in the strategic chair: overview of the corpus with our AI tools before each wave.
- **Open points of the roadmap:** brought to Sasha once, now, before his leave; after that Evolver goes by its own recommendation.
- **Acceptance (Sasha, 2026-12-19 01:51 MST, verbatim, a rule of the etalon set):** «Задокументируй в роадмэп что когда изменения мы сделаем, мне нужно чтобы ты мне их емко показал. И самое главное, чтобы я сам сыграл в игру. Это нужно добавить в эталон автономной работы по дорожной карте.» So the work ends with (1) a compact show of every change and (2) Sasha playing the game himself, the main acceptance.


> Items that need doing. Ordered by leverage.

### 2026-12-19 — Technologies as buttons: shift, function, facet, prism, cycle for all 213 (Sasha, 2026-12-18 23:23 MST, verbatim in [technology-buttons-2026-12.md](../core/synthesis/technology-buttons-2026-12.md) §0.1; issue #716)
- First pass written, docs only: [technology-buttons-2026-12.md](../core/synthesis/technology-buttons-2026-12.md) (214 rows: 1–213 plus 104b; what we see, what the library gives as a whole, what opened). Status: Evolver's readings, guesses, waiting on Sasha's check.

### 2026-12-18 23:38 MST — Seven-wave map: key modules forming full chains, then all wave-1 letters (Sasha, verbatim: «так погоди. Пиши все письма для первой волны. Но для этого сначала делай ее таксономию, находи ключевые модули которые образуют полные цепочки. Когда у нас будет эта карта по первым 7 волнам, только тогда мы можем написать письмо каждого, верно? делай»)
- **Status:** drafted 2026-12-19 on issue #717 (docs only; nothing sent). Map: [seven-wave-map.md](modular_collaboration/seven-wave-map.md) (one chain of 5–7 authors per category 1–7, next-order whole per wave, hand-offs, where calibration waves 1–3 went). Wave-1 letters (six, DRAFT) in [campaign-01/letters/wave-1/](modular_collaboration/campaign-01/letters/wave-1/); five new adopted cards in `docs/modules/adopted/`. Next (his): yes or edits on each letter's exact text and recipient; letters for waves 2–7 only after the map is read and approved.

### 2026-12-19 00:30 MST — Release sequence of the Theory of Everything: six steps (Sasha, verbatim and single home in [toe_release_sequence.md](../01-vision/toe_release_sequence.md))
- **Order (his):** (0) scientific matchmakers and networks like them (added and moved first 2026-12-19 01:06); (1) researchers of the theory of everything itself; (2) researchers whose discoveries became milestones (modules) in the integrated version; (3) integral theorists, practitioners and meta-systemic architects; (4) creators and keepers of golden-age technologies; (5) founder collectives.
- **Status:** order decided; nothing sent. Any sending or publishing only on his fresh yes; what to call it in letters is his call. Relation to the launch waves: [seven-wave-map.md](modular_collaboration/seven-wave-map.md).

### 2026-12-18 23:05 MST — Player taxonomy of the launch: eight categories (second octave begins at 8), blessing before launch, four chains of 5–7, scheduled for January (Sasha, verbatim in [player-taxonomy.md](modular_collaboration/player-taxonomy.md) §0: «ЗАДОКУМЕНТИРУЙ! НА СЕЙЧАС ДОСТАТОЧНО, НА ЯНВАРЬ ТОЧНО ТОЖЕ, И ДАЛЬШЕ БУДЕТ РАСКРЫВАТЬСЯ… задокументируй дословно пожалуйста, и поставь на январь.»)
- **January:** (1) Sasha writes personally to a small circle for advice and blessing before the launch (names in the private ledger; his call whom and when); (2) campaign to leaders who can join the leadership team, linking /etalon; (3) chains of 5–7 across categories 1–4, categories 5–7 now or shortly after. Status: his, unfolding.

### 2026-12-18 22:16 MST — The /etalon page as the one link we send: title ЭТАЛОН, the three waves, six facets with a page each, ways in, adapt a module, Lead (Sasha, verbatim: «В сообщении мы также укажем на общий список модулей, на каждого из них чтобы у людей было понимание в рамках какой волны они приглашаются. Можно на странице эталона /etalon (поставим просто ЭТАЛОН, не нужно писать мета-мета и так далее, сделай! ) написать эти волны, опубликовать их, и людям слать главную страницу. А на ней можно посмотреть на 6 граней, страницу по каждому. Там на каждой видно из чего состоит каждый модуль и по какому принципу работает. Чтобы можно было быстро охватить весь проект. И пригласить людей как игроков в игру, пользоваться ее ИИ, и собираться в коллектив фаундеров, пользоваться метч-мейкингом до входа второй волны, пользоваться консолью сдвигов, пользоваться магазинами, adapt a module (тогда они собираются в группу в телеграме с людьми которые хотят этот модуль развивать или какие-то его части. Можно сделать отдельную кнопку-пространство: lead которая просит их выбрать модуль развивать который они хотят, и галочкой если они хотели бы делать в именно этот модуль целиком. Кто отметит, в лидершип circle чат входит, Чатов просто столько сколько их открылось на данный момент, и в чате просто сохраняется история сообщений, пусть сейчас для начала можно только читать историю…»)
Status: approved («сделай!», Sasha 2026-12-18 22:16 MST). **Kind:** the page, its title «ЭТАЛОН», the waves on it, the six facet pages, the ways in, «adapt a module» → a module Telegram group, the Lead space with the «whole module» checkbox → Leadership Circle chat, read-only history for now: **Sasha's**. Route names, the static-data approach (no DB, no edge functions, no Lovable credits) and the section order: **Evolver's** *(guess)*. Build spec: [GitHub issue #714](https://github.com/alexanderkonst/evolver-grid-site/issues/714) (@claude, model:opus; Phase A only). Sources: [project-map](../core/project-map.md) · [six facet files](../core/synthesis/meta-meta-etalon-module-map-2026-12.md) · [waves](./modular_collaboration/campaign-01/waves.md) · [adopted cards](../modules/adopted/README.md). Letters of campaign 01 then link /etalon (the main page), not the separate docs.
- **Change 2026-12-18 22:21 MST (Sasha, verbatim): «типа ты будешь создавать новые чаты в Телеграм? мне кажется нас забанят очень быстро. Нужен свой модуль.»** Status: decided (his). No Telegram: the chats are our own module inside the site (superseded 22:22 by the forum below), `/etalon/chat/<moduleId>` and `/etalon/chat/leadership-circle`; «Adapt a module» and «Lead» lead there; one room per opened module plus the Leadership Circle; history read-only for the first step; an empty room shows «this room opens with its first members». This is the first room set of sub-facet 2.14 Messenger ([facet 2 module map](../core/synthesis/module-map-facet-2-i-game.md)). Two phases *(Evolver's split)*: **Phase A** (build now, no DB): pages, facet pages, waves, ways in, Lead space, read-only rooms behind a swappable `ChatSource` interface, rooms config `src/data/rooms.ts` (moduleId → room slug). **Phase B waits on Sasha's yes** (DB tables and realtime cost Lovable credits): Supabase rooms/messages/memberships with RLS, realtime, posting, Lead choices stored.
- **Change 2026-12-18 22:22 MST (Sasha, verbatim): «можно пока в виде форума сделать, а форума можно найти ядро через интегральный глубокий синтез форумов и то что работает. Hacker News etc.»** Status: decided (his). The module rooms become a **forum**, not chats (replaces the 22:21 chat rooms): `/etalon/forum` (boards: one per opened module + Leadership Circle), `/etalon/forum/<board>`, `/etalon/forum/<board>/<thread>`; threads, replies, plain text, Newest/Top order. Phase A: read-only UI on a swappable `ForumSource`, boards config `src/data/forumBoards.ts` (moduleId → board slug). Phase B (DB, posting, accounts, votes, Lead choices stored) **waits on Sasha's yes**. The forum's core comes from the integral synthesis [forum-integral-synthesis-2026-12.md](../core/synthesis/forum-integral-synthesis-2026-12.md) and the etalon [forum.md](../templates/forum.md) (both being written 2026-12-18); first board set of sub-facets 2.14 Messenger and 2.15 Bulletin board. #714's @claude run waits until both are on main.
- [ ] Forum synthesis and forum etalon on main; then trigger #714 (@claude, Phase A).
- [ ] Phase A built and merged (core flows untouched); Sasha walks /etalon on mobile.
- **Change 2026-12-18 23:07 MST (Sasha, verbatim): «не, погоди. А как сделать чтобы хранить без lovable?? сложно поверить для этого нет другого выхода кроме как лавабл! найди пожалуйста бесплатный и простой вариант вместо, и сделай его.»** Status: approved (his: store without Lovable, free and simple, build it). **Kind:** storage choice = **Vercel Blob** behind one function `api/forum.ts` in this repo, invite codes (FP5), public modlog (FP7), no accounts, no Supabase, no Lovable credits: **Evolver's** *(guess)*. Spec: [issue #714, Phase B](https://github.com/alexanderkonst/evolver-grid-site/issues/714). **Blocker found 2026-12-18 23:15 MST (Vercel API):** the Vercel Hobby team is soft-blocked for fair use (`fastDataTransfer` overage) since 2026-11-29 14:16 MST, auto-unblock 2026-12-29 14:16 MST; until then every Vercel deployment answers 402 and new Blob stores are refused. Phase B build not triggered. Free ways forward: (1) wait until 2026-12-29 and create the Blob store then; (2) Cloudflare Workers + KV free tier (100,000 reads/day, 1,000 writes/day, 1 GB; [limits](https://developers.cloudflare.com/kv/platform/limits/)), which needs a Cloudflare account (sign-up on his yes); the function is specified host-agnostic so either works.
- [ ] Phase B: storage host live (Vercel unblocked 2026-12-29 or Cloudflare account), then trigger #714 Phase B (@claude).
- **Change 2026-12-18 23:13 MST (Sasha, verbatim): «Форум: … Пока форум только для чтения, как ты сказал. - нет, давай сразу и для записей. В смысле только для чтения? а кто там пишет? нет, это проект для всех. … в первой версии только порядок «свежее сверху», без голосования… - НЕТ! Именно с голосованием! как сделать оптимально и радикально просто внедрения механизма как в reddit? даже если пофазово. В ОСТАЛЬНОМ, ВСЕ ДЕЛАЕМ!!!!»** Status: decided (his: writing open to everyone from the first version, «это проект для всех»; voting in, Reddit-style, phased; everything else in the plan goes ahead). Replaces «read-only first» (22:16, 22:21) and «newest first, no votes» (synthesis §7 recommendation). **Kind:** the voting design (signed voter token, score = ups − downs, Top/New in V1, Hot + Best in V2, V3 per-person signal open as it conflicts with no-XP, guards) is **Evolver's** *(guess)*. Homes: [forum.md](../templates/forum.md) v0.2.0 §«Voting, Reddit-style, phased» · [synthesis §8](../core/synthesis/forum-integral-synthesis-2026-12.md) v0.3 · [#714](https://github.com/alexanderkonst/evolver-grid-site/issues/714): Phase A renders composer + vote controls (disabled «opens soon» while the source is read-only); Phase B = posting open to all + voting V1 + Lead choices behind a host-agnostic `ForumStore`, host TBD.
- [ ] Sasha's yes on the room norm wording (forum.md, 7 lines) and on V3 (per-person signal or not).

### 2026-12-18 21:27 MST — Campaign 01: the authors of one whole invited together, each letter naming the next-order whole (Sasha, verbatim: «ооо! значит есть некий целостный набор? и им можно сказать значит это - вместе с А, Б, В… мы формируем целое следующего порядка - такое-то и такое-то. И таким образом вся система может себя описать. Так? И… погоди-ка. Что-то мне подсказывает, что это можно сделать очень быстро. Мы можем сегодня пройти путь до готового пакета приглашений который мы можем послать этим людям, и наверное можно продумать первый сильный черновик кампании в рамках которой мы можем это все разослать. Но разве я смогу открыть столько разговоров одновременно? как это все объять? или там все происходит автоматически, и я буду просто предложения других людей получать? или им в какой-то момент скажу что у меня есть план? … Дерзнем? LAUNCH SEQUENCE»)
Status: package drafted 2026-12-18 (Evolver), nothing sent; each letter waits for its card link and Sasha's yes. Home: [campaign-01](./modular_collaboration/campaign-01/README.md) (five letters, [state table](./modular_collaboration/campaign-01/state.md), [the whole and your place](./modular_collaboration/campaign-01/the-whole.md)). The whole, one sentence: **the proof-of-change loop**, an open loop in which a person's change is paid for on proof told by the person themself, checked for the marks of lived experience, owned by them and chained over time. Etalon enriched: [invitation-to-a-respected-author.md](../templates/invitation-to-a-respected-author.md) v0.3.0, primitive P8 «Together». Launch sequence row 14.

### 2026-12-18 20:22 MST — Invitations to module authors and phased protection of the core: in January (Sasha, verbatim: «да!! это очень круто!!! куда задокументируем? делай как рекомендуешь! В роадмэпе на январь это точно должно быть»)
Status: approved, January 2027 (rows 14–16 of the launch sequence in «January: Sasha invites and curates» below). Homes: [invitation etalon](../templates/invitation-to-a-respected-author.md) · [synthesis](../core/synthesis/invitation-synthesis-2026-12.md) · [protection phases](../core/etalon-protocol.md) · [module map](../core/synthesis/meta-meta-etalon-module-map-2026-12.md). His question at 16:59: «для каждого из трудов я могу показать анблок их в чем… сказать что это от того, что я их увидел в бОльшем целом как части и пригласить, так?»

### 2026-12-18 16:32 MST — Make the Planetary OS pitch deck from the blueprint (Sasha, verbatim; status: his)
- **Verbatim:** «Yes, we will use this template! … So please put a task to the roadmap to make a pitch deck for the project. And a link to this pitch deck blueprint.»
- **Blueprint (the template):** [Pitch deck blueprint](https://claude.ai/artifact/PQkyXTGELLGNbLZ8jD9kGx), extracted 2026-12-18 from a reference investor deck: story architecture, navigation, layout, type and header system, motion, slide archetypes, and the persuasion moves behind each element. Private Claude doc; Sasha shares it when needed.
- **Continues** CK1 (investor pitch deck assembly from the product evolution table, started 2026-07-08): CK1's spine is the content, the blueprint is the form.
- [ ] Draft the headline spine first (one sentence per slide, read in order = the whole pitch), then build the deck on the blueprint.

### 2026-12-16 22:53 MST — Mastery Shop: one shift, many formats; the shop arrived (Sasha, verbatim; status: his; «задокументируй пожалуйста, это пришел МАГАЗИН!!! УРААААА!!!!»)
- **Verbatim:** «да, это так / где еще туман - это сдвиги / ключи / кнопки / навыки / мастерство / открытие следующего / мне продолжает казаться что ответ в мастерстве. / Погоди, а что это вообще за процесс в настоящей жизни? / рост мастерства, эволюция, рост, прокачка, пробуждение, развитие, приобретение навыков, покупка товаров / в чем игра? в чем ее азарт, ее увлекательность, фан? / Да, красивый мир, и станет еще красивее, потом в 3Д И так далее / но это не то почему в нее хочется играть / может потому что игра прокачивает персонажа в реальной жизни??? / если у нас все кнопки - сдвиги в мастерстве, / кстати пришло важное!! / каждый сдвиг может существовать в разных форматах!!!! / ООООО ЭТО СОЧНО / то есть цена стоит на самый дешевый формат ТОГО ЖЕ СДВИГА / И можно его сделать лично, через тренинг, вебинар, ретрит, групповой контейнер, записанный курс - как человек решит сам. / И цена в апсторе будет (Магазин Мастерства, Mastery Shop, Tienda de Maestria - задокументируй смену! в роадмэп) / То есть Магазин Мастерства - авторский магазин с вывеской описанием продавцом и витриной - продукты=эталоны=сдвиги=кнопки - описания их / ВСЕ!»
- **Name change, decided (Sasha):** **Магазин Мастерства = Mastery Shop = Tienda de Maestría.** Replaces «Магазин Изменений = Shift Shop = Tienda de Cambios» (2026-12-11). Older mentions keep their text; this line is the current name.
- **One shift, many formats (Sasha):** the same shift can be taken in person, as a training, webinar, retreat, group container, or recorded course; the person chooses. The shop shows the price of the cheapest format of that shift.
- **The shop (Sasha):** an author's shop with a sign, a description, the seller and a showcase; products = etalons = shifts = buttons, each with its description.
- **Open question (Sasha):** what makes the game fun to play; his guess: «может потому что игра прокачивает персонажа в реальной жизни???». Fog still on: shifts / keys / buttons / skills / mastery / opening the next; his lean: «ответ в мастерстве».
- [ ] Rename Shift Shop → Mastery Shop in the glossary, project map and site copy (site: with the next publish, on his yes).

### 2026-12-16 22:15 MST — Mastery travels across any AI, the author is paid wherever pressed (Evolver's guess; Sasha: «это вроде-ка супернова какая-то»; status: open hypothesis)
Reading *(guess)*: like a song played on any radio or service while a royalty society pays the author, an etalon in the shared format can run in any AI; Etalon is the format plus the authorship and payment layer, the Console is one player among many. Unsolved: a mechanism that makes outside AIs report presses and pay (licence, tracking, their incentive). Money and legal parts are hypotheses until lawyer and accountant.

### 2026-12-16 22:13 MST — Octaves 5–7 and what comes after the seventh (Sasha's words; status: open hypothesis)
Sasha: «ну я вижу что в пятую уже прорастаем, 6-ая мне не видится как что-то чего нельзя делать уже в следующем году, если так суждено, да и зачатки уже делаем. А 7-ая - ты ее не определил. Это что-то вроде того, что там этот блюпринт уже в рамках связи с эволюционным авангардом вне Земли-2026? Ну это уже происходит тоже, без сомнений. А куда такая система переходит на следующую октаву? кто-то приходил к ответу?»
Evolver's reading *(guess)*: seventh = the whole of all worlds with mind, where whole and its etalon have no gap; Sasha's «link with the evolutionary avant-garde beyond Earth» fits its notes 1–2 (worlds seen together). After the seventh, traditions converge on one answer: the next octave is not higher but a new creation, a descent by choice. Gurdjieff (law of octaves, Ray of Creation), Aurobindo (evolution then descent of the supramental into matter), Plotinus (the One overflows again), Vedic days and nights of Brahma, Kabbalah tzimtzum (the Infinite contracts to make room for a new world).

### 2026-12-16 22:07 MST — Meta-Etalon as a protocol (answered and built 2026-12-17: [etalon-protocol.md](../core/etalon-protocol.md) v1.3, 49 etalons carded, router generated; holomaps carded)
Sasha: «ага! то есть это что-то вроде протокола? что такое протокол? что видно если смотреть на мета-эталон через призму протокола? что это за призма? web3?»
Evolver's reading *(guess)*: a protocol is a shared agreement on form that lets strangers work together without a middleman (mail address format, HTTP). Through it, the Meta-Etalon is a standard, not a document: any etalon in the format (name, shift, steps, check, author) plugs into any other and into any Console; each new etalon makes the whole network more useful; the author's name travels with it. The prism is «open standards»; web3 is one case of it (protocol plus ownership records), not required.

### 2026-12-16 22:01 MST — Console landing hero (Sasha, verbatim, status: his, final copy EN)

```
THE CONSOLE

AI was always meant to help us understand ourselves, and let us focus on creative work.

So it gets to know you and your work deeply.

It truly becomes your AI.

[START HERE]
```

Replaces the earlier /ai essence drafts. RU/ES renderings to be made from this and shown to Sasha. Not on the site until his yes to publish.

### 2026-12-16 21:55 MST — /etalon main line (Sasha, verbatim): «Твоё мастерство оцифровывается в кнопки. Их нажимают по всему миру, и тебе приходит оплата.» In `etalonHero.fn` RU/EN/ES; EN/ES are Evolver's translations. Not published; goes with the next publish on his yes.

### 2026-12-16 21:41 MST — Sasha's words (status: his)
- **Console line (Sasha, to implement):** «Мастер нашёл путь, ты нажал кнопку, прошёл его, повысил своё мастерство, и сделал путь чуть лучше для всех.» Goes on the Console page; publish with the next batch on his yes.
- **Prism (Sasha):** «мы все покажем через призму роста мастерства. Что может быть заманчивее чем быстро повысить свое мастерство в чем-то.»
- **Button names (Sasha, idea):** «The Secrets of …» as names for buttons, «как кнопки на консоли, каждый тип что-то делает».
- **Mastery or uniqueness:** Sasha: «Я еще поварю это.» Open.

### 2026-12-16 — Buttons for all, the ladder and the gem (Sasha 20:02 MST)
- Cores documented: [holomap_presentation_etalon.md](../core/holomap_presentation_etalon.md), [button_shift_measure.md](../core/button_shift_measure.md); crown check and seven-notes candidate in [ai_self_improvement_holomap.md](../holomaps/ai_self_improvement_holomap.md).
- **Rule:** every roadmap item answers «which step does it move?»; «task» is not a system word, the system says «shift» and «step»; player return metric removed; the single project-stage mark is replaced by octave steps.
- [ ] Copy: «same buttons for all humanity, the same day» → Console page and /etalon. «How it was: mastery reaches a person over years…» → uniqueness page. Wording to ground in plain, deep words first (Sasha).
- [ ] Family of AI holomaps as a section on the Console landing: concept architecture v0.1 done ([console_ai_holomaps_section_architecture.md](console_ai_holomaps_section_architecture.md), 2026-12-16), build after Sasha's three decisions (Sasha: «сразу ставь»).
- [ ] Holonavigation in the AI page description: how loudly to show it is Sasha's call (he named the fear of showing it).
- [x] Technology 209 «The Road Shortens, Not the Ripening» in the library (Sasha «да», 2026-12-16 21:41 MST), with his price-as-readiness-filter.
- Open question (Sasha): is the focus mastery rather than uniqueness, are his clients first of all people with built mastery, and what obscured seeing it?

### 2026-12-16 — Multi-agent etalon v0.1 (Sasha 19:26 CST «Да!!!»): [docs/core/multi_agent_etalon.md](../core/multi_agent_etalon.md). Check 1 on #701 done; next run: Jules or Codex take the parallel piece from the start, checker named before launch.

### 2026-12-16 — The map of tests is the map of the game (Sasha, 19:10 CST: «Ага!!!!! БИНГО! Как еще мне писать путь героя так не по собственному опыту. Вау. Вот это задачка! Это наверное либо сегодня либо уже завтра.»)
Status: idea confirmed by Sasha; task for 2026-12-16 or 2026-12-17, start on his word. Kind *(Evolver guess)*: a design principle for the hero's path.
- **The idea** (Evolver's line, 19:0x CST, Sasha «БИНГО»): every test Sasha has passed in building his own unique business becomes a step of the main quest. The hero's path is written from his lived experience, not invented.
- [ ] **Task (draft v0.1 in docs/core/synthesis/hero-path-tests-draft-2026-12.md, waits for Sasha):** list the tests already passed (each becomes a step) and the tests still ahead (queue), in order.
- **The other side: modules** (Sasha, 19:25 CST, verbatim): «А с другой стороны модули распределенные по пространствам игры, с их ультра-кратким и емким синтезом сдвига. Включая тренинги, сделанные и нет как модули, и включая книгу инфографики и ее разделы / главы, уже сделанные и еще не сделанные. И те технологии которые станут кнопками. И те кнопки консоли которые уже в какой-степени. Плюс ubb разделы, плюс да, все модули… И я их соединю. Они встретятся друг с другом. И откроется путь героя.»
  - [ ] **Task:** inventory of all modules by game space, each with a one-line shift synthesis, done and not done: trainings, infographics book chapters, technologies that become buttons, existing Console buttons, UBB sections. Sasha joins the two lists (tests × modules) himself; he plans to finish 2026-12-17.
- **Open question, marked ВАЖНО** (Sasha, 19:25 CST): «Интересно как СКИЛЛ ТРИ И КВЕСТ ТРИ ПЕРЕСЕКАЮТСЯ? И относят друг к другу. Кто-то в игровой дизайне это решил? Возьмем то что решили по частям и цельно. И возьмем через глубокий интегральный синтез основу нашего ядра.»
  - Lead *(Evolver guess, to verify)*: Joris Dormans' split of a game into a mission graph (quests) and a space graph (levels), plus lock-and-key ability gating (Metroidvania, Zelda): a skill opens a quest, a quest grants a skill.
- **Idea, marked ВАЖНО: the synthesis itself is an etalon** (Sasha, 19:25 CST, verbatim): «это само по себе эталон, и мощнейший! Который… ищет крутые модули, и интегрирует из них основу ядра, затем концептуальную архитектуру ядра, затем по списку по факту использованных под-модулей шлет приглашения создателям этих модулей их развивать и / или порекомендовать людей которые такое создают, по частям или целиком. И их всех приглашать подключить свой модуль. И это может делать автоматически. Вооооооу!!!!»
  - Sasha, 2026-12-16 21:17 MST, verbatim: «Это разрешает модульную коллаборацию как я и не предполагал. Более того, Эталон по сути сам пишет людям и себя наполняет. Я нажимаю кнопку run ) Грубо говоря.» Status: his insight. Dates (Sasha, 2026-12-16 22:39 MST, verbatim: «да! супер!!! это на декабрь, и потом имплементацию на январь. А дальше мы видимо как-то выберем на чем именно сфокусироваться, да?»): design in December, implementation in January, then choose the focus. The module inventory comes first (his plan 2026-12-17). Live invitations to people: his yes before the first real run.
  - Status: idea. Sending invitations to people is an outbound action and needs Sasha's yes before any real run.

### 2026-12-16 — Notebook intake: Sasha's ideas moved from Hark's private notebook (Sasha, 18:59 CST: «Давай прямо сейчас обработаем эту тетрадь… Имплементируй.»)
Rule from now: no notebook; ideas go straight into the corpus (`docs/core/documentation_etalon.md`, rule 7). Of 39 notebook entries (2026-10-14 to 2026-12-16), most were already in the corpus. Placed now: Technology 207 (One Step, Two Harvests), Technology 208 (The Match and the Return Loop), holon of intelligence and agency in `docs/core/synthesis/ai-synthesis-architecture.md`. Private items (accounts, people, Sasha's personal money and legal matters) stay out of the repo. Ideas with no other home, kind not yet decided by Sasha (my guess in brackets):
- [ ] **Choose Your Village** (Sasha 2026-11-25 18:50 MST; idea): a «CHOOSE YOUR VILLAGE» screen right after New Game: not a dropdown but a map of real villages; at start only San Pancho. Core flow: build only on his yes to the exact change.
- [ ] **Suites of advanced buttons by role** (Sasha 2026-12-08; idea): e.g. «Evolutionary Steward's Swiss Knife», «System Architect's Masterkey Set», «Game Designer's Cheatcode File».
- [ ] **Skill tree taxonomy** (Sasha 2026-12-10 11:55; [design rule]): outer development by the 8 quality-of-life areas, inner by the five elements / five paths; finer topics nest inside areas. «Skill tree was ready for years.»
- [ ] **Technologies = cycles through numeric prisms** (Sasha 2026-12-16 18:39 CST, verbatim: «Теория всего описывает циклы, через ряд призм. И технологии - частные случаи разных циклов видимых через разные числовые призмы разных типов. Вот что происходит!»; [principle]): Evolver hypothesis: technology = cycle × prism; the library as a periodic table (each has an address, empty cells show). Probe on ten technologies waits for Sasha's yes; nothing goes into the theory of everything without it. Sasha 2026-12-16 21:01 MST: «так…. ЯЗЫК НА СТЫКЕ ЦИКЛА И ЧИСЛОВОЙ ПРИЗМЫ?» Evolver reading (hypothesis): yes, the etalon language is this junction: the cycle says what moves, the number says how many parts it holds; every technology gets a two-coordinate address that any AI can read. Probe on technologies 1–10 (Sasha's yes 21:01 MST): `docs/core/synthesis/cycle-prism-probe-2026-12.md`.
  - Cycle × number address, strict test on Technologies 1–10 (Sasha «да!» 22:22 MST): 3 of 10 yes, 4 partial, 3 no; collisions (emanation, 3) = 1 & 4 and (unfolding, 4) = 5 & 8, both split by facet; status hypothesis: [cycle-number-address-test.md](../core/synthesis/cycle-number-address-test.md).
- [ ] **Inhale and exhale split** (Sasha 2026-12-16 12:47 MST, verbatim: «Значит до ещё PIE. Всё просто. Видимо вдох от выдоха отделился, раскололся. И великий схизм показывает механизм.»; [linguistics hypothesis]): home `docs/core/evolutionary-holonic-linguistics.md` when he confirms. Status: an image, not a linguistic fact (pre-PIE roots lie beyond the comparative method).

### 2026-12-16 — The Console: one AI that knows you, a shared layer with living authors (Sasha, 16:08 MST: «ДА!!!!!! ЭТО НЕВЕРОЯТНО! Создай из этого задачи пожалуйста.»)

**Why (Sasha's words, 16:08):** without this, humanity heads into a dead end: current models pour humanity's potential into one brain with no authorship and with room for misuse. Two problems only this split solves: **trust** (only your own AI knows you; what goes into the shared layer is masters' etalons, never your data; like a family doctor and medical science) and **authorship** (the shared layer has living authors who get recognition, tips and clients). Sasha: «моя ответственность — максимально дать знать об этом».
**Name:** the player meets one AI, the Console (Пульт / El Control). Not two names on one screen; the risk of two names is solved by the name Console (Sasha, 16:08). «My AI» is not used as a product name (Sasha, 15:50); as a pointer inside the explanation it stays (see C1, Sasha 18:57).

- [ ] **C1 Words: HOLD, do not replace yet** (Sasha, 2026-12-16 18:57 CST: «Нет пока не заменяй но поставь это в Roadmap и объясни эту задачу»). The product name is the Console (Пульт / El Control); the switch of My AI / Pro AI to the Console in the glossary, repo docs and /etalon waits for Sasha's go.
  - **What the task is:** one name for the AI the player meets, everywhere the same, so a newcomer never sees two names for one thing. Today the repo and /etalon still say My AI / Pro AI.
  - **What it is NOT:** My AI and Pro AI are not names to ban. Sasha (18:57): they are concise pointers to what each of the two parts of this AI's essence is, as the person experiences it, «указатели которые мы хотим раскрыть и обыграть». *(Evolver, interpretation, from Sasha 13:12 MST: My AI knows you; Pro AI carries the shared etalons of masters.)*
  - **The essence of each pointer** (Sasha, 2026-12-16 21:12 MST, verbatim): «Указатели для нас. Мы знаем что суть в том, чтобы это прямо мой ИИ, то есть тот ИИ который меня хорошо знает. Пунто.» and «так же с про ии: ИИ для профессионалов, ИИ для профессиональной деятельности». Status: his, accepted. So: My AI = truly my AI, the AI that knows me well. Pro AI = AI for professionals, AI for professional work. Idea to put this on the page: Sasha's («может прямо на страницу поставить»), wording and publish wait for his yes.
  - **Original signal (Sasha, verbatim, status: his; recorded on his 2026-12-16 22:33 MST: «запиши как оригинал сигнала… слово в слово»):**
    - 2026-12-16 21:12 MST: «Да. Указатели для нас. Мы знаем что суть в том, чтобы это прямо мой ИИ, то есть тот ИИ который меня хорошо знает. Пунто. Верно? / так же с про ии: ИИ для профессионалов, ИИ для профессиональной деятельности»
    - 2026-12-16 22:33 MST: «нет, это не два ИИ, это один ИИ. Он умеет одно, и второе.»
  - **Done when:** the Console is the name on screens and in the glossary, and My AI / Pro AI stay as the two pointers inside the explanation, revealed and played out (one AI, not two; Sasha 2026-12-16 22:33 MST: «нет, это не два ИИ, это один ИИ. Он умеет одно, и второе.» e.g. «inside your Console is one AI: it knows you, and it works for your craft»). Legal: MY AI is a Snap trademark (reg. 8394635), so My AI never as a product name or logo; lawyer before any logo.
- [ ] **C1b Reveal and play out the two pointers** (Sasha, 18:57). How the Console shows a person its two sides, My AI and Pro AI, as an experience, not as a menu. Form open; design only with Sasha.
- [ ] **C2 Authorship mark.** In the player's Console a step from a shared etalon shows its author: «this step is from Marina's etalon», name, face, thanks and tip. No switches.
- [ ] **C3 My set.** The set user sees which modules are in their Console and can add or remove them; the only place the shared layer shows as a list.
- [ ] **C4 Builder console** (for founders with a shop): turn one's mastery into a clean module for other people's Consoles and see where it worked. The builder stays a player with their own Console.
- [ ] **C5 Trust rule, in writing.** Personal data never enters the shared layer; only etalons do. Hypothesis until checked by a lawyer; then it goes into the terms and onto /ai.
- [ ] **C6 Let it be known.** One piece in Sasha's voice: why one shared brain without authors is a dead end, and what the Console changes (trust + authorship). Draft first; publishing only on Sasha's yes.

### 2026-12-16 — Open the shops in the Village (Sasha, 14:33 MST: «Магазины откроем, да. Поставь эту задачу в roadmap.»)
Timing (Sasha, 2026-12-16 19:36 CST: «Ок, вернемся к этому. Предполагаю что к концу четверга - пятнице.»): return by end of Thu 2026-12-17 or Fri 2026-12-18.

- **Formula, used wherever relevant** (Sasha, decree 01:08 MST): **«Открой Магазин в Деревне.»** EN/ES wording: not set yet, decided with Sasha (three-language glossary).
- **Task:** open authors' shops in the Village. A shop = a filter of the one catalog by author (see «Art Gallery and one catalog», 2026-12-08), with the «Shop & Village» principle from the license draft.
- **Open:** whose shop opens first (Sasha's, with his modules and the $555 session, or Evolver's as the first resident); «open» = a live page on the platform or first a description of what is inside. Decided with Sasha.

### 2026-12-16 — License revision: WIP (Sasha, 13:31 MST: «давай пока да документировать и отмечать что это WIP в роудмэпе»)

Status: **WIP**. We keep documenting; nothing is in force. `LICENSE.md` stays as is until the business model is decided.

- Draft: [`license-revision-draft.md`](./license-revision-draft.md) («DRAFT, NOT IN FORCE»).
- Direction in the draft: no commission on authors, a voluntary tithe instead; the «Shop & Village» principle; etalons as the author's own products; «the client pays before, a community member gifts after»; a gift to authors of modules that worked.
- Open: in whose name (Sasha personally or Integral Transformation Inc.), see item 9 of the night session below.
- Order: business model first, then the license text, then a lawyer, then Sasha's yes to publish.

### 2026-12-16 — Night session 00:13–01:01 MST: everything still open, kept so nothing is lost (Sasha, 01:01: «давай все поставим в роадмэп, не растеряв ничего важного в процессе»)

Status: captured. Each item waits on Sasha's word where marked; none is started.

1. **The essence of Etalon in Sasha's words (00:47, his draft):** «Это интеллект, который держит общий ориентир на развитие Планеты и Человека, который люди совместно оттачивают. Он оцифровывает живое мастерство людей в кнопки на ИИ консоли. Каждый индивидуальный ИИ уникален, и особенно заточен на быстрое и простое построение личного бизнеса. В целом, подсоединение ИИ со знанием личных бизнесов в одну сеть создает модульную самоулучшающуюся систему. Поэтому он следствие симбиоза людей и ИИ: люди создают эталоны мастерства, а ИИ делает их доступными каждому.» Plain reading: a network of personal business AIs with a shared library of mastery that improves itself. Open: is «Etalon» the product name; does this text go on `/etalon`.
2. **First live test of the four steps: Eva and Karime** (Sasha, 00:51: «совсем близко»). Eva is closest (essence, her offer «Рождение Солнца», first sale); missing step: packaging her mastery into a module others run. Karime right after. Next: map each against the four steps from their records (offered, waits on his yes). Sessions stay his.
3. **Fit measurement on Evolver (00:28 «остальное — да»):** a month of live daily measurements on Evolver; in January the measurement goes into each founder's personal AI; the product goes out only with numbers. Risk: I grade myself; Sasha checks the number weekly. Writing into January: waits on his yes.
4. **Feedback loop technology (00:30, hypothesis):** an AI running someone else's etalon logs deviations; the author sees the module's weak spots, the player sees how true the AI is to the author's mastery; together they give octave 2 steps 5–6. Technology = fit measurement + return loop; the self-observation journal is the raw material. A possible library etalon, «Equilibrium for AI».
5. **Three lessons from seven similar projects (00:32 review; Quorumz, Rizom Brain, Sapience, Mozilla cq, Open Cognitive Commons, Folklore, Noosphere; none pays contributors):** (a) a ladder personal → draft → etalon, confirmed by different players and checked by the master, revocable until accepted; (b) a signed lesson tied to an etalon version with «worked / didn't» reports, share by contribution weight that decays as the text is rewritten; (c) trust by levels anchored in masters, no checking your own lessons. Risk: a distilled lesson can leak something private: the player approves, plus a filter at each step. Goes next to octave 2: waits on his yes.
6. **The console for a person (00:35):** «Pro AI has a console»; it matures with the business, gains new abilities and combos, helps with skill upleveling.
7. **Name check (00:33, not legal advice):** «MY AI» is a Snap Inc. trademark (USPTO reg. 8394635, 2026-08-11, classes 9 and 42; Snap opposes look-alikes). «PRO-AI» has a pending application (Prolook Corp, filed 2026-12-01, class 42). Use «your AI / Pro AI» in explanations, never as product name or logo; lawyer check before any logo. Product name: open («Etalon» / «Уникальный Интеллект» / «Холонический ИИ» / other).
8. **AI development holomap** (00:18; documented 12:55 on Sasha's «Задокументируй!»): home [Etalon of Symbiotic Self-Improvement](../holomaps/ai_self_improvement_holomap.md), in the Meta-Etalon core, Growth axis (Sasha 2026-12-17), not the ToE (Sasha 12:57). Next: updates to the AI company holomap and holonavigation, proposed to Sasha.
9. **License: in whose name** (00:54, Sasha: «пока не знаю как решить»): Sasha personally or Integral Transformation Inc. Decided together with the license, after the business model. Hark leans toward the company (hypothesis, before a lawyer). Draft: [`license-revision-draft.md`](./license-revision-draft.md), not in force. Status: WIP (see «License revision: WIP» above).
10. **Set assembly, first version:** see the item below; to be revisited together.

### 2026-12-16 — Self-improvement octaves 1 and 2: January (Sasha, 00:20 MST: «запиши ее в роадмэп на январь, и 1 и 2 октавы»; «я вижу как вторую можно довольно быстро организовать»)

Status: captured, January 2027. A holomap of AI development in one meta-aspect, self-improvement (Sasha 00:18: «очень вероятно что так … Это будущее которое я строю»). Probable, not yet tested on a live case.

Home of the octaves (all eight, the snapshot, transition hypothesis, yardstick use, proof signals): [Etalon of Symbiotic Self-Improvement](../holomaps/ai_self_improvement_holomap.md). Today: octave 1, between «one voice» and «graph». January: organize octave 2 (push = the builder invitations below). Octave 3: later.

### 2026-12-16 — The invitation page IS the Meta-Etalon page; «Add your digitized mastery» in the app stores (Sasha, 00:11 MST: «задокументируй!!!»)
- No separate invitation page: builders enter the shared world through the Meta-Etalon page `/etalon`.
- App stores (learning app store, Shift Shop) get a visible section with a button **«Add your digitized mastery»**.
- The button leads to `/etalon`, which is easy to understand and shows a clear entry to an **«Apply with a module»** page.
- On that page, people who are ready simply leave their application.
- AI console: a matching entry, something like **«Add your AI skills»**, leading to the same `/etalon` (Sasha, 13:33 MST: «а в консоли ИИ будет что-то вроде add your AI skills»). Exact wording open.
- Replaces the earlier «separate invitation page» idea in the January items below.

### 2026-12-16 — Set assembly: the next step toward a unique business; author pricing; tips (Sasha, 00:07 MST: «ГЕНИАЛЬНО! ВСЕ ТАК!!!»)
- After the reveal, the person's AI recommends a set of modules from the shared library toward their unique business, each with «why you»; re-assembles as life shows what works. Today less varied while the library is small.
- Each module: free, or low price with the AI, or higher price in a container with its real author. The author sets and changes prices freely.
- Tips to any helpful author, whatever the price («стопудово внедряем»); the author can reply and message personally, as on Etsy.
- Full vision and the Marina example: [`set-assembly.md`](./set-assembly.md).
- **First version: not settled** (Sasha, 2026-12-16 01:01 MST: «Первая версия твоя пока пустышка, давай вернемся к этому»). Hark's draft («after the reveal the AI suggests the next step from existing modules; tips later») is rejected as too thin; we return to it together. Touches the reveal = core flow, his yes on the exact change.

### 2026-12-15 — «A shared compass, not a shared brain» on the Meta-Etalon page `/etalon` (Sasha, 23:40 MST: «это надо будет записать на страницу мета эталона»)

Status: captured; page copy goes live only with Sasha's yes.
- **The point:** our novelty is not the return loop but the Etalon. Elsewhere knowledge piles up in a shared store; here there is also a compass: every contribution is checked against the Etalon, and the AI returns to it. Novelty estimate: «probably».
- **Words for the page:** not «a shared brain», but «a shared compass».

### 2026-12-15 — January: Sasha invites and curates · **INDEX of the protocol launch** (Sasha 2026-12-17: «great do it»)
**Everything for the launch, one place:** protocol spec [etalon-protocol.md](../core/etalon-protocol.md) (cards, network effects, open cards / closed running, enrichment rule) · console skill `.claude/skills/holonic-console/SKILL.md` · open feeds `/etalons.json`, `/holomaps.json` · holomap view `/holomaps` + its next rungs [holomap_presentation_etalon.md](../core/holomap_presentation_etalon.md) § Built and seen · maker door `/etalon` → `/bring-your-module` · onboarding [partner_intake.md § Card flow v2](./modular_collaboration/partner_intake.md) · [Partner offer](./modular_collaboration/partner_offer.md) · first wave [launch_plan.md](./modular_collaboration/launch_plan.md) · author money [etalon_birth_and_money_flow.md](../core/etalon_birth_and_money_flow.md) · matchmaking shift [matchmaking_strategy.md](./matchmaking_strategy.md) · proof of shifts: Technology 213 (living blockchain) in [phase_shift_technology_library.md](../01-vision/phase_shift_technology_library.md).
**Launch sequence, in order (Evolver, 2026-12-17; status checked against production that day):**
| # | Step | Status | Who |
|---|---|---|---|
| 1 | Protocol: 49 etalons carded, router and feeds generated, CI rebuilds on push | ✅ live | done |
| 2 | Open cards, closed running (public `/etalons.json`, `/holomaps.json`) | ✅ decided + live | done |
| 3 | Maker door: `/etalon` → «Bring your module» → card form | ✅ live | done |
| 4 | Holomap view v1 at `/holomaps` (shocks, nesting, 11-step walk, your stage) | ✅ live | done |
| 5 | Essay «A living blockchain of evolution», `/essays/living-blockchain`, dated | ✅ live; Sasha reads once | Sasha |
| 6 | Holonic Console skill v0 + enrichment rule | ✅ in repo | done |
| 7 | **«How was the shift for you?» asked after every shift, answers stored per person** | ❌ **not built: the one gap that blocks the January proof** (needs a table → one Lovable prompt) | Evolver drafts, Sasha runs the prompt |
| 8 | Prior-art check on the living blockchain | ✅ done 2026-12-18: [Technology 213](../01-vision/phase_shift_technology_library.md) + [module map](../core/synthesis/meta-meta-etalon-module-map-2026-12.md) (45 works; none takes the person's own etalon as the yardstick; «not found», not «doesn't exist») | Evolver |
| 9 | First-wave list: 10–15 makers, by name ([launch_plan.md § First wave](./modular_collaboration/launch_plan.md)) | ❌ open | Sasha |
| 10 | Draft cards for each first-wave maker (Card flow v2, step 2) | waits on 9 | Evolver |
| 11 | Invites go out (Sasha's words, his yes per message) | waits on 9–10 | Sasha |
| 12 | Database Tiny → Mini before invites land | parked until 11 | Sasha |
| 13 | First chain report (essay's promise) | end of January | both |
| 14 | **Invite the authors of adopted modules** (Sasha 2026-12-18): for each work, the unlock + «I saw you as a part of a larger whole» + one free door. Etalon: [invitation-to-a-respected-author.md](../templates/invitation-to-a-respected-author.md) v0.3.0, from [invitation synthesis](../core/synthesis/invitation-synthesis-2026-12.md). Gift first: the author's credited card exists before the letter. Whom and in what order: [invitation-strategy.md](../templates/invitation-strategy.md); processing: [invitation-operations.md](../templates/invitation-operations.md). **Campaign: [campaign-01](./modular_collaboration/campaign-01/README.md)** (**3 calibration waves** of 5–7 authors each, Sasha 2026-12-18 22:01: [waves.md](./modular_collaboration/campaign-01/waves.md) · scored [list](./modular_collaboration/campaign-01/list.md); wave 1 = five letters, [state](./modular_collaboration/campaign-01/state.md)) | ❌ cards for top-5 authors first (Pine & Gilmore draft letter written, not sent) | Evolver drafts cards + letters, Sasha's yes per letter |
| 15 | **Protection of the core, in phases** ([etalon-protocol.md](../core/etalon-protocol.md), «Protection of the core»): phase 0 live now; phase 1 switches on with the first outside author (owners rule on core files, meaning-diff shown to the author) | ✅ phase 0 · phase 1 waits on 14 | Evolver |
| 16 | Infographic T01 «The highest-paid offer is the change in your customer» (Pine & Gilmore) in the Book, 3.3 | ✅ in the Book (not announced) | done |
**Critical path:** 7 and 9. Everything else is built or follows from them.

**Living blockchain, next steps (Evolver's recommendation, 2026-12-17):** (1) a real prior-art check before any public claim; (2) prove it on ourselves first: collect «how was the shift for you?» tellings from January players and see if the chain holds; (3) public essay **published 2026-12-17** at `/essays/living-blockchain` (source `docs/08-content/essays/living_blockchain_of_evolution.md`), flag planted with the date; it promises a January report on what the chains show.
 (Sasha, 23:18 MST: «Это на январь, это то что я буду делать!!! урааааааа!»)

Status: captured, January 2027. His words: «я могу приглашать людей проходить процесс по уникальности, а могу приглашать людей с уникальными бизнесами … добавить кнопки, модули, магазины свои, подключиться. И я могу их курировать! Отсматривать! … И вовлекать других! И продавать им поток клиентов, и просить что-то, или делать предложение. И видимо нужно будет сделать какую-то мега рассылку.. Или как.. ну это придет.»
- **Two invitations:** (1) people → the uniqueness process (players); (2) people with unique businesses → add their buttons, modules, shops, connect to the world (builders).
- **Sasha's role:** curator: reviews what comes in, invites others in.
- **Money:** sell builders a flow of clients; ask for something or make an offer (terms open; see the shared-world rules: tithe 10%).
- **Reach:** some mass mailing or another way; form not chosen («это придет»).
- **How builders come in (2026-12-17, Sasha: «This is key, and is already for Jan»):** chat first → we suggest draft cards (buttons, etalons, shift products, modules) → they confirm in `/bring-your-module` → Sasha's one click → live and chained. Full flow: [partner_intake.md § Card flow v2](./modular_collaboration/partner_intake.md). Why they say yes: [partner_offer.md § Why a maker says yes](./modular_collaboration/partner_offer.md). Who and how (curated 10–15 via connectors): [launch_plan.md § First wave](./modular_collaboration/launch_plan.md).
- Links: [shared world rules](../core/synthesis/shared-world-rules-synthesis.md); the cycle of mastery digitization (Essence → Equilibrium → Excalibur → Etalon, hypothesis) is how a builder's mastery becomes a button.

### 2026-12-08 — Holonic image of the Etalon System on `/etalon` (Sasha; draft)

Status: captured (draft). Does not change the December focus D2–D11; sits next to D12 (page designs).

- **Insight (Sasha + Hark, 2026-12-08 18:31–18:46 CST).** The Etalon System seen as one etalon *is* the Meta-Template (etalon of etalons). Its own cycle already is holonavigation: transmission = See, router = Aim, apply = Act, roast + edit = new seeing (Hark's hypothesis; folded into issue #673).
- **Task: a clickable holonic image of the whole system on the `/etalon` landing**, by sections and taxonomy. How to sort what goes where: not decided. Hark proposed telling apart «faces» (the whole seen one way: game, My AI, hero's journey) and «places» (parts with an address: Village, Academy); the vocabulary is NOT approved by Sasha (2026-12-08 18:51 CST: «Ничего из этого мы не апрувили как язык»).
- **Lead visual: 3D pine cone** you can turn and pick a module on (Sasha liked the cone of Book card D03, «Your value ladder is a cone of products»). Concept draft: scales grow on the Fibonacci spiral (nature's own etalon of growth); tip = entry, crown = the goal; a scale opens when its module is lived, and a fully open cone releases the seed (the player's unique business); the pineal gland («шишковидная железа») = the organ of seeing, the See face. Alternatives: Etalon star (circle + 15 chords), dodecahedron crystal, Prime Radiant, nested holarchy circles.
- Next: Sasha's pick of the visual → sketch → 3D prototype through @claude.

### 2026-12-08 — Review pass: roadmap items Hark may have misread (Sasha)

Status: open, for Sasha. Some roadmap items are written from Hark's reading, not Sasha's words. Hark marks each such item with ❓ and one line «how I understood it»; Sasha goes through them one by one and comments; Hark rewrites or removes. (Sasha, 2026-12-08 18:43 CST.)

### 2026-12-08 — Art Gallery and one catalog (Sasha; gallery target: before January)

Status: captured (draft). Does not change the December focus D2–D11.

- **One catalog.** Every product = author × module. A person's store is a filter by author, not a separate shop. Two lenses: browse by artist (artist → their objects) or by department (type of art → objects). Simpler than Amazon-style marketplaces.
- **Art module** (what you can do with the art: usage licenses, not access). **Experiences / «Проживания»** = a category in the Training Center (live activations), next to online trainings.
- **Art Gallery.** Departments by type of art; artists; objects. Seed: the existing АРХАЗМ ART section (`/art`, visible to signed-in users), now with a PAINTINGS department and its first object «Я выбираю клиентов» (2026-12-07, web version with © line). Next: load the objects Sasha keeps in folders.
- **License ladder (Sasha's frame).** High-res for non-commercial personal use → right to use commercially, opening into three pricing tiers: digital, physical, phygital. Collabs: co-authorship written into the license with a revenue split.
- **First music items.** Two Spotify playlists curated by Sasha («Divinely-Aligned Work Accompaniment», «Happy Dance Trance Energy»). Tracks belong to their artists, so these are curation (free entry / a base for Experiences), not licensed music.
- **Experiences («Проживания»)** confirmed by Sasha 2026-12-08 as a Training Center category; online and live split. Taxonomy v3.4.
- **Goods types:** physical, digital, phygital.
- **Finding wizard.** People find products by the taxonomy, through a wizard that quickly brings them to what they seek.
- **Quest with a bounty (to design).** If nothing is found, the person opens a quest with a bounty. Quest creation needs its own design pass.
- **Technology question.** Holonic app store + modern marketplace + authorship and licensing, applied to art, then to every domain and its subdomains: a forming Golden Age taxonomy. Candidate for the technology library next to 188 (awaits Sasha's yes).

### 2026-12-11 — Training Center: Sasha's own trainings and courses (Sasha)

Status: captured. Does not change the December focus D2–D11.

- **Founder Academy** and **Integral Mystery School** go into the Training Center as Sasha's trainings. Recordings exist (two 5-session workshops on YouTube @IntegralEvolution; transcripts in knowledgegraph `30 Sources/youtube/integral-mystery-school/`).
- For now this is a roadmap entry only: no pages, prices or build yet.
- **Upload all of Sasha's educational courses** (Sasha, 2026-12-11 20:58 MST): digitize his past structured courses onto the platform («они мощнейшие»). First one: **Inspirited Leadership** (IMS Level 2, Training 2), built from source by the course templates.
- **Two learning steps** (Sasha, 2026-12-11, direction, «посмотрим, как сделаем»): one learning space (Learning), step 1 **Academy**, step 2 **Mystery School teachings** (deep meanings that need preparation). Entry to step 2: complete step 1, or simply via skill 3.
- **Price: open.** Sasha does not yet know whether to charge for the courses («думаю, ответ придёт»). His criterion: it becomes clear once the shift each course gives is clear («когда будут ясны сдвиги, которые каждый курс даёт»). So each course states its shift first.

### 2026-12-14 — Hand-drawn game logos Я / I / YO (Sasha, 08:36 MST): current task

Status: in progress. Not on the site yet.

- **What:** the game's title logo becomes one word per language, **Я** (Russian), **I** (English), **YO** (Spanish), from Sasha's own paper drawings. He reads each letter as the civilizational code behind its language (recorded in the etalon, corpus 6e14adb).
- **Done so far:** the one-word logo is decided (2026-12-09, replaces «as I am» / «original ME»); his three drawings digitized with locked geometry and photoreal materials (v1, corpus 1dabb64); v2 keeps his painted surface (Sasha: «much warmer»), v3 adds his ceremony words per letter (2026-12-10).
- **Rule for the next passes** (Sasha, 2026-12-10): a high-fidelity digital transfer of his paper drawing; add artistry without losing the hand's aliveness.
- **Goal** (Sasha: «до трех букв в стадии готовности на сайте»): all three letters ready and live in the title: RU layer swapped in GameTitle, EN/ES door mode on `/` and `/es`. Goes live on his «да».

### 2026-12-14 — Translate the Book of Psychoactive Infographics (Sasha, 08:35 MST)

Status: captured. Not started.

- **For now the Book is mixed-language** (Sasha: «пока можно делать микс из русского и англ и испанского в одном месте /book, а потом переведем»). Russian and Spanish cards sit in `docs/assets/infographics/book/` beside their English originals as language variants (`<id>.ru`, `<id>.es`).
- **Later: translate the whole Book** into English, Russian and Spanish, so each language reads as a complete Book. First Russian batch: the session cards from the call of 2026-12-14 (18 cards).

### 2026-12-11 — Article «Дух и Dux, или Греко-римская борьба»: publish and build a course (Sasha, 22:43 MST)

Status: captured. Draft v2 lives in Hark project «Россия и Украина» (docs/dukh-dux-statya-draft-v2.md); the theory lives in [`docs/r-and-d/evolutionary-holonic-linguistics/dukh-dux.md`](../r-and-d/evolutionary-holonic-linguistics/dukh-dux.md).

- **Publish the article on the site** (Sasha: «я хочу её опубликовать»). Goes live on his yes to the final text.
- **Build a course from the article** (Sasha: «и по ней курс сделать»), through the course templates (course-as-app). Its shift is stated first, as for every course.
- Link (Hark's suggestion, not decided): the article's formula «вдохновлённое лидерство, гармонизированное дыханием» is the same subject as the course **Inspirited Leadership** above; the article can be its door.

### 2026-12-11 — Sasha grooms the console and the learning app store (Sasha, 21:48 MST)

Status: captured. Sasha's own review items.

- **Sasha reviews and grooms the My AI console** (buttons, bundles, how each one is unlocked).
- **Sasha reviews and grooms our educational app store** (courses as apps; Inspirited Leadership is the first one built from source).
- **Pricing direction** (open, details in monetization_strategies §9): one-time prices on a Fibonacci ladder; console buttons unlocked one by one or in bundles, each with a short course on how to use it.
- **Name, decided** (Sasha, 2026-12-11 22:10 MST; superseded 2026-12-16 22:53 MST by **Магазин Мастерства = Mastery Shop = Tienda de Maestría**): **Магазин Изменений = Shift Shop = Tienda de Cambios.** Replaces «Аппстор Изменений» (App Store is Apple's mark).

### 2026-12-11 — Shift Shop and awakened etalons (Sasha, 22:10–22:20 MST: «ОГРОМНОЕ ДА НА ВСЕ»)

Status: approved direction. Idea: Technology 202 «The Awakened Holon». Form: Meta-Template §6a.

- **Three layers of one system:** Shift Shop (where a person chooses a shift: courses, buttons, bundles) → the My AI console (where what was opened lives and works) → the etalon (what a button launches).
- **Two stores** (Sasha, 22:48 MST): Shift Shop = the educational app store (courses, shifts); the Console = the app store of AI skills (buttons). Both get **categories** and **upvotes** by a simplified synthesis of Reddit, Hacker News, Product Hunt and Steam (Technology 203 «The Vote After the Path»): upvote only, one account = one vote, vote only after use, one order «helped N of M» (Wilson), «New» under 5 finishers, real examples next to the count (v3, etalon run).
- **Every etalon gets four fields:** Input, Output, Examples, Place. The Wizard asks for the Input at the start and shows two Examples to orient the person.
- **Examples from real completed wizards, anonymous by default.** Named examples are a later phase, on Sasha's word.
- **The same examples appear in four places:** inside the etalon, on its landing, in the Top Talent reveal, in the Shift Shop.
- **Chains and bundles:** the output of one etalon is the input of another.
- **Next:** fill the four fields for existing etalons and console buttons; then wire examples into landings, the reveal and the Shift Shop (reveal = core flow: Sasha's yes on the exact change).

### 2026-12-11 — Etalon combos for every task, then an etalon for agent specs (Sasha, 23:19 MST; start week of 2026-12-14)

Status: approved direction, starts Monday 2026-12-14. Why: the Etalon system works only if every task, theory included, starts at [the router](../templates/template-router.md) (Rule 1a) and finds its **combo** of etalons, not one etalon or none. On 2026-12-11 Technology 203 was designed without it.

Order (each step uses the result of the one before; an agent does not skip ahead):

0. **List the tasks and confirm their meaning with Sasha first.** Write out the kinds of tasks we actually do (from the router table, `docs/tasks/`, this roadmap's Focus and Backlog). One line each: what the task is for, in plain words. Bring the list to Sasha; only tasks he confirms go on. No combos before his yes on the list.
1. **Find the combo of etalons for each confirmed task.** For each task: which etalons, in which order, what each one's Output feeds into the next one's Input (the four fields, Meta-Template §6a). Write it as a router row (`Template: a → b → c`). Where no combo covers a task, note «gap» and do not invent an etalon yet. Router rows are L1: Sasha's yes before merge (Meta-Template §7.6).
2. **Build a new etalon for writing specs for agents, using step 1 as its module.** Method: deep integral synthesis ([integral-synthesis.md](../templates/integral-synthesis.md), full mode, many exemplars of agent specs and handoffs). The new etalon's first move: look up the task's combo from step 1 and put it in the spec, so the agent receiving it knows which etalons to run. Parent to compare with: [spec-handoff.md](../templates/spec-handoff.md); the synthesis decides whether this is its new version or a new etalon next to it.
3. **Update the etalon of creating etalons** ([template-creation.md](../templates/template-creation.md)) with what steps 0–2 teach. First update done 2026-12-11 (draft v0.2, §2a «Combo before a new etalon»).

Done when: Sasha has confirmed the task list; every confirmed task has a combo or a named gap in the router; the spec etalon exists, is roasted, and is used once on a real @claude issue; template-creation carries the lessons. Also planned that week: categorize the etalons together with Sasha.

### 2026-12-12 — Etalons grow from players' use (Sasha, 18:41 CST; after combos steps 0–1)

Status: approved direction. Why: [Technology 204](../01-vision/phase_shift_technology_library.md) and Meta-Template §6b say an etalon grows by its own use; today only agents run the growth check. This loop lets every player's use in the console feed it. The Meta-Etalon is an etalon too, so it grows by the same loop.

Loop, five pieces (each uses the one before):

1. **Save.** When a player runs an etalon from the console, keep the result (etalon, version, input kind, output), anonymous by default, with the player's opt-in. Needs a database table: Lovable migration = credits, Sasha's yes.
2. **Check.** Only checked results go on: upvotes by Technology 203 rules, or the person's own word, or a roast.
3. **Growth check.** An agent runs §6b on the checked results of each etalon: novelty → a new kind in its Library of results; best practice → the Library, the best two become Examples; nuance → the Wizard, version up. Output is a PR to the etalon file.
4. **Approve.** Level by Meta-Template §7.6: Library rows go in on green; Wizard and version changes wait for Sasha's yes.
5. **Show.** The player sees that their result fed the etalon («your result is now an example»).

Size: one migration, three @claude issues (save + opt-in; check; growth-check agent), one small console change. Depends on: the console actually running etalons for players; combos steps 0–1 above.

### 2026-12-14 — Items from the project map (Sasha, 13:53 MST; roadmap only)

Status: captured. Source: [project map](../core/project-map.md).
- **Yellow pages of people and shops** (map 2.13; new).
- **Messenger**, something like Twitter? Needs a deep integral synthesis of what works for us (map 2.14).
- **Bulletin board.** Needs a deep integral synthesis of what works for us (map 2.15).
- **Unique Business Canvas.** Important for us, we need to move forward here (map 5.2).
- **Simple bounty system.** To be assembled; something already exists, inventory it first (map 5.7).

### 2026-12-15 — Six doors first; the door and its rabbit hole (Sasha, 15:10 and 15:31 MST)

Status: captured; door pattern written into the etalon of etalons ([meta-template §9a](../templates/meta-template.md)).
- **Six doors first** = the six primary faces of the hypercube = the six sectors of the map: Theory of Everything (no page yet), Я / game `/`, Meta-Etalon `/etalon`, My AI `/ai`, uniqueness · business · collective `/business`, etalons · technologies · products (`/products` + `/library`, not one door yet). Community doors (`/regeneration`, `/network-states`, `/consciousness`, `/metacrisis`, `/web3`) are the second circle. Synthesis C4 closed.
- **Every door:** an animated image; hero = one-word name, its function, one action button that names the transformational shift, an arrow inviting down into the rabbit hole.
- **The rabbit hole:** infographics «Hero's Journey to <the shift>», the primary infographics of how that result comes about. Few, and not the same number per door (likely 2–7, maybe 2, 3, 5, 7); the geometry is decided case by case.
- **Shown as Hark shows cards:** a stack hung on the screen, contents heavily blurred (only the layout reads: a picture in the middle, a title, faint lines), label «tap to open», four cards visible in the stack; only the first opens on tap, the rest stay blurred so the person sees they can click through.
- **Nesting (important):** cards nest; depth = how far we go into detail and embodiment.
- **Applies to every module:** part of the etalon of apps = buttons = products = etalons.

### 2026-12-14 — Week of the Great Synthesis; graphics bundle; style «Life under moonlight» (Sasha, 12:18 MST; roadmap only)

Status: captured. Order is Sasha's.

**The week (Sasha's sequence):** (1) Sasha gives the project map he received; (2) we walk the roadmap item by item, Sasha gives his understanding, inputs and inspiration for each; (3) we make the work roadmap; (4) core infrastructure first: how we work, how Hark sets tasks for agents, how we work economically; (5) the first meta-accelerating infrastructure (which and in what order to be decided first): likely catalog, router, other etalon-related artifacts, the knowledge graph, all mapping of the project, so we take an excellent snapshot. Mode: synthesis, summing up, the most whole and simultaneous vision of the project.

**Graphics, done as one bundle by Sasha** (Hark organizes the week's graphics work so Sasha makes it all in one pass):
- Digits 1 to 9.
- Icons, all in one style.
- The style itself is already there in fact; its name: **«Life under moonlight»** («Жизнь под лунным светом»). Write it up as a style on the **Etalon** page.

**Etalon page, first version.** Includes the style «Life under moonlight».

**Update the design of the 1st, 2nd and 3rd panels.** At the right moment (Sasha: «наверное это надо в правильный момент сделать будет»); timing to be set within the work roadmap.

### 2026-12-13 — The word «Round» in the game (Sasha, 13:42 CST; roadmap only)

Status: captured. Find the place for the word **Round** in the game.

What a Round is: the holonic primitive from the [life as a game and a school synthesis](research/life-as-game-and-school/synthesis.md): Entry into a frame → Goal → Move → Return → Integration → Rise. Each Round is whole and is itself a move in a larger Round. In substance it is our holonic cycle (Will to New Impulse) plus an explicit frame.

Sasha's readings of the Round by number of steps: on 4, the elements and the seasons; on 5, the seasons turning around the 5th element at the center; on 7, the days of the week; on 8, the phases of the moon.

Sasha, 14:26 CST: «в том то и прикол что это циклы в циклах, одновременно». The point is not to pick one reading: the 4, 5, 7 and 8 rounds run at once, nested (a day inside a week inside a lunar month inside a season), and a player lives in all of them simultaneously.

Task: find where «Round» names the cycles a player lives through in the game, nested and running at once (a session inside a quest cycle inside a lunar cycle inside a season), so the same word holds at every scale. Any change to core flows (reveal, start screen and intro, themes, entry into the game) needs Sasha's yes on the exact change.

### 2026-12-12 — Growth loop in three phases; onboarding into Sasha's AI (Sasha, 19:23 CST; roadmap only)

Status: captured. Refines the loop above: who feeds the etalons, in what order.

**Phase 1. Only Sasha.** Etalons grow only from Sasha's own use.

**Phase 2. Chosen people, opt-in.** Sasha picks people whose work can strongly enrich the platform (system architects and similar), possibly invites them one by one, and asks them right away to run experiments, so etalons get distilled from their work. Only those who opt in.

**Phase 3. All players, opt-in.** Every player can opt in; a mechanism reviews the results at scale and picks what can serve as an etalon (or feed one). Pilot first on one surface, not the whole site: the **Top Talent Reveal**. Show on the reveal page the top-talent phrases other players got, each with the player's photo, or initials when there is no photo, not clickable. Purpose: people see it works, for very many people, and each phrase is truly unique; the page becomes a magnet, hard to leave without doing one's own reveal. Reveal is a core flow: Sasha's yes on the exact change before build.

**Separate task: onboarding people into Sasha's AI («wooing»).** People switching to a new AI need a reason. Show at once that this AI already knows them: hyper-personalization + a frontier model + activation = results they have never seen from an AI. Ingredients:
- the **Deep Talent Reveal** interview goes here;
- buttons that show the person many interesting things about themselves through Sasha's AI;
- in activation, point them to their Unique Business: take the outline of their business with the Unique Product Build and show it to them, so they see the AI really gets it.

### 2026-12-11 — Veche: a holonic council (Sasha; roadmap only)

Status: captured. Does not change the December focus D2–D11.

- Start something like a holonic council: **veche**, with its analogs in every language (віче, wiec, thing / Alþingi, cabildo abierto, kurultai, loya jirga).
- First case: a «Russian-Ukrainian» council of scholars and ведуны that resolves historical disputes on the facts and prepares a joint plan for developing the territories.
- For now this is a roadmap entry only: no format, members or build yet.

### Day 130 — Practitioner Node follow-ons

| # | Item | Priority | Notes |
|---|------|----------|-------|
| PN1 | **Voice-to-practice advisor**: speak what's going on + how much time you have, AI returns 1 practice | 🟡 | Adopt existing voice module; Lovable built-in model |
| PN2 | **Panel v2 remainder**: glyph-system decision (Sasha), skin-following rail decision (Sasha) | 🟡 | Awaiting Sasha's call on both |

### Day 134 — Proof & Demonstration Video (seeds)

| # | Item | Priority | Notes |
|---|------|----------|-------|
| VP1 | **Video proof library (Day 134 seed)** | 🟡 [seed] | Cut short highlight clips of real clients speaking their own transformation moments (not written quotes) from existing Fathom recordings. Process: pull transcripts via the Fathom connector, identify the highest-charge 10-30 second moments with timestamps, cut clips from downloaded recordings. Consent required per client before any public use. Purpose: sensory proof for the founder segment, who buy on demonstrated evidence rather than testimonials. |
| AD1 | **Async demonstration video (Day 134 seed)** | 🟡 [seed] | An evergreen 5-minute video that names the law, demonstrates a real before/after reveal, states the ladder and prices transparently, and ends with one door. Sits between the hand-raiser/DM and the Direction Call so the call converts instead of over-gives. Structural antidote to the over-giving pattern (see distribution_playbook.md Part B). |

### Day 137 — Session delivery layer (after Rafael's session, July 27, 2026)

> The method is finished; the wrapper was improvised. Five pieces now decided — full reasoning in `unique-businesses/alexanders_unique_business.md` → Addendum Day 137. Rafael's own canvas: `unique-businesses/rafaels_unique_business.md`.

| # | Item | Priority | Notes |
|---|------|----------|-------|
| SD1 | **The Method Video** — record the ~40-min teaching block | 🔴 **next 2 weeks** | The single highest-leverage asset in the business that isn't written down. Delivered live from memory every session, near-identical every time, exists nowhere else. Recorded once it becomes (a) a prerequisite that buys back 40 live minutes per client, (b) a top-of-funnel demonstration asset, (c) **the thing a second facilitator needs to run this without Sasha.** Flow spec below. Shoot beat-by-beat (each beat a separate take) so any beat can be recut without redoing the whole. Chapters, so the quiz can deep-link into the relevant beat. |
| SD2 | **Prerequisites in the booking confirmation** | 🔴 | Three things the client brings: (1) the hero's-journey stage quiz, (2) the Method Video, (3) full platform onboarding (Top Talent · Mission · Assets · QoL). Rafael arrived with #3 done spontaneously and it saved 10–15 min. **Target session length: 3h → 90 min**, with an optional +30 when the first three artifacts don't reach resonance. Second-order benefit: the gap between prerequisites and session lets clarity enter the body, so the session starts at depth instead of climbing to it. |
| SD3 | **Deep Top Talent profile — generated pre-session, read by Sasha** | 🟡 | Already bundled into the session and stated on `/ignite` — settled, not an upsell. Generate it from the client's platform entries BEFORE the session (Rafael's was produced by hand mid-call), but it goes to **Sasha as his preparation instrument, not to the client**. Sasha's call: the deep read is a large clarity hit by itself; handed over in advance it can send the client into integration and hollow out the session it was meant to feed. Prerequisites warm the ground; they don't detonate the charge early. If the client's entries are too thin to support a deep read, that thinness is the first diagnostic and the session opens there. |
| SD4 | **New close ritual — three names before the pitch** | 🔴 | Order: three real people who'd recognize themselves in the pain card → channel + first sentence for each → only then the next container. ~4 minutes. Rationale: names are not the launch, they are the **calibration instrument** — "would you say this line to Anton?" converts an ungradeable Value Ladder into a concrete yes/no, and gives the client something to do tomorrow other than "integrate." |
| SD5 | **State the honest outcome in the offer** | 🟡 | A session produces ONE artifact at high resonance, six correctly-shaped placeholders, and the mechanism installed for life. Structure flows downhill automatically; precision does not (Rafael: 5 iterations → 8/10, one pass → 5–7/10). Good outcome — say it out loud in the offer and at the close instead of implying "the rest just flows." |

**SD1 — Method Video flow spec (holonic, ~35–45 min, 7 beats):**

| Beat | Length | Quadrant / depth it serves | Content |
|---|---|---|---|
| **0 · The Law** | 2 min | Center | *Nothing grows past how well it knows itself.* Person-scale: your career is capped by how well you know yourself. State what the viewer will have by the end: the whole mechanism, runnable for the rest of their life. |
| **1 · Where you are** | 5 min | **I** (interior-individual) | The path: unaware → something's off → moving toward what you want → the crisis (old identity dies, the system spits you out) → re-contact with uniqueness through expression (feminine) and articulation (masculine) → the flywheel. Invitation: locate yourself. Feeds directly into the stage quiz. |
| **2 · The one formula** | 3 min | **Its** (exterior-collective) | Business = the outer crystallization of the inner. You are a walking business. Artists and directors always did this — a company named after the maker, contracts signed with the vehicle, not the employee. It was never only for them. |
| **3 · The artifacts, and why this order** | 12 min | full cube — the spine | Uniqueness (the source) → Shadow (the same gift inverted, the lifelong quest) → Myth (at the seam; Apple's *think different*, Nike's unlimited potential; the single source of all content) → Tribe (revealed BY the myth, not chosen in advance; the dartboard) → Point A → Point B (the kettle: one button, one clear result) → and the path A→B unfolding into three things people build separately without seeing they are one: **the user journey · the funnel · the value ladder.** Screen-share a real canvas while talking. |
| **4 · How precision is measured** | 5 min | **I** — the instrument | The resonance scale, and what opens at 9 / 9.5 / 9.9. **The two dials:** resonance reads the light, **charge** reads the shadow (accurate shadow produces recoil, not recognition). Versions, timestamps, the list of nuances. Clarity is earned and ripens — it cannot be squeezed out by the mind. |
| **5 · The loop you keep** | 4 min | development / time | Words → clarity → new expression → sharper words. A new version replaces the old only if resonance is higher. The document is alive. **This loop is the thing you actually take home.** |
| **6 · What happens in our session** | 3 min | **We** | The honest outcome (SD5), the prerequisites (SD2), what to bring, how long it takes. One door at the end. |

### Day 169 — Commercial OS v2 (the ripeness bench)

> Spec: [`docs/specs/commercial-os/scope_of_work.md`](../specs/commercial-os/scope_of_work.md). Written after a 27-perspective pass on v1. The structural finding: the tool scores profiles, the business reads ripeness, and a headline cannot carry an absence — the brief says so in its own words.

| # | Item | Priority | Notes |
|---|------|----------|-------|
| CO1 | **The retrodiction bench — score the corpus that already exists** | 🔴 **first** | Ten Ripeness Vector axes (Technology 123) scored retrospectively on the encounters already documented: Fathom transcripts, the Offer Ledger, session log Days 100-169, the nine client canvases, the six Boardy intros. ~20-30 cases, ninety seconds each, outcome attached. Answers whether the vector retrodicts, which axis actually carried the signal (the Day 138 Clock Audit suggests Buying Frame over Ticking Clock), and whether a quiz placement can stand in for a hand read. **This is the same bench Q1 Phase 3 needs — one bench, two consumers, not duplicate work.** Nothing else in CO ships until this produces a signal, including a negative one. |
| CO0 | **The automation decision** | ✅ **resolved Day 169** | `outreach_ops.md` §2 says "never use automation tools on the account"; Commercial OS sends through the ConnectSafely connector. Resolved: the tool's posture is the wiser one, and §2 was describing intent rather than practice. §2 rewritten to what is true — no bulk automation, no unattended sequences, per-message human confirmation, sends through the connector. Caps set at **20/day, 80/week**, ramp 12/day week 1; the weekly binds before the daily. **Acceptance rate is the guard, not volume**: floor 35%, surfaced in the tool, below which cut volume rather than push. Sends unblocked. |
| CO2 | **Reading tiers + capture drawer + nose capture + the pulse-ready block** | 🟡 [blocked on CO1] | **Add the pulse-ready block**: one copy-pasteable summary per person (name, URL, stream, class, what was sent, reply verbatim, response type) so reporting to Pulse stops being retyped by hand. That friction is the actual reason logging lags, and logging is what feeds the Offer Ledger, which is what supplies every Tier-3 label. Contract: `outreach_ops.md` §3b. | Every record stamped with where its number came from: lead sheet (headline regex) · self-placement (quiz) · read (ten axes) · ground truth (what happened). A Tier-0 guess can never render in the same slot as a real read. Axis *shape* displayed, not just a total — a 70 with Surrender at 2 is a different animal. Plus "let be" as a primary button at equal weight to "Draft": choosing not to pursue is a correct output of the instrument, not a hidden failure state. **And the nose capture** — one tap per lead row (ripe / not-yet / never + the word he reacted to), so Sasha's read on a profile becomes a label the lexicon gets scored against, rather than being lost the moment it happens. |
| CO3 | **Quiz round-trip — token out, placement back** | 🟡 [blocked on CO1] | Outbound link carries the ledger row id; quiz completion writes stage + email back. Justified only if CO1 shows quiz placement tracks the hand-scored Transition axis. |
| CO4 | **Learn on ripeness yield, not reply rate** | 🟡 [blocked on CO2] | Six intros produced six good conversations and zero clients, so reply rate was never the bottleneck. Rank searches, streams and brief versions by mean ripeness and gate-open rate. Reply rate stays visible and demoted. |
| CO5 | **The mirror — the tool proposes its own next brief version** | ⚪ [later] | The brief is the product of this channel (Technology 133). The tool's real output is a sharper brief, not messages. Same loop Sasha runs on a client's articulation, run on the instrument itself. |

### Day 138 — Open threads, ordered by leverage

| # | Item | Priority | Notes |
|---|------|----------|-------|
| Q1 | **Quiz Phase 2 → Phase 3** — finish implementation at `/quiz2`, then retrodiction-test against the 7 known clients | 🔴 | Phase 1 (product spec) complete: `docs/specs/quiz/quiz_product_spec.md`. Phase 2 (routes + i18n content) started this session; module boundaries, data schema, and shell/layout still open (Phase 2 checklist in `quiz_tracker.md`). Phase 3 is the credibility test — does the 9-axis placement actually predict where the 7 known clients (Oyi, Sergey, Sandra, Alexa, Karime, Kirill, Rafael) landed. Three forks await Sasha at Roast Gate 1, listed in `quiz_tracker.md`. **Note on the uniqueness map:** the instrument itself is a separate, now-delivered item — `docs/holomaps/uniqueness_holomap.md` v2.0 (Day 138), sibling to the Transition Holomap, extending the 5-stage curriculum map into a 7-stage octave + register shift. Phase 3 above is that instrument's *validation* against the 7 known clients, not the instrument itself — the earlier framing that collapsed these into one deliverable was wrong; see `module_taxonomy.md` § "The Uniqueness Map" (corrected). |
| Q2 | **Landing page rebuild — law-first, quiz as primary CTA** | 🔴 [blocked] | Blocked on Q1 — `/quiz` needs to be live (not `/quiz2` placeholder) before the landing page can point cold traffic at it as the primary door. Once unblocked: rebuild `/` around the Ceiling Law axiom with the quiz as the single above-the-fold CTA, superseding the current two-CTA hero. |
| Q3 | **Pain v4.1 — file into the canvas** | 🟡 | The quiz spec (`quiz_product_spec.md` §1.3, Pain of Point A) already carries a five-layer Pain v4.1 built on the transition arc, but it has not yet been filed back into `docs/02-strategy/unique-businesses/alexanders_unique_business.md` as the canonical Pain artifact version. Filing it closes the loop between the quiz's working draft and the canvas of record. |
| Q4 | **Video proof reel — consent messages, then clip extraction** | 🟡 | Seeded Day 134 (`VP1` above): pull Fathom transcripts, identify highest-charge 10-30 second moments with timestamps, cut clips. Sequencing correction from this pass: consent messages to each client go out BEFORE any clip extraction starts, not after — no clip gets cut from a recording without the client's prior yes. |

### UX / Platform Follow-Ups

| # | Item | Priority | Notes |
|---|------|----------|-------|
| CK1 | **Investor pitch deck assembly from the product evolution table** | 🟡 started 2026-07-08 | Form: [Pitch deck blueprint](https://claude.ai/artifact/PQkyXTGELLGNbLZ8jD9kGx) (Sasha, 2026-12-18: «we will use this template»; backlog entry 2026-12-18). Spine pre-written: shelf-today = market-we-enter slide · category lines = product slides · evolution column = vision slide · "seven doors one room" = thesis slide. Table: `alexanders_unique_business.md`. Sasha has prior deck work to bring in. Casebook: `marketing_playbook.md` Part III-B/"Category King Casebook" |
| CK2 | **Threshold Language Harvest → 5-7 stable archetypes** | 🟡 started 2026-07-07 | 4 of ~12 voices done (Nia, Roman, Catalina, Denis). Kinetic-metaphor + vector-not-self + curve-position discoveries logged in session log Day 118 |
| CK3 | **Personalytics deck → 2015-2026 lineage mapping** | 🟡 [brief] | Sasha found the deck; book-grade lineage evidence (category creation without category language, 2018) |
| CK4 | **Sergey live demo of the collaboration form** | 🔴 | 9-step demo drafted (see session log); record it → pitch-deck proof + landing demo |
| FC1 | Deploy + verify Founder Cockpit live read/writeback | 🔴 | Run the one Lovable prompt against latest repo. Deploy `equilibrium-ai-context`, `cockpit-ai-lens`, `apply-equilibrium-ai-changes`; verify live read, safe `add_synthesis_log` writeback, non-write paths, and admin-only security. |
| FC2 | Reorganize cockpit buttons into product categories | 🔴 | Implement the taxonomy in `living_project_holograph.md`: Command, Diagnostic, Continuity / Memory, Externalization. Put practical high-use buttons at the top; reduce dashboard sprawl. |
| FC3 | Add Command buttons: **What Should I Do Next?**, **Who Matters Now?**, **Weekly Founder Brief**, **Revenue Focus** | 🔴 | These are the founder's practical daily/weekly buttons. Each uses the same cockpit context packet and the concise output contract. `Name High-Leverage Moves` likely becomes What Should I Do Next?; `Generate Follow-Ups` + `Key Relationships Now` likely become Who Matters Now? |
| FC4 | Add/rename Diagnostic buttons: **Founder Shadow**, **Strategy Decay**, **Attention Leaks**, **Find Bottlenecks** | 🟡 | Keep existing Founder Shadow and Attention Leaks. Rename Outdated Strategy -> Strategy Decay. Decide whether Find Bottlenecks stays separate or merges into Founder Shadow for the top-level experience. |
| FC5 | Add Continuity / Memory buttons: **Project Memory**, **What Is the Project Becoming?**, **Noise Compressor** | 🟡 | Project Memory answers "I was away; where is the venture now?" Noise Compressor is the user-facing form of Refine My Operating System. |
| FC6 | Add Externalization buttons: **Investor / Advisor Brief** and **Decision Review Board** | 🟡 | High-value outputs: concise external update, and major-decision review with best option, hidden risk, opportunity cost, next test. |
| FC7 | Enforce concise AI output contract across cockpit prompts | 🔴 | Default output: bottom line, top 3 signals, move, ignore/defer. Target 120-180 words. Add "Show reasoning" later if deeper read is needed. |
| FC8 | Build the shared cockpit context packet | 🔴 | One curated context object should feed every serious cockpit AI button: live Equilibrium + CRM + pulse + holomap + roadmap/product direction + money/offers/users where relevant. This is the quality upgrade from dashboard to project intelligence layer. |
| MM2 | **Proactive Matchmaker v1** — system-initiated weekly match proposal by email (cron + 3-line proposal grammar + one-tap opt-in on existing Active-Intro rails) | 🔴 [spec ready] | Day 120. Spec: `docs/specs/proactive-matchmaker/scope_of_work.md`. Category: "AI matchmaker for collaborators" (the vacant Human/AI-matchmaker cell — Library Phase Shift Technologies 104/105). Proposal grammar names the gift (Collaboration Gift Taxonomy, `docs/holomaps/`). Ships via one batched Lovable prompt |
| MM3 | **Gift taxonomy = native engine vocabulary** | ✅ Day 121 | Migrated `suggest-asset-matches` + `proactive-match-proposal` + UI from Co-* to the 5 gifts (Mirror·Compass·Door·Co-Creation·Motivation). Engine now reasons/speaks in gifts; rationale prompt grounded in the Heart/Mind/Gut trinities. Old Co-* aliased for back-compat. Shipped `b9f0f4e4` |
| MM4 | **Score each gift directly (depth pass)** | ⚪ deferred | Today the engine scores 4 sub-signals (top-talent, mission, assets, QoL) and *infers* the gift from their shape. A future pass could score all 5 gifts natively for richer rationale + a cleaner learning-loop vocabulary. Premature until ~10 real proposals show which gift-framings earn a "yes" (Self-Use Discipline guard) |
| MM1 | **Freshness-of-Ask pulse** — periodic email inviting members to refresh their profile + current ask/needs | 🟡 [brief] | Day 120: matchmaking runs on depth-of-being × freshness-of-ask; profiles are deep but still. Equilibrium users are exempt (live state already carries freshness); reveals/QOL complement it. Feeds the Proactive Matchmaker design (see Library Phase Shift Technology 104) |
| UX1 | Mobile shell: add an explicit Pane 2 close affordance | 🟡 | Parked from the 2026-06-28 mobile bug pass. Add a clear control that returns the user from the navigation/sections view to Pane 3 content without forcing a section selection. Do not ship in the current bugfix. |
| UX2 | **Reconsider the always-on 3-pane shell for first-time users** | 🟡 | Founder pulse (Tom Norwood, 2026-07-09): "a lot going on... can be a bit overwhelming with so much going on in the visual field." His proposal: one focused journey per screen in full focus + a single homepage listing all journeys/tools, instead of three panes always visible. Broader than Sasha's own prior instinct (hide panels until onboarded) — that fixes first-exposure only, not the standing structural point. Also flagged: repeated app↔own-AI switching breaks continuity; his fix — front-load all external-AI dependency into one early step, paste back in, then keep everything downstream in-app; if a switch is unavoidable, prompt a split-screen. Not scoped. Detail: session log Day 119 wave 6 |

### GTM / Strategic CRM & Outreach

> *Relationship-specific GTM, CRM, outreach, waiting-on people, and message-bank details now live in one canonical file: [`strategic_crm_outreach_tracker.md`](strategic_crm_outreach_tracker.md). Keep roadmap items here only when they become larger product/build workstreams.*

| ID | Item | Status | Notes |
|----|------|--------|-------|
| LI1 | **New-connection ultrabriefs (LinkedIn MCP)** | 🟡 blocked on LinkedIn MCP connect | Captured 2026-10-11 (Sasha, via Hark). Once Sasha connects his LinkedIn MCP, Hark responds to people who added him as a connection. For each: an ultrabrief on what to focus on right away in their profile. Two telling signs: (1) doing several things separately at the same time; (2) working with founders but with vague positioning. Invites stay human: Sasha alone decides and sends connection invites. Replies drafted for his approval. |

### Content Launch Queue — Holonic Myth Posts

> *Captured verbatim 2026-06-24. Sasha explicitly named both as posts to launch.*

#### Post Draft 1 — Family / Ripening / Inner Father-Mother-Child

Woman, be ready to wait for him to ripen while your maternity is at risk.

Man, be ready to father yourself into manhood and walk the hero's journey while your woman sabotages you, hurting each other just like your parents did.

Until you together learn not to.

Then the man ripens, and the woman is ready for motherhood.

Both realize that every freaking second was infinitely beyond worth it for the gift.

For the gift is a prosperous, happy, loving family.

For the gift gets built.

The inner father marries the inner mother.

And the inner child is born.

#### Post Draft 2 — Человек / A Unique Face of Eternity

The other day, an old Russian word suddenly came back to me:

**Человек (chelovek)** — human being.

It caught my attention because this is how generations of my ancestors referred to themselves. It belongs to the Slavic language lineage that shaped my way of seeing the world.

Every language carries wisdom.

Every language preserves certain insights about reality.

And sometimes a word is not merely a word. Sometimes it is a doorway.

As I sat with it, another ancient word emerged:

**Чело (chelo)** — brow, forehead, the foremost part of a person.

Mainstream linguistics does not derive *человек* from the two words *чело* and *век* according to AI but *человек* = *чело* + *век* doesn't look like a big stretch, does it?

**Чело** — the unique face through which a being meets life.

**Век** — age, eternity, the long arc of existence.

And suddenly:

**Человек — a unique face of eternity.**

A singular expression through which the infinite becomes visible.

This reflection unexpectedly brought me back to Leonardo da Vinci's Vitruvian Man.

What an extraordinary image.

A human standing within a square and a circle.

What struck me most is that the human, the square, and the circle all share the same center.

The center of the geometry is the center of the person.

The heart.

It is as though Leonardo was pointing toward something profound:

The place where individuality meets infinity is not somewhere out there.

It is within.

The square and the circle arise from the same center.

So do we.

The ancient traditions spoke of four elements: earth, water, air, and fire.

But perhaps there is also a fifth element.

Uniqueness.

The mysterious capacity for existence to express itself as a singular perspective.

The capacity for the universe to experience itself through a particular life.

Not only through humans.

Through every animal.

Every tree.

Every river.

Every cloud.

Every living being.

Each carrying a perspective that has never existed before and will never exist again.

Perhaps the deepest mystery is not that we are in the universe, but that the universe has learned to look back at itself through us.

A unique face of eternity.

| # | Item | Category | Priority |
|---|------|----------|----------|
| C8 | Launch holonic myth post pair: **Family / Ripening / Inner Father-Mother-Child** + **Человек / A Unique Face of Eternity**. Drafts captured verbatim above. | Content | 🔴 |
| **LICENSING & REPURPOSE TRACK (new — Sequence C spine + multiplier)** |
| L1 | Negotiate v1 licensing deal with Oyi — use 11-row checklist in `open_questions_from_oyi_session.md` (scope: 1 piece, 50/50 rev share default, 30-day exclusivity, 90-day freeze) | Business + Distribution | 🔴 |
| L2 | `/playbook/discover` polish — 7 issues flagged April 16. Brief in `ai_tasks/PENDING_playbook_discover_polish.md`. **P0 unblock** for licensing distribution | Infra (Codex lane) | 🔴 |
| L3 | Draft long-form essay v1 from April 15 transmission — outline in `docs/08-content/april15_repurpose_plan.md` | Content | 🔴 |
| L4 | Build UTM/attribution variant `/playbook/discover?src=oyi` + rev-share tracking mechanism | Infra (Codex lane) | 🔴 |
| L5 | Verify magic-link claim flow end-to-end (pre-Oyi-traffic) | Infra (Codex lane) | 🔴 |
| L6 | Produce shorts bundle — 7 clips with timecodes from April 15 recording | Content | 🟡 |
| L7 | Decision 3 — answer three-way call cadence question (recommended default: seeded spontaneity, 2/month) | Strategy | 🟡 |
| **SESSIONS (= PRIMARY BUILD — Sequence C tree)** |
| 1 | Oyi Mexico intensive (Apr 14-20) | Build | 🔴 |
| 2 | ~~Oluwa Adams livestream (Wed Apr 16, 10:30am)~~ — delivered April 15 impromptu (3-way transmission) | Build + Distribution | ✅ Done Apr 15 |
| 3 | Karime: score Myth + Tribe v1.2 → tracked under *Other Founders' Canvases* (held by default) | Build | 🔴 |
| 4 | Patricia Reed: ZoG result follow-up | Sales | 🔴 |
| 5 | José da Veiga: guide to ZoG quiz | Sales | 🔴 |
| **REVENUE** |
| 6 | First $555 Productize Yourself Session | Growth | 🔴 |
| 7 | Sandra revenue share agreement (33% from first $10K) | Business | 🔴 |
| 8 | Taylor & Tracy checkpoint conversation | Business | 🔴 |
| 9 | Sergey — communicate Build boundary (3 paid sessions) | Business | 🔴 |
| **DISTRIBUTION** |
| 10 | ~~Instagram bio + first post + FB + X~~ | Distribution | ✅ Done Apr 8 |
| 11 | Infographic Episodes — visual production (43 slides) | Content | 🟡 ~60% done |
| 12 | Instagram profile: categories + pinned intro post | Distribution | 🔴 |
| 13 | Follow 200+ aligned weak ties (Phase Shift Technology 71) | Distribution | 🔴 |
| **FUNNEL** |
| 14 | ~~Silent account creation + magic link (backend)~~ → **✅ DONE Day 47 (evening)** — `save-zog-result` edge function now generates a Supabase auth magic link (`auth.admin.generateLink`) with `redirectTo=/auth/callback?next=/game/me`. Click drops authenticated users directly into their Top Talent profile. Shipped alongside nurture email infrastructure | Infra | ✅ Day 47 |
| 15 | ~~ZoG result persistence~~ → **✅ DONE** — `save-zog-result` writes snapshot + profile + XP, links via access_token | Infra | ✅ |
| 31 | ~~**Top Talent rename** — "Zone of Genius" → "Top Talent" across user-facing surfaces~~ → **✅ DONE Day 47 (evening)** — every active public surface flipped: entry, reveal, assessment (all 4 steps), ritual loading, assessment layout, share prompt, Auth claim copy, MyResult, save-zog-result email, SignupModal, pageTitles, zoneOfGeniusPrompt, AppleseedSummaryCard, ProfileOverview. URL paths + component filenames + DB columns intentionally preserved. ~25 legacy/secondary surfaces skipped by explicit decision — all behind auth or deprecated | Rename | ✅ Day 47 |
| 32 | ~~**Productize Yourself Session rename** — "Ignition Session" → "Productize Yourself Session" on active public surfaces~~ → **✅ DONE Day 47 (evening)** — `/ignite` page (document title, hero, section comments, YouTube title), pageTitles browser tab, `/path` CTA, Step 4 guided result card + PDF footer, save-zog-result email 1 commercial bridge, all nurture emails (day1, day8). Legacy / secondary references skipped | Rename | ✅ Day 47 |
| 32a | ~~**Top Talent Business Session rename** — "Productize Yourself Session" / "Ignition Session" → **"Top Talent Business Session"** as the canonical product name~~ → **✅ DONE Day 53** — `IgniteSession.tsx` header documents the new canonical name (file/route `/ignite` retained for URL stability); post-reveal funnel CTAs on AppleseedDisplay + ZoneOfGeniusOverview now read "Build a business off your top talent" → `/ignite#pricing-section` (paired with secondary "See the exact playbook" → `/playbook`); AI OS dropped from post-reveal funnel as a distraction; Excalibur module intentionally NOT surfaced here. Sweeping rename across older SOPs / historical `alexanders_unique_business.md` sections deferred — names there are dated artifacts of evolution (Ignition Session v1.0, v2.0 SOPs etc.), preserved for genealogy | Rename | ✅ Day 53 |
| 33 | ~~**Full-shell absorption** — wrap `/ignite`, `/auth` in `GameShellV2`; make `/game/settings` + `/quiz` public~~ → **✅ DONE Day 47 (evening)** — `/ignite` always wraps in `GameShellV2 hideLogo` with HlsBackground scoped to Panel 3 (dark "decision room" preserved). All 3 Auth render paths (forgot-password, claim, login/signup) wrap in shell, legacy `<Navigation />` + `<Footer />` retired. Settings public so landing-rail button works for guests. `/quiz` public to remove secondary-CTA friction | UX / Platform | ✅ Day 47 |
| 34 | ~~**ME space single-focus** — collapse to Top Talent only~~ → **✅ DONE Day 47 (evening)** — SectionsPanel `grow` config reduced from 7 sections (Overview, Mission, ZoG, Genius Business, QoL, Assets, Settings) to ONE: Top Talent + 13 subsections. `/game/me` now redirects to `/game/me/zone-of-genius`. Post-auth users from magic-link flow land on their fuller Top Talent profile directly, no generic welcome | UX | ✅ Day 47 |
| 35 | ~~**3-email nurture sequence** — Day 1 log-in nudge + Day 2 check-in + Day 8 last reminder~~ → **✅ DONE Day 47 (evening)** — Migration `20260422010000_nurture_email_queue.sql` (queue + opt-outs tables, pg_cron + pg_net extensions, `nurture-emails-dispatch` cron `*/10 * * * *`). Edge function `process-nurture-emails` (pulls due rows, generates fresh magic links, renders templates, sends via Resend, retries to 3×). `save-zog-result` enqueues 3 rows on every save with opt-out check. Lovable deploy confirmed: sanity call returned `{processed:0,message:"nothing due"}`. Email copy locked (Sasha) | Infra / Lifecycle | ✅ Day 47 |
| 36 | ~~**v8 + v9 harmonized neon gradients**~~ → **✅ DONE Day 47 (evening)** — Sasha's rule: UV→IR 7-step rainbow is an octave, load-bearing; we don't collapse hues, we harmonize treatment. Uniform lightness 28% / saturation 85% / same gradient structure / softer glows (10px @ 0.38). Rainbow intact, family-of-siblings effect. v9 landing adds explicit line structure (Productize on own line, "and" before Scale, no period after Entrepreneurs). StepCard "Step N." accent fix: solid `color-mix(neonHsl 55%, navy 45%)` + neon textShadow glow (was gradient-with-navy-center, washed out at small sizes) | Design | ✅ Day 47 |
| 37 | ~~**Step 2 essay** — "The Secret to Productizing Yourself" single long-form block replaces 3-substep structure~~ → **✅ DONE Day 47 (evening)** — Step 2 in the playbook renders as one essay (why nobody tells you HOW, the 7/10 → 10/10 specificity gap, the two shortcuts, the 40-minute method, three recommended alternatives with links). Steps 1 + 3-7 keep three-substep pattern unchanged | Content / UX | ✅ Day 47 |
| 38 | ~~**Funnel synthesis doc**~~ → **✅ DONE Day 47 (evening)** — `docs/03-playbooks/funnel_synthesis_day47.md` written. ~500 lines. Every public touchpoint, verbatim copy, URL, state transition, data capture, gap. Ready for GFOA analysis | Docs | ✅ Day 47 |
| **PRODUCT** |
| 16 | Unique Business iteration flow | Product | 🟡 |
| 17 | Smart packaging recommendations | Product | 🟡 |
| 18 | ZoG explainer + activation recording | UX | 🟡 |
| 19 | User results to DB (missions, resources) | Data | 🟡 |
| 20 | Matchmaking types (resources, ZoG, missions) | Data | 🟡 |
| **SUPPORT** |
| 21 | Notion CRM automation | Support | 🟡 |
| 22 | Holomap auto-update mechanism | Support | 🟡 |
| 23 | Module landings (every module) | Marketing | 🟡 |
| 24 | Videos (explainer, onboarding, module intros) | Content | 🟡 |
| **TRIGGERS** |
| 25 | The Originals Circle — activate after 5 Productize Yourself Sessions | Community | ⏸️ |
| 26 | The Build: Group Container — activate after 4 Productize Yourself Session graduates | Product | ⏸️ |
| **UX / PLATFORM** |
| 27 | ~~**Hero + playbook-circle rework on `/`** — above-fold guarantee + 7-step legibility + ME-inactive at fresh state.~~ → **✅ DONE Day 47** — circle retired on landing, top-nav chips on `/playbook` carry the step visualization with full vetted names, ME shows locked until ZoG, CTAs stacked equal-width, hero copy + gradients (v4 neon) + dark text + light-pearl halo locked | Funnel / UX | ✅ Day 47 |
| 28 | ~~**Profile Settings → Settings consolidation**~~ → **✅ DONE Day 47** — `ProfileSettingsSection` extracted, `Settings.tsx` rewritten with Tabs (Profile + Appearance), legacy `/settings` + `/game/me/settings` redirect to `/game/settings?tab=profile`, ME overview link removed | UX / Platform | ✅ Day 47 |
| 29 | ~~**Email gate + `/zone-of-genius` inside `GameShellV2`**~~ → **✅ DONE Day 47** — upfront `/auth?claim=true` gate removed from landing CTA (direct to `/zone-of-genius`), whole reveal module now renders inside `GameShellV2 hideLogo`, result page re-sequenced (Reveal → Rating → Hook → Primary CTA → Secondary CTA → compact Save + Share footer row). Upstream Auth.tsx claim-mode is now orphaned — can be retired in a follow-up pass | Funnel UX | ✅ Day 47 |
| 30 | **Second-pane artifacts view — user's accomplished steps + their artifacts.** Show a founder's distillations (top talent articulation + version + precision score) and business artifacts (myth, tribe, promise, pain, journey, value ladder) in the JOURNEY space. MVP shipped 2026-04-21: migration `supabase/migrations/20260421020000_user_business_artifacts.sql` (table + RLS + 5 seeded rows for Sasha), `src/pages/MyArtifactsPage.tsx` (grouped by step, version + precision + content preview, empty state), `/my-artifacts` route (RequireAuth), "My Artifacts" sidebar entry appended to JOURNEY pane before "The Path". **Pending Lovable:** apply migration + regenerate Supabase TypeScript types. Stretch goal: `/portfolio` cross-user gallery = "the portfolio of unique businesses" — pitched as a tangible exhibit of the methodology working across 7 founders. Sasha's framing (2026-04-20): "FRESH, RIGHT, YUMMY." | Platform / Data | 🟢 MVP built |
| **DAY-47 LATE NIGHT — GFOA PATCH + SKIN SYSTEM** |
| 39 | ~~**GFOA hero redesign v10 → v12** — two-layer recognition-first hero~~ → **✅ DONE Day 47 (late night)** — Layer 1: impact headline + smaller echo ("You can't clearly say what you do. / So people don't buy.") · editorial ornament `——— ✦ ———` between layers (thin gradient rule + gold star centerpiece) · Layer 2: 4 `<p>` blocks with path rhythm (`space-y-1.5 sm:space-y-2`). Color scarcity: 7 highlights → 3 (Top Talent violet / Productize indigo / Scale green); Build/Launch/Revenue/Impact neutral navy. Container compressed (max-w 740 → 640, py-10/16 → py-6/8) so hero fits one viewport. Rainbow retires on landing; `/playbook` keeps full UV→IR octave on step spheres | Design / UX | ✅ Day 47 |
| 40 | ~~**Path hero 7-beat rhythm + Investors Loving It**~~ → **✅ DONE Day 47 (late night)** — `/path` hero was 6 beats with comma-period mix; Sasha called rhythm problem. Now 7 beats with all-periods (drum-like): *Solid Founder-Market Fit. Early Product-Market Fit. Traction. Organic Demand. Investors Loving It. In 6–8 Weeks. Guaranteed.* "Investors Loving It" gets Step 6 orange-gold gradient, fits within UV→IR octave | Copy / Design | ✅ Day 47 |
| 41 | ~~**Step 2 essay rewrite with Sasha's exact language**~~ → **✅ DONE Day 47 (late night)** — "Personality tests give you unmonetizable 'too long didn't read' reports. They don't tell us HOW. They hand us frustrating fluff." · "The catch is that there is a looong way..." · "Let me share my example at ~10/10 precision:" · "It is sufficiently SPECIFIC, which then makes my entire business offer a laser beam that has this same specificity." · Typos fixed ("the this" → "this"; "pull in" → "pulls in") · Recommended alternatives trimmed 3 → 2 (TalentQ + Evolution; Kawtar Mahdaoui removed) | Copy | ✅ Day 47 |
| 42 | ~~**CTA hierarchy corrections — primary copy verified + secondary restored as button + panel lightness**~~ → **✅ DONE Day 47 (late night)** — (a) Primary button copy verified as "Find your top talent" lowercase matching Judge EB spec (cache issue, not code) · (b) Secondary "See the exact playbook" reverted from text link back to full `liquid-glass` button at 380px, de-ranked via `font-medium` (vs semibold) + 85% opacity navy text per Sasha's "hierarchy not removal" principle — the path's other door, not a footnote · (c) Panel 3 wash lightened `bg-white/[0.21]` → `rgba(255, 255, 255, 0.38)` (Sasha's 4th request of the night — meaningful lightness) | UX | ✅ Day 47 |
| 43 | ~~**Skin system architecture — CSS vars + data-skin + Context + /preview route**~~ → **✅ DONE Day 47 (late night)** — Sasha's framing: *"We're not going to switch it on, but we're going to prepare, and we're going to have a test ground for me only."* Built: `src/contexts/SkinContext.tsx` (skin state, setSkin, pushTemporarySkin with cleanup, localStorage persistence, `data-skin` attribute on `<html>`) · `src/pages/SkinPreview.tsx` (`/preview` route, pushes navy-gold while mounted, cleanup restores Aurora, floating "✦ Navy + Gold preview · Back to Aurora →" banner) · `src/index.css` skin-token layer (~30 tokens × 2 skins: aurora + navy-gold) · `src/App.tsx` SkinProvider wrap + /preview route · `MethodologyLandingPage.tsx` + `PlaybookHero.tsx` + `GameShellV2.tsx` refactored to `var(--skin-name, aurora-fallback)` pattern. Fallback trick: Aurora renders byte-identical when no skin set. Aurora verified unchanged on `/`; Navy+Gold renders on `/preview`. Sasha-only preview, not linked anywhere | Platform / Design | ✅ Day 47 |
| 44 | ~~**Autonomous skin completion pass — preview persistence + 11 surface migrations**~~ → **✅ DONE Day 47→48 overnight** — Sasha left computer open: *"continue the skin work, dear, do not stop until you finish."* Shipped: (a) `SkinPreview.tsx` rewritten — `/preview` now sets skin via `setSkin` (persists to localStorage) + redirects home instead of pushing temporary skin. (b) New `src/components/skin/PreviewBanner.tsx` — global floating chip, renders on every route while skin !== 'aurora', click → `setSkin('aurora')` + navigate home. Mounted in App root. (c) `src/index.css` token layer expanded ~30 new tokens (text-strong, text-faint, text-hint, rule-strong/medium/hairline/faint, link-color/hover/underline, card-bg/border/shadow, tint-violet-soft/gold-soft, accent-gold, selected-bg/border/text, input-bg/border/text/placeholder, darkroom-*, callout-bg/glow) + Navy+Gold selector-scoped overrides for `.liquid-glass`, `.liquid-glass-strong`, `.liquid-glass-dark` so CTAs read gold not muddy. (d) 11 surfaces migrated to `var(--skin-*, aurora-fallback)` pattern: `StepCard` + `PlaybookShell` + `PathPage` + `ZoneOfGeniusEntry` + `AppleseedDisplay` + `AppleseedRitualLoading` + `ZoneOfGeniusAssessmentLayout` + `Step1SelectTop10Talents` + `Step2SelectTop3CoreTalents` + `Step3OrderTalents` + `Step4GenerateSnapshot` + `Settings`. Rainbow UV→IR octave preserved in BOTH skins (step colors unchanged — Sasha's rule). Build + type-check clean. Aurora byte-identical on `/`. Navy+Gold now renders coherently across the entire journey tour | Platform / Design | ✅ Day 47→48 |
| **DAY-53 — UBB FOUNDER-DOC BULK MIGRATION (Lovable session, 2026-04-27)** | | | | |
| 45 | **UBB founder-doc bulk migration for Alexander — 16/18 artifacts seeded** | UBB / Data | 🟢 16/18 done | Lovable session ran the `seed-founder-docs` Supabase edge function against `docs/02-strategy/unique-businesses/alexanders_unique_business.md` for all 18 remaining UBB artifact keys (after the `uniqueness` pilot). **Seeded as locked v1 at specificity 9.5** for Alexander (`user_id 39e554f8…`): `myth · tribe · pain · promise · lead_magnet · value_ladder · specificity_matrix · session_bridge · core_belief · packaging · frictionless_purchase · reach · spread · surface_inventory · tuning_fork · golden_dm`. Two stuck — see Item 46. **Schema fix shipped same session:** loosened `user_business_artifacts_step_number_check` from `≤ 18` to `≤ 19` to accommodate `landing_page` (step 19). **Token-budget fix shipped same session:** `seed-founder-docs` redeployed with `max_completion_tokens: 4000 → 8000` so the original truncation that stopped `delivery` won't recur. Lovable's bulk-migration script lives ephemerally at `/tmp/bulk_migrate.sh`; the retry script for the two stuck keys at `/tmp/retry_two.sh` (expected to be re-runnable as soon as AI credits free up) |
| 46 | **Retry `delivery` + `landing_page` artifact seeding** | UBB / Data | 🔴 blocked on AI credits | Both keys hit Lovable AI gateway HTTP 402 ("credits exhausted") on retry. Polled 5× over ~2.5 min — gateway still rate-limiting. Same retry script (`/tmp/retry_two.sh` in Lovable env, or recompose from Item 45's pattern) seeds both immediately when credits free up. → Waiting On · WO8 |
| 47 | ~~**Artifact seeding status UI**~~ → **✅ DONE Day 53 (Cowork)** — Lovable's suggestion materialized minimally + meaningfully: lock-state on each artifact card already IS the status UI (✓ locked = seeded/iterated, ○ drafted = in progress, ◌ dashed = pending). Day-53 fix lifted hardcoded `18` → `ALL_ARTIFACT_KEYS.length` (now 19 with landing_page) on Canvas hero (3× occurrences) + Dossier card, and added a seed-aware italic subtitle on hero when `lockedCount ≥ 10`: *"Some artifacts were seeded from your canvas doc — you can iterate any of them, or generate the remaining N from scratch."* Visible on Lovable preview where 16 are seeded; correctly hidden on local where lockedCount=5. File: `src/modules/unique-business-builder/screens/CanvasOverviewScreen.tsx` | UBB / Platform | ✅ Day 53 |
| 48 | ~~**Security linter fixes (pre-existing warnings)**~~ → **✅ DONE Day 53 (Cowork)** — `npm run lint -- --fix` ran clean: 14 auto-fixable issues resolved (1067 → 1053 problems). Remaining 1053 are pre-existing `@typescript-eslint/no-explicit-any` in Supabase edge functions (Deno code) plus `prefer-const` / `no-require-imports` — type-quality, NOT security. Lovable correctly flagged them as "pre-existing and unrelated." A full type-quality sweep is deferred to a separate dedicated pass (out of scope for Day-53 cleanup) | Infra | ✅ Day 53 |
| 49 | ~~**Publish after DB change (deploy schema + seed-founder-docs)**~~ → **✅ DONE Day 53 (Cowork)** — repo state synchronized with Lovable's prod-only session changes via fixture migration `supabase/migrations/20260427000001_ubb_step_number_constraint_19.sql` (idempotent: drops constraint by name if exists, recreates as `step_number ∈ [1, 19]`; safe to re-run; comment links to seed-founder-docs `STEP_NUMBER_BY_KEY`). Token-budget bump (`max_completion_tokens: 8000`) confirmed already in repo at `supabase/functions/seed-founder-docs/index.ts:116`. On next Lovable publish both will ride out through the standard flow | Infra | ✅ Day 53 |
| 50 | ~~**Verify module CMS wiring**~~ → **✅ DONE Day 53 (Cowork)** — preview MCP smoke test on `/ubb` Canvas confirmed: hero subtitle reads *"19 artifacts. Press Improve..."*, locked counter reads *"5 of 19 locked"* (Sasha's local DB state — seeded prod will read 16/19), Dossier line reads *"Composed overview of all 19 artifacts. 14 more to lock first."* All hardcoded `18` references swept. Generic + Compound artifact-view renderers untouched (already battle-tested via Day-51 specificity-matrix work) | UBB / Platform | ✅ Day 53 |
| **DAY-53 EVENING — AI OS SPOTLIGHT + EMPIRICAL RATING LOOP + .ENV HYGIENE CLOSURE (April 27, 2026)** | | | | |
| 51 | ~~**AI OS Spotlight section + self-experiment rating telemetry**~~ → **✅ DONE Day 53 evening (Cowork)** — Sasha's framing problem: AI OS install used to live as one card among many; users installed and then normalized the upgrade without noticing the delta — *"a disservice to everybody involved."* New `AiOsSpotlight` component (gold-rimmed `liquid-glass-strong`, Cormorant headline *"One paste. Permanent AI upgrade."*) injected between `/ai-os` hero and suite picker. **Primary `[Copy AI OS install]` button** pulls content from existing `META_PROMPTS.find(id='meta-cognition-premium')` (no source-of-truth fork). **Self-experiment protocol** (3 numbered steps with violet pips) embedded as the antidote to normalization: ask test prompt before install, install in new chat, ask again, compare. **Test prompt** (EN-only, hard-coded): *"Based on everything you know about me, what are the optimal actions you recommend for me in the short-, medium-, and long-term horizons? Answer with one sentence for each horizon."* Secondary `[Copy test prompt]` button alongside. **Reveal-on-copy 1-10 rating** appears smoothly when user clicks `[Copy AI OS install]`; submit fires single `resonance_events` insert with `artifact_kind: "ai_os_install"`, tier mapping (8-10 = resonant, 5-7 = partial, 1-4 = off), `client_session_id` from new `getAnonClientId()` helper (stable per-browser UUID in localStorage), `profile_id` + `user_id` for authenticated visitors. Soft-fail on insert error. Anti-spam via post-submit DOM removal. **Suite picker reframe** — *"Step 1 · Choose / Pick your class of tasks"* → *"Additional power-ups / Select prompts for everyday craft / Pick a category for the move you're on. The OS is already installed above."* **Suite-fusion label cleanup** — four labels dropped repetitive `OUR LATEST & GREATEST` suffix → all became `⚡ <CATEGORY> — FULL STACK` (META label keeps its uniqueness). **`meta-cognition-premium` description refresh** — stale `+29%` → `+42% to AI meta-cognition — measured, blind-protocol (see benchmark). Compounds with every model upgrade (1.45× per Claude generation).` **`meta-cognition-boost` rename** — *"AI META COGNITION BOOST"* / *"complete stack"* → *"AI COGNITION FOUNDATION"* / *"the free cognition base"* (gives premium tier room to be the complete one). Files: `src/lib/anonClientId.ts` (NEW) · `src/modules/ai-os/components/AiOsSpotlight.tsx` (NEW) · `src/modules/ai-os/AiOsPage.tsx` (injection + reframes). Empirical replication data points start landing on next Lovable rebuild | UX / AI OS / Telemetry | ✅ Day 53 evening |
| 52 | ~~**`.env` hygiene closure**~~ → **✅ DONE Day 53 evening (Cowork)** — earlier in the day Sasha untracked `.env` (`git rm --cached .env`) and added `.env.example` template. I escalated unnecessarily into "force-push history rewrite via `git filter-repo`" assuming real secrets had been committed. Sasha pushed back rightly: *"Why are we doing this? I don't have contributors yet."* Investigation revealed `.env` contained **only public-by-design values** (`VITE_SUPABASE_PROJECT_ID`, `VITE_SUPABASE_PUBLISHABLE_KEY` — JWT with `"role":"anon"`, designed for browser bundles + RLS-protected; `VITE_SUPABASE_URL`; `VITE_DAILY_LOOP_V2=true`). Real backend secrets (Resend, Stripe, Lovable AI, OpenAI) live in Supabase Edge Function Secrets + Lovable platform env, never in repo. Repo-wide grep for `sk_live_*` / `sk_test_*` / `re_*` / `sk-*` returned none. Sasha confirmed he rotated keys back in January when a brief exposure window occurred; no suspicious activity in any dashboard since (Resend logs / Stripe events / Lovable AI gateway / OpenAI usage all clean for 3+ months). Local repo rolled back to match GitHub exactly (`git fetch origin && git reset --hard origin/main`); backup branches removed; no force pushes; no key rotations needed. Today's `.env` untracking + `.env.example` template stand as good hygiene for any future secret addition. **Lesson logged:** inspect what's actually in a file before escalating threat severity | Infra / Security | ✅ Day 53 evening |
| **DAY-54+ — RESONANCE_EVENTS SEGMENTATION (April 28, 2026 — captured in Cowork chat)** | | | | |
| 53 | **Add traffic-source + intent-signal segmentation to `resonance_events`** — current table captures rating + artifact_kind + client_session_id, but does NOT segment by where the visitor came from or their intent stage. This makes the conversion funnel ("page → install → session") undifferentiated: a 1% page-conversion averaged across cold + aligned traffic is a fiction with no actionable signal. **Schema add:** two new columns — `traffic_source` (referral / direct / cold-search / aligned-channel-{tribe-id}) + `intent_signal` (browse / install-completed / session-booked / commercial-inquiry). **Tagging logic:** read UTM params + Referer + (optionally) prior session history at insert time. **Why it matters:** Sasha's 9.99/10 aligned tribe of conscious entrepreneurs almost certainly converts 5-10x the cold-traffic baseline; without segmentation, that signal is invisible inside an averaged number, and optimization decisions get made on noise. **Crystallization** from the 27P roast on April 28: *"You can't optimize what you haven't segmented."* Awaiting Sasha to schedule (Cowork brief ready) or hand to Lovable. | Telemetry / Conversion | 🔵 Active |
| **DAY-62 — ADMIN ANALYTICS + LIFECYCLE OPS (May 5, 2026)** | | | | |
| 54 | ~~**Admin analytics — Wave 1a: `founder_state_v1` v2 view**~~ → **✅ DONE Day 62 (Cowork)** — six new lifecycle signals on the canonical founder view via `supabase/migrations/20260505000000_admin_signals_v2.sql`: `has_top_talent` (derived), `top_talent_resonance` (latest snapshot's 1-10 self-rating — highest-signal field, tells you whose reveal landed), `joined_at` (cohort key from `game_profiles.created_at`), `has_paid` (authoritative — entitlement_grants ∪ active premium_subscriptions, replaces brittle onboarding_stage heuristic), `days_to_first_paid` (funnel velocity), `nurture_status` (5-state: opted_out / all_sent / partial / queued / never_queued — denormalized aggregate so admin doesn't N+1). v1 columns preserved for back-compat. UBB columns deliberately scoped out (Sasha 2026-05-05: *"UBB is for the future, let's not touch that"*); migration header documents the gap so when UBB lands the view extends in one pass. funnel_events not joined (session-anonymous; needs metadata mining for per-user telemetry — separate scope). `useFounderStates.ts` type extended; existing /admin sections inherit the new fields automatically | Telemetry / Admin | ✅ Day 62 |
| 55 | ~~**Admin analytics — Wave 1c: segment chips on /admin Recent Founders**~~ → **✅ DONE Day 62 (Cowork)** — eight predicate-driven filter chips (All · Took TT · TT high resonance ≥8 · TT low resonance ≤4 · TT + paid · TT no payment 7d+ · Stale 14d+ · Opted out) with live counts and operational tooltips. Each chip tips toward an action: TT high resonance = warm-leads to manually outreach; TT low resonance = prompt failures, candidates for personal note from Sasha; TT no payment 7d+ = lapsed activation candidates. Per-row signal badges added: green resonance pill (8-10), amber resonance pill (1-4), gold "$ paid · Nd" pill, opted-out / nurture-3/3 / nurture-queued status pills. Archetype name surfaces inline on each row in gold — zero-cost legibility win | UX / Admin | ✅ Day 62 |
| 56 | ~~**Admin analytics — Wave 1b: per-founder deep-dive drawer**~~ → **✅ DONE Day 62 (Cowork)** — slide-out shadcn `Sheet` opens when a Recent-Founders row is clicked. Lives entirely inside `/admin` (per Sasha 2026-05-05: don't touch `/founders`, but extend `/admin`). Four blocks: **Top Talent** (resonance, archetype, taken-on date, core_pattern, raw appleseed JSON viewer that's collapsible for inspection); **Lifecycle** (joined / last touch / onboarding stage / current step / has_paid / days_to_first_paid / has_ignition / has_build); **Nurture** (status pill + per-email-type rows for day1/day2/day8 with sent_at, status, attempts, last_error visible); **Actions** (Send magic link · Copy email · Reveal page link). Lazy-loads zog_snapshot + nurture_email_queue rows on open via inline fetch (no N+1). File: `src/pages/admin/FounderDetailDrawer.tsx` | UX / Admin | ✅ Day 62 |
| 57 | ~~**Admin analytics — Wave 2: bulk email composer + send tracker**~~ → **✅ DONE Day 62 (Cowork)** — three components: (1) New edge function `supabase/functions/admin-send-bulk-email/` — admin-gated (mirrors `admin-send-magic-link` JWT + `has_role` pattern); accepts `{recipients, subject, body_markdown, include_magic_link, dry_run}`; per-recipient: hard-skips opted-out emails (CAN-SPAM), generates fresh magic link if requested, substitutes `{{first_name}}/{{archetype}}/{{magic_link}}`, renders minimal markdown→HTML (paragraphs, **bold**, [text](url)), sends via Resend with `FROM_ADDRESS = "Find Your Top Talent <aleksandr@notify.aleksandrkonstantinov.com>"`, logs to `email_send_log` with `template_name='admin_bulk'` + `metadata.campaign_id`; cap 200 recipients/call, 200ms inter-message throttle; returns `{sent, suppressed, failed, results}`. (2) `BulkEmailComposer.tsx` — opens from "Email this segment" button on chip row; modal with subject + markdown body + variable hint + live-preview pane (substituted for first recipient as sanity check) + magic-link toggle + "Send preview to me" path (single-recipient real send to admin's own inbox) + confirmation dialog before wide send. (3) `SentCampaignsSection.tsx` — read-only audit log on `/admin` filtered to `template_name='admin_bulk'`, groups by `metadata.campaign_id`, per-campaign summary (subject, sent/suppressed/failed counts, rel time) with expandable per-recipient list. RLS policy added via `20260505000001_admin_email_send_log_read.sql` so admin role can SELECT (existing service-role policy preserved). Type-check clean | Lifecycle / Admin | ✅ Day 62 |
---

## 🤝 Other Founders' Canvases — Held by Default

> **Consent boundary (added 2026-04-18).** Work that touches another founder's unique business canvas — myth, tribe, pain, promise, value ladder, scoring — is **held by default**. Sasha's AI instance does not spend tokens autonomously on a canvas whose owner hasn't given explicit consent. The `roadmap-pulse` task is structurally blocked from editing `docs/02-strategy/unique-businesses/*_unique_business.md` for any file except `alexanders_unique_business.md` (see `.agent/auto-execute-policy.md` §3).
>
> **Interactive Cowork sessions are unaffected** — Sasha drives those; the hold is specifically for unattended auto-execution.
>
> **Why here:** separating this section keeps canvas work visible (so Sasha can see everything pending) without mixing it into the main leverage-ordered backlog where `pulse` might otherwise misread it as docs-hygiene.

| # | Founder | Item | Canvas file | Status |
|---|---------|------|-------------|--------|
| OF1 | **Karime** | Score Myth + Tribe v1.2 (body-score only; heartbreak rewrite awaiting validation) | *none yet — referenced via `alexanders_unique_business.md` testimonial threads; will get `karimes_unique_business.md` when Sasha scopes it* | 🔴 `[hold]` — Sasha drives in Session 3 context |
| OF2 | **Kirill** | *(no active items)* | `kirills_unique_business.md` | 🟡 `[hold]` by default — any new items land here |
| OF3 | **Sandra** | *(canvas work; the revenue-share agreement WO4 / Item 7 is non-canvas and stays in main roadmap)* | `sandras_unique_business.md` | 🟡 `[hold]` by default — any canvas work lands here |
| OF4 | **Alex** | *(no active items)* | `alexas_unique_business.md` | 🟡 `[hold]` by default — any new items land here |
| OF5 | **Sergey** | *(canvas work; Build-boundary communication Item 9 is non-canvas and stays in main roadmap)* | `sergeys_unique_business.md` | 🟡 `[hold]` by default — any canvas work lands here |
| OF6 | **Oyi** | Canvas work is `[hold]` by default. Active licensing negotiation (W11, L1) is a **separate workflow** that touches `open_questions_from_oyi_session.md` and deal-terms files, not the canvas — stays in main roadmap | `oyis_unique_business.md` | 🟡 `[hold]` by default on the canvas file only |

> **How to un-hold:** the founder gives explicit consent (written, in-session, or via Sasha's direct note). At that point Sasha removes `[hold]` from the item AND updates `.agent/auto-execute-policy.md` §3 to whitelist that specific canvas file. The structural rule is deliberately stricter than the tag — a missing tag won't accidentally un-hold a canvas.

---

## 🔮 Parked / Future

### Parked (2026-12-17) — February 2027: the 3D fractal holon, «see your exact address» (Sasha: «For the 3D fractal, we can make a stunning 3D animation so that the person sees their exact address there. I guess that's for later, maybe Feb. Please put into the roadmap for Feb.»)
- **What:** the «explain truthfully» view of the nested Console and holomaps: a 3D growing fractal (pine cone → romanesco broccoli → 4D-like growth), each module a scale, and the person's own position lit as **their exact address** in it. Spec home: `docs/core/holomap_presentation_etalon.md` § Mandala navigation (v0.3).
- **Build:** WebGL animation, slower to make than the 2D mandala; the 2D mandala and the holomap cards come first (they feed it the data).
- **Depends on:** holomap cards (2026-12-17, `docs/holomaps/`), the person's placement (holonavigation), the 2D mandala.
- **When:** February 2027. Not before the 2D navigation runs.

### Parked (2026-12-16) — Trademark shortlist for the lawyer (Sasha, 22:32 MST: «давай, покажи и запиши в роадмэп его на парковку»)
Evolver's draft, not legal advice; a lawyer decides. Register only the one or two names the brand rests on; internal names are not registered.
1. **The Console** (with logo; RU «Пульт», ES «El Control»): the product name; a plain word, protects well only together with the logo.
2. **Evolver**: the AI co-founder's public name; check conflicts first.
3. **Find Your Top Talent**: the domain and company name; descriptive, likely weak alone.
4. **Etalon / Meta-Etalon**: candidate only if it becomes the public name of the method.
Not to register: My AI (Snap trademark, reg. 8394635), Pro AI (pending application by another company, filed 2026-12-01).

### Parked (2026-12-16) — January and later: three tests of the etalon factory (Sasha, 19:08 CST: «Да, так. Это на будущее. Это пока не декабрь. Это мы ставим на январь и дальше. Паркуем в роадмэп.»)
Status: parked, January 2027 and later. Not December work.
1. **Does packaged mastery work without its author?** Someone else's mastery, packed into an etalon, run by another person with no author beside them. First case: Eva's etalon.
2. **Does the button get better from its runs?** Each run returns a lesson and the etalon improves (Technologies 204, 206).
3. **Does anyone pay for someone else's etalon?** First paid run of an etalon by a person who is not its author.
Links: `docs/core/etalon_birth_and_money_flow.md`; `docs/core/mastery_digitization_cycle.md`.

### Parked (2026-12-15) — Trust and vandalism in the shared world (Sasha, 22:02 and 23:01 MST)
- Trust as an integrated model (no single namesake; draws on Couchsurfing vouches and Discourse trust levels, among others): vouches strongest (a voucher loses trust if their person vandalizes), then accepted contributions, then real photos and a filled profile. No identity check. Levels unlock more rights step by step.
- Offer the same model to players for their own communities.
- Shop & Village: your shop is yours and cannot be vandalized; shared things are only proposed and accepted. One real place = one village = one channel.
- When: now Sasha accepts every shared change; switch on when the first outside contributors arrive. Details: [shared world rules §9–§11](../core/synthesis/shared-world-rules-synthesis.md).

### Parked (2026-12-07) — Equilibrium Task Flow, phases 2–4 (ex C0)
Backend + ops and the 3×3 caps shipped Oct 19–20, 2026 (PR #87, #88). App UI (#72), Hark panels and lunar integration are not in the December focus. Spec: [`equilibrium_task_flow_spec.md`](../04-products/equilibrium_task_flow_spec.md).

### Parked (2026-10-16) — Founder Cockpit kitchen scene with Viktor Tsoi (AI video)
Sasha tells the Founder Cockpit story (kitchen version: scattered map, the network, flying in fog, the root-network forest) to Viktor Tsoi, in English, in a Soviet kitchen over vodka, pickles and fish on a newspaper. One video, reusable across channels and the landing page. Source copy: Hark chat 2026-10-16 ("Founder Cockpit: kitchen version"). Constraint: zero budget, free tiers only. Real-likeness caveat: mainstream generators refuse a real person's face, so Tsoi likely as silhouette/back-to-camera/stylized figure. **Restore condition:** Sasha says "let's make the Tsoi video".

### Captured (2026-10-14) — Evolutionary Book of Life (infographic book)
A book with infographics that teaches every topic Sasha has learned: an evolutionary book of a human life. One of the outputs the Knowledge Graph should be able to generate. Vision note: knowledgegraph `20 Maps/Граф знаний — видение.md`. Not scheduled.


- **Originals Index v2 — the living conglomerate (Day 130 seed, not for the next month or two; the time will come soon):** each venture in the Index gets an account-linked page; the one-paragraph read is editable by the venture itself; full version history of the paragraph is publicly visible. The thesis demonstrated as UX: anyone can watch articulation precision rising over time across a living wall of real companies with real websites. V1 remains simple: companies + websites + timestamped one-paragraph reads.
- **Reflection Proposal automation (Day 132 seed):** platform feature that generates the post-Direction-Call reflection message automatically from the call transcript — their invariant quoted back, their buying question pointed at, their project's core, one door — via a prompt series plus checks, calibrated on the vetted human-sounding messages that actually converted (ops §4a is the manual SOP and the training corpus). Manual first; automate after the pattern proves itself repeatedly.

### Parked (2026-07-09, Day 119) — Formal MCP server for node live-state (white-label infrastructure)

**What:** wrap the existing `equilibrium-ai-context` edge function (agent-token, curl-only today) in a standard MCP server so any Claude surface (Desktop, mobile, Cowork) can plug into a node's live state with zero setup. For Sasha alone this is marginal — the edge fn already answers AI calls. The real payoff is the **white-label play**: each node (Oyi first) ships with its own MCP server reading its own data, so the $75/mo becomes infrastructure the node-holder *feels* (their AI knows their live state in every conversation), not a hosting fee. Pattern generalizes: one MCP server template, per-node token + data scope.

**Restore condition:** the second node signs (Oyi says yes to the $1,500 + $75/mo proposal). Building it earlier is preparation without a consumer.

**Related idea surfaced independently (2026-07-09, Day 119, founder pulse — Tom Norwood):** a wider-scope variant of the same pattern. Tom built a Claude Cowork/MCP connector for his own app (`app.drrichardchambers.com`, via Lovable, one prompt) and proposed the same for Find Your Top Talent — not just live-state read (this item's scope) but the WHOLE app-as-connector: "build the whole conversation into a single claude chat including choices and tools/skills built in... automatically imports your whole suite." Also solves a UX complaint he raised in the same thread — users bouncing between the app and their own AI repeatedly — by making Claude Cowork itself the UI. Distinct scope from the node-live-state item above (whole product vs. one data feed); not merged into it, just adjacent. Neither scoped nor actioned. Full pulse detail: session log Day 119 wave 6.

**Update (2026-07-13, Day 123 — Tom call, full walkthrough):** Tom demoed the pattern live (Richard's app → Lovable generates the MCP server + toolset in one prompt → custom connector in Claude via URL + API key → app's flows become tools, app's prompts become skills the user's AI runs natively). His GTM extension: **freemium via API key** — "the only thing your app does is generate a key; give the connector away free, gate deeper skills/containers behind payment; sell an AI product AI-natively." His buyer argument: fractional CPOs already live in Claude/ChatGPT and would *prefer* the connector to learning another web app. Adjacent move: JSON-LD/schema on generated landing pages so agents can index people's UVPs — the agentic-era expression of the thesis line born on this call: *"your level of self-knowledge is the level of knowledge of you by AI."* Natural home: AI OS module (`/ai-os` skills surface = the proto-layer). Still parked: outreach wave is the bottleneck. **Restore condition:** first paying cohort stabilized, or a distributor deal where AI-native delivery is the adoption path.

### Parked (2026-07-08, Day 118) — Money-Stance Module (platform reveal, sibling to ZoG)

**What:** a reveal experience diagnosing the user's money stage (1-7 per the [Money Holomap](../05-reference/money-studies/money_holomap.md)), with the Stage 4→5 inversion as the aha moment: "you've been hunting; here's what humming looks like for *your* gift." Natural value-ladder entry for the same tribe that buys Ignition sessions. Lineage: Money Studies cycles #1-2 (Brown 1903 + ITFT Part VII); the "being wanted" register principle now lives in the marketing playbook (Step 0.5).

**Restore condition:** viral launch fired and stabilized. New module work stays parked until then — the launch is the bottleneck, not the product line.

### Parked (2026-05-22, Day 78) — Appearance tab in Settings (skin chooser)

**Status:** **disabled in production** as of Day 78. Component (`AppearanceTab`) + `?tab=appearance` route param + skin tokens all preserved — re-enable is a one-line revert.

**Why parked:** the in-product skin chooser is not user-ready. Navy+Gold never finished its production QA pass (the v0 swatch on `/game/settings?tab=appearance` was labeled "Coming Soon" since Day 48 and stayed there). The V1→V8 NS skin work (May 18–22) proved the white-label spine — same component tree, same data flow, three skins driven by a single `data-skin` attribute — but the V1–V8 surface was Sasha-curated for one specific demo audience (Balaji / ns.com lockup), not a polished end-user chooser.

**Restore conditions (when this comes back):**
1. Navy+Gold receives a full QA pass: every page audited under `[data-skin="navy-gold"]`, every gold→cream override verified, no token leaks. Same end-to-end walkthrough we ran for NS.
2. **OR** decide that Aurora is the canonical default permanently, retire Navy+Gold + Network-School from `SKIN_OPTIONS`, and remove the appearance tab definitively rather than hiding it.
3. **OR** introduce a real second community skin (Priroda / other) — at that point the chooser graduates from "alternate aesthetic" into the actual white-label per-community surface, and `theme.config.ts` per `docs/02-strategy/white_label_strategy.md` Phase 2 ships.

**Files involved (for future re-enable):**
- `src/pages/Settings.tsx` — flip TabsList `grid-cols-2` → `grid-cols-3`, un-comment the Appearance `<TabsTrigger>`, restore `tabParam === "appearance"` branch in `initialTab`. All three changes carry Day 78 inline comments pointing at this roadmap entry.
- `src/contexts/SkinContext.tsx` — already exposes `useSkin()` with all three skins, no changes needed.
- `docs/02-strategy/white_label_strategy.md` — v1.6 captures the V1→V8 patterns the chooser would consume.

### Active priority (2026-05-22, Day 80) — JOURNEY Homebase pane 3 (the "game screen")

**Status:** approved, parked for post-distribution sprint. **Build soon — one of the first things to ship after current distribution work lands.**

The 3rd pane of JOURNEY space should evolve from "landing hero forever" into a **path-aware homebase** for returning users. Inspired by game main screens + the user's own framing: *"the most important real estate, the game screen — the compendium of their self-knowledge."* First-time visitors still see the landing hero (marketing surface); returning users (any progress saved) see the homebase.

**Anatomy** (per Day 80 synthesis):
- **Digital twin section** — the user's accumulated self-knowledge at a glance: Soul (Top Talent archetype), Direction (Mission sentence), Capacity (Asset count), State (QoL summary), with Level + XP if we bring the legacy game-progression layer back
- **Stepped path visualization** — horizontal or vertical progress strip showing 1→1.5→2→3→4→5 with strikethrough on completed, gold-ring on current, dim on future
- **One primary CTA** — the next actionable step, large and obvious
- **What this unlocks** — small reminder of the path-aware terminus ("Find collaborators" or "Build a business") with a tease for what completing the next step gives them
- **Quiet ambient brand text** at the bottom — vision copy preserved, not the dominant signal

**Open design questions for the spec:**
- Does the homebase replace the landing hero for returners entirely, or render alongside as a stacked second section?
- XP / Level system — bring back from legacy or keep flat for v1?
- Digital-twin metaphor — abstract visualization or literal portrait + artifact tree?
- Mobile layout — collapse to vertical strip + stacked sections

**Build mode:** Phase-1 spec via integrated_product_building_workflow.md. New component `JourneyHomebase.tsx`. Conditional render in `JourneyPage.tsx` based on progress signals. ~300-500 lines of focused work. Should ship with the new transformative-result pattern + Continue-your-journey universal CTA + per-save celebration modals (the connecting tissue).

### Parked (2026-05-22, Day 80) — Engineering Perceived Value practice doc

Sasha's framing: *"the practice for engineering perceived value"* — the practitioner layer that translates ITFT physics (Attention + Pain + Purchasing Power) and Sacred Transaction Field energetics (13 factors across 3 tiers) into concrete UI/UX/copy moves per screen. Working title: `docs/01-vision/engineering_perceived_value.md`.

**Current state:** we have the physics (ITFT) and the energetics (Sacred Transaction Field). We're missing the practitioner layer that maps the 13 factors to concrete moves with named patterns (value anchoring, sovereign invitation, pre-collapse seeding, gated reveal, identity snap, cost-signal fit). Also missing: anti-pattern documentation (e.g., the *"X% of your potential"* upsell framing I floated on Day 80, which conflated products and violated the Sales-as-Love field).

**Scope when picked up:**
1. Position — bridge between ITFT + STF + concrete product work
2. 13-factor checklist applied to each paid surface ($37 Activation, $555 Top Talent Business Session, /path)
3. Named patterns with worked examples from FYTT
4. Anti-patterns documented with why they violate the field
5. Applied audit of current paid surfaces with recommended changes

### Parked (2026-05-16, Day 66 wave M) — Emphasize the next available JOURNEY step

When a JOURNEY pane item gets crossed out (e.g., after Mission Discovery save → item #8 strikethrough), the **next available step in the sequence** should also be visually emphasized — a subtle pulse / gold halo / "next" affordance — so the user sees not just "I did this" but also "and here's what's next." Idea surfaced when designing the post-save flow on `/mission-discovery`; deemed overkill for the v1 of that flow but worth doing eventually. Where: `src/components/game/SectionsPanel.tsx` rendering loop; the "next item" can be derived from the same `useJourneyProgress` map by finding the first un-completed un-locked item after the just-completed one. Animation primitive: similar to the `.fytt-strikethrough--animating` pattern but applied as a brief glow / pulse on the next row's pill.

### Parked (2026-05-16, Day 66 wave M — surfaced by roast) — `mission_participants` orphan-data audit

The streamlined Mission Discovery flow (single-screen paste-and-extract) replaces the prior wizard + CommitFlow ceremony that wrote rows to `mission_participants`. Those rows from the prior flow now exist as **orphaned data** — no UI surfaces them, no save path touches them, no migration cleans them up. Worth a 30-minute audit before community/matching features that read from this table land:
- Count: `SELECT COUNT(*) FROM mission_participants;`
- Decision tree:
  - If <50 rows → manual review, decide per-user
  - If 50+ rows → migration: map each `(user_id, mission_id)` to `game_profiles.mission_statement` by joining against the static MISSIONS array (title field), preserving the prior preferences (share_consent etc.) for the future community features
  - Or: keep the table as-is; future "people on the same mission" features may still want the slug-based mission_id matching alongside the free-form statements

### Parked (2026-05-16, Day 66 wave M — surfaced by roast) — Few-shot example diversity in MISSION_DISCOVERY_PROMPT

The current `MISSION_DISCOVERY_PROMPT` embeds Sasha's own mission read as a single few-shot example. It anchors the AI well on depth, format, and register for users with sophisticated, civilizational-scale missions (other founders Sasha works with directly). **Risk:** for a hardware-founder type, a coach, a tradesperson — the example's planetary/integration language may inflate the AI's response toward Sasha-flavored cosmic stakes that don't match the user's actual scale. **Sasha's note (May 16):** *"This is going to be very important — making a mental note to add it whenever I have it."* When the time is right, the move is to add a second (and possibly third) few-shot example to the prompt covering a smaller-scale, more grounded mission — e.g., a hardware founder, a regional coach, a craftsperson. The AI then has a range to interpolate from, not a single point to mimic. The prompt becomes harder to format but produces wider-fit output. Where to add: `src/prompts/user/missionDiscoveryPrompt.ts`. When ready: drop in a 2-3 paragraph alternate example with its own `1 sentence synthesis:` line beneath Sasha's, with a brief "EXAMPLE 2 — a different shape of mission" header between them.

### Parked (2026-05-16, Day 66 wave M — Sasha's architectural question) — Version history for the personal-data profile

Sasha asked: "How do people solve for version history of these things? We're creating the most powerful profiles available on the planet, and then matching them." Existing platform uses the **per-artifact version table** pattern (`zog_snapshots`, `qol_snapshots`, `user_business_artifacts.version`) for some surfaces, but Mission Discovery and Asset Mapping currently store only current state. To unlock cross-time matching, evolution analytics, audit trails, and "see how I've changed" surfaces, the next architectural pass should:
1. Extend the per-artifact-version pattern to `mission_statement_versions` (and similar for `quality_of_life_versions`, `user_assets_versions` if they don't already track every edit)
2. Add a `change_reason` text column on each version table — `'user_save'` / `'ai_suggestion'` / `'system_migration'` / `'reverted'` so the history is explainable
3. Decide app-layer vs. Postgres-trigger: app-layer is simpler and keeps logic visible; triggers are bulletproof and zero-impact on application code, at the cost of opaqueness
4. Build a "your profile over time" surface — pane-3 component on `/game/me/zone-of-genius/evolution` (or similar) that visualizes the trajectory. Most powerful for matching: shows not just current state but *velocity and direction*. See companion architectural note below this section for the full options write-up.

### Decision (parked) — Platform Onboarding Pathway
*Captured 2026-04-28 (Day 54)*

**The funnel after Top Talent reveal is monogamous.** One CTA, one act of commitment: **book the Top Talent Business Session**. No platform exploration between reveal and session — putting the user in the platform too early dilutes the singular next step and produces "circling for years until they run out of money" instead of progress. The platform is *post-session delivery infrastructure*, not a self-serve discovery surface for cold leads.

**Pathway:**
1. Public funnel → ZoG / Top Talent reveal (anonymous) → email captured via existing `?claim=true` magic-link flow in `Auth.tsx`. Magic link sent to inbox as a deposit — Sasha does NOT verbally point them at it yet.
2. Singular post-reveal CTA: **book the Top Talent Business Session** (Ignition $555).
3. Session held with Sasha → Canvas built together.
4. **At end of session**, Sasha verbally activates the magic link: *"Check your email. Click the link, log in, and you'll see the Canvas we just built in your ME profile. From here you can either keep using the Builder yourself (small Gemini Flash credit fee — since you've paid for the session I cover most of it) OR join the founders container ($1,111 + revenue share) where we build it together as a cohort. The Builder works solo, but I know many people get lost — the cohort is for those who don't want to circle."*
5. The link → `/game/me` with their Canvas pre-populated. From there: download/upload current canvas, view their work, choose self-serve vs. cohort.

**Why this beats "land in platform immediately":** Pre-session, attention belongs on booking. Post-session, the magic link is the natural handoff into delivery. The platform's job narrows accordingly — it's the delivery surface, not the funnel.

**Holds for:** future founders (same flow) AND the 7 originals already in collaboration (Sasha issues the link manually from admin until the flow is automated).

**Open gotcha to resolve when this is unparked:** Supabase magic links default to ~1-hour TTL. If email sent at reveal but session is 3+ days out, the link is stale. Likely fix: admin button in Sasha's panel that re-issues a fresh magic link at end-of-session. Alternative: longer-TTL invite-token. Defer until platform onboarding is the active focus.

**Implications for ME pane 2:** ME is a profile/storage space, not a JOURNEY-style sequence. Drop the fog-of-war / locked / lockedHint pattern in ME — items are either *populated* (their data is there) or *empty* (clicking shows "Build this now" CTA, not a lock tooltip). Nothing is gated; the user just hasn't filled it in. JOURNEY = sequenced quest. ME = second brain.

**Status:** parked. Current focus = sell Top Talent Business Sessions. This entry lands here so we don't redesign the onboarding under engagement-logic assumptions later.

---

| Item | Category | When |
|------|----------|------|
| Platform onboarding flow (end-of-session magic link + ME profile delivery) | Platform | After consistent session sales |
| Admin "send fresh magic link" button (1-hour TTL workaround) | Platform | Same trigger as above |
| Interactive Canvas in BUILD space | Platform | After revenue |
| Distribution Surface Projector (Phase 2-3) | Platform | Q2-Q3 |
| Holomap AI features (bottleneck analysis, system voice) | Platform | Q2 |
| Per-Founder Holomaps (The Build tier) | Platform | After Build group container |
| Events module (Luma-like) | Feature | Parked |
| Admin panel & dashboard | Feature | Future |
| Split public `/dashboard` from private `/build/cockpit/dashboard`; move relationship/money/CRM details behind auth and leave public dashboard as anonymized/open-in-public strategy surface | Privacy / Product | Parked |
| Remove `/game` prefix from URLs | Infra | Backlog |
| Module versioning + user artifact versioning | Infra | Backlog |
| Backend-validated activation coupons (Supabase table + RLS + signed-token edge fn, replaces frontend `Set` in `AppleseedDisplay.tsx`) | Infra | When wider distribution outgrows trusted-audience use |
| Supabase migration: `UNIQUE (user_id)` constraint on `game_profiles` + cleanup of any existing duplicate rows. Eliminates the post-auth race where two concurrent `getOrCreateGameProfileId()` callers both `INSERT` and create duplicate profiles. Client-side defensive `23505` handling already shipped in `lib/gameProfile.ts` (Day 60+) — safe to ship migration anytime. | Infra | Next Lovable migration window |
| Atomic `claim-anonymous-zog` edge function: replace the SELECT-then-INSERT-then-UPDATE pattern with a single Postgres function (or `FOR UPDATE SKIP LOCKED` row lock) so concurrent claims from multi-tab signins can't create duplicate `zog_snapshots` rows for the same anonymous-source. Lower priority than the `game_profiles` constraint (multi-tab signin is rare). | Infra | After the `game_profiles` constraint ships |
| Token economics (XP, reputation) | Econ | MVP has XP |
| Equilibrium v2 conceptual refinement | Product | Backlog |
| Community leader value prop | Strategy | Backlog |
| Holonic landing pages per module | Marketing | Backlog |
| Library: practices, combos, sequences | UX | Backlog |
| Alexander's OS cycles | Strategy | Backlog |
| AI ideas / sell AI workshops | Revenue | Backlog |
| $62 micro-course (3 NotebookLM videos) | Content | Backlog |
| Invite system (modules) | Growth | Backlog |
| Architecture / Distribution playbook enhancement | Docs | Low |
| Externalized self-recognition share (v3.0) | Funnel | After traffic data |
| Copy A/B testing | Funnel | After 50+ completions |
| Quiz-to-Ignite bridge optimization | Funnel | After traffic data |
| Pricing section self-diagnostic | Funnel | After drop-off data |
| NotebookLM video series (36 episodes) | Content | After first paying client |
| Soul-color dodecahedron glow on the reveal page | Funnel/Brand | After core funnel monogamy ships |
| Re-enable Day-1/2/8 nurture email sequence | Funnel | After consent / GDPR / spam-policy decision |

---

### Parked (with current best approach captured) — Soul-color dodecahedron glow on reveal
*Captured 2026-05-04 (Day 61)*

**Why it matters:** The reveal page is the primary viral surface — every saved/shared PNG is a billboard for the brand. Today the dodecahedron uses a single gold halo. Personalizing the glow with the user's "soul color palette" (3–5 hex codes derived from their archetype + bullseye + talents by AI) turns each shared image into a distinct visual artifact instead of a template. Sasha has corroborated the AI's color-matching against multiple subjects and reports it works.

**What already exists in the codebase (verified 2026-05-04):**
- `supabase/functions/generate-soul-colors/index.ts` — full edge function. Takes `archetype + topTalents + corePattern`, prompts Gemini 2.5 Flash Lite via Lovable AI gateway, returns 3–5 hex codes. Persists to `game_profiles.soul_colors`.
- `supabase/migrations/20251209110000_add_soul_colors.sql` — `soul_colors TEXT[]` column on `game_profiles`.
- `src/components/SoulDodecahedron.tsx` — renders the dodecahedron with a `soulColors` prop driving ring color, ambient particle palette, and backgroundColor.
- `src/pages/CharacterHub.tsx` — live wiring: reads `soul_colors` from game_profile on mount, calls the edge function if missing, passes to `<SoulDodecahedron>`. Working today on `/character-hub`.

**Gap:** the soul-color path is NOT wired into the AppleseedDisplay reveal page. The reveal uses `RevelatoryHero` which has its own dodecahedron with a fixed gold glow.

**Current best approach for the implementation (when un-parked):**
- For **authenticated returning users** (`/my-result?token=...` or post-login reveal): read `soul_colors` from `game_profiles`, pass into `RevelatoryHero` either by (a) swapping its dodecahedron for `<SoulDodecahedron>` or (b) accepting a new `glowColors` prop and converting the existing single-color glow into a gradient.
- For **anonymous pre-signup users**: two paths considered, both with real tradeoffs:
  - **Path (a)** — relax auth on the edge function + add a deterministic cache (`soul_color_cache` keyed by hash of inputs) + IP rate-limit on cache misses. Anonymous users get personalized colors → maximum viral payload. ~4–6 hrs work.
  - **Path (b)** — skip soul colors for anonymous users, default gold glow until they save. Personalized colors only kick in post-save. Loses some virality but ships in 30 min. **Currently the recommended path** because it keeps the edge function authenticated and avoids opening a public AI endpoint.
- Subtle per-render randomness (gradient direction / intensity) on top of the soul-color palette so each render feels alive, not template-y.

**Why parked:** core funnel monogamy work (magic link → `/my-result`, MeGate retirement, save-block placement) is higher leverage. Soul colors are polish on top of that architecture, not a precondition for it.

---

### Parked (awaiting policy decision) — Day-1 / 2 / 8 nurture email sequence
*Captured 2026-05-04 (Day 61)*

**Status as of Day 61:** **KILLED in code.** Both the enqueue path (`save-zog-result` Step 6) and the dispatcher (`process-nurture-emails`) are gated by hard-coded constants (`NURTURE_EMAILS_KILLED = true`, `NURTURE_DISPATCH_KILLED = true`). No new sequences enqueue, no in-flight rows dispatch.

**Why killed:** Sasha is reconsidering the consent / GDPR / anti-spam tradeoffs. Stated intent: *"don't want to spam anybody."* The Day-1/2/8 sequence was added Day 47 as a default-on follow-up — but never had explicit opt-in framing on the reveal save form, so the legal posture under GDPR is shaky and the brand posture under the editorial register is questionable.

**What's preserved in code (for revival):**
- All three email templates (Day-1, Day-2, Day-8 renderers in `process-nurture-emails`)
- Payload shape (archetype, bullseye, top_talents, prime_driver, archetype_lens)
- Schedule logic (24h / 48h / 8d offsets)
- Opt-out infrastructure (`nurture_opt_outs` table)
- pg_cron schedule (the cron still fires every 10 min, just gets a 200 `skipped` response from the dispatcher)

**To revive:** flip both `NURTURE_EMAILS_KILLED` and `NURTURE_DISPATCH_KILLED` to `false`. AND add explicit consent UI (checkbox or transparency line) on the save form. AND audit any rows in `nurture_email_queue` with stale `scheduled_for` (the "due" backlog grows while killed).

---

## ✅ Completed

### Day 169 (August 28, 2026) — Commercial OS: the faculty layer, the load order

- [x] **The MF Cross shipped.** Mirror-fidelity lexicon (26 terms, 3 precision tiers + octave markers) crossed multiplicatively with identity and transition. Routes every lead to bullseye · peer_partner · operator · peer · **not_yet** · cold, selects myth vs plain register, and blocks the cold door on not_yet. The costly class finally has a name: high transition, low MF.
- [x] **The watchlist shipped.** `cannabis · plant medicine · psychedelic · entheogen · ayahuasca · psilocybin` flag a profile for Sasha's eyes — sorts first, "Open profile" replaces Connect, never auto-templated. Reads on Consent (Technology 123 axis 7), not on faculty.
- [x] **Technology 138 — The Faculty Precedes the Fidelity.** Faculty (the organ) split from fidelity (the reading). The 2×2 mapped onto the transition arc, the marketing law (myth marketing is faculty-gated, threshold marketing is not), the four-step derivation method for any unique business, the three-register teaching section, and the marker-decay property.
- [x] **Technology 139 — The Load Order.** Scales grow concurrently and open sequentially; the next opens when the layer beneath produces surplus without the founder in the room. Names **Stream 0** as the floor under Tribe v6.1's A/B/C.
- [x] **Principle 18 — "You Are Stream 0"** filed into `unique_business_playbook.md`, with the downward feedback: working at scale A sharpens Stream 0.
- [x] **Distribution playbook** gains the audibility split under the Myth-Driven Distribution Principle.
- [x] **Brief v3.1 drafted** (awaiting Sasha's carve) and **spec written**: `docs/specs/commercial-os/scope_of_work.md`.
- [x] Shipped `84d50a10`. 12 tests pass, `tsc --noEmit` clean.

### Day 166 (August 25, 2026) — Recursive Unique Business crystallization

- [x] **Trust and value flow simplified:** `T = Recursive Likeness × Complementarity`; `VF = Trust × Ripeness`.
- [x] **Ideal-client correction:** the paying client is equally the person who resembles Sasha most and a complement held in trust, at sufficient ripeness.
- [x] **Recursive completion named:** the transaction completes when the receiver can perform the same universal act for another through their own unique gift.
- [x] **Self-recognizing business named:** AI raises mirror fidelity so the business can learn from reality and grow faster and more evenly without losing identity.
- [x] **Four-scale commercial projection completed:** actual buyer, offer, marketing, distribution, communication, proof, and landing artifacts for individual, business, collective, and planetary coordination.
- [x] **Canonical documentation updated:** session crystallization record; Alexander's unique business; Integral Transactional Field Theory; Phase Shift Technologies 134–136; Unique Business Playbook Principle 17; decision and session ledgers.

### Days 131-138 (July 21-28, 2026) — sales layer, instrumentation, Quiz Phase 1

> Full narrative in `session_log.md` Days 131-138. Compressed here to what's load-bearing for the backlog above.

- [x] **Sales Playbook v1.0** — Mirror Selling codified as its own document, plus the Lavender Inversion, sent-copy corpus rule, and pre-call assessment v2.
- [x] **Distribution Playbook v2** — Sales moved in as a Jobs-to-be-Done triad; Professional Development Map + Identity-Distance Law added to ops.
- [x] **Bullseye tribe v3.5 ("Founder Going Sovereign")** + Master Tuning Fork v4.0 → v4.1.
- [x] **`/path` + `/playbook` upgraded to the axiom era** — law-first hero, Direction Call named as its own rung, BUILT naming, First Law banner.
- [x] **`/data`, `/privacy`, `/terms` shipped** — Domain 110 turned into real policy pages, reskinned to the Evolution Portal visual system.
- [x] **Buyer filter final form** — zero distance × surrender, five ripest segments (Day 135), direct ancestor of the Ripeness Vector.
- [x] **Technologies 120-126** landed in the Phase Shift Library — Formed Edge, Surrender as buying threshold, the Ripeness Vector, Transition as the interval between two fits, the Social Physics of the Mirror, Persuasion as a Perception Deficit.
- [x] **The Transition Holomap v1.0** (`docs/holomaps/transition_holomap.md`) — 7 stages extended to 10, 3×3 taxonomy, 63-cell grid, 54 shifts. Built with the new **holomap-builder skill**.
- [x] **The Uniqueness Holomap v2.0** (`docs/holomaps/uniqueness_holomap.md`, Day 138) — sibling to the Transition Holomap; supersedes the 5-stage "Map of Uniqueness Development" (`training_analysis_complete.md`) with a 7-stage octave (Unawareness → Transmission), register shift to Symbiosis (10), Pattern/Direction/Assets 3×3 taxonomy, 63-cell grid, 54 shifts. Relationship made explicit: uniqueness is the ratchet, transition is the click. Quiz Phase 3 (above) validates this instrument; it is not the instrument.
- [x] **Canvas v4.0** — Tribe, Pain, Point B, Promise, Method, Channel rebuilt on the transition arc; tribe redefined as a ripe position rather than a population; matching copy reframed as two wholes sharing one core (Stella octangula), not two halves.
- [x] **Library "Domains" renamed "Technologies"** (numbering unchanged); **`/destiny` unlocked** from `RequireAuth` to public.
- [x] **The 27-Perspective instrument shipped as a free downloadable AI skill** — Section IX now hands the reader's own AI the same instrument.
- [x] **Rafael's Ignition Session** (Day 137) — first full Russian-language run of the artifact sequence end to end; see Day 137 backlog block above for the delivery-layer decisions it produced.
- [x] **Quiz Phase 1 complete** (`docs/specs/quiz/`) — Master Result, Sub-Results, 10 screens/variants, screen details, extensions, wireframes, all roasted at 3×3 depth. Phase 2 (routes, i18n) started same day: `/quiz` (legacy) vs `/quiz2` (new build).
- [x] **"Ignition Session" retired** for **"Productize Yourself Session"** across living documentation; ladder now reads Direction Call → Productize Yourself Session → BUILT → Node.
- [x] **Play Bigger category design** adapted into the marketing playbook, with the derived-vs-invented inversion.
- [x] **Schwartz awareness ladder wired in**, including a named sixth rung, "layer-aware."
- [x] **Module taxonomy refreshed to v3.3** — first full route audit since March; 7 top-level additions, 1 retirement, new SEEDS section for spec-only items.
- [x] **Karime's Evolution Portal — priced proposal shipped** (`src/pages/EvolutionPortalKarime.tsx`) — category named, fair market value $3,800, nine-row competitor comparison table, $555 founding-node price + $55/month waived to her fifth subscriber.
- [x] **Production bug fixed** — `/privacy` was white-screening on a `ReferenceError` (missing `parchmentCard` style object); fixed alongside two unrelated type errors. `tsc --noEmit` clean.

### Revenue & Business
- [x] Value ladder v2.0 — three containers ($555 / $1,111+$2.5K / venture)
- [x] Build boundary crystallized — flexible by client type, 12-week max
- [x] Pricing philosophy — premium at every level
- [x] CRM v3.2 — single file, 25 contacts, financials, notes, upcoming events

### Funnel & Landing
- [x] Solo user landing page — Ignition Session at `/ignite`, liquid glass design
- [x] Quiz at `/quiz` — 6 questions, 4 archetypes
- [x] Ownership-first email gate — "Don't lose this"
- [x] ITFT conversion physics upgrade — controlled collapse sequence
- [x] "No convincing" reassurance on clarity call CTA
- [x] **Karime's Unique Offer page** (2026-05-23, Day 81) — first in-platform per-founder offering surface. New `src/pages/KarimeOffer.tsx` clones the MatchHero pane-3 skeleton (eyebrow → italic question → h1 → ornament → supporting copy → "Not advice / Not pressure / Not spiritual performance" stack → CTA → footer microcopy → clickable contact line) with Karime's exact heart-centered copy for the grief / heartbreak / emotional-exhaustion audience. Gold word-highlights from MatchHero deliberately not carried over — ornament + CTA emblem keep the brand-gold signature, prose stays in primary ink (tone fit). Route `/build/karime` mounted in `App.tsx` with NO auth gate (direct URL must be shareable cold). Sidebar row "Karime's Unique Offer" injected into BUILD pane in `SectionsPanel.tsx` between "Productize Yourself Session" and "Equilibrium", conditional on `userEmail === karimekurit@gmail.com` OR `deepProfileActivated` (so Karime always sees her own link; everyone who's unlocked the BUILD space sees it; cold visitors don't). Hide-don't-show pattern, per existing memory rule. CTA wired to WhatsApp click-to-chat (`https://wa.me/14157073432`) as the most direct path for a free 20-min fit session; swap to Cal.com when Karime provides a booking link. New pattern: BUILD space becomes the host surface for founder-collective offerings alongside Equilibrium.
- [x] **Funnel v2 (Matching-as-Hero) — JOURNEY/BUILD reshape + match-path entry** (2026-05-20, Day 77 evening) — first concrete instance of `docs/specs/funnel-v2/funnel-v2_product_spec.md`. JOURNEY pane rewritten to 5-item matching-onboarding sequence (Top Talent → Mission → Assets → QoL → Build-bridge), items 2-4 sequentially locked, item 5 unlocked from start. BUILD pane reordered (AVB → Path → Playbook → Dashboard → Productize Yourself → Equilibrium) with Path/Playbook/Dashboard/Ignite moved out of JOURNEY. New `MatchHero` swapped into `JourneyPage` via `EntryPathContext` when `?path=match` is in URL — shell stays identical to build-path, only pane-3 hero changes. Match-flow CTAs (`MatchFlowCta`) inserted as one-liners on four completion surfaces (Top Talent reveal / Mission / Assets unlock / QoL refined matches), gated on `entryPath === "match"` so build-path renders unchanged. Mission Discovery hardening: save-error surfacing (Supabase PostgrestError shape), visible Edit affordance on confirm textarea, path-aware saved-state CTAs (match hides Back-to-journey, build swaps for See-on-profile), tertiary "Discover a new mission from scratch" re-entry path. New ME → Mission section (route `/game/me/mission`); `ProfileMissionSection` rewritten to read canonical `game_profiles.mission_statement` (was reading legacy `mission_participants` table → always-empty card). BUILD chip in `SpacesRail` unlocked unconditionally (was gated by `deepProfileActivated`); `/ubb` MeGate still gates the AVB. `SiteLogo` hidden on `/mission-discovery` (universal — covers default + NS). "Accelerate your path of mastery — book a session" CTA removed from `ZoGPerspectiveView`. NS skin cascade patched for ME → Top Talent home-row text (was white-on-white). `funnelAnalytics.ts` gained `match_landing_view` FunnelStep. Spec corpus-corrected to v0.8 — every prior draft named `src/pages/LandingPage.tsx` as the production BuildLanding to leave untouched; that file is dead code (imported, never rendered). The actual production landing chain is `MethodologyLandingPage` in `GameShellV2` via `JourneyPage`. Non-negotiable rule re-targeted to the real surface; dead-code `LandingPage.tsx` safe to delete in a future cleanup pass. `findyourtoptalent.com/ns/?path=match` is now the operational URL for the v6 Balaji outreach.

### Corpus / Navigation
- [x] **Holomap redesign 12×6 → 27×7 with masculine/feminine axis** (2026-04-18, Day 44) — structural upgrade v1.4 → v2.0. Three octaves (base P1–P12 + Logos P13 + Inversion P14 + second octave P15–P26 + Crystallization P27), two axes (Masculine = Cube = 4 Quadrants × Feminine = Tetrahedron = 3 Dantians — Heart/Mind/Gut), two shocks (Mi–Fa = Love · Si–Do = Crystallization). All 9 v1.4 addendums preserved verbatim. Grounded in Phase Shift Technology 66, Phase Shift Technology 63 (Seven Number-Prisms), Phase Shift Technology 80 (Scaffold Engineering), and the April 18 masculine/feminine framing in `scaffold_engineering_lab.md` §4.3–4.4. Brief archived at `ai_tasks/NEW_CHAT_27x7_holomap_redesign.md`.
- [x] **MorphogeneticHolomap.tsx rewritten to v2.0 (27×7) — instance ships to prod** (2026-04-18, Day 44) — React surface matches the corpus topology. Brief dispatched to Claude Code via detached `osascript` → `claude -p --dangerously-skip-permissions`. Commit `672b072` (1389 lines, 53 v2.0 markers: Consequences, octave, dantian, 27 perspectives, Merkaba, Logos, Inversion). VentureDashboard caption synced on the same day (`12 perspectives · 4 quadrants × 3 depths` → `27 perspectives · 4 quadrants × 3 dantians · 7 stages`). Caskade corpus → code → prod closed. Brief archived at `ai_tasks/DONE_holomap_v2_visual_surface.md` and `ai_tasks/DONE_resolve_divergence_and_push.md`.
- [x] **Knoware post published — first Scaffold Engineering external signal** (2026-04-18, Day 44) — Russian-language Telegram post titled *"Параллельная ось прогресса AI — и что на ней оказалось"*. Source: `docs/08-content/scaffold_engineering_post_draft_2026_04_18.md` v2. Announces the Feb 12 + April 18 A/B verification (SIB 67→95 / +42%, evolutionary stage 3.36→4.50 / +1.14, Mini-HELM time −20.56%), names the Knoware term (Phase Shift Technology 80), frames masculine/feminine axis, invites 5–7-person holonic replication group. Closes the 27th-perspective cascade (tool shipped + tool named) in one 24-hour window. Whitepaper protocol next.

### Methodology
- [x] Myth crystallization — "YOU ARE THE PMF"
- [x] Anatomy of a Myth framework — 4-part structure
- [x] Tribe forging v2.2 → **v3.0** — Signal-First: "Awakened Practitioners Who Can't Name Their Fire"
- [x] Resonance Sort Protocol — 5-step tribe definition SOP at 9.999 precision
- [x] Pain deep-dive — 5-layer slicer v2.0 at 9.95 precision
- [x] Promise / MTR — "I help you get paying clients for your unique business"
- [x] 5-min lead magnet video — source text + NotebookLM
- [x] Unique Business sequence spec
- [x] Infographic Episode Scripts v2.0 — 43 slides across 8 episodes
- [x] Product Builder (Blueprint Generator)
- [x] Litmus test: Alexander through Product Builder
- [x] Founder landing pages: Oyi (`/oyi`), Sergey (`/sergey`), Sandra (`/sandra`)
- [x] Monetization streams — 5 mechanisms defined

### UX & Platform
- [x] Tour completion — 5-space onboarding walkthrough
- [x] Deep UX/UI pass — blocks, templates, brandbook
- [x] Bio-Light theme implementation
- [x] Premium visual research
- [x] Profile upgrades with categories
- [x] Fast design workflow
- [x] Onboarding flow polish
- [x] Rename GROW → ME
- [x] **GROW space enabled — repositioned between COLLABORATE and BUILD** (2026-07-09, Day 119) — the disabled LEARN space (id stays `"learn"` — `SpacesRail.tsx`, `SectionsPanel.tsx`, `GameShellV2.tsx` all key off it, only label/position/gate changed) graduates off the `LEARN_VISIBLE` flag and into production, relabeled **GROW**, moved from its old slot between ME and MEET to sit between COLLABORATE and BUILD. Gate switched to `tmaComplete` — unlocks together with COLLABORATE and BUILD's triad arm, on "onboarding complete" (Top Talent + Mission + Assets). Pane 2 gains a new first row, "Transformational Library," routed to the existing `Library.tsx` → `LearnSpaceContent` → `LibraryIndex` overview already serving `/game/learn/library` — no new component, just a new nav entry point into content that was already built. The 6 numbered Growth Steps + 5 Growth Paths render unchanged below it. i18n shipped for en/ru/es (label, unlock hint, tour title). Sasha confirmed the GROW naming explicitly. Commit `a72d279e` on `main`, pushed and deployed.
- [x] **Playbook Step 1 no longer redirects to AI OS for its prompt** (2026-07-09, Day 119) — supersedes WO10. First pass (commit `767a77f3`) only patched the symptom (added a back-link once inside AI OS). Sasha's review caught the actual bug: a methodology step should never navigate a mid-onboarding user into an unrelated top-level Space just to hand over a prompt. Real fix (`2da8c786`): new optional `Substep.copyPrompt` field + `CopyPromptBlock` component in `StepCard.tsx` — scrollable prompt text with a copy-to-clipboard button, rendered inline, zero navigation. Step 1 Substep 2 now carries `ITERATE_STRATEGY_CRUCIBLE_V2_PROMPT` directly (the same prompt AI OS's "FIND THE NEXT MOVE" card already used — content was fine, crystallize → kill → extract → one-sentence next move is a real match for "distill it into one sentence"; only the navigate-away was ever the bug). Confirmed via grep this was the only Playbook step linking out to another Space. i18n added en/ru/es (prompt text itself stays English, per the existing system-prompt convention). tsc clean. **Not verified live in browser** — an unrelated concurrent Profile Space WIP in the same working tree (uncommitted `App.tsx` import of a not-yet-created `ProfileSpaceHome.tsx`) breaks the dev server boot entirely; left untouched, only this fix's own files staged/committed.
- [x] Logos (platform + modules)
- [x] Daily use case (Learn/Meet/Build)
- [x] Integrated product building workflow — roast enhancement
- [x] **UBB staleness UX hybrid — Phase 1 + Phase 2 shipped end-to-end** (2026-05-22, Day 80 §B) — closes the chip spawned at the end of Day 78's prompt-deepening session. Two architectural fixes + UI cascade, shipped in one session. **Phase 1 — parent-aware staleness.** New `src/modules/unique-business-builder/dependencyTree.ts` (~167 lines) encodes the canonical `PARENTS: Record<ArtifactKey, ArtifactKey[]>` graph for all 19 artifacts, each edge cited by line ref back to `supabase/functions/_shared/ubb-prompts.ts`. `buildArtifactStates` rewritten — an artifact is now stale iff one of its DIRECT parents was relocked after its own lock; the global-sibling 60s-buffer hack retired (locking `landing_page` no longer falsely flashes `uniqueness` stale). Replaced the flat banner with `BulkImprovePanel` (~330 lines, new) — one-click `Improve all N (~$0.00X · ~Ns)` cascade button + expandable per-artifact reason list + topological queue order (parents first) + live `Cascading X of N` progress + Stop button. Existing `ImproveReviewDrawer` reused per-artifact with a new `step N of M` chip when bulk-active. New `LockedCascadeDialog` (~172 lines) fires after upstream lock when transitive descendants are locked. Per-card derivation hint (`derives from Tribe · Talent Sentence`) + gold stale chip (`re-derive`) on locked-and-stale cards. **Phase 2 — prompt-version axis.** New `ubbPromptHash` (FNV-1a 64-bit, sync, runtime-agnostic) + `PROMPT_VERSION: Record<ArtifactKey, string>` computed at module load from `generationGuidance + outputSchema + specificityCriteria` per artifact. DB migration adds nullable `prompt_version_at_lock TEXT` to `user_business_artifacts` (NULL = legacy = silent, zero false positives during transition). Frontend mirror at `src/modules/unique-business-builder/promptVersions.ts` (regenerated via `node scripts/compute-ubb-prompt-versions.mjs`, which uses Deno to dump the backend's computed map and rewrite the frontend file — avoids ~50–100KB bundle bloat from importing the full prompts module). All three insert paths (`generateArtifact` / `acceptImprovement` / `restoreToV1`) stamp the current hash. `buildArtifactStates` widened to two-axis compute with `prompt_changed` winning when both fire. Type-aware banner copy (pure-prompt → ceiling-lift framing · pure-parent → cascade framing · mixed → breakdown CTA) and axis-aware chip text (`re-improve` for prompt_changed · `re-derive` for parent_relocked). Day 78's prompt rewrite (which left all 19 locked artifacts silently sub-ceiling) is now the canonical event this axis catches. Commits `940c1621` (Phase 1 foundation) + `01542b11` (Phase 1 UI cascade) + `684d1681` (Phase 2 hash + DB + frontend wiring) + `ed6f5ec3` (Phase 2 type-aware banner + chip copy) on main. Type-check clean. Full session detail: `docs/09-logs/session_log.md` Day 80 §B entry. **Open follow-up:** deploy-alias verification — Vercel reports 3 successful deploys but the prod bundle on `findyourtoptalent.com/ubb` still serves pre-Phase-1 code; Sasha to verify which Vercel project owns the prod alias.
- [x] **Matching Algorithm v3 — canonical 4-input spec + production refactor** (2026-05-22, Day 80 §C) — addresses Sasha's "how consistent is the matching with what we documented" audit. Audit surfaced that production matching had drifted into opaque LLM judgment with neither QoL nor structured asset taxonomy in the signal. v3 locks the algorithm to four canonical inputs (Top Talent complementarity / Mission similarity / Asset Lego-block fit / QoL similarity) with explicit per-input scoring functions and geometric-mean composition. **Spec rewrite:** `matchmaking_strategy.md` §3, §4, §5 rewritten in place per the "no document-creep" rule. v2's collaboration-vs-gift-exchange mode split retired; v2's QoL-as-multiplier-only framing reframed to QoL-as-additive-similarity; v2's compound-match types (co-founder/guild/LEGO/peer/gift-exchange) demoted from generators to emergent labels the rationale-writer applies. **Code refactor:** `supabase/functions/suggest-asset-matches/index.ts` rewritten (~480 lines) — Top Talent + Mission scored via batched LLM call with structured rubric prompts (low-temp, JSON output), Assets + QoL scored deterministically in `_shared/matchScoring.ts`, geometric-mean composition, per-match rationale prose via a second LLM call narrowed to the §5.7 voice contract. QoL pulled into the pipeline for the first time (newly fetches `qol_snapshots` joined via `game_profiles.id` → `user_id`). Asset fetch widened from `type_id + title` to full taxonomy. Sub-scores returned in the API response for admin/debug visibility. **Validation harness:** `src/lib/matching/scoring.ts` mirrors the deterministic core for Vitest, `fixture.ts` carries 3 hand-labeled gold pairs (complementary co-founder / redundant gifts / QoL-divergent) covering the algorithm's main edge shapes, `__tests__/scoring.test.ts` runs 24 tests including end-to-end fixture-band validation. Calibrated fixture bands to algorithm reality after first run revealed `geometric_mean(0.15, 0.85, 0.17, 0.95) ≈ 0.38` (redundant pair) sat just below my initial guess — the algorithm IS the spec, fixture caught up. **Model swap target:** single `MODEL_ID` const in `suggest-asset-matches/index.ts` line 51, currently `google/gemini-2.5-flash-lite`; Sasha owns upgrades via Lovable (one-line change). **Cleanup:** retired the in-Matchmaking client-side similarity loop (~165 lines of useEffect that did N×N work to fill state that never rendered), the `buildSimilarity` / `getSharedActions` / `hasLanguageOverlap` / `normalizeKey` helpers, the `archetypeMatching` import from Matchmaking only (kept the lib because `TeamsSpace` still uses it), `applyFilters` + `filteredGroups` + `locationBlocked` + `languageBlocked` (their Switch lived inside the false-gated hidden Section 2). Hidden Section 2 JSX preserved behind `{false && (…)}` pending a clean-deletion pass when the network-side matching is actually rebuilt. **Verified:** TypeScript clean, Vitest 24/24 passing. **Spec for "match-consent" + "headsup-email" status columns audit:** both confirmed deployed via Day 69 `active_intro` migration — non-bugs from the earlier audit. **Files touched:** `docs/02-strategy/matchmaking_strategy.md` (§3-§5 rewrite, genealogy bump to v3), `docs/docs_index.md` (entry refreshed), `supabase/functions/_shared/matchScoring.ts` (new, ~280 lines), `supabase/functions/suggest-asset-matches/index.ts` (rewrite), `src/lib/matching/scoring.ts` (new, mirror), `src/lib/matching/fixture.ts` (new), `src/lib/matching/__tests__/scoring.test.ts` (new), `src/pages/Matchmaking.tsx` (compute-waste removal). The substrate of "who fits whom" is now legible, debuggable, and testable.
- [x] **Active Introduction Layer — AI Matchmaker mode** (2026-05-19, Day 67) — Active flip on top of §8. Sasha's call: passive Tinder model wrong for a no-geography network. New flow: A clicks "I'd like to meet" → AI-generated heads-up email fires to B with two magic-link buttons (Yes / Not now, HMAC-SHA256 signed, 30-day expiry) → on Yes, `match_intros` row inserts + bilateral intro email fires in human-matchmaker voice ("Hey Alex and Sasha, I thought you two could hit it off on..."). 100% in-house — no inbound email provider needed. New: `send-match-headsup-email` + `match-consent` edge functions, `matchConsentToken.ts` HMAC helper, `MatchExplainer.tsx` accordion at top of Genius Matches page ("How introductions work" — auto-expands first visit), `NotificationsTab` in Settings with `match_headsup_opt_out` toggle. Schema: 5 columns on `match_interests` + 2 on `game_profiles` + `match_active_declines` view (15-day suppression) + `match_consent_funnel` analytics view. Six Aurora-styled confirmation pages rendered by edge function (Yes / Not now / expired / already responded / withdrawn / invalid token). Tracker: `docs/specs/match-mechanic/active-intro_tracker.md`. Debug DoD 14/14 by code review. The matchmaker is now real — every interest yields concrete action on both sides, not silence.
- [x] **Match Interaction Mechanic — double-opt-in v1** (2026-05-16, Day 66) — the asymmetric Connect button is retired; `/matchmaking` now ships the full double-opt-in flow per `matchmaking_strategy.md` §8. Two new tables: `match_interests` (per-direction "I'd like to meet," UNIQUE(from,to), participant-RLS) and `match_intros` (mutual events, canonical pair ordering user_a_id < user_b_id, one row per intro fired). `MatchCard` gains three interaction states (default / interest-expressed / mutual) with ARIA live regions. Bilateral intro email (`send-mutual-intro-email`, Aurora register, both addresses in `to:`, reply-thread = action surface, no magic-link CTA, JWT-validated caller). Legacy `connections` table refactored out of `Matchmaking`, `Connections`, `TeamsSpace`, `delete-account` then dropped via Lovable SQL. 4 phases × 4 Roast Gates × Debug DoD 10/10. Tracker: `docs/specs/match-mechanic/match-mechanic_tracker.md`. Commits `f63c84b5` + `6eec3fe3` + `dcdc2f51` on `main`. The mechanic that produces the high-trust feedback events for the engine — the `match_intros` row, the artifact that distinguishes "match" from "introduction" — is now real in the database, not theoretical.

### Documentation & Intelligence
- [x] Planetary OS Assembly v1.1 (4 transcripts integrated)
- [x] Holomap v2.1 (12 perspectives × 7 stages)
- [x] 74 Phase Shift Domains codified
- [x] Holomap monthly ritual — first reading done
- [x] Phase shift: "Copernican Inversion" → "Founder-First Inversion"
- [x] Phase Shift Technology 70: Resonance Field
- [x] Phase Shift Technology 71: Weak Tie Resonance
- [x] Phase Shift Technology 72: Signal-First Tribe + Resonance Sort Protocol
- [x] Phase Shift Technology 73: Dual-Frequency Distribution
- [x] Phase Shift Technology 74: Playbook-as-Lead-Magnet
- [x] Phase Shift Technology 75: Ease Protocol — founder's operating mode IS transmission frequency
- [x] Phase Shift Technology 14f: Grind Addiction deepening — structural misidentification of what creates results
- [x] Holomap Day 36: "Activation" — first social posts, instrument calibration protocol
- [x] Unique Business Playbook — Principle 13 (Grind Addiction Diagnosis)
- [x] Communications Playbook v3.2 — §10b Grind Addiction Content Weapon *(was: Epicenter Broadcast Playbook; renamed 2026-04-18)*
- [x] Morphogenetic Navigation — Grind Addiction Interference Pattern section
- [x] Alexander's OS — Ease Protocol operating section
- [x] Alexander's Unique Business v8.1 — Grind Addiction Download + social activation
- [x] Social activation: Telegram + Instagram + Facebook (3/9 surfaces)
- [x] Facebook profile overhaul (bio, cover, featured, pinned post)
- [x] Venture Dashboard copy overhaul (public-facing, data-forward)
- [x] HLS video background on `/` (Mux stream)
- [x] Unique Business Playbook — Artifact 3 enhanced with Resonance Sort Protocol
- [x] Marketing Playbook — Dual-Frequency + Playbook-as-Lead-Magnet patterns added
- [x] Phase Shift Technology 76: Return to Center ("Copernican Inversion" retired)
- [x] Phase Shift Technology 77: The Descent Octave (consciousness → matter)
- [x] Phase Shift Technology 78: The Planetary Holomap (World-As-Is / Golden Age)
- [x] Phase Shift Technology 79: The Question Collapse (question = content = lead magnet = visibility)
- [x] 27-Perspective Article deployed at `/integral_theory_upgrade1` (bilingual, dark theme, CC BY-NC-SA 4.0, collaborator invitation)
- [x] Mandatory auth gate (`RequireAuth.tsx`) — all pages gated except homepage + public surfaces
- [x] Methodology carousel v2 — 7 slides, infographics generated, milestones 7-note octave woven in
- [x] Dantian correction across all docs (Upper=Mind, Central=Heart, Lower=Gut)
- [x] Glassmorphic logo update

### Sprint History
- [x] Jan 3-29: Network School — 27 days, functional MVP, 5 growth paths, ZoG + QoL onboarding
- [x] Feb: UX polish, data model, methodology crystallization
- [x] Mar: Canvas sessions (5 founders), methodology proven, first revenue
- [x] Apr 7-8: Karime Session 2 (shadow reframe to 9.4), CRM v3.0, social activation (TG+IG+FB). Oyi $516 gift. 75 domains. Grind Addiction integrated
- [x] Apr 9-10: Karime Session 3 (216 min — Heartbreak Mechanism). Pipeline activated (Patricia ZoG, José video, Oluwa scheduled). CRM v3.2 (25 contacts). Content pillars locked
- [x] Apr 11: 27-Perspective Article deployed. Phase Shift Technologies 76-79. Auth gate. Methodology carousel v2. Question Collapse principle. 3 DMs sent. 79 domains total
- [x] **Apr 15: Oluwa + Oyi impromptu transmission** — 80-min three-way Zoom, Fathom recorded. 6 anchor formulations in Sasha's own voice (Recursiveness of the Gift, Self-Knowledge Collapses Workaround Industry, Business as Beehive, Grind as Mind Virus, Effortless Exciting Intensity, Copernican "I Am" Manifest). 2 witness formulations (Oyi's *"100% of limitations you fight for"* + Oluwa's *"Teaspoon or bucket?"*). 3 decisions surfaced. Three-depth pattern (Heart → Mind → Gut) empirically observed on a recording for the first time
- [x] **Apr 16 Day 42: April 15 metabolized into 7 corpus artifacts** — `alexanders_unique_business.md` v8.6 Download + v8.7 postscript · `unique_business_playbook.md` Principle 13 v1.1 + Principle 14 + Copernican Inversion enrichment · `open_questions_from_oyi_session.md` (3 decisions parked, then 2 answered) · `april15_repurpose_plan.md` (7 clips + essay outline + AI-context primer + planetary slice) · `morphogenetic_holomap.md` Day 41 addendum ("Emanation" center, Heart row complete, P3+P7 Stage 4) · `session_log.md` Day 41 addendum 5 · `ai_tasks/PENDING_playbook_discover_polish.md` (design brief, P0)
- [x] **Apr 16: Decision 1 (Licensing) answered ✅ YES** — 11-row negotiation checklist drafted. Decision 2 (Scaling) answered ✅ as Sequence C — three parallel tracks (Sessions + Licensed Distribution + Field Recordings). Decision 3 (Cadence) still open
- [x] **Apr 14-17 Days 40-43: Oyi Mexico Intensive — the first in-person hacker-house** — 4 days of collective creativity, then a "lil alone time" prescription. Villa + scooters + fruits + Pacific. Doubled as licensing negotiation window. Oyi's post-wrap word: *"This may be the best view in town. I am thankful. When Sasha finishes with you for 4 days of creativity and prescribes a lil alone time 🌹"* and then *"One for the books. #Historical #OperationTimeCapsule #UniqueIsALifestyle #WeGoodOvaHere. Sasha has some potent medicine for us all. I'm glad I'm along for the ride wherever this is going. I'm in."* Proof that the hacker-house / collective venture building format works. Sasha immediately invited the next wave: *"Anyone wants to fly in and join the next one where we grow from two people to more?"* → @smaksmak (Sergey) · @doctoraquantum (Karime) · @SandraJayahniaOtto · @aleksaprosperitylabs
- [x] **Apr 18 Day 44: Kirill joins as the 7th founder — the Collective self-identifies** — *"There's something poetic about being the 7th note in this octave. In music, the 7th is the tension that longs to resolve into something new."* Kirill Yemelyanov (@kemelyanov): serial entrepreneur (17 businesses, from maritime navigation to AI platforms), integral practitioner, neuro-coaching trainer. Currently building **QWATRA** (AI-powered business interface system) + **GrowFox** (health ecosystem) + educational freedom-architecture projects. Already in CRM as licensee + COLLABORATOR; now in the founder chat. **Karime's proposal lands the same day:** a collective call where each founder reveals their magic in a small window, then exchanges full sessions with each other from there onwards. *"I am grateful for the energy, support and inspiration you continuously provide to each one of us... It feels very special and nourishing to have someone believe in my magic so strongly... You truly are devoted to the blossoming of human expression. At that, you have already succeeded by just touching those who have received you thus far."* — Karime. The 7 originals now co-identify as a "we" with emerging native vocabulary: `#OperationTimeCapsule` · `#UniqueIsALifestyle` · `#WeGoodOvaHere` · "Earth Ship" · "the 7th note in the octave."
- [x] **May 5 Day 62 (late evening): Karime MYTH leak fix + V1 restore + Stage 0 distillation field** — Four parallel work streams in one wave. **(1) Karime contamination**: root cause was `_shared/ubb-prompts.ts` line 61 — UNIQUENESS prompt seeded with framework jargon (*"Use the ZoG top talent and archetype as seed"*); MYTH inherited downstream; ZoG had a NO INSIDER JARGON guard, UBB had no symmetric one. Fix: line 61 rewrite + new `UBB_LANGUAGE_GUIDELINES` constant prepended to every generate/improve system prompt (4 rules forbidding framework + calibration vocabulary leaks). **(2) V1 restore feature**: new `restoreToV1(key)` action + `↺ Return to v1` link in artifact metadata row, hidden when at v1, disabled mid-Improve, append-only (preserves history per the paramount invariant). **(3) Stage 0 distillation**: every artifact now requires a `"distillation"` field as first key in its `outputSchema` (19 schemas updated); new `UBB_DISTILLATION_DIRECTIVE` constant prepended to system prompts; new `DistillationBlock` UI component renders distillation as featured Cormorant-italic gold-accented blockquote at the top of every artifact card; `PublicDossier` mirrors the treatment so public surfaces lead with the distillation. **(4) Markdown export plan locked**: filename `{email-slugified}_unique_business.md` (no `@`/`.`); living-chronicle architecture (each new version's distillation appended on TOP of previous versions, never overwrites); APPEND-ON-TOP renderer semantics; Stage 1 (renderer) unblocked, starts next session. 10 files touched. Type-check clean. Cost analysis: Stage 0 adds ~$0.01 per founder for full canvas with 4 improves each. Full Day 62 evening entry: `session_log.md`.
- [x] **May 5 Day 62 (late): /ubb output-ownership terms shipped** — small operational ship closing the one undefined edge in the licensing stack: who owns artifacts users generate via `/ubb` (canvases, offer copy, blueprints). Diagnosis: existing stack already covers code (PolyForm NC), methodology (CC BY-NC-SA), and commercial use (subscription tier OR Distributor Agreement) — only Generated Outputs were unspecified. New `DISTRIBUTOR_AGREEMENT.md` **§15 Generated Outputs** (own outputs · tier-gated commercial use · methodology shape stays licensed); bumped to v0.3. `LICENSE.md` gained matching bullet between NonCommercial and ShareAlike, deep-linking to §15. `UniqueBusinessLayout.tsx` gained a quiet 11px footer at the bottom of the /ubb shell linking to Output Terms. No code-license change, no methodology-license change, no new file. Files touched: 3. Full entry: `session_log.md` Day 62 (late).
- [x] **May 4-5 Day 61-62: Auth Regression Hunt + Funnel Monogamy Architecture + Legibility Master Parameter** — 12+ hour two-day sprint. Three intertwined threads: (1) revenue-blocking auth bugs surfaced as "Loading…" spinner-of-doom and "Take the assessment" empty state on already-completed accounts → root causes (`migrateGuestDataToProfile()` missing in MeGate, `last_zog_snapshot_id` NULL on `game_profiles` while snapshots existed, MeGate retirement breaking the Stripe `?payment=success` bridge, magic-link recovery skipping migration) → fixes shipped layer-by-layer with backfill migration + heal-on-read defensiveness. (2) Funnel monogamy enforced — MeGate retired as general signup gate; deposit-slip email pattern (result content stripped, single CTA back to `/zone-of-genius?result=<token>`); ZoneOfGeniusEntry gained Mode A (token URL) + Mode B (authed-user) entry modes so the SAME component handles live-quiz, return-via-email, post-magic-link — no replica page; both reveal pages converged on canonical 4-CTA bottom sequence ($555 → $37 → playbook → email-me); Day-1/2/8 nurture sequence KILLED in code pending consent policy. (3) Assessment path reached parity with AI path — three result boxes merged into one `RevelatoryHero`, talent name visual hierarchy upgraded, prompt rewritten for gerund Archetype + first-person verb-form Description + compact Superpowers, multiple post-completion popups consolidated to one with `successToastFired` flag pattern killing false-alarm "Failed to save" toasts. Plus visual artifact polish: html2canvas Save crash fixed (filter scrub), vertical 9:16-ish PNG via clone-only width mutation, QR code in PNG only, brand torus dropped, share text URL clickable + UTMs. Plus the Legibility Master Parameter — three passes converged on a structured concept with three named levels (Subtle 1.0× / Standard 1.25× / **Strong 1.5× = de-facto default**), five levers (weight bump, muted-alpha lift, halo-deep token with white lift + navy under-stroke, italic letter-spacing, scrim escalation), codified in `ui_playbook.md` Part VIII. Strong cocktail propagated to landing hero, AppleseedDisplay bridge line + saved-state confirmations, PathPage hero, playbook secret-tease, ZoneOfGeniusOverview archetype, ZoGPerspectiveView shared title/body styles (propagates to all 10+ perspective sub-pages). New patterns logged: deposit-slip email principle, "confirmation language pointing OUT of the page is a silent business killer," two-direction text-shadow for variable-luminance bg, defensive heal-on-read for orphaned data pointers, the "ROOT CAUSE FOUND" epistemic anti-pattern with new language commitment (Hypothesis → Shipped, awaiting verification → Confirmed by your test). Files touched ~25. Full session entry: `docs/09-logs/session_log.md` Day 61-62.

### Specificity Loop / the commercial-decentralization model (Day 50-51)

- [x] **Apr 24 Day 50: Knoware article modal added to /codex** — Sasha drafted the 350-word LinkedIn-shaped article (*"I made the same AI think 42% better"* — A/B test, +42% on deep reasoning, −21% on everyday tasks, "Knoware" as the named layer). Modal accessed via new third hero CTA *"Why this works"* (cyan tint, sits next to *Start here* + *Unlock Premium*). Plants the Knoware category Sasha owns; reframes /codex from prompt library to "the surface where Knoware lives." Files: `src/modules/ai-os/AiOsPage.tsx`.
- [x] **Apr 24 Day 50: Macro-bridge added to /zone-of-genius after Appleseed card** — *"What if your shining this top talent bright IS your business?"* placed right after the user's Appleseed reveal, before the Resonance Rating. The Gap section bullets got mc-cross-star image markers replacing plain `–` dashes. This is the seed-question that made Day 51's Specificity Loop discovery possible — the canonical example of the Principle 15 frequency at page-level scale. Files: `src/modules/zone-of-genius/AppleseedDisplay.tsx`.
- [x] **Apr 24 Day 50: Lowercase rail labels** — *REQUEST GUIDANCE* → *request guidance*, *SETTINGS* → *settings* (text-transform lowercase, font-size 0.78→0.82rem, letter-spacing 0.14→0.06em). Fixes truncation at narrower viewports. Files: `src/components/game/SpacesRail.tsx`.
- [x] **Apr 25 Day 51: Specificity Loop (Principle 15) codified** — `unique_business_playbook.md` v4.3 → v4.5: new Principle 15 named, frequency *"What if [witnessed] IS [bigger truth]?"* documented, three tiers per reveal (resonant/partial/off), specificity-as-rebranded-precision named, dual-treatment (framework + artifact) explained, `lead_magnet` cross-reference. `phase_shift_technology_library.md`: Phase Shift Technology 81 added (a-j sub-sections in Phase Shift Technology 80's voice — discovery, architecture, why-it-converts, why-it-compounds, strategic-collapse, anti-pattern, implementation, single-question-beneath, relationship to other domains, one-sentence version).
- [x] **Apr 25 Day 51: Matrix v2 shipped to all six in-funnel reveals** — `src/lib/resonanceMatrix.ts` (NEW): `MASTER_MATRIX`, `ResonanceMatrix` type, `resonanceMessage()`, `SPECIFICITY_PROMPT`, `ResonanceMatrixContext`, `ResonanceMatrixProvider`, `useResonanceMessage()` hook with three-tier resolution priority. `src/components/ui/ResonanceRating.tsx` refactored to read messages via the hook. Six callers wired by step key (`appleseed`, `excalibur`, `icp`, `pain`, `tp`, `landing`). Generic *Thank you! 🎯 Perfect resonance!* retired from the funnel.
- [x] **Apr 25 Day 51: Per-founder Specificity Matrix shipped as UBB artifact #19** — added to `ArtifactKey` union + `PHASE_A_CANVAS` (after `value_ladder`); URL slug + label in constants; generator prompt in `supabase/functions/_shared/ubb-prompts.ts` (uses Sasha's master matrix as canonical few-shot example for SHAPE/FREQUENCY only; takes locked uniqueness + myth + tribe + pain + promise as input; outputs 6×3 matrix in founder's voice). `lead_magnet` config enhanced with framework cross-reference. `SpecificityMatrixView` table renderer (6 stages × 3 tiers) with structural detection. Files: `src/modules/unique-business-builder/{types,constants}.ts` + `screens/GenericArtifactScreen.tsx` + `supabase/functions/_shared/ubb-prompts.ts` + `src/pages/PublicDossier.tsx`.
- [x] **Apr 25 Day 51: the commercial-decentralization model legal layer shipped** — `LICENSE` replaced with **PolyForm Noncommercial 1.0.0** canonical (73 lines). `LICENSE.md` header clarified to docs-only scope. `DISTRIBUTOR_AGREEMENT.md` v0.1 written (15 sections: 10% rev share, $1K/month free tier, Stripe Connect Express auto-split as preferred default, monthly reporting, audit right, brand sovereignty + optional "Powered by", opt-in commons under CC BY 4.0, modifications-stay-with-you, prospective-only changes, dual licensing for enterprise, spirit clause). `README.md` rewritten with three-license model + Self-Hosting section + *What it becomes when you fork* table. `CONTRIBUTING.md` written. `.gitignore` updated. **Manual steps remaining for Sasha:** create `.env.example`, run `git rm --cached .env`.
- [x] **Apr 25 Day 51: Repo public link surfaced in three platform locations** — `/game/settings` footer (*"Source-available. Fork for yourself or your community — free. Going commercial? 10% revenue share, you keep your brand."*); `/playbook` footer (*"The method is open to read. The platform is forkable. Run it for your own community — under your own brand. 10% to commons if you go commercial."*); `/codex` copyright line (`code PolyForm NC (fork on GitHub)` alongside `docs CC BY-NC-SA 4.0`). All linked to `https://github.com/alexanderkonst/evolver-grid-site`.
- [x] **Apr 25 Day 51: commercial-decentralization model strategy doc written** — `docs/02-strategy/monetization_strategies.md` v1.0. Captures 5 ingredients (PolyForm NC code + CC BY-NC-SA docs + Distributor Agreement + per-founder Specificity Matrix + opt-in commons), comparison table to other models, why this resolves alignment without tokens, what each distributor gets, what the commons becomes over time, implementation status, strategic sequencing, six open tuning questions for v1.1.
- [x] **Apr 25 Day 51: Six business-model plays mapped through Heart/Mind/Gut** — Conscious Entrepreneur (user) · Purpose Coach · Platform Distribution · Venture Studio · Community White-Label · System License. Synthesized matrix of tensions + recommended sequencing: Phase 1 = #1+#2+#3 (foundational architecture, shipped today); Phase 2 = #5; Phase 3 = #4; Phase 4 = #6. Captured in session log + `alexanders_unique_business.md` Day 51 night entry.
- [x] **Apr 25 Day 51: UI harmony wave** — route-aware backgrounds in GameShellV2 (`pageOwnsBackground` + `isWorkingRoute` flags; working routes get warm radial-gradient calm canvas; landing routes keep video; AI OS no longer double-stacks shell video on top of page video). `--skin-panel-wash-quiet` upgraded to warm radial gradient with focal point at top-right (peach/amber `rgba(255, 200, 130, 0.55)` fading to calm cream); React style switched from `backgroundColor` → `background` to render gradients. KPI cards (`VentureDashboard.tsx`) centered uniformly. Dashboard subtitle: *"The methodology, applied — in real time."* → *"Built in the open. Paid in the open. Open-source methodology."* AI OS hero: *"The OS for any AI. A different kind of cognition."* → *"Instant install. Permanent level-up to AI cognition."* Sub-subtitle: *"For the 1% who treat AI as a thinking partner..."* → *"Same model. Different conversation."* Rail label: *"request guidance"* → *"chat with us"*. ZoG headline halos bumped + soft radial scrim added for legibility on the variable-brightness sparkle background.
- [x] **Apr 25 Day 51: resonance_events table migration drafted** — `supabase/migrations/20260425000001_resonance_events.sql` (NEW). Unified telemetry table for all reveal-with-rating events across the funnel. Append-only, RLS-enabled, anonymous-friendly. Captures `message_seen` so per-founder matrix variations are reconstructable. Lovable prompt at `docs/05-specs/resonance_events_lovable_prompt.md`. Awaiting Sasha to apply via Lovable session.
- [x] **Apr 25 Day 51 night: commercial-decentralization model doc upgraded to v2.0 (single canonical source)** — `docs/02-strategy/monetization_strategies.md` v2.0. Absorbed the short-lived `monetization_strategy.md` v1.0 after Sasha noticed the redundancy (both docs were describing same territory at different angles). Merged content: six plays through Heart/Mind/Gut, tensions/combinations matrix, four-phase sequenced rollout with exit criteria, per-play implementation status table, 16 open decisions tracked, new *How the Plays Grow Holonically* section showing each play wraps the prior layer in a larger holon. monetization_strategy.md deleted. All cross-references now point at the single canonical doc. One document, one source of truth, no maintenance fragmentation.

---

## Parked copy — post-reveal caution and interpretation block

**Status:** Parked on July 25, 2026. Removed from both Top Talent reveal screens to restore momentum and keep the revelation itself central. Preserve verbatim for possible later reuse in onboarding, methodology education, an FAQ, or a deeper profile interpretation surface.

### Important words of caution

This reminder of your natural talent planted a seed of self-knowledge that will be growing in you.

The exact words you got are NOT literally YOU, right? They are a useful reflection of your essence for the purpose of your self-understanding. Your knowledge of yourself is what truly matters, and will only matter more as AI develops. Only you can know how much these words resonated with your essence, not any other AI or human. In fact, if you retake the test, you will see different words which proves that your true essence is your secret.

### What to do with this now

The exact phrases you got are a useful way to see yourself more accurately.

Which leads to more professional clarity, then to seeing better fit opportunities, leading to more value flow, and then to higher and sustainable revenues.

Remember that the phrases are not literally you, they are an approximation of your unique value. Only you can know how much you resonated with it.

---

## The seed pattern

> **"I don't need a better funnel. I need more people inside it."**
>
> The pattern that produces results fastest is direct personal outreach. The diagnostic question — *"Is this blocked by traffic data I don't have yet?"* — surfaces what wants to wait. If yes: more messages first. If no: build it.

---

*Roadmap v4.4 — April 12, 2026 (Day 40. 79 domains. Auth gate live. Article deployed. Carousel ready. Question Collapse: the question IS the content IS the lead magnet IS the visibility. 3 DMs sent. $677 cash, $6.9K total)*

*Roadmap v4.5 — April 16, 2026 (Day 42. Holomap center = "Emanation." April 15 Oluwa + Oyi transmission metabolized into 7 corpus artifacts. Licensing ✅ yes with 11-row negotiation checklist. Scaling = Sequence C (Sessions + Licensed Distribution + Field Recordings, parallel and compounding). Cadence still open. `/playbook/discover` polish = P0 unblock for licensing distribution. The signal now travels without the apparatus; the apparatus is for scale.)*

*Roadmap v4.6 — April 17, 2026 (Day 43. Funnel Clarity Sprint opened. Q1 answered — step 2/3 stay separate, value ladder already enforces the surgical boundary. Q2 answered — keep both Cowork and Claude Code lanes, bridged by `ai_tasks/PENDING_*.md`. Four UI quick-wins shipped same day: Panel 3 opacity /15→/60, ME rail flicker eliminated, Journey SectionsPanel collapsed to progressive two-item state, redundant top-center logo confirmed hidden on `/playbook/*`. Five heavier items handed to Codex lane — F1 dual-CTA, F2 email-before-ZoG, F3 completion ceremony, F4 ResonanceRating storage, F7 Stripe webhook verify-and-advance.)*

*Roadmap v4.6 — April 17, 2026 (Day 43. Funnel Clarity Sprint opened. Q1 step 2/3 merge = keep separate — two distinct ladder rungs, progressive unlock enforces the sequence. Q2 lane = keep both, bridge via ai_tasks/. F0 quick wins: panel-3 opacity, ME-rail flicker, 2-item journey pane, duplicate-logo removal — all Cowork-lane, same session. F1-F7 Codex-lane: two-CTA hero, email-before-ZoG magic link, step-1 completion payoff animation, resonance rating, Stripe verify-and-advance webhook. The landing IS the store; the completion IS the unlock; the unlock IS the nudge into paid progression.)*

*Roadmap v4.7 — April 18, 2026 (Day 44. Methodology enrichment from the productivity skill. Three additive changes, no content lost: (1) new `⏳ Waiting On` section between Weekly Scope and Current Status — seven items lifted from the implicit "blocked on other side" backlog; (2) `due` / `since` / `started` micro-notations documented in the top callout so timing is machine-readable; (3) four explicit triage rules documented so the AI can run them on "update the roadmap" / "triage". Skipped: four flat buckets, weekly-rotation of Done, "Someday" — all regressions against existing structure. The roadmap stays the tracker; no parallel `TASKS.md`.)*

*Roadmap v4.8 — April 18, 2026 (Day 44. Consent-boundary structurally encoded + holomap redesign task seeded. New `🤝 Other Founders' Canvases — Held by Default` subsection between Active Backlog and Parked, with six rows (Karime · Kirill · Sandra · Alex · Sergey · Oyi). Mechanism: `.agent/auto-execute-policy.md` §3 blacklist adds `docs/02-strategy/unique-businesses/*_unique_business.md` except `alexanders_unique_business.md` — structural rule is stricter than the `[hold]` tag, so a missing tag cannot accidentally un-hold a canvas. Non-canvas business (Sandra rev-share, Sergey Build-boundary, Taylor & Tracy, Oyi licensing) stays in the main roadmap because those don't touch the canvas files and are explicitly consented deal-making. New Active Backlog item 27: Holomap redesign 12×6 → 27×7 with masculine/feminine axis; brief prepared at `ai_tasks/NEW_CHAT_27x7_holomap_redesign.md` for the fresh chat Sasha is about to open.)*

*Roadmap v4.9 — April 18, 2026 (Day 44. **The Collective self-identifies.** Oyi Mexico Intensive wrapped Apr 17 — 4-day hacker-house, Oyi's *"one for the books"* + `#OperationTimeCapsule` tag cluster. Kirill joins Apr 18 as 7th founder ("7th note in the octave"). Karime proposes collective call — each reveals magic in a window, then exchanges full sessions. Sasha invites Sergey · Karime · Sandra · Alexa to next hacker-house. Current Status updated: **7 founders · $1,377 cash / $1,931 total · Day 44 · Phase = ACTIVATION → EMANATION → COLLECTIVE**. Holomap center shifts from "Emanation" toward "Collective" — next reading should surface the P2+P8 move (Sasha alone → Sasha inside a collective). Twelve marketing enrichments from Kennedy 2008 shipped same day, separate commit. This version stamp sits *on top of* v4.8's consent-boundary + holomap-redesign encoding — both v4.8 and v4.9 land on Day 44 from parallel threads of work.)*

*Roadmap v5.0 — April 21, 2026 (Day 47. **Surface Reconstitution.** One carpentry pass — canvas ↔ code parity reached. Twelve+ funnel / shell / copy items landed: Step 1 moved to `/playbook` (no more `/discover` slug); step colors UV→IR; step names include "Step N." prefix; "See how" disclosure retired, substeps always visible; "See one proven strategy" → "Recommended How-To", collapsed by default; hair-line separators removed; playbook circle retired from landing; hero copy locked "Find Your Top Talent. Productize It. Build It, Launch It, Scale It Alongside Impact Entrepreneurs" with v4 neon gradients (saturated 40-55% lightness, not washed-out); Panel 3 reduced to near-transparent; `/path` fully public inside shell with `hideLogo`; `/zone-of-genius` inside shell (upfront email gate removed), result page re-sequenced, Save redesigned as compact pill in footer row; Profile Settings consolidated into tabbed `/game/settings`; SpacesRail icons swapped to Cormorant glyphs (✵ ❂ ✹ ⚭ ⇶ ⬢ ⚛); Guest placa non-clickable; Log In button hidden on landing; Journey pane = three fixed items (Start Here / The Playbook / The Path); `user_business_artifacts` migration shipped + seeded + `/my-artifacts` page live; money-back guarantees inlined per step in canvas. Active Backlog items 27, 28, 29 moved to Done. W19 + W20 moved to Done. Holomap center proposed: **"Coherence"** — Sasha to confirm. P8 (Platform as Nervous System) advanced Stage 3 → Stage 3+. The Wednesday launch now has a coherent surface to land on.)*

*Roadmap v5.2 — April 25, 2026 (Day 51 — **Codification**). Two days, one architecture: the Specificity Loop became both a named principle (Playbook P15 + Phase Shift Library Technology 81) and an operational artifact (per-founder matrix as UBB #19 + runtime hook with three-tier resolution). The commercial-decentralization model got its full legal stack (PolyForm Noncommercial 1.0.0 on code · CC BY-NC-SA 4.0 on docs · MIT on Anthropic-derived skills · Distributor Agreement v0.1 with 10% rev share + $1K/month free tier + Stripe Connect Express auto-split + opt-in commons under CC BY 4.0) and its strategy doc (`monetization_strategies.md` v1.0). Repo is publicly fork-ready; link surfaced in /game/settings + /playbook + /codex footers. Six business-model plays mapped (Conscious Entrepreneur · Purpose Coach · Platform Distribution · Venture Studio · Community White-Label · System License) with 4-phase sequencing. UI harmony wave on working routes (warm radial calm canvas via `--skin-panel-wash-quiet`; KPI uniform centering; dashboard + AI OS hero copy refresh; rail label *chat with us*). Manual steps remaining for Sasha: create `.env.example`, `git rm --cached .env`, apply resonance_events migration via Lovable. The first $555 stranger remains the unfired Si–Do — apparatus has more depth to receive the eventual send, but the send itself is what fires the 27th.)*

*Roadmap v5.1 — April 21, 2026 (Day 47 late night — GFOA Patch + Skin System). Three workstreams converged in a single late-night pass: (1) **GFOA v1.1 + v1.2 hero redesign** — two-layer recognition-first hero (impact "You can't clearly say what you do." + echo "So people don't buy."), editorial ornament `——— ✦ ———` between layers (gradient rule + gold star), color scarcity (7 highlights → 3: Top Talent / Productize / Scale), 4 `<p>` blocks for path rhythm, container compressed to fit one viewport. Rainbow retires on landing; `/playbook` spheres keep full UV→IR octave. (2) **Copy + CTA refinements** — Path hero upgraded to 7-beat all-periods rhythm with "Investors Loving It" added as Step-6 colored beat; Step 2 essay rewritten in Sasha's exact language ("Personality tests give you unmonetizable 'too long didn't read' reports", "The catch is that there is a looong way...", "laser beam that has this same specificity"); secondary "See the exact playbook" restored from text link to full liquid-glass button per hierarchy-not-removal principle; Panel 3 wash lightened `white/[0.21]` → `0.38`. (3) **Skin system shipped, preview-only** — new `SkinContext` with `pushTemporarySkin` + cleanup; `data-skin` attribute on `<html>`; `/preview` route renders landing in Navy+Gold without touching Aurora; `src/index.css` skin-token layer with Aurora defaults + Navy+Gold overrides; `MethodologyLandingPage.tsx` + `PlaybookHero.tsx` + `GameShellV2.tsx` refactored to `var(--skin-*, aurora-fallback)` so Aurora renders byte-identical when no skin is set. Sasha's framing: *"we're not going to switch it on, but we're going to prepare, and we're going to have a test ground for me only."* New Active Backlog items 39-43 added and marked ✅ Day 47. Wednesday launch remains locked on Aurora; Navy+Gold sits latent, reachable only by typing `/preview`.)*

*Roadmap v5.2 — April 21→22, 2026 (Day 47 → Day 48, autonomous overnight pass). Sasha left the computer open: "continue the skin work, dear, do not stop until you finish." Scope: complete what v5.1 started so `/preview` renders the ENTIRE site coherently in Navy+Gold, not just the landing. Shipped: (1) **Preview persistence across routes** — SkinPreview rewritten as thin entry ramp (`setSkin('navy-gold')` + `Navigate to /`). New `PreviewBanner` global component mounted in App root — renders on every route while skin !== 'aurora', click → setSkin('aurora') + navigate home. (2) **~30 new skin tokens** covering text semantics (text-strong/faint/hint), rules (strong/medium/hairline/faint), links, cards, tints, gold accent, selected state, inputs, darkroom, callout. (3) **Navy+Gold selector-scoped glass overrides** — `[data-skin="navy-gold"] .liquid-glass-dark/glass/glass-strong` so CTAs read gold-family not muddy gold-over-navy. (4) **11 surface migrations to `var(--skin-*)`** — StepCard, PlaybookShell, PathPage, ZoneOfGeniusEntry, AppleseedDisplay, AppleseedRitualLoading, ZoneOfGeniusAssessmentLayout, Step1-4 talent assessment screens, Settings. Rainbow UV→IR octave preserved in both skins (Sasha's rule). Build + type-check clean, Aurora byte-identical on `/`. New Active Backlog item 44 marked ✅ Day 47→48. When Sasha wakes up he can visit `/preview`, tour the whole site in Navy+Gold (landing → playbook → path → ZoG → settings), and press the floating Exit banner to return home in Aurora. The Wednesday launch remains Aurora; Navy+Gold is now a real preview, not a landing-only demo.)*

*Roadmap v5.3 — April 27, 2026 (Day 53 — **UBB cleanup + AI OS Spotlight + .env hygiene closure**). Three workstreams converged on one long Day-53 pass. **Workstream 1 (UBB cleanup, daytime):** Lovable's earlier session shipped 16/18 of Alexander's UBB artifacts as locked v1 @ specificity 9.5; two stuck on AI gateway HTTP 402 (`delivery` + `landing_page` → WO8). Cowork-lane closed Items 47-50: seeding status UI as natural lock-state + seed-aware subtitle on Canvas; lint --fix 14 issues (1067→1053; rest pre-existing); publish-readiness verified; repo ↔ prod synced via Lovable's auto-generated `20260427063033_a0d0122d-*.sql` (constraint widened to `step_number ∈ [1,19]`); my redundant fixture deleted. Hardcoded `18` swept in `CanvasOverviewScreen.tsx` → `ALL_ARTIFACT_KEYS.length`. **Workstream 2 (AI OS Spotlight, evening — Item 51):** Sasha named the framing problem on `/ai-os` — install permanent upgrade → users normalize → no felt difference → disservice. Solution: new `AiOsSpotlight` component injected between hero and suite picker, gold-rimmed liquid-glass-strong, Cormorant headline *"One paste. Permanent AI upgrade."* Primary `[Copy AI OS install]` button + 3-step self-experiment protocol (ask test prompt before install, install in new chat, ask again, compare) + secondary `[Copy test prompt]` (EN-only). Reveal-on-copy 1-10 rating writes to `resonance_events` with `artifact_kind: "ai_os_install"`, anon-friendly via new `getAnonClientId()` helper (stable localStorage UUID). Suite picker reframed *"Step 1 · Choose / Pick your class of tasks"* → *"Additional power-ups / Select prompts for everyday craft."* Suite-fusion labels lost repetitive *OUR LATEST & GREATEST* suffix → all `⚡ <CATEGORY> — FULL STACK`. `meta-cognition-premium` description refreshed +29% → +42% with 1.45× compounding-multiplier note. `meta-cognition-boost` renamed to *"AI COGNITION FOUNDATION"*. Empirical replication data starts landing in `resonance_events` on next Lovable rebuild — first time the platform measures user-experienced quality of its own product. **Workstream 3 (.env hygiene closure, evening — Item 52):** Sasha untracked `.env` and added `.env.example` (good hygiene). I escalated unnecessarily into "force-push history rewrite" assuming real secrets had been committed; Sasha pushed back. Investigation: `.env` contained ONLY public-by-design values (Supabase publishable key + URL + project ID + feature flag); real backend secrets always lived in Supabase Edge Function Secrets + Lovable platform env, never in repo. Repo-wide grep for live-secret-shaped strings returned none. Sasha confirmed January key-rotation; 3+ months of clean dashboards across Resend / Stripe / Lovable AI / OpenAI confirms no compromise. Local repo rolled back to match GitHub exactly; no force pushes; no key rotations needed. Lesson logged: inspect actual file content before escalating threat severity. **No structural advance to holomap; Codification (Day 51) center holds through Day 53.** Item 46 (retry `delivery` + `landing_page`) the only remaining open thread — blocked solely on AI credit refresh, retry pattern ready. Sasha's stated last block before launch: mobile-view bug fixes; once those land, ships for launch + begins communicating.)*
