/**
 * The six facets of the ETALON project, for /etalon and /etalon/<facet> (issue #714, Phase A).
 *
 * Hand-curated from the six facet files (single source; this file links, it does not replace them):
 *   docs/core/synthesis/module-map-facet-{1..6}-*.md (v0.2, 2026-12-18)
 *   docs/core/project-map.md (facets and sub-facets, Sasha's map)
 *
 * One module per sub-facet row: the module is what that row holds on our side (its `docs`,
 * the parts it consists of) plus one plain line on what it is and one on how it works.
 * Rows with no module of ours carry `open`: shown as «open», never hidden.
 * `works` = the outside bodies of work credited in that row (link only where the facet file gives one).
 * Module-level text is English only (the docs are English only); facet names and «together»
 * lines are localized because they sit on the main page.
 */

export type EtalonLang = "en" | "ru" | "es";
export type Localized = Record<EtalonLang, string>;

export type FacetSlug =
  | "theory-of-everything"
  | "game"
  | "meta-etalon"
  | "console"
  | "collective"
  | "technologies";

export interface EtalonDoc {
  title: string;
  /** Repo path, rendered as a link to the file on GitHub. */
  path: string;
}

export interface EtalonWork {
  author: string;
  work: string;
  url?: string;
}

export interface EtalonModule {
  id: string;
  /** Sub-facet number on Sasha's map, e.g. "2.14". */
  num: string;
  name: string;
  what: string;
  how: string;
  docs: EtalonDoc[];
  works: EtalonWork[];
  adoptedIds: string[];
  /** Present when the row has a gap on our side: what is still open, in plain words. */
  open?: string;
}

export interface EtalonFacet {
  n: number;
  slug: FacetSlug;
  name: Localized;
  together: Localized;
  sourcePath: string;
  modules: EtalonModule[];
}

export const REPO_BLOB = "https://github.com/alexanderkonst/evolver-grid-site/blob/main/";

const d = (title: string, path: string): EtalonDoc => ({ title, path });
const w = (author: string, work: string, url?: string): EtalonWork => (url ? { author, work, url } : { author, work });

export const ETALON_FACETS: EtalonFacet[] = [
  {
    n: 1,
    slug: "theory-of-everything",
    name: { en: "Theory of Everything", ru: "Теория всего", es: "Teoría del todo" },
    together: {
      en: "A theory of everything made of parts that compose into wholes, with its own atoms, shelves and graph, built in the open.",
      ru: "Теория всего из частей, которые складываются в целое, со своими атомами, полками и графом, построенная открыто.",
      es: "Una teoría del todo hecha de partes que se componen en totalidades, con sus propios átomos, estantes y grafo, construida en abierto.",
    },
    sourcePath: "docs/core/synthesis/module-map-facet-1-theory-of-everything.md",
    modules: [
      {
        id: "universal-ontology",
        num: "1.1",
        name: "Universal ontology",
        what: "A map of reality as holons: wholes that are parts of bigger wholes, all of them growing.",
        how: "Any subject is looked at from inside and outside, as a part and as a whole, so it fits next to everything else.",
        docs: [
          d("Holonic seeing", "docs/templates/holonic-seeing.md"),
          d("Holonic prism", "docs/templates/holonic-prism.md"),
          d("Prime Radiant", "docs/07-technology/prime_radiant_spec.md"),
          d("Integral synthesis", "docs/templates/integral-synthesis.md"),
        ],
        works: [
          w("Ken Wilber", "Integral theory", "https://en.wikipedia.org/wiki/Integral_theory_(Ken_Wilber)"),
          w("Arthur Koestler", "The holon", "https://en.wikipedia.org/wiki/Holon_(philosophy)"),
          w("Alfred North Whitehead", "Process and Reality", "https://en.wikipedia.org/wiki/Process_and_Reality"),
          w("Ludwig von Bertalanffy", "General systems theory", "https://en.wikipedia.org/wiki/General_system_theory"),
        ],
        adoptedIds: [],
      },
      {
        id: "mathematical-formalization",
        num: "1.2",
        name: "Mathematical formalization",
        what: "The ontology written as math.",
        how: "How parts compose into a whole is stated formally, so it can be checked, not only believed.",
        docs: [d("Universal ontology: formalization", "docs/01-vision/universal_ontology_formalization.md")],
        works: [w("Brendan Fong & David Spivak", "Seven Sketches in Compositionality", "https://arxiv.org/abs/1803.05316")],
        adoptedIds: [],
      },
      {
        id: "physical-formalization",
        num: "1.3",
        name: "Physical formalization",
        what: "The ontology tied to physics.",
        how: "The formalization doc touches it; there is no module of its own yet.",
        docs: [],
        works: [
          w("Stephen Wolfram", "Wolfram Physics Project", "https://www.wolframphysics.org/"),
          w("Lee Cronin, Sara Walker et al.", "Assembly theory (Nature, 2023)", "https://www.nature.com/articles/s41586-023-06600-9"),
        ],
        adoptedIds: [],
        open: "No module of ours yet.",
      },
      {
        id: "holonic-taxonomy-of-knowledge",
        num: "1.4",
        name: "Holonic taxonomy of fields of knowledge",
        what: "All fields of knowledge placed on one tree.",
        how: "Each field sits at its level of organization, inside the field it belongs to.",
        docs: [d("Universal ontology", "docs/01-vision/universal_ontology.md")],
        works: [w("Claudio Gnoli", "Integrative Levels Classification", "https://www.iskos.org/ilc/"), w("Ken Wilber", "Integral theory")],
        adoptedIds: [],
      },
      {
        id: "modular-applied-theories",
        num: "1.5",
        name: "Modular applied theories",
        what: "Small theories that can be applied one at a time.",
        how: "Each is a wizard: a few steps you run on your own case.",
        docs: [d("Seven-notes wizard", "docs/templates/seven-notes-wizard.md")],
        works: [w("G. I. Gurdjieff", "Law of octaves", "https://en.wikipedia.org/wiki/Law_of_Octaves")],
        adoptedIds: [],
      },
      {
        id: "primitives-maps",
        num: "1.6",
        name: "Taxonomy and evolutionary maps of primitives",
        what: "The smallest parts of each domain, and how they grow over time.",
        how: "Each domain is broken into primitives and their stages are mapped.",
        docs: [
          d("Worktools evolution holomap", "docs/holomaps/worktools_evolution_holomap.md"),
          d("Skill-quest primitive", "docs/core/synthesis/skill-quest-primitive-2026-12.md"),
        ],
        works: [
          w("Anna Wierzbicka & Cliff Goddard", "Natural Semantic Metalanguage", "https://en.wikipedia.org/wiki/Natural_semantic_metalanguage"),
          w("Lee Cronin, Sara Walker et al.", "Assembly theory"),
        ],
        adoptedIds: [],
        open: "A map of primitives across all domains does not exist yet, here or anywhere.",
      },
      {
        id: "knowledge-graph",
        num: "1.7",
        name: "Knowledge graph, learning",
        what: "Sources joined into one graph that a person can learn from.",
        how: "Each new source is integrated into what is already there, not stacked beside it.",
        docs: [d("Source integration", "docs/templates/source-integration.md")],
        works: [
          w("Math Academy", "Knowledge graph of mathematics", "https://www.mathacademy.com/"),
          w("Niklas Luhmann", "Zettelkasten", "https://en.wikipedia.org/wiki/Zettelkasten"),
        ],
        adoptedIds: [],
      },
      {
        id: "research-collaboration",
        num: "1.8",
        name: "Research collaboration",
        what: "An open lab where authors bring their work into the whole.",
        how: "Each contributor's module keeps its author's name inside the whole.",
        docs: [d("Invitation synthesis", "docs/core/synthesis/invitation-synthesis-2026-12.md")],
        works: [w("Timothy Gowers", "Polymath Project", "https://en.wikipedia.org/wiki/Polymath_Project")],
        adoptedIds: [],
      },
    ],
  },
  {
    n: 2,
    slug: "game",
    name: { en: "I · the Game", ru: "Я · Игра", es: "Yo · el Juego" },
    together: {
      en: "A game whose levels are real passages in a person's growth, played for their own sake in a living world of villages.",
      ru: "Игра, где уровнями служат настоящие переходы в росте человека. В неё играют ради неё самой, в живом мире деревень.",
      es: "Un juego cuyos niveles son pasos reales en el crecimiento de una persona, jugado por sí mismo en un mundo vivo de aldeas.",
    },
    sourcePath: "docs/core/synthesis/module-map-facet-2-i-game.md",
    modules: [
      {
        id: "the-game",
        num: "2.1",
        name: "The game (and tutorial)",
        what: "The Game of Being Me: a browser game about your own life.",
        how: "Play is the way you learn about yourself; what you really do changes the world on screen.",
        docs: [
          d("Game of Being You", "docs/02-strategy/game_of_being_you.md"),
          d("Game design almanac", "docs/02-strategy/game_design_almanac.md"),
        ],
        works: [
          w("Jane McGonigal", "Reality Is Broken, SuperBetter", "https://janemcgonigal.com/"),
          w("Jesse Schell", "The Art of Game Design", "https://en.wikipedia.org/wiki/Jesse_Schell"),
          w("Raph Koster", "A Theory of Fun", "https://www.theoryoffun.com/"),
        ],
        adoptedIds: [],
      },
      {
        id: "heros-path",
        num: "2.2",
        name: "Hero's path",
        what: "Seven steps: knowing yourself, learning, rites of passage, your own business, finding your people, self-organizing, leading in real life.",
        how: "Each step is a passage with a threshold, an in-between and a return.",
        docs: [
          d("Initiation", "docs/templates/initiation.md"),
          d("Digital initiation", "docs/templates/digital-initiation.md"),
          d("Hero-path tests (draft)", "docs/core/synthesis/hero-path-tests-draft-2026-12.md"),
        ],
        works: [
          w("Joseph Campbell", "The Hero with a Thousand Faces"),
          w("Arnold van Gennep", "The Rites of Passage"),
          w("Victor Turner", "Liminality, The Ritual Process", "https://en.wikipedia.org/wiki/Liminality"),
          w("Bill Plotkin", "Soulcraft", "https://www.animas.org/"),
        ],
        adoptedIds: [],
        open: "A digital initiation that verifies the passage.",
      },
      {
        id: "cult-design",
        num: "2.3",
        name: "Cult status, design",
        what: "Design that people love and recognize at a glance.",
        how: "One icon, one sign, carried everywhere.",
        docs: [d("Cult icon", "docs/templates/cult-icon.md")],
        works: [
          w("Douglas Atkin", "The Culting of Brands", "https://en.wikipedia.org/wiki/Douglas_Atkin"),
          w("Susan Kare", "Macintosh icons", "https://kareprints.com/"),
        ],
        adoptedIds: [],
      },
      {
        id: "cult-game-parts",
        num: "2.4",
        name: "Assembly from parts of cult games",
        what: "The game built from parts that worked in loved games.",
        how: "Each mechanic is taken from a game that proved it, and fitted to real life.",
        docs: [d("Game design almanac", "docs/02-strategy/game_design_almanac.md")],
        works: [w("New World Computing", "Heroes of Might and Magic III"), w("Jesse Schell, Raph Koster", "Game design")],
        adoptedIds: [],
      },
      {
        id: "game-navigation",
        num: "2.5",
        name: "Navigation: panels, cursor, five elements",
        what: "How you move around the game.",
        how: "Still to be designed: what the five elements are is not named yet.",
        docs: [],
        works: [],
        adoptedIds: [],
        open: "The five elements are not named yet.",
      },
      {
        id: "villages-and-spaces",
        num: "2.6",
        name: "Villages and spaces",
        what: "A digital village with a house and places in it.",
        how: "The visual language follows the towns of Heroes III.",
        docs: [d("Game spaces", "docs/02-strategy/game_spaces.md")],
        works: [w("New World Computing", "Heroes of Might and Magic III")],
        adoptedIds: [],
      },
      {
        id: "build-your-own",
        num: "2.7",
        name: "Build your own: village, app, shop",
        what: "Players build their own village, app or shop.",
        how: "An app is specified by the app etalon and handed off to be built.",
        docs: [d("Spec handoff", "docs/templates/spec-handoff.md")],
        works: [w("OpenAI", "GPT Store")],
        adoptedIds: [],
      },
      {
        id: "real-architecture",
        num: "2.8",
        name: "Real architecture of growing centers",
        what: "Inspiration from real places where new ways of living grow.",
        how: "Inspiration only so far.",
        docs: [],
        works: [w("Auroville", "Auroville", "https://auroville.org/"), w("Global Ecovillage Network", "Ecovillages")],
        adoptedIds: [],
        open: "No module of ours yet.",
      },
      {
        id: "no-xp",
        num: "2.9",
        name: "No XP, levels or comparing people",
        what: "A design rule: the game never ranks people.",
        how: "Growth shows as your world changing, never as points or a leaderboard.",
        docs: [d("Game of Being You", "docs/02-strategy/game_of_being_you.md")],
        works: [
          w("Edward Deci & Richard Ryan", "Self-determination theory"),
          w("Alfie Kohn", "Punished by Rewards", "https://www.alfiekohn.org/punished-rewards/"),
        ],
        adoptedIds: [],
      },
      {
        id: "skill-tree",
        num: "2.10",
        name: "Skill tree of shifts and skills",
        what: "A tree of shifts and skills, with a library of free transformational resources.",
        how: "Each node is a skill and a quest that trains it.",
        docs: [
          d("Skill tree × quest tree review", "docs/core/synthesis/skill-tree-x-quest-tree-review-2026-12.md"),
          d("Skill-quest primitive", "docs/core/synthesis/skill-quest-primitive-2026-12.md"),
        ],
        works: [w("Wilber, Patten, Leonard, Morelli", "Integral Life Practice", "https://en.wikipedia.org/wiki/Integral_Life_Practice")],
        adoptedIds: [],
      },
      {
        id: "growth-systems",
        num: "2.11",
        name: "Real growth systems for the skill tree",
        what: "Real maps of human development under the skill tree.",
        how: "Each branch of the tree stands on a tested model of growth.",
        docs: [
          d("Professional Development Map", "docs/holomaps/professional_development_map.md"),
          d("Transition holomap", "docs/holomaps/transition_holomap.md"),
          d("Module registry (Quality of Life Map)", "docs/05-reference/module_registry.md"),
        ],
        works: [
          w("Robert Kegan", "Orders of consciousness", "https://en.wikipedia.org/wiki/Robert_Kegan"),
          w("Susanne Cook-Greuter", "Ego development"),
          w("William Bridges", "Transitions", "https://en.wikipedia.org/wiki/William_Bridges_(author)"),
          w("WHO", "WHOQOL", "https://www.who.int/tools/whoqol"),
        ],
        adoptedIds: [],
      },
      {
        id: "art-gallery",
        num: "2.12",
        name: "Art gallery",
        what: "A gallery of art inside the game.",
        how: "Not built yet.",
        docs: [],
        works: [],
        adoptedIds: [],
        open: "No module of ours yet.",
      },
      {
        id: "yellow-pages",
        num: "2.13",
        name: "Yellow pages of people and shops",
        what: "A directory of people and shops.",
        how: "Matchmaking exists; a directory by uniqueness does not yet.",
        docs: [d("Module registry (matchmaking)", "docs/05-reference/module_registry.md")],
        works: [],
        adoptedIds: [],
        open: "A directory of people by their uniqueness.",
      },
      {
        id: "messenger",
        num: "2.14",
        name: "Messenger",
        what: "A room beside each module, plus the Leadership Circle, as our own forum.",
        how: "The room belongs to the module: anyone reads its history; voice is earned by showing up.",
        docs: [
          d("Forum etalon", "docs/templates/forum.md"),
          d("Forum integral synthesis", "docs/core/synthesis/forum-integral-synthesis-2026-12.md"),
        ],
        works: [w("Bluesky", "AT Protocol", "https://atproto.com/")],
        adoptedIds: [],
        open: "Read-only for now: posting is not open yet.",
      },
      {
        id: "bulletin-board",
        num: "2.15",
        name: "Bulletin board",
        what: "The same forum, used as a board: threads that settle into the module.",
        how: "A thread that settles something is linked from its module.",
        docs: [d("Forum etalon", "docs/templates/forum.md")],
        works: [w("Craigslist", "Craigslist", "https://en.wikipedia.org/wiki/Craigslist")],
        adoptedIds: [],
        open: "Read-only for now: posting is not open yet.",
      },
    ],
  },
  {
    n: 3,
    slug: "meta-etalon",
    name: { en: "Meta-Etalon", ru: "Мета-эталон", es: "Meta-Etalón" },
    together: {
      en: "A nested language of patterns in which every pattern is a product you can run, sell and improve, from one person to a network of villages.",
      ru: "Вложенный язык паттернов, где каждый паттерн становится продуктом, который можно запустить, продать и улучшить, от одного человека до сети деревень.",
      es: "Un lenguaje anidado de patrones en el que cada patrón es un producto que se puede usar, vender y mejorar, de una persona a una red de aldeas.",
    },
    sourcePath: "docs/core/synthesis/module-map-facet-3-meta-etalon.md",
    modules: [
      {
        id: "scales",
        num: "3.1",
        name: "Me → couple → village → region → network",
        what: "The same pattern at every scale, from one person to a network of villages.",
        how: "Each scale governs itself and nests inside the next.",
        docs: [
          d("Resilient ecosystems etalon", "docs/core/synthesis/resilient-ecosystems-etalon.md"),
          d("Priroda synthesis", "docs/02-strategy/priroda_synthesis.md"),
          d("Self-organize, octave 2", "docs/core/synthesis/self-organize-octave-2.md"),
        ],
        works: [
          w("Elinor Ostrom", "Governing the commons"),
          w("Global Ecovillage Network", "Ecovillages", "https://ecovillage.org/"),
          w("Rudolf Steiner", "Waldorf education", "https://en.wikipedia.org/wiki/Waldorf_education"),
          w("Arthur Koestler", "The holon"),
        ],
        adoptedIds: [],
      },
      {
        id: "path-growth-form",
        num: "3.2",
        name: "Path · Growth · Form",
        what: "Three etalons: of the holon (Form), of building etalons (Growth), of holonavigation (Path).",
        how: "See where you stand, focus on one move, act; then look again.",
        docs: [
          d("Holonavigation", "docs/templates/holonavigation.md"),
          d("Holonavigation self-improvement", "docs/core/synthesis/holonavigation-self-improvement-2026-12-15.md"),
          d("Morphogenetic holomap", "docs/02-strategy/morphogenetic_holomap.md"),
          d("Morphogenetic navigation", "docs/04-products/morphogenetic_navigation.md"),
        ],
        works: [w("Ken Wilber", "Integral theory"), w("C. Otto Scharmer", "Theory U", "https://www.presencing.org/")],
        adoptedIds: [],
      },
      {
        id: "catalog-and-router",
        num: "3.3",
        name: "Catalog and router",
        what: "One catalog of all etalons, and a router that picks the right ones for a task.",
        how: "A task is matched to the etalon whose result it needs.",
        docs: [d("Template router", "docs/templates/template-router.md"), d("Registry", "docs/templates/registry.md")],
        works: [w("Anthropic", "Agent Skills"), w("Christopher Alexander et al.", "A Pattern Language")],
        adoptedIds: [],
      },
      {
        id: "shift-shop",
        num: "3.4",
        name: "The Shift Shop",
        what: "A holonic app store that sells shifts, not tools.",
        how: "Each button names the change you get; you press it and the author is paid.",
        docs: [
          d("Console button", "docs/templates/console-button.md"),
          d("Console buttons, four fields", "docs/templates/console-buttons-four-fields.md"),
        ],
        works: [w("OpenAI", "GPT Store", "https://openai.com/index/introducing-the-gpt-store/")],
        adoptedIds: [],
        open: "No store anywhere sells a named shift yet; ours is being built.",
      },
      {
        id: "shift-as-product",
        num: "3.5",
        name: "Shift = etalon = product = button",
        what: "One unit: a shift is an etalon, a product and a button at once.",
        how: "The offer names the change a person gets, not the features.",
        docs: [d("Shift offer", "docs/templates/shift-offer.md")],
        works: [
          w("Clayton Christensen", "Jobs to Be Done", "https://en.wikipedia.org/wiki/Outcome-Driven_Innovation"),
          w("Alex Hormozi", "$100M Offers"),
        ],
        adoptedIds: [],
      },
      {
        id: "building-apps",
        num: "3.6",
        name: "Etalon of building apps",
        what: "How an app goes from idea to built.",
        how: "Shape the architecture, write a spec, hand it off for a build cycle.",
        docs: [
          d("Spec handoff", "docs/templates/spec-handoff.md"),
          d("Conceptual architecture", "docs/templates/conceptual-architecture.md"),
        ],
        works: [w("Ryan Singer", "Shape Up", "https://basecamp.com/shapeup"), w("Eric Ries", "The Lean Startup")],
        adoptedIds: [],
      },
      {
        id: "wizard-and-template",
        num: "3.7",
        name: "Etalon = wizard + template",
        what: "The form of every etalon.",
        how: "A wizard (steps you run) plus a template (what the finished result looks like).",
        docs: [d("Meta-template", "docs/templates/meta-template.md"), d("Template creation", "docs/templates/template-creation.md")],
        works: [w("Christopher Alexander et al.", "A Pattern Language"), w("Atul Gawande", "The Checklist Manifesto")],
        adoptedIds: [],
      },
    ],
  },
  {
    n: 4,
    slug: "console",
    name: { en: "Console", ru: "Пульт", es: "Consola" },
    together: {
      en: "A console that knows one person deeply, disappears into use and pays each skill at model price.",
      ru: "Пульт, который глубоко знает одного человека, растворяется в работе и платит за каждый навык по цене модели.",
      es: "Una consola que conoce a fondo a una persona, desaparece al usarla y paga cada habilidad a precio de modelo.",
    },
    sourcePath: "docs/core/synthesis/module-map-facet-4-console.md",
    modules: [
      {
        id: "ai-trinity",
        num: "4.1",
        name: "Model · hyper-personalization · activation",
        what: "The core of our AI: a good model, knowing the person, and activating their potential.",
        how: "All three together; most see only the model.",
        docs: [d("AI synthesis architecture", "docs/core/synthesis/ai-synthesis-architecture.md")],
        works: [w("J. C. R. Licklider", "Man–Computer Symbiosis"), w("Douglas Engelbart", "Augmenting Human Intellect")],
        adoptedIds: [],
      },
      {
        id: "console-of-etalons",
        num: "4.2",
        name: "Console of etalons",
        what: "Buttons, shifts and skills, and combinations of them.",
        how: "Each button runs one etalon; buttons combine into combos.",
        docs: [
          d("Console button", "docs/templates/console-button.md"),
          d("Console buttons, four fields", "docs/templates/console-buttons-four-fields.md"),
        ],
        works: [w("Anthropic", "Agent Skills"), w("Andy Matuschak & Michael Nielsen", "Tools for thought")],
        adoptedIds: [],
      },
      {
        id: "hyper-personalization",
        num: "4.3",
        name: "Hyper-personalization",
        what: "The AI knows who you are, not only what you said.",
        how: "Your uniqueness map is the source of who you are.",
        docs: [d("Uniqueness holomap", "docs/holomaps/uniqueness_holomap.md")],
        works: [w("OpenAI", "ChatGPT memory", "https://openai.com/index/memory-and-new-controls-for-chatgpt/")],
        adoptedIds: [],
        open: "Personalization by a person's essence, not only by stored facts.",
      },
      {
        id: "activation-of-potential",
        num: "4.4",
        name: "Activation of potential",
        what: "The AI helps you take your next real step, and improves itself as it does.",
        how: "Holonavigation maps and the system prompt show where you are and what comes next.",
        docs: [
          d("Etalon of Symbiotic Self-Improvement", "docs/holomaps/ai_self_improvement_holomap.md"),
          d("Holonavigation", "docs/templates/holonavigation.md"),
        ],
        works: [w("Douglas Engelbart", "Bootstrapping")],
        adoptedIds: [],
        open: "A way to measure an AI's awareness of its own stage of growth.",
      },
      {
        id: "golden-age-harness",
        num: "4.5",
        name: "AI harness and disappearing interfaces",
        what: "The engine room around the model, and interfaces that get out of the way.",
        how: "An agent loads etalons and runs them; the screen shows one next move.",
        docs: [d("Harness etalon", "docs/templates/harness-etalon.md"), d("Interface etalon", "docs/templates/interface-etalon.md")],
        works: [
          w("Anthropic", "Claude Code", "https://docs.anthropic.com/en/docs/claude-code/overview"),
          w("OpenClaw", "OpenClaw"),
          w("Mark Weiser", "The Computer for the 21st Century"),
        ],
        adoptedIds: [],
      },
      {
        id: "token-payment",
        num: "4.6",
        name: "Token as payment plus commission",
        what: "You pay frontier models at their price plus a visible commission; non-frontier models are free.",
        how: "The same rail OpenRouter already runs.",
        docs: [d("Etalon birth and money flow", "docs/core/etalon_birth_and_money_flow.md")],
        works: [w("OpenRouter", "Pass-through model pricing", "https://openrouter.ai/")],
        adoptedIds: [],
      },
    ],
  },
  {
    n: 5,
    slug: "collective",
    name: { en: "Uniqueness & collective", ru: "Уникальность и коллектив", es: "Unicidad y colectivo" },
    together: {
      en: "A path from one person's gift to a self-organizing economy of unique businesses that pays on proven change.",
      ru: "Путь от дара одного человека к самоорганизующейся экономике уникальных бизнесов, которая платит за доказанные изменения.",
      es: "Un camino del don de una persona a una economía autoorganizada de negocios únicos que paga por el cambio demostrado.",
    },
    sourcePath: "docs/core/synthesis/module-map-facet-5-uniqueness-collective.md",
    modules: [
      {
        id: "uniqueness-scanner",
        num: "5.1",
        name: "Uniqueness scanner",
        what: "Finds a person's essence, direction and resources.",
        how: "Who you are, where you go and what you hold, read together in one scan.",
        docs: [
          d("Unique gift technology", "docs/07-technology/unique_gift_technology.md"),
          d("Unique gift philosophy", "docs/01-vision/unique_gift_philosophy.md"),
          d("Module registry (Mission Discovery, Asset Inventory)", "docs/05-reference/module_registry.md"),
          d("Uniqueness holomap", "docs/holomaps/uniqueness_holomap.md"),
          d("Business capital taxonomy", "docs/holomaps/business_capital_taxonomy_map.md"),
          d("Name vibration", "docs/templates/name-vibration.md"),
        ],
        works: [
          w("Gay Hendricks", "Zone of genius"),
          w("Gallup", "CliftonStrengths"),
          w("Kretzmann & McKnight", "Asset-Based Community Development", "https://en.wikipedia.org/wiki/Asset-based_community_development"),
          w("Ethan Roland & Gregory Landua", "8 Forms of Capital", "https://www.appleseedpermaculture.com/8-forms-of-capital/"),
          w("Japanese tradition", "Ikigai", "https://en.wikipedia.org/wiki/Ikigai"),
        ],
        adoptedIds: [],
      },
      {
        id: "unique-business-canvas",
        num: "5.2",
        name: "Unique business canvas",
        what: "A business drawn from one person's uniqueness, on one page.",
        how: "Every part of the business is read from the person's signal.",
        docs: [
          d("Unique business canvas", "docs/templates/unique-business-canvas.md"),
          d("Product map", "docs/templates/product-map.md"),
          d("Signal everywhere", "docs/templates/signal-everywhere.md"),
        ],
        works: [w("Alexander Osterwalder", "Business Model Canvas"), w("Simon Wardley", "Wardley maps", "https://learnwardleymapping.com/")],
        adoptedIds: [],
        open: "One kernel rendered to every profile (signal everywhere).",
      },
      {
        id: "excalibur",
        num: "5.3",
        name: "Excalibur / PMF etalon",
        what: "Finds the one offer that fits the market.",
        how: "Test what people would miss most, and sharpen until the fit shows.",
        docs: [
          d("Excalibur technology", "docs/07-technology/excalibur_technology.md"),
          d("Excalibur examples", "docs/08-content/excalibur_examples.md"),
        ],
        works: [
          w("Marc Andreessen", "Product-market fit"),
          w("Sean Ellis & Rahul Vohra", "The 40% test, Superhuman PMF engine", "https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit/"),
        ],
        adoptedIds: [],
      },
      {
        id: "pmf-built",
        num: "5.4",
        name: "PMF / BUILT: session and container",
        what: "The session that changes someone, and what it leaves behind.",
        how: "Script, session, reflection, results and the person's own words, measured over time.",
        docs: [
          d("Session script", "docs/templates/session-script.md"),
          d("After session", "docs/templates/after-session.md"),
          d("Session reflection", "docs/templates/session-reflection.md"),
          d("Transformation results", "docs/templates/transformation-results.md"),
          d("Testimonial clips", "docs/templates/testimonial-clips.md"),
        ],
        works: [
          w("Donald Schön", "The Reflective Practitioner"),
          w("Miller & Rollnick", "Motivational Interviewing", "https://en.wikipedia.org/wiki/Motivational_interviewing"),
          w("Scott D. Miller & Barry L. Duncan", "Outcome Rating Scale"),
          w("Rick Davies & Jess Dart", "Most Significant Change"),
        ],
        adoptedIds: ["outcome-rating-scale-fit", "most-significant-change"],
      },
      {
        id: "modular-collaboration",
        num: "5.5",
        name: "Modular collaboration",
        what: "Terms, intake, business model and operations for working together by modules.",
        how: "An author brings a module; it keeps their name and plugs into the whole.",
        docs: [
          d("Collaboration spectrum", "docs/holomaps/collaboration_spectrum_holomap.md"),
          d("Collaboration gift taxonomy", "docs/holomaps/collaboration_gift_taxonomy_holomap.md"),
          d("Collabtech layers", "docs/holomaps/collabtech_layered_taxonomy_holomap.md"),
          d("Ecosystem offer", "docs/templates/ecosystem-offer.md"),
          d("Invitation to a respected author", "docs/templates/invitation-to-a-respected-author.md"),
          d("Invitation synthesis", "docs/core/synthesis/invitation-synthesis-2026-12.md"),
        ],
        works: [
          w("Sociocracy 3.0", "Sociocracy 3.0", "https://sociocracy30.org/"),
          w("Brian Robertson", "Holacracy"),
          w("Ted Nelson", "Project Xanadu"),
        ],
        adoptedIds: [],
      },
      {
        id: "founders-collective",
        num: "5.6",
        name: "Founders' collective",
        what: "Founders who learn together, bond, share a book and terms, and self-organize.",
        how: "Matchmaking finds your people; the collective runs on clear, simple terms.",
        docs: [
          d("Module registry (Men's Circle, matchmaking)", "docs/05-reference/module_registry.md"),
          d("Matchmaker brief v4.0", "docs/02-strategy/briefs/matchmaker_brief_v4.0.md"),
          d("Collective architecture v0.1", "docs/02-strategy/collective/collective_architecture_v0.1.md"),
        ],
        works: [
          w("Frédéric Laloux", "Reinventing Organizations"),
          w("Enspiral", "Enspiral", "https://www.enspiral.com/"),
          w("Y Combinator", "Y Combinator"),
          w("Boardy", "Boardy"),
        ],
        adoptedIds: [],
      },
      {
        id: "bounty-system",
        num: "5.7",
        name: "Simple bounty system",
        what: "The collective posts a task with a reward; whoever does it is paid.",
        how: "Not built yet; outside works are ready to adopt.",
        docs: [],
        works: [w("Gitcoin", "Bounties"), w("Cobudget", "Cobudget", "https://cobudget.com/")],
        adoptedIds: [],
        open: "No module of ours yet.",
      },
      {
        id: "economy-of-change",
        num: "5.x",
        name: "Economy of authorship, mastery and transformation",
        what: "Money flows to whoever made a change possible, once the change is shown.",
        how: "A person's own telling of their change, checked and owned by them, triggers payment to the method's author.",
        docs: [
          d("Money holomap", "docs/05-reference/money-studies/money_holomap.md"),
          d("Etalon birth and money flow", "docs/core/etalon_birth_and_money_flow.md"),
          d("Transformation results", "docs/templates/transformation-results.md"),
        ],
        works: [
          w("B. Joseph Pine II & James H. Gilmore", "The progression of economic value"),
          w("Claire Petitmengin & Pierre Vermersch", "Micro-phenomenology"),
          w("Hypercerts Foundation", "Hypercerts"),
        ],
        adoptedIds: ["pine-gilmore-progression-of-economic-value", "micro-phenomenology-petitmengin-vermersch", "hypercerts"],
        open: "The full trigger: a verified telling that pays the method's author.",
      },
    ],
  },
  {
    n: 6,
    slug: "technologies",
    name: { en: "Etalons & technologies", ru: "Эталоны и технологии", es: "Etalones y tecnologías" },
    together: {
      en: "A living library of methods that records, depicts, simplifies and improves itself through use.",
      ru: "Живая библиотека методов, которая записывает, показывает, упрощает и улучшает себя через применение.",
      es: "Una biblioteca viva de métodos que se registra, se muestra, se simplifica y mejora con el uso.",
    },
    sourcePath: "docs/core/synthesis/module-map-facet-6-etalons-technologies.md",
    modules: [
      {
        id: "phase-shift-library",
        num: "6.1",
        name: "Library of phase-shift technologies",
        what: "A named, open library of methods that shift a state.",
        how: "Each technology is one named move anyone can run.",
        docs: [d("Phase shift technology library", "docs/01-vision/phase_shift_technology_library.md")],
        works: [w("Henri Lipmanowicz & Keith McCandless", "Liberating Structures", "https://www.liberatingstructures.com/")],
        adoptedIds: [],
      },
      {
        id: "living-etalons",
        num: "6.2",
        name: "Living fractal etalons",
        what: "Wizards and templates for AI and humans that get better each time they are used.",
        how: "Every use is recorded; improvements are added, never breaking what works.",
        docs: [
          d("Etalon protocol", "docs/core/etalon-protocol.md"),
          d("Calibration", "docs/templates/calibration.md"),
          d("Roasting", "docs/templates/roasting.md"),
          d("Improvement loop", "docs/templates/improvement-loop.md"),
          d("Media etalon", "docs/templates/media-etalon.md"),
          d("Linguistic etalon", "docs/templates/linguistic-etalon.md"),
          d("Book change", "docs/templates/book-change.md"),
          d("Documentation etalon", "docs/core/documentation_etalon.md"),
        ],
        works: [
          w("Hypercerts Foundation", "Hypercerts"),
          w("W3C", "Verifiable Credentials"),
          w("W. Edwards Deming", "PDSA", "https://deming.org/explore/pdsa/"),
          w("DCMI", "Dublin Core", "https://www.dublincore.org/"),
        ],
        adoptedIds: ["hypercerts"],
        open: "No outside etalon improves itself on use yet; ours is the first try.",
      },
      {
        id: "infographics",
        num: "6.3",
        name: "Infographics, iconography",
        what: "Images that carry one shift at a glance.",
        how: "One idea, one picture, no decoration.",
        docs: [d("Infographic", "docs/templates/infographic.md"), d("Cult icon", "docs/templates/cult-icon.md")],
        works: [w("Otto Neurath", "Isotype"), w("Edward Tufte", "The visual display of information", "https://www.edwardtufte.com/")],
        adoptedIds: [],
      },
      {
        id: "interface-design",
        num: "6.4",
        name: "Interface design",
        what: "Interfaces a first-timer understands in seconds.",
        how: "Show to first-timers, cut what they don't need, repeat.",
        docs: [
          d("Subtraction loop", "docs/templates/subtraction-loop.md"),
          d("Interface etalon", "docs/templates/interface-etalon.md"),
          d("Interface etalon, education example", "docs/templates/interface-etalon-example-education.md"),
        ],
        works: [
          w("Steve Krug", "Don't Make Me Think"),
          w("Jakob Nielsen", "Usability heuristics", "https://www.nngroup.com/articles/ten-usability-heuristics/"),
          w("Dieter Rams", "Ten principles of good design"),
          w("Bret Victor", "Inventing on Principle", "https://worrydream.com/"),
        ],
        adoptedIds: [],
      },
      {
        id: "insight-to-button",
        num: "6.5",
        name: "Insight → product → button → catalog",
        what: "The chain from an insight to a button in the catalog.",
        how: "Insight, form, infographic, shift, infoproduct, etalon, app, button, catalog; each use improves it.",
        docs: [
          d("Course from source", "docs/templates/course-from-source.md"),
          d("Course as app", "docs/templates/course-as-app.md"),
          d("Course landing", "docs/templates/course-landing.md"),
          d("Course update", "docs/templates/course-update.md"),
          d("Console button", "docs/templates/console-button.md"),
        ],
        works: [w("Tiago Forte", "Building a Second Brain", "https://fortelabs.com/"), w("Niklas Luhmann", "Zettelkasten")],
        adoptedIds: [],
      },
      {
        id: "equilibrium",
        num: "6.6",
        name: "Equilibrium: improvements",
        what: "Equilibrium, our task engine, and its next improvements.",
        how: "The next improvements are not named yet.",
        docs: [
          d("Equilibrium task engine manual", "docs/04-products/equilibrium_task_engine_manual.md"),
          d("Equilibrium task flow spec", "docs/04-products/equilibrium_task_flow_spec.md"),
        ],
        works: [],
        adoptedIds: [],
        open: "The improvements are not named yet.",
      },
    ],
  },
];

export const FACET_SLUGS: FacetSlug[] = ETALON_FACETS.map((f) => f.slug);

export function getFacet(slug: string | undefined): EtalonFacet | undefined {
  return ETALON_FACETS.find((f) => f.slug === slug);
}

export const ALL_MODULES: { module: EtalonModule; facet: EtalonFacet }[] = ETALON_FACETS.flatMap((facet) =>
  facet.modules.map((module) => ({ module, facet })),
);

export function getModule(id: string | null | undefined) {
  return ALL_MODULES.find((m) => m.module.id === id);
}

export function pick(l: Localized, lang: string): string {
  const key = (lang?.slice(0, 2) ?? "en") as EtalonLang;
  return l[key] ?? l.en;
}
