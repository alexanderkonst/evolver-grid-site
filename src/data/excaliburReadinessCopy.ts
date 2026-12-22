import type { LineLang } from "@/lib/uniquenessLine";
import type { DnaKey } from "@/lib/excaliburReadiness";
import type { SignalKey } from "@/data/excaliburSignalsCopy";

/**
 * Copy for the readiness rite «Я готов вытащить меч» (roadmap Step 4, 4.1 steps 2–3).
 * Spec: docs/02-strategy/roadmap.md «Step 4 in detail» 4.1, readiness rite items 1–5.
 * The five questions are the five Business DNA artifacts (docs/templates/unique-business-canvas.md §3), each
 * with one plain line saying what it is, so a player without a canvas can still answer. Sasha's wording
 * (2026-12-19 06:17 MST): Миф = убеждение вразрез общепринятому · Племя = идеальный клиент · Сдвиг =
 * трансформационный результат · Переход = the crossing you made. Тень and Слоган are not asked.
 * The final sentence is Sasha's, verbatim (06:09): «Ожидайте ответа. Мы пришлём уведомление вам на почту.»
 * Plain words, no points, no confetti. Russian is the source; EN and ES say the same sentence.
 */
type Words = Record<LineLang, string>;

export interface DnaScreenCopy {
  /** The artifact's name, quiet, above the question. */
  name: Words;
  question: Words;
  /** One plain line: what this artifact is. */
  what: Words;
  placeholder: Words;
}

export const DNA_COPY: Record<DnaKey, DnaScreenCopy> = {
  uniqueness: {
    name: { ru: "Уникальность", en: "Uniqueness", es: "Unicidad" },
    question: {
      ru: "Кто ты в своём лучшем проявлении?",
      en: "Who are you at your brightest?",
      es: "¿Quién eres en tu mejor momento?",
    },
    what: {
      ru: "Уникальность — то, что делает тебя тобой в деле. Одна фраза.",
      en: "Uniqueness is what makes you you in your work. One sentence.",
      es: "La unicidad es lo que te hace ser tú en tu trabajo. Una frase.",
    },
    placeholder: { ru: "Я тот, кто …", en: "I am the one who …", es: "Soy quien …" },
  },
  myth: {
    name: { ru: "Миф", en: "Myth", es: "Mito" },
    question: {
      ru: "Во что ты веришь вразрез с общепринятым?",
      en: "What do you believe against the common view?",
      es: "¿En qué crees, en contra de lo común?",
    },
    what: {
      ru: "Миф — твоё убеждение, с которым многие вокруг не согласны.",
      en: "Myth is your belief that many people around you do not share.",
      es: "El mito es tu convicción, la que muchos a tu alrededor no comparten.",
    },
    placeholder: {
      ru: "Все думают …, а я верю, что …",
      en: "Everyone thinks …, and I believe …",
      es: "Todos piensan …, y yo creo que …",
    },
  },
  tribe: {
    name: { ru: "Племя", en: "Tribe", es: "Tribu" },
    question: {
      ru: "Кто твой идеальный клиент?",
      en: "Who is your ideal client?",
      es: "¿Quién es tu cliente ideal?",
    },
    what: {
      ru: "Племя — люди, которые узнают себя в твоём мифе.",
      en: "Tribe is the people who recognize themselves in your myth.",
      es: "La tribu son las personas que se reconocen en tu mito.",
    },
    placeholder: { ru: "Люди, которые …", en: "People who …", es: "Personas que …" },
  },
  shift: {
    name: { ru: "Сдвиг", en: "Shift", es: "Cambio" },
    question: {
      ru: "Какой результат ты даёшь человеку?",
      en: "What result do you give a person?",
      es: "¿Qué resultado le das a una persona?",
    },
    what: {
      ru: "Сдвиг — что у человека становится иначе после работы с тобой.",
      en: "Shift is what changes for a person after working with you.",
      es: "El cambio es lo que cambia en una persona después de trabajar contigo.",
    },
    placeholder: { ru: "Из … в …", en: "From … to …", es: "De … a …" },
  },
  crossing: {
    name: { ru: "Переход", en: "Crossing", es: "Travesía" },
    question: {
      ru: "Какой переход ты прошёл сам?",
      en: "What crossing did you make yourself?",
      es: "¿Qué travesía hiciste tú mismo?",
    },
    what: {
      ru: "Переход — путь, который ты сам прошёл. Из него растёт твой сдвиг.",
      en: "The crossing is the road you walked yourself. Your shift grows from it.",
      es: "La travesía es el camino que recorriste tú. De ahí crece tu cambio.",
    },
    placeholder: { ru: "Путь от … к …", en: "From … to …", es: "Del camino de … a …" },
  },
};

/** The closing screen: the four signals as evidence, the reason, the send. */
export const SIGNAL_LINES: Record<SignalKey, { name: Words; prompt: Words }> = {
  A: {
    name: { ru: "Моё", en: "Mine", es: "Mío" },
    prompt: {
      ru: "Твоё предложение одним дыханием",
      en: "Your offer in one breath",
      es: "Tu oferta en un solo aliento",
    },
  },
  B: {
    name: { ru: "Узнали", en: "Recognized", es: "Te reconocieron" },
    prompt: {
      ru: "Кто узнал в этом тебя и что сказал",
      en: "Who recognized you in it and what they said",
      es: "Quién te reconoció en esto y qué dijo",
    },
  },
  C: {
    name: { ru: "Нужно", en: "Needed", es: "Hace falta" },
    prompt: { ru: "Кто попросил и о чём", en: "Who asked and for what", es: "Quién pidió y qué" },
  },
  D: {
    name: { ru: "Обмен", en: "Exchange", es: "Intercambio" },
    prompt: {
      ru: "Какой обмен уже случился",
      en: "What exchange has already happened",
      es: "Qué intercambio ya ocurrió",
    },
  },
};

export const READY_COPY = {
  /** The button on the stone. */
  button: { ru: "Я готов вытащить меч", en: "I am ready to pull the sword", es: "Estoy listo para sacar la espada" },
  buttonLoading: { ru: "Открываю твои записи…", en: "Opening your marks…", es: "Abriendo tus marcas…" },
  sentThisMoon: {
    ru: "В эту луну ты уже отправил готовность. Ответы можно изменить.",
    en: "You already sent your readiness this moon. You can change the answers.",
    es: "Ya enviaste tu disposición en esta luna. Puedes cambiar las respuestas.",
  },
  loadFailed: {
    ru: "Не удалось открыть записи. Попробуй ещё раз.",
    en: "Could not open your marks. Try again.",
    es: "No se pudieron abrir tus marcas. Inténtalo de nuevo.",
  },
  intro: {
    ru: "Пять фраз о твоём деле, по одной на экран. Потом то, что уже случилось.",
    en: "Five sentences about your work, one per screen. Then what has already happened.",
    es: "Cinco frases sobre tu obra, una por pantalla. Luego lo que ya ocurrió.",
  },
  retry: { ru: "Ещё раз", en: "Try again", es: "Otra vez" },
  next: { ru: "Дальше", en: "Next", es: "Siguiente" },
  back: { ru: "Назад", en: "Back", es: "Atrás" },
  notNow: { ru: "Не сейчас", en: "Not now", es: "Ahora no" },
  required: {
    ru: "Эту фразу нужно написать.",
    en: "This sentence needs words.",
    es: "Esta frase necesita palabras.",
  },
  closing: {
    ru: "Что уже случилось",
    en: "What has already happened",
    es: "Lo que ya ocurrió",
  },
  closingHint: {
    ru: "Знаки с камня. Можно оставить пустым. Хватит имён и слов.",
    en: "The signs from the stone. You can leave them empty. Names and words are enough.",
    es: "Las marcas de la piedra. Puedes dejarlas vacías. Bastan nombres y palabras.",
  },
  whyNow: { ru: "Почему ты готов сейчас?", en: "Why are you ready now?", es: "¿Por qué estás listo ahora?" },
  optional: { ru: "Можно оставить пустым.", en: "You can leave it empty.", es: "Puedes dejarlo vacío." },
  send: { ru: "Отправить", en: "Send", es: "Enviar" },
  sendEdit: { ru: "Отправить изменения", en: "Send the changes", es: "Enviar los cambios" },
  sending: { ru: "Отправляю…", en: "Sending…", es: "Enviando…" },
  failed: {
    ru: "Не отправилось. Твои слова на месте, попробуй ещё раз.",
    en: "It did not send. Your words are still here, try again.",
    es: "No se envió. Tus palabras siguen aquí, inténtalo de nuevo.",
  },
  // Sasha, 2026-12-19 06:09 MST, verbatim.
  waiting: {
    ru: "Ожидайте ответа. Мы пришлём уведомление вам на почту.",
    en: "Please wait for a reply. We will send you a notification by email.",
    es: "Espera la respuesta. Te enviaremos un aviso por correo.",
  },
  close: { ru: "Закрыть", en: "Close", es: "Cerrar" },
} satisfies Record<string, Words>;
