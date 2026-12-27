interface TitleRule {
  match: (path: string) => boolean;
  title: string;
}

// Day 53 (Sasha 2026-04-27): tab title rules.
// - Empty string = no suffix (tab reads just "Find Your Top Talent").
// - Specific section names take precedence over generic space names so a
//   user with multiple tabs open can tell them apart at a glance.
// - Matches the labels used in the mobile shell breadcrumb so tab,
//   header, and rail all speak the same language.
const titleRules: TitleRule[] = [
  // Root + unknown → no suffix (the old "Home" / "Explore" read as
  // confusing leftover boilerplate in tabs).
  { match: (path) => path === "/", title: "" },

  // Journey space — section-specific so each tab is self-identifying.
  { match: (path) => path === "/playbook" || path.startsWith("/playbook/"), title: "Playbook" },
  { match: (path) => path === "/path" || path.startsWith("/path/"), title: "Path" },
  { match: (path) => path === "/ai-os" || path.startsWith("/ai-os/"), title: "My AI" },
  { match: (path) => path === "/dashboard", title: "Dashboard" },
  { match: (path) => path === "/build/cockpit/dashboard", title: "Founder Cockpit" },
  { match: (path) => path === "/build/cockpit/offers", title: "Offers Board" },
  { match: (path) => path === "/build/cockpit", title: "Founder Cockpit" },
  { match: (path) => path === "/ubb" || path.startsWith("/ubb/"), title: "Collective" },
  { match: (path) => path === "/game/build" || path.startsWith("/game/build/"), title: "Collective" },
  // Game vocabulary (Sasha 2026-10-26, issue #129): labels only. Specific
  // /game/learn/* pages come before the generic Training rule.
  { match: (path) => path === "/game/journey" || path.startsWith("/game/journey/"), title: "Quest Board" },
  { match: (path) => path.startsWith("/game/learn/genius-assessment"), title: "Character Creation" },
  { match: (path) => path.startsWith("/game/learn/qol-assessment") || path.startsWith("/game/learn/qol-results"), title: "Save Point / Level" },
  { match: (path) => path.startsWith("/game/learn/paths"), title: "Skill Tree" },
  { match: (path) => path === "/game/learn" || path.startsWith("/game/learn/"), title: "Training" },
  { match: (path) => path === "/built-by-you/commercial-os", title: "Commercial OS" },
  // Day 55 (Sasha 2026-04-29): tab titles aligned with the new nav
  // vocabulary (noun cores of the action+outcome phrases).
  { match: (path) => path.startsWith("/mission-discovery"), title: "Mission" },
  { match: (path) => path.startsWith("/asset-mapping"), title: "Assets" },

  // ME space → all collapsed to "Top Talent" (single-focus per Day 47).
  { match: (path) => path.startsWith("/zone-of-genius"), title: "Top Talent" },
  { match: (path) => path === "/game/me" || path.startsWith("/game/me/"), title: "Home" },
  { match: (path) => path.startsWith("/game/profile"), title: "Home" },

  // Other surfaces.
  { match: (path) => path === "/library" || path.startsWith("/library/"), title: "Library" },
  { match: (path) => path === "/grow/activate-your-dormant-potential", title: "Your Unfolding Potential" },
  { match: (path) => path === "/grow/consciousness-meets-science", title: "Consciousness Meets Science" },
  { match: (path) => path === "/grow/nature", title: "Nature" },
  { match: (path) => path === "/contact", title: "Contact" },
  { match: (path) => path === "/start", title: "Onboarding" },
  { match: (path) => path.startsWith("/quality-of-life-map"), title: "Quality of Life" },
  { match: (path) => path.startsWith("/game/transformation"), title: "Training" },
  { match: (path) => path.startsWith("/game/marketplace/shop"), title: "Shop" },
  { match: (path) => path.startsWith("/game/marketplace"), title: "Market" },
  { match: (path) => path.startsWith("/game/teams"), title: "Co-working" },
  { match: (path) => path.startsWith("/game/matches"), title: "Co-working" },
  { match: (path) => path.startsWith("/game/collaborate"), title: "Co-working" },
  { match: (path) => path.startsWith("/game/events"), title: "Gatherings" },
  { match: (path) => path.startsWith("/game/meet"), title: "Café" },
  { match: (path) => path.startsWith("/game/coop"), title: "Town Hall" },
  // The direct link to the Your AI instrument.
  { match: (path) => path === "/game/your-ai" || path.startsWith("/game/your-ai/"), title: "My AI" },
  { match: (path) => path.startsWith("/mini-trainings/ai-as-a-mirror"), title: "Mini-training · AI as a Mirror" },
  { match: (path) => path.startsWith("/mini-trainings/ai-that-knows-you"), title: "Mini-training · AI That Knows You" },
  { match: (path) => path.startsWith("/game/next-move"), title: "Next Move" },
  // Row 12 layer 3: the stone and the clock were bare «Find Your Top Talent» tabs.
  { match: (path) => path === "/game/stone" || path.startsWith("/game/stone/"), title: "The Stone" },
  { match: (path) => path === "/equilibrium" || path.startsWith("/equilibrium/"), title: "Equilibrium" },
  { match: (path) => path === "/game", title: "Game" },
  { match: (path) => path.startsWith("/resources/personality-tests"), title: "Personality Tests" },
  { match: (path) => path.startsWith("/resources/zog-intro-video"), title: "ZoG Intro" },
  { match: (path) => path.startsWith("/genius-offer"), title: "Genius Offer" },
  { match: (path) => path.startsWith("/intelligences"), title: "Multiple Intelligences" },
  { match: (path) => path === "/village" || path.startsWith("/village/"), title: "Digital Village" },
  { match: (path) => path === "/holomap", title: "Morphogenetic Holo Map" },
  { match: (path) => path === "/founders", title: "The Originals — Founders" },
  { match: (path) => path === "/ignite", title: "Private Founder-Market Fit Session" },
  // WP-15: the tab reads the place name, as the village labels it (FMF, formerly Mastermind, §14.13).
  { match: (path) => path === "/build/fmf", title: "Live Room" },
  { match: (path) => path === "/quiz", title: "Where Are You" },
  { match: (path) => path === "/quiz2", title: "Top Talent Diagnostic" },
];

/** Tab titles that are a village place's name: the title → the place key in `village.place.<key>.name`. */
const PLACE_TITLE_KEYS: Record<string, string> = {
  "Café": "cafe",
  "Quest Board": "quest-board",
  Home: "house",
  "My AI": "oracle",
  "Co-working": "coworking",
  "Town Hall": "town-hall",
  Market: "market",
  Collective: "workshop",
};

/** Tab titles with their own key in `pageTitles.<key>`. */
const OWN_TITLE_KEYS: Record<string, string> = {
  "The Stone": "stone",
  Equilibrium: "equilibrium",
};

/** The translation, or the English title when the key is missing (a translator that echoes the key). */
const translated = (t: (key: string) => string, key: string, fallback: string): string => {
  const value = t(key);
  return value && value !== key ? value : fallback;
};

/**
 * Returns the section/space label to append to the brand in the tab title.
 * Returns "" for root and unknown routes — caller should drop the " | "
 * separator in those cases (see App.tsx).
 */
export const getPageTitle = (pathname: string, t?: (key: string) => string): string => {
  const match = titleRules.find((entry) => entry.match(pathname));
  if (!match) return "";
  // The Shop reads in the reader's language (roadmap row 8); other tabs keep their English names.
  if (t && match.title === "Shop") return t("shop.title");
  // The Academy tab (judge pass, row 22): the learning space reads in the reader's language too.
  if (t && match.title === "Training") return t("pageTitles.training");
  if (t && match.title === "Live Room") return t("village.place.fire-circle.name");
  // Row 12 layer 3: the tabs that name a village place wear that place's name in the reader's language.
  const place = PLACE_TITLE_KEYS[match.title];
  if (t && place) return translated(t, `village.place.${place}.name`, match.title);
  const own = OWN_TITLE_KEYS[match.title];
  if (t && own) return translated(t, `pageTitles.${own}`, match.title);
  return match.title;
};
