/**
 * Copy for the signals record and the stone (roadmap Step 4, 4.1 step 1).
 * Signal names and questions are Sasha's, from docs/07-technology/excalibur_technology.md
 * «Excalibur pulled: four signals». Plain words, no points, no confetti.
 * Russian is the source; English is the same sentence, not a new one.
 */
export type SignalKey = "A" | "B" | "C" | "D";
export type CopyLang = "ru" | "en" | "es";

export interface SignalCopy {
  /** Short name on the mark: «Моё». */
  name: string;
  /** The question the signal answers. */
  question: string;
  /** What to write as evidence, one plain line. */
  evidenceHint: string;
  placeholder: string;
}

export interface StoneCopy {
  title: string;
  lead: string;
  noIsNotFailure: string;
  stateNone: string;
  stateSome: (cracks: number) => string;
  stateOpen: string;
  stoneAlt: string;
  logIt: string;
  edit: string;
  save: string;
  saving: string;
  cancel: string;
  takeBack: string;
  takeBackSure: string;
  letters: Record<SignalKey, string>;
  loggedOn: (date: string) => string;
  notLogged: string;
  loading: string;
  loadFailed: string;
  saveFailed: string;
  retry: string;
  signals: Record<SignalKey, SignalCopy>;
}

export const SIGNAL_ORDER: readonly SignalKey[] = ["A", "B", "C", "D"];

const RU: StoneCopy = {
  title: "Камень",
  lead: "Меч в камне. Каждый знак, который ты отметишь, открывает в камне трещину.",
  noIsNotFailure: "«Пока нет» не провал. Это место, где ты стоишь.",
  stateNone: "Камень цел.",
  stateSome: (n) => (n === 1 ? "В камне одна трещина." : n < 5 ? `В камне ${n} трещины.` : `В камне ${n} трещин.`),
  stateOpen: "Камень раскрылся. Меч ещё в нём: дальше обряд.",
  stoneAlt: "Старый замшелый камень, в нём стоит меч",
  logIt: "Отметить",
  edit: "Изменить",
  save: "Сохранить",
  saving: "Сохраняю…",
  cancel: "Отмена",
  takeBack: "Снять отметку",
  takeBackSure: "Точно снять?",
  letters: { A: "А", B: "Б", C: "В", D: "Г" },
  loggedOn: (d) => `Отмечено ${d}`,
  notLogged: "Пока нет",
  loading: "Открываю твои записи…",
  loadFailed: "Не удалось открыть записи. Попробуй ещё раз.",
  saveFailed: "Не сохранилось. Попробуй ещё раз.",
  retry: "Ещё раз",
  signals: {
    A: {
      name: "Моё",
      question: "Ты сказал своё предложение одним дыханием, и чувствуешь «это моё, поехали»?",
      evidenceHint: "Твоё предложение одним дыханием.",
      placeholder: "Я помогаю … стать …",
    },
    B: {
      name: "Узнали",
      question: "Трое людей, которые тебя знают, сказали «да, это ты»?",
      evidenceHint: "Кто узнал тебя в этом и что сказал. Хватит имён и слов.",
      placeholder: "Маша: «это ты, один в один»",
    },
    C: {
      name: "Нужно",
      question: "Хоть один человек попросил это: встречу, цену, «хочу»?",
      evidenceHint: "Кто попросил и о чём.",
      placeholder: "Антон спросил, сколько стоит",
    },
    D: {
      name: "Обмен",
      question: "Кто-то отдал за это что-то настоящее?",
      evidenceHint: "Какой обмен уже случился.",
      placeholder: "Оплата, услуга, время, договорённость",
    },
  },
};

const EN: StoneCopy = {
  title: "The stone",
  lead: "A sword in a stone. Each sign you mark opens one crack in it.",
  noIsNotFailure: "«Not yet» is not a failure. It is where you stand.",
  stateNone: "The stone is whole.",
  stateSome: (n) => (n === 1 ? "One crack in the stone." : `${n} cracks in the stone.`),
  stateOpen: "The stone has opened. The sword is still in it: the rite comes next.",
  stoneAlt: "An old mossy stone with a sword standing in it",
  logIt: "Mark it",
  edit: "Edit",
  save: "Save",
  saving: "Saving…",
  cancel: "Cancel",
  takeBack: "Take the mark back",
  takeBackSure: "Take it back for sure?",
  letters: { A: "A", B: "B", C: "C", D: "D" },
  loggedOn: (d) => `Marked ${d}`,
  notLogged: "Not yet",
  loading: "Opening your marks…",
  loadFailed: "Could not open your marks. Try again.",
  saveFailed: "Not saved. Try again.",
  retry: "Try again",
  signals: {
    A: {
      name: "Mine",
      question: "Did you say your offer in one breath, and do you feel «this is mine, let's go»?",
      evidenceHint: "Your offer in one breath.",
      placeholder: "I help … become …",
    },
    B: {
      name: "Recognized",
      question: "Did three people who know you say «yes, this is you»?",
      evidenceHint: "Who recognized you in it and what they said. Names and words are enough.",
      placeholder: "Maria: «this is so you»",
    },
    C: {
      name: "Needed",
      question: "Did at least one person ask for it: a meeting, a price, «I want it»?",
      evidenceHint: "Who asked and for what.",
      placeholder: "Anton asked what it costs",
    },
    D: {
      name: "Exchange",
      question: "Did someone give something real for it?",
      evidenceHint: "What exchange has already happened.",
      placeholder: "Payment, a service, time, an agreement",
    },
  },
};

const ES: StoneCopy = {
  title: "La piedra",
  lead: "Una espada en una piedra. Cada señal que marques abre una grieta en ella.",
  noIsNotFailure: "«Todavía no» no es un fracaso. Es el lugar donde estás.",
  stateNone: "La piedra está entera.",
  stateSome: (n) => (n === 1 ? "Una grieta en la piedra." : `${n} grietas en la piedra.`),
  stateOpen: "La piedra se ha abierto. La espada sigue en ella: ahora viene el rito.",
  stoneAlt: "Una vieja piedra con musgo, con una espada clavada",
  logIt: "Marcar",
  edit: "Cambiar",
  save: "Guardar",
  saving: "Guardando…",
  cancel: "Cancelar",
  takeBack: "Quitar la marca",
  takeBackSure: "¿Seguro que quieres quitarla?",
  letters: { A: "A", B: "B", C: "C", D: "D" },
  loggedOn: (d) => `Marcado ${d}`,
  notLogged: "Todavía no",
  loading: "Abriendo tus marcas…",
  loadFailed: "No se pudieron abrir tus marcas. Inténtalo otra vez.",
  saveFailed: "No se guardó. Inténtalo otra vez.",
  retry: "Otra vez",
  signals: {
    A: {
      name: "Mío",
      question: "¿Dijiste tu oferta en un solo aliento y sientes «esto es mío, vamos»?",
      evidenceHint: "Tu oferta en un solo aliento.",
      placeholder: "Yo ayudo a … a ser …",
    },
    B: {
      name: "Reconocido",
      question: "¿Tres personas que te conocen dijeron «sí, eres tú»?",
      evidenceHint: "Quién te reconoció en esto y qué dijo. Bastan nombres y palabras.",
      placeholder: "María: «eres tú, tal cual»",
    },
    C: {
      name: "Pedido",
      question: "¿Al menos una persona lo pidió: una reunión, un precio, «lo quiero»?",
      evidenceHint: "Quién lo pidió y qué pidió.",
      placeholder: "Antón preguntó cuánto cuesta",
    },
    D: {
      name: "Intercambio",
      question: "¿Alguien dio algo real a cambio?",
      evidenceHint: "Qué intercambio ya ha ocurrido.",
      placeholder: "Un pago, un servicio, tiempo, un acuerdo",
    },
  },
};

export function copyFor(language: string | null | undefined): StoneCopy {
  const lang = (language ?? "").toLowerCase();
  return lang.startsWith("ru") ? RU : lang.startsWith("es") ? ES : EN;
}
