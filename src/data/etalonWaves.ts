/**
 * Three calibration waves for /etalon (issue #714, Phase A).
 *
 * Source (single source; this file links, it does not replace it):
 *   docs/02-strategy/modular_collaboration/campaign-01/waves.md (draft v0.1, 2026-12-18; nothing sent)
 *   docs/02-strategy/modular_collaboration/campaign-01/README.md (wave 1 package, chain order and parts)
 *   docs/modules/adopted/*.md (adopted-module cards: id, button, author, status)
 *
 * Status words are the ones waves.md uses: wave 1 «drafted», waves 2–3 «listed». Nothing is sent.
 * Author names and their parts stay in English (the docs are English only); wave names,
 * «together» sentences and status labels are localized.
 */
import type { Localized } from "./etalonFacets";

export type WaveStatus = "drafted" | "listed";

export interface WaveAuthor {
  author: string;
  part: string;
  /** Adopted-module card id, where one exists (docs/modules/adopted/<id>.md). */
  adoptedId?: string;
}

export interface EtalonWave {
  n: 1 | 2 | 3;
  name: Localized;
  facet: string;
  status: WaveStatus;
  authors: WaveAuthor[];
  together: Localized;
}

export interface AdoptedCard {
  id: string;
  button: string;
  author: string;
  /** Status as written in the card's front matter (always «adopted, not yet confirmed by …»). */
  status: string;
  path: string;
}

export const ADOPTED_CARDS: AdoptedCard[] = [
  {
    id: "pine-gilmore-progression-of-economic-value",
    button: "Paid for the change you can show",
    author: "B. Joseph Pine II & James H. Gilmore",
    status: "adopted, not yet confirmed by the author",
    path: "docs/modules/adopted/pine-gilmore-progression-of-economic-value.md",
  },
  {
    id: "micro-phenomenology-petitmengin-vermersch",
    button: "A telling you can trust",
    author: "Claire Petitmengin & Pierre Vermersch (with Michel Bitbol on validity)",
    status: "adopted, not yet confirmed by the author",
    path: "docs/modules/adopted/micro-phenomenology-petitmengin-vermersch.md",
  },
  {
    id: "hypercerts",
    button: "Your record, owned by you",
    author: "Hypercerts Foundation",
    status: "adopted, not yet confirmed by the author",
    path: "docs/modules/adopted/hypercerts.md",
  },
  {
    id: "most-significant-change",
    button: "Your change, in your own story",
    author: "Rick Davies & Jess Dart",
    status: "adopted, not yet confirmed by the author",
    path: "docs/modules/adopted/most-significant-change.md",
  },
  {
    id: "outcome-rating-scale-fit",
    button: "Your change, rated every session",
    author: "Scott D. Miller & Barry L. Duncan",
    status: "adopted, not yet confirmed by the author",
    path: "docs/modules/adopted/outcome-rating-scale-fit.md",
  },
  // Cards written 2026-12-19 for wave 1 of the seven-wave map
  // (docs/02-strategy/modular_collaboration/seven-wave-map.md). That map is not on /etalon yet,
  // so these cards sit under no calibration wave; facet pages can still show them.
  {
    id: "liberating-structures",
    button: "Your structure, run by anyone, credited to you",
    author: "Henri Lipmanowicz & Keith McCandless (Liberating Structures community; Fieldbook 2026 with Nancy White)",
    status: "adopted, not yet confirmed by the authors",
    path: "docs/modules/adopted/liberating-structures.md",
  },
  {
    id: "agent-skills",
    button: "Your method, loaded by any agent that reads the format",
    author: "Agent Skills (open standard, originated by Anthropic; maintained in the agentskills GitHub organization)",
    status: "adopted, not yet confirmed by the maintainers",
    path: "docs/modules/adopted/agent-skills.md",
  },
  {
    id: "shape-up",
    button: "Your shift, shaped into a pitch and shipped in a cycle",
    author: "Ryan Singer",
    status: "adopted, not yet confirmed by the author",
    path: "docs/modules/adopted/shape-up.md",
  },
  {
    id: "tools-for-thought-matuschak-nielsen",
    button: "Your tool for thought, funded as a public good",
    author: "Andy Matuschak & Michael Nielsen",
    status: "adopted, not yet confirmed by the authors",
    path: "docs/modules/adopted/tools-for-thought-matuschak-nielsen.md",
  },
  {
    id: "deming-pdsa",
    button: "Your cycle, studied and made better by every use",
    author: "W. Edwards Deming (†1993 †); The W. Edwards Deming Institute",
    status: "adopted, not yet confirmed by the Institute",
    path: "docs/modules/adopted/deming-pdsa.md",
  },
];

export function getAdoptedCard(id: string): AdoptedCard | undefined {
  return ADOPTED_CARDS.find((c) => c.id === id);
}

export const ETALON_WAVES: EtalonWave[] = [
  {
    n: 1,
    name: { en: "The proof-of-change loop", ru: "Петля доказанного изменения", es: "El ciclo de la prueba del cambio" },
    facet: "collective",
    status: "drafted",
    authors: [
      { author: "B. Joseph Pine II & James H. Gilmore", part: "what people pay for at the top: the change in themselves", adoptedId: "pine-gilmore-progression-of-economic-value" },
      { author: "Claire Petitmengin & Pierre Vermersch", part: "the check: a lived account, told with precision", adoptedId: "micro-phenomenology-petitmengin-vermersch" },
      { author: "Hypercerts Foundation", part: "the owned record, «add, never break»", adoptedId: "hypercerts" },
      { author: "Rick Davies & Jess Dart", part: "a person's own story as evidence", adoptedId: "most-significant-change" },
      { author: "Scott D. Miller & Barry L. Duncan", part: "the number beside the story, over time", adoptedId: "outcome-rating-scale-fit" },
    ],
    together: {
      en: "A person's change, told by the person, checked for lived experience, owned by them and chained over time, is paid for on that proof.",
      ru: "Изменение человека, рассказанное им самим, проверенное на прожитость, принадлежащее ему и связанное во времени, оплачивается по этому доказательству.",
      es: "El cambio de una persona, contado por ella, verificado como vivido, de su propiedad y encadenado en el tiempo, se paga sobre esa prueba.",
    },
  },
  {
    n: 2,
    name: { en: "The passage game", ru: "Игра переходов", es: "El juego de los pasajes" },
    facet: "game",
    status: "listed",
    authors: [
      { author: "William Bridges Associates", part: "the inner passage: an ending, a neutral zone, a new beginning" },
      { author: "Bill Plotkin, Animas Valley Institute", part: "the passage marked: a rite of initiation" },
      { author: "Robert Kegan & Lisa Lahey", part: "what the passage reaches: a new order of mind" },
      { author: "Susanne Cook-Greuter", part: "the stage reached, assessed in the person's own sentences" },
      { author: "Center for Self-Determination Theory (Deci & Ryan)", part: "why it is played for its own sake: autonomy, competence, relatedness; no XP" },
      { author: "Jane McGonigal (SuperBetter)", part: "the game that carries the passage into daily life" },
    ],
    together: {
      en: "A game whose levels are real developmental passages, each one lived, marked and seen, played for its own sake.",
      ru: "Игра, где уровнями служат настоящие переходы развития. Каждый прожит, отмечен и увиден, а играют в неё ради неё самой.",
      es: "Un juego cuyos niveles son pasajes reales de desarrollo, cada uno vivido, marcado y visto, jugado por sí mismo.",
    },
  },
  {
    n: 3,
    name: {
      en: "From gift to a self-organizing economy",
      ru: "От дара к самоорганизующейся экономике",
      es: "Del don a una economía autoorganizada",
    },
    facet: "collective",
    status: "listed",
    authors: [
      { author: "Gay & Kathlyn Hendricks (Hendricks Institute)", part: "the gift: a person's zone of genius" },
      { author: "Strategyzer (Alexander Osterwalder)", part: "the gift as a business on one page" },
      { author: "Sean Ellis & Rahul Vohra", part: "the proof that the market wants it: the 40% test, the PMF engine" },
      { author: "Liberating Structures (Lipmanowicz & McCandless)", part: "how unique businesses work together" },
      { author: "Sociocracy 3.0 (Bockelbrink, Priest, David)", part: "how they self-organize, with clear agreements" },
      { author: "Gitcoin", part: "how the collective funds its work: bounties" },
    ],
    together: {
      en: "A path from one person's gift to a self-organizing economy of unique businesses that funds its own work.",
      ru: "Путь от дара одного человека к самоорганизующейся экономике уникальных бизнесов, которая сама финансирует свою работу.",
      es: "Un camino del don de una persona a una economía autoorganizada de negocios únicos que financia su propio trabajo.",
    },
  },
];
