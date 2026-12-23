import type { LineLang } from "@/lib/uniquenessLine";
import type { SignalKey } from "@/data/excaliburSignalsCopy";
import type { DnaKey } from "@/lib/excaliburReadiness";

/**
 * Copy for the readiness rite (roadmap Step 4, 4.1 «Я готов вытащить меч»). Spec: docs/02-strategy/roadmap.md
 * «Step 4 in detail», 4.1 items 1–5. Shape and copy rules: docs/templates/game-level.md §9 (the Вход shape:
 * one question per screen, one line of cost, «Не сейчас» always there, no counters, no confetti).
 *
 * The five artifact names and their plain lines are Sasha's (2026-12-19 06:10 and 06:17 MST). Тень and Слоган
 * are not asked: they follow from these five. The wait sentence is Sasha's, verbatim (06:09 MST).
 * Russian is the source; EN and ES are the same sentence, not a new one.
 */

type Words = Record<LineLang, string>;

export interface DnaStepCopy {
  /** The artifact, by name. */
  name: string;
  /** What it is, in one plain line, so a player without a canvas can still answer. */
  line: string;
  /** The one question, one phrase to answer. */
  question: string;
  placeholder: string;
}

export interface ReadinessCopy {
  /** The one button on the stone. */
  button: string;
  buttonEdit: string;
  buttonHint: string;
  /** What the player sees after sending, in two parts (Sasha's sentence, verbatim). */
  waitTitle: string;
  waitBody: string;
  sentOn: (date: string) => string;
  loading: string;
  loadFailed: string;
  retry: string;
  /** Rite: first screen promise and cost. */
  opens: string;
  cost: string;
  steps: Record<DnaKey, DnaStepCopy>;
  next: string;
  back: string;
  notNow: string;
  /** Last screen: the four signals as evidence, then «why now». */
  evidenceTitle: string;
  evidenceLead: string;
  signalNames: Record<SignalKey, string>;
  signalHints: Record<SignalKey, string>;
  whyQuestion: string;
  whyPlaceholder: string;
  lastCost: string;
  send: string;
  sendEdit: string;
  sending: string;
  failed: string;
  done: string;
  dialogLabel: string;
  /** Sasha's verdict, as the stone shows it (roadmap 4.1 item 5b). */
  verdict: VerdictCopy;
}

export interface VerdictCopy {
  /** «Да, готов»: the sword is out, the Built | PMF container is open. */
  yesTitle: string;
  yesBody: string;
  yesCta: string;
  stateDrawn: string;
  stoneAltDrawn: string;
  /** «Пока нет»: the stone stays. */
  noTitle: string;
  noBody: string;
  /** Held for this moon: no button, one line on when the next try comes. */
  noWait: string;
  /** Sasha's own line, word for word, with its caption. */
  fromSasha: string;
  pointed: (signal: string) => string;
}

const RU: ReadinessCopy = {
  button: "Я готов вытащить меч",
  buttonEdit: "Изменить ответы",
  buttonHint: "Пять коротких вопросов. Саша прочтёт ответы и ответит тебе.",
  waitTitle: "Ожидайте ответа.",
  waitBody: "Мы пришлём уведомление вам на почту.",
  sentOn: (d) => `Ответы отправлены ${d}.`,
  loading: "Открываю…",
  loadFailed: "Не удалось открыть ответы. Попробуй ещё раз.",
  retry: "Ещё раз",
  opens: "Пять вопросов, один за другим. Саша прочтёт ответы слово в слово.",
  cost: "Нужны все пять. Одной фразой каждый. Ответы видишь только ты и Саша.",
  steps: {
    uniqueness: {
      name: "Уникальность",
      line: "То, что ты делаешь по-своему, так, как больше никто.",
      question: "В чём твоя уникальность?",
      placeholder: "Я умею …",
    },
    myth: {
      name: "Миф",
      line: "Твоё убеждение вразрез общепринятому.",
      question: "Во что ты веришь вразрез с общепринятым?",
      placeholder: "Я верю, что …",
    },
    tribe: {
      name: "Племя",
      line: "Твой идеальный клиент.",
      question: "Кто твой идеальный клиент?",
      placeholder: "Человек, который …",
    },
    shift: {
      name: "Сдвиг",
      line: "Трансформационный результат, который ты даёшь.",
      question: "Какой сдвиг ты даёшь человеку?",
      placeholder: "Был … стал …",
    },
    crossing: {
      name: "Переход",
      line: "Переход, который ты сам прошёл.",
      question: "Какой переход ты сам прошёл?",
      placeholder: "Я прошёл путь от … к …",
    },
  },
  next: "Дальше",
  back: "Назад",
  notNow: "Не сейчас",
  evidenceTitle: "Что уже случилось",
  evidenceLead: "Знаки, которые ты отметил на камне. Можно дополнить или оставить пустыми. Только имена, без фамилий.",
  signalNames: { A: "Моё", B: "Узнали", C: "Нужно", D: "Обмен" },
  signalHints: {
    A: "Твоё предложение одним дыханием",
    B: "Кто узнал в этом тебя и что сказал",
    C: "Кто попросил и о чём",
    D: "Какой обмен уже случился",
  },
  whyQuestion: "Почему ты готов сейчас?",
  whyPlaceholder: "Можно оставить пустым",
  lastCost: "Это последний шаг. Отправленное можно изменить до новой луны.",
  send: "Отправить",
  sendEdit: "Сохранить изменения",
  sending: "Отправляю…",
  failed: "Не отправилось. Попробуй ещё раз.",
  done: "К камню",
  dialogLabel: "Готовность вытащить меч",
  verdict: {
    yesTitle: "Да, готов.",
    yesBody: "Меч вышел из камня. Для тебя открыт контейнер Built | PMF.",
    yesCta: "Открыть Built | PMF",
    stateDrawn: "Меч вынут.",
    stoneAltDrawn: "Старый замшелый камень раскрыт, меч лежит рядом",
    noTitle: "Пока нет.",
    noBody: "Камень остаётся. Это место, где ты стоишь.",
    noWait: "Попробовать снова можно в новую луну.",
    fromSasha: "Слова Саши",
    pointed: (n) => `Саша смотрит на знак «${n}».`,
  },
};

const EN: ReadinessCopy = {
  button: "I am ready to pull the sword",
  buttonEdit: "Edit my answers",
  buttonHint: "Five short questions. Sasha reads the answers and replies to you.",
  waitTitle: "Wait for the reply.",
  waitBody: "We will send you a notice by email.",
  sentOn: (d) => `Answers sent ${d}.`,
  loading: "Opening…",
  loadFailed: "Could not open your answers. Try again.",
  retry: "Try again",
  opens: "Five questions, one after another. Sasha reads the answers word for word.",
  cost: "All five are needed, one phrase each. Only you and Sasha see the answers.",
  steps: {
    uniqueness: {
      name: "Uniqueness",
      line: "What you do your own way, as no one else does.",
      question: "What is your uniqueness?",
      placeholder: "I can …",
    },
    myth: {
      name: "Myth",
      line: "Your belief that goes against the common view.",
      question: "What do you believe against the common view?",
      placeholder: "I believe that …",
    },
    tribe: {
      name: "Tribe",
      line: "Your ideal client.",
      question: "Who is your ideal client?",
      placeholder: "A person who …",
    },
    shift: {
      name: "Shift",
      line: "The transformational result you give.",
      question: "What shift do you give a person?",
      placeholder: "Was … became …",
    },
    crossing: {
      name: "Crossing",
      line: "The crossing you made yourself.",
      question: "What crossing did you make yourself?",
      placeholder: "I went from … to …",
    },
  },
  next: "Next",
  back: "Back",
  notNow: "Not now",
  evidenceTitle: "What has already happened",
  evidenceLead: "The signs you marked on the stone. Add to them or leave them empty. First names only.",
  signalNames: { A: "Mine", B: "Recognized", C: "Needed", D: "Exchange" },
  signalHints: {
    A: "Your offer in one breath",
    B: "Who recognized you in it and what they said",
    C: "Who asked and for what",
    D: "What exchange has already happened",
  },
  whyQuestion: "Why are you ready now?",
  whyPlaceholder: "You can leave it empty",
  lastCost: "This is the last step. What you send can be edited until the new moon.",
  send: "Send",
  sendEdit: "Save changes",
  sending: "Sending…",
  failed: "Not sent. Try again.",
  done: "Back to the stone",
  dialogLabel: "Ready to pull the sword",
  verdict: {
    yesTitle: "Yes, ready.",
    yesBody: "The sword came out of the stone. The Built | PMF container is open for you.",
    yesCta: "Open Built | PMF",
    stateDrawn: "The sword is out.",
    stoneAltDrawn: "An old mossy stone, opened, with the sword lying beside it",
    noTitle: "Not yet.",
    noBody: "The stone stays. This is the place where you stand.",
    noWait: "You can try again in the new moon.",
    fromSasha: "Sasha's words",
    pointed: (n) => `Sasha is looking at the sign «${n}».`,
  },
};

const ES: ReadinessCopy = {
  button: "Estoy listo para sacar la espada",
  buttonEdit: "Cambiar mis respuestas",
  buttonHint: "Cinco preguntas cortas. Sasha lee las respuestas y te contesta.",
  waitTitle: "Espera la respuesta.",
  waitBody: "Te enviaremos un aviso por correo.",
  sentOn: (d) => `Respuestas enviadas el ${d}.`,
  loading: "Abriendo…",
  loadFailed: "No se pudieron abrir tus respuestas. Inténtalo otra vez.",
  retry: "Otra vez",
  opens: "Cinco preguntas, una tras otra. Sasha lee las respuestas palabra por palabra.",
  cost: "Hacen falta las cinco, una frase cada una. Solo tú y Sasha veis las respuestas.",
  steps: {
    uniqueness: {
      name: "Unicidad",
      line: "Lo que haces a tu manera, como nadie más.",
      question: "¿Cuál es tu unicidad?",
      placeholder: "Sé …",
    },
    myth: {
      name: "Mito",
      line: "Tu creencia contraria a lo común.",
      question: "¿En qué crees, contra lo común?",
      placeholder: "Creo que …",
    },
    tribe: {
      name: "Tribu",
      line: "Tu cliente ideal.",
      question: "¿Quién es tu cliente ideal?",
      placeholder: "Una persona que …",
    },
    shift: {
      name: "Cambio",
      line: "El resultado transformador que das.",
      question: "¿Qué cambio le das a una persona?",
      placeholder: "Era … pasó a ser …",
    },
    crossing: {
      name: "Travesía",
      line: "La travesía que hiciste tú mismo.",
      question: "¿Qué travesía hiciste tú mismo?",
      placeholder: "Pasé de … a …",
    },
  },
  next: "Siguiente",
  back: "Atrás",
  notNow: "Ahora no",
  evidenceTitle: "Lo que ya ha pasado",
  evidenceLead: "Las señales que marcaste en la piedra. Puedes completarlas o dejarlas vacías. Solo nombres de pila.",
  signalNames: { A: "Mío", B: "Reconocieron", C: "Necesario", D: "Intercambio" },
  signalHints: {
    A: "Tu oferta en un solo aliento",
    B: "Quién te reconoció en esto y qué dijo",
    C: "Quién lo pidió y qué pidió",
    D: "Qué intercambio ya ocurrió",
  },
  whyQuestion: "¿Por qué estás listo ahora?",
  whyPlaceholder: "Puedes dejarlo vacío",
  lastCost: "Es el último paso. Lo que envíes se puede cambiar hasta la próxima luna.",
  send: "Enviar",
  sendEdit: "Guardar cambios",
  sending: "Enviando…",
  failed: "No se envió. Inténtalo otra vez.",
  done: "A la piedra",
  dialogLabel: "Listo para sacar la espada",
  verdict: {
    yesTitle: "Sí, listo.",
    yesBody: "La espada salió de la piedra. Para ti se abrió el contenedor Built | PMF.",
    yesCta: "Abrir Built | PMF",
    stateDrawn: "La espada está fuera.",
    stoneAltDrawn: "Una vieja piedra con musgo, abierta, con la espada a su lado",
    noTitle: "Todavía no.",
    noBody: "La piedra se queda. Este es el lugar donde estás.",
    noWait: "Puedes intentarlo de nuevo en la próxima luna.",
    fromSasha: "Palabras de Sasha",
    pointed: (n) => `Sasha mira la señal «${n}».`,
  },
};

const COPY: Record<LineLang, ReadinessCopy> = { ru: RU, en: EN, es: ES };

export const readinessCopyFor = (lang: LineLang): ReadinessCopy => COPY[lang];
