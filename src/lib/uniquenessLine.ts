/**
 * The Uniqueness line: the player's progress view on /path (roadmap row 4, step 4.4).
 * Spec: docs/core/synthesis/uniqueness-line-2026-12.md §2 (the shifts) and §6.1 (the look).
 *
 * One line of real milestones, five segments. Every node is one shift in rule 11 form
 * (Когда · Было: мог · Стало: могу). The Russian lines are the spec's, quoted; EN and ES are their
 * twins. Pure and synchronous: no network, no clock, no counters. The state of a node comes from a
 * real thing in the player's save (a named gift, a saved sentence, a saved offer), never from points.
 *
 * Three states, no more (§6.1.2):
 *   shown : the player has done it; the node carries the player's own words when the save holds them.
 *   here  : the one node the player stands on; it shows its «Стало» and the next act.
 *   ahead : a dot with its name and its «Когда».
 * Never on the line: XP, levels, percent, streaks, a rank, anyone else (§6.1.6).
 */

import { ritePath } from "@/data/initiationRites";
import type { LineShift, LineShifts } from "@/lib/initiationRite";

export type LineLang = "ru" | "en" | "es";
export type SegmentId = "see" | "cleanse" | "offer" | "excalibur" | "build";
export type LineNodeId =
  | "reveal"
  | "cleansing"
  | "harmonisation"
  | "myth"
  | "mission"
  | "offer"
  | "excalibur"
  | "pmf";
export type LineNodeState = "shown" | "here" | "ahead";

type Words = Record<LineLang, string>;

interface NodeDef {
  id: LineNodeId;
  segment: SegmentId;
  /** The spec's node (U1…U8, E8, B6), for the PR table and for tests. */
  specId: string;
  title: Words;
  /** The title while the node is not passed, when the done-title would claim it is (Excalibur). */
  titleAhead?: Words;
  /** Когда: the moment the shift is for. */
  when: Words;
  /** Стало: могу … (the text continues «могу»). */
  now: Words;
  /** Where the next act is. Absent where the way in is not a free page (Excalibur, the container). */
  to?: string;
  /** True when the save can prove the node. Cleansing and harmonisation have no proof in the save yet. */
  provable: boolean;
}

export const SEGMENTS: readonly { id: SegmentId; label: Words }[] = [
  { id: "see", label: { ru: "Увидеть себя", en: "See yourself", es: "Verte" } },
  { id: "cleanse", label: { ru: "Очистить и согласовать", en: "Clear and align", es: "Limpiar y alinear" } },
  { id: "offer", label: { ru: "Собрать предложение", en: "Shape the offer", es: "Armar la oferta" } },
  { id: "excalibur", label: { ru: "Excalibur", en: "Excalibur", es: "Excalibur" } },
  { id: "build", label: { ru: "Построить", en: "Build", es: "Construir" } },
];

export const LINE: readonly NodeDef[] = [
  {
    id: "reveal",
    segment: "see",
    specId: "U1",
    title: { ru: "Дар назван", en: "Gift named", es: "Don nombrado" },
    when: {
      ru: "не можешь сказать, в чём ты силён",
      en: "you cannot say what you are strong at",
      es: "no sabes decir en qué eres fuerte",
    },
    now: {
      ru: "назвать свой дар одним предложением и узнать себя в нём; с него начинается всё остальное",
      en: "name my gift in one sentence and recognize myself in it; everything else starts from it",
      es: "nombrar mi don en una frase y reconocerme en ella; de ahí empieza todo lo demás",
    },
    to: "/zone-of-genius",
    provable: true,
  },
  {
    id: "cleansing",
    segment: "cleanse",
    specId: "U3",
    title: { ru: "Камень назван", en: "The stone named", es: "La piedra nombrada" },
    when: {
      ru: "дар назван, а к следующему шагу не идёшь, и появляется чувство «я не готов»",
      en: "your gift is named, you do not move to the next step, and a feeling of «I am not ready» comes",
      es: "tu don está nombrado, no avanzas al siguiente paso y aparece la sensación de «no estoy listo»",
    },
    now: {
      ru: "назвать вслух, что именно держит меня (чувство неготовности, старый страх, одно убеждение), и сделать один маленький шаг вопреки ему",
      en: "say out loud what exactly holds me (a feeling of not being ready, an old fear, one belief) and take one small step against it",
      es: "decir en voz alta qué es lo que me detiene (la sensación de no estar listo, un miedo viejo, una creencia) y dar un pequeño paso en contra",
    },
    provable: false,
  },
  {
    id: "harmonisation",
    segment: "cleanse",
    specId: "U5",
    title: { ru: "Бытие и действие вместе", en: "Being and doing together", es: "Ser y hacer juntos" },
    when: {
      ru: "дело растёт, а покоя и сил становится меньше",
      en: "the work grows and calm and strength shrink",
      es: "el trabajo crece y la calma y las fuerzas disminuyen",
    },
    now: {
      ru: "вести небольшую практику в своём ритме и конкретные дела дня одновременно, начинать и заканчивать вовремя и видеть по неделям, что в этом держится",
      en: "keep a small practice in my own rhythm and the day's concrete work at the same time, start and finish on time, and see week by week what holds",
      es: "llevar una pequeña práctica a mi ritmo y las tareas concretas del día a la vez, empezar y terminar a tiempo y ver semana a semana qué se sostiene",
    },
    provable: false,
  },
  {
    id: "myth",
    segment: "offer",
    specId: "U6",
    title: { ru: "Известно, ради чего", en: "What it is for", es: "Se sabe para qué" },
    when: {
      ru: "не знаешь, ради чего всё это",
      en: "you do not know what all this is for",
      es: "no sabes para qué es todo esto",
    },
    now: {
      ru: "сказать одной фразой, что я зажигаю в мире, и сверять по ней свои решения",
      en: "say in one sentence what I light in the world and check my decisions by it",
      es: "decir en una frase qué enciendo en el mundo y contrastar mis decisiones con ella",
    },
    // Roadmap 4.2: the myth is walked as a rite (Вход · Порог · Возвращение), not as a form.
    to: ritePath("myth"),
    provable: true,
  },
  {
    id: "mission",
    segment: "offer",
    specId: "U7",
    title: { ru: "Известно, для кого", en: "Who it is for", es: "Se sabe para quién" },
    when: {
      ru: "работа важна, а кому она нужнее всего, непонятно",
      en: "the work matters and it is unclear who needs it most",
      es: "el trabajo importa y no está claro a quién le hace más falta",
    },
    now: {
      ru: "назвать человека в его ситуации, которому мой дар нужнее всего, и искать его там",
      en: "name the person, in their situation, who needs my gift most, and look for them there",
      es: "nombrar a la persona, en su situación, a quien mi don le hace más falta, y buscarla ahí",
    },
    // Roadmap 4.2: the mission is walked as a rite too.
    to: ritePath("mission"),
    provable: true,
  },
  {
    id: "offer",
    segment: "offer",
    specId: "U8",
    title: { ru: "Предложение одним дыханием", en: "The offer in one breath", es: "La oferta en un aliento" },
    when: {
      ru: "у тебя много идей и ни одного предложения",
      en: "you have many ideas and not one offer",
      es: "tienes muchas ideas y ninguna oferta",
    },
    now: {
      ru: "сказать одним дыханием, кому, какой сдвиг и в какой форме, и почувствовать «это моё»",
      en: "say in one breath to whom, which shift and in what form, and feel «this is mine»",
      es: "decir en un solo aliento a quién, qué cambio y en qué forma, y sentir «esto es mío»",
    },
    to: "/ubb",
    provable: true,
  },
  {
    id: "excalibur",
    segment: "excalibur",
    specId: "E8",
    title: { ru: "Excalibur вытащен", en: "Excalibur drawn", es: "Excalibur extraída" },
    // Until the sword is out the node names the act ahead, so /path never says «drawn» while the stone is whole.
    titleAhead: { ru: "Вытащить Excalibur", en: "Draw Excalibur", es: "Sacar Excalibur" },
    when: {
      ru: "предложение сказано, узнано, запрошено, но не обменено",
      en: "the offer is said, recognized and asked for, but not exchanged",
      es: "la oferta está dicha, reconocida y pedida, pero aún no intercambiada",
    },
    now: {
      ru: "увидеть все четыре сигнала подряд (Моё · Узнали · Нужно · Обмен) и услышать от Саши «Да, готов»",
      en: "see all four signals in a row (Mine · Recognized · Asked for · Exchanged) and hear Sasha say «Yes, ready»",
      es: "ver las cuatro señales seguidas (Mío · Reconocido · Pedido · Intercambio) y oír de Sasha «Sí, listo»",
    },
    provable: false,
  },
  {
    id: "pmf",
    segment: "build",
    specId: "B6",
    title: { ru: "Первая покупка", en: "The first purchase", es: "La primera compra" },
    when: {
      ru: "продукт есть, и никто за него не платил",
      en: "the product exists and nobody has paid for it",
      es: "el producto existe y nadie ha pagado por él",
    },
    now: {
      ru: "провести пять личных сессий с людьми, которым он нужен, и увидеть, купил ли кто-то",
      en: "run five personal sessions with people who need it and see whether anyone bought",
      es: "dar cinco sesiones personales a personas que lo necesitan y ver si alguien compró",
    },
    to: "/products/pmf",
    provable: false,
  },
];

/** What the line reads from the save (a subset of the character sheet; see knownFromSheet). */
export interface LineKnown {
  /** Archetype title of the saved reveal; null until named. */
  topTalent: string | null;
  /** The saved uniqueness phrase (the myth's nearest saved form). */
  uniquenessPhrase: string | null;
  /** The saved mission sentence. */
  missionTitle: string | null;
  /** An offer artifact is saved. */
  offerSaved: boolean;
  /** The saved tagline, when there is one: the offer's own words. */
  tagline: string | null;
  /**
   * The player's own «Теперь я могу…» sentences, one per rite passed (roadmap 4.2), keyed by node.
   * A node with a sentence is passed: the rite is the level.
   */
  shifts?: LineShifts;
  /** Sasha answered «Да, готов» (excaliburReadiness `swordDrawn`, the stone's own rule): Excalibur is passed. */
  swordDrawn?: boolean;
}

export const EMPTY_LINE_KNOWN: LineKnown = {
  topTalent: null,
  uniquenessPhrase: null,
  missionTitle: null,
  offerSaved: false,
  tagline: null,
};

export interface LineNodeView {
  id: LineNodeId;
  segment: SegmentId;
  specId: string;
  state: LineNodeState;
  title: string;
  when: string;
  now: string;
  /** The player's own words, on a shown node, when the save holds them. */
  own: string | null;
  /** The player's «Теперь я могу…» sentence and its date, when they passed this node's rite (4.2). */
  shift: LineShift | null;
  to?: string;
}

const clean = (s: string | null | undefined): string | null => {
  const v = s?.trim();
  return v ? v : null;
};

/** Which nodes the save proves, and the player's own words for each. Cleansing and harmonisation have no proof yet. */
function proof(k: LineKnown): Partial<Record<LineNodeId, string | null>> {
  const done: Partial<Record<LineNodeId, string | null>> = {};
  if (clean(k.topTalent)) done.reveal = clean(k.topTalent);
  if (clean(k.uniquenessPhrase)) done.myth = clean(k.uniquenessPhrase);
  if (clean(k.missionTitle)) done.mission = clean(k.missionTitle);
  if (k.offerSaved) done.offer = clean(k.tagline);
  if (k.swordDrawn) done.excalibur = null;
  for (const [id, shift] of Object.entries(k.shifts ?? {}) as [LineNodeId, LineShift | undefined][]) {
    if (shift && clean(shift.text) && !(id in done)) done[id] = null;
  }
  return done;
}

/**
 * The whole line for one player. «Here» is the first node, in line order, that the save can prove
 * and has not proved: the one next move. Nodes the save cannot prove yet (cleansing, harmonisation)
 * are never «here» and never «shown»: they stay ahead, with their «Когда», and do not block the line.
 * When everything the save can prove is shown, the player stands at Excalibur.
 */
export function buildLine(known: LineKnown, lang: LineLang): LineNodeView[] {
  const done = proof(known);
  const hereId = LINE.find((n) => (n.provable || n.id === "excalibur") && !(n.id in done))?.id;
  return LINE.map((n) => ({
    id: n.id,
    segment: n.segment,
    specId: n.specId,
    state: n.id in done ? "shown" : n.id === hereId ? "here" : "ahead",
    title: (n.id in done ? n.title : n.titleAhead ?? n.title)[lang],
    when: n.when[lang],
    now: n.now[lang],
    own: done[n.id] ?? null,
    shift: known.shifts?.[n.id] ?? null,
    to: n.to,
  }));
}

/** The next shift in one sentence (the «here» node's «Стало»), or null when nothing is here. */
export function nextShift(line: readonly LineNodeView[]): LineNodeView | null {
  return line.find((n) => n.state === "here") ?? null;
}

export const toLineLang = (resolved: string | undefined): LineLang =>
  resolved === "ru" ? "ru" : resolved === "es" ? "es" : "en";
