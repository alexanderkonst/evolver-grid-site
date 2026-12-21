/**
 * A sample Phoenix chain for the public Console preview (`/console/preview`, roadmap row 9, judge 2026-12-21).
 * A tester or a first-time visitor sees the authorship mark and the rite without sending a message to the
 * model. The sample is plain text written for the preview, never a player's own result, and it is written
 * only into an empty guest chain (a guest cannot call the model, so a guest chain is never real).
 * The text is in the visitor's language (judge 2026-12-21 06:20 MST, fix 3): EN, RU, ES. The shape is the same.
 */
import { emptyChain, readChain, writeChain, type CardRecord, type ChainState, type ConsoleLocale } from "./phoenixChain";

const AT = "2026-12-21T00:00:00.000Z";

type Sample = {
  full: string;
  goal: string;
  why: [string, string, string];
  notThis: string;
  case: string;
  risks: [string, string, string];
  mistakes: [string, string][];
};

const SAMPLES: Record<ConsoleLocale, Sample> = {
  en: {
    full: "Sample text. This card is an example for the preview, not your result.",
    goal: "Sample: launch a first paid cohort.",
    why: ["Sample reason one.", "Sample reason two.", "Sample reason three."],
    notThis: "Not a content calendar.",
    case: "Sample: a cohort is the shortest path from skill to income.",
    risks: ["No audience", "Too much scope", "Price too low"],
    mistakes: [
      ["Sample mistake one", "Sample sign one"],
      ["Sample mistake two", "Sample sign two"],
      ["Sample mistake three", "Sample sign three"],
    ],
  },
  ru: {
    full: "Текст-пример. Это пример для предпросмотра. Твоего результата здесь нет.",
    goal: "Пример: запустить первый платный поток.",
    why: ["Пример причины один.", "Пример причины два.", "Пример причины три."],
    notThis: "Не контент-план.",
    case: "Пример: поток даёт самый короткий путь от навыка к доходу.",
    risks: ["Нет аудитории", "Слишком большой объём", "Слишком низкая цена"],
    mistakes: [
      ["Пример ошибки один", "Пример признака один"],
      ["Пример ошибки два", "Пример признака два"],
      ["Пример ошибки три", "Пример признака три"],
    ],
  },
  es: {
    full: "Texto de ejemplo. Este es un ejemplo de la vista previa. Aquí no hay un resultado tuyo.",
    goal: "Ejemplo: lanzar una primera cohorte de pago.",
    why: ["Ejemplo de razón uno.", "Ejemplo de razón dos.", "Ejemplo de razón tres."],
    notThis: "No un calendario de contenido.",
    case: "Ejemplo: una cohorte es el camino más corto de la habilidad al ingreso.",
    risks: ["Sin audiencia", "Demasiado alcance", "Precio demasiado bajo"],
    mistakes: [
      ["Ejemplo de error uno", "Ejemplo de señal uno"],
      ["Ejemplo de error dos", "Ejemplo de señal dos"],
      ["Ejemplo de error tres", "Ejemplo de señal tres"],
    ],
  },
};

const asLocale = (l: string | undefined): ConsoleLocale => (l === "ru" || l === "es" ? l : "en");

export const previewChainFor = (language?: string): ChainState => {
  const x = SAMPLES[asLocale(language)];
  const c = emptyChain(new Date(AT));
  const rec = (data: CardRecord["data"]): CardRecord => ({ data, full: x.full, at: AT });
  c.cards[1] = rec({ goal: x.goal, why: x.why, notThis: x.notThis });
  c.cards[2] = rec({
    case: x.case,
    risks: x.risks,
    mistakes: x.mistakes.map(([mistake, sign]) => ({ mistake, sign })),
  });
  return c;
};

export const PREVIEW_CHAIN: ChainState = previewChainFor("en");

const SAMPLE_FULLS = new Set(Object.values(SAMPLES).map((x) => x.full));
const onlySample = (c: ChainState): boolean => {
  const cards = Object.values(c.cards);
  return cards.length > 0 && cards.every((r) => !!r && SAMPLE_FULLS.has(r.full));
};

/**
 * Seeds the guest chain in the visitor's language. It writes when the chain holds no card, or when it holds only
 * the sample in another language (the visitor switched language). A chain with any real card is never touched.
 * Returns true when it wrote.
 */
export const seedPreviewChain = (language?: string): boolean => {
  const now = readChain(null);
  const next = previewChainFor(language);
  const empty = Object.keys(now.cards).length === 0;
  if (!empty) {
    if (!onlySample(now) || now.cards[1]?.full === next.cards[1]?.full) return false;
  }
  writeChain(null, next);
  return true;
};
