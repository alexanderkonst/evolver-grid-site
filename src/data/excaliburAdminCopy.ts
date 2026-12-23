import type { LineLang } from "@/lib/uniquenessLine";
import type { SignalKey } from "@/data/excaliburSignalsCopy";
import type { DnaKey } from "@/lib/excaliburReadiness";

/**
 * Copy for Sasha's readiness list (roadmap 4.1 items 4 and 5b). The two buttons are Sasha's words:
 * «Да, готов» and «Пока нет» (2026-12-19 06:09 MST). Russian is the source; EN and ES say the same.
 */
export interface AdminCopy {
  title: string;
  lead: string;
  empty: string;
  loading: string;
  loadFailed: string;
  retry: string;
  /** The mark on an answered readiness. */
  answered: string;
  verdictYes: string;
  verdictNo: string;
  updatedNote: string;
  sentOn: (date: string) => string;
  dna: Record<DnaKey, string>;
  signals: Record<SignalKey, string>;
  why: string;
  empty_answer: string;
  open: string;
  close: string;
  lineLabel: string;
  linePlaceholder: string;
  signalLabel: string;
  noSignal: string;
  yes: string;
  no: string;
  sending: string;
  sendFailed: string;
  emailFailed: string;
  emailAgain: string;
  emailedNote: string;
  conflict: string;
  unnamed: string;
}

const RU: AdminCopy = {
  title: "Готовность вытащить меч",
  lead: "Ответы игроков слово в слово. Ответь «Да, готов» или «Пока нет»: игрок получит письмо и увидит ответ в игре.",
  empty: "Пока никто не отправил ответы.",
  loading: "Открываю список…",
  loadFailed: "Не удалось открыть список.",
  retry: "Ещё раз",
  answered: "Ответил",
  verdictYes: "Да, готов",
  verdictNo: "Пока нет",
  updatedNote: "обновил ответы",
  sentOn: (d) => `Отправлено ${d}`,
  dna: { uniqueness: "Уникальность", myth: "Миф", tribe: "Племя", shift: "Сдвиг", crossing: "Переход" },
  signals: { A: "А Моё", B: "Б Узнали", C: "В Нужно", D: "Г Обмен" },
  why: "Почему готов сейчас",
  empty_answer: "—",
  open: "Читать и ответить",
  close: "Свернуть",
  lineLabel: "Твоя строка игроку (можно пустой)",
  linePlaceholder: "Одна строка",
  signalLabel: "На какой знак смотришь (для «Пока нет»)",
  noSignal: "Ни на какой",
  yes: "Да, готов",
  no: "Пока нет",
  sending: "Отправляю…",
  sendFailed: "Не отправилось. Попробуй ещё раз.",
  emailFailed: "Ответ записан, но письмо игроку не ушло.",
  emailAgain: "Отправить письмо ещё раз",
  emailedNote: "Письмо игроку отправлено.",
  conflict: "На эти ответы уже ответили. Обнови список.",
  unnamed: "Игрок",
};

const EN: AdminCopy = {
  title: "Ready to pull the sword",
  lead: "Players' answers word for word. Reply «Yes, ready» or «Not yet»: the player gets an email and sees the reply in the game.",
  empty: "No one has sent answers yet.",
  loading: "Opening the list…",
  loadFailed: "Could not open the list.",
  retry: "Try again",
  answered: "Answered",
  verdictYes: "Yes, ready",
  verdictNo: "Not yet",
  updatedNote: "updated the answers",
  sentOn: (d) => `Sent ${d}`,
  dna: { uniqueness: "Uniqueness", myth: "Myth", tribe: "Tribe", shift: "Shift", crossing: "Crossing" },
  signals: { A: "A Mine", B: "B Recognized", C: "C Needed", D: "D Exchange" },
  why: "Why ready now",
  empty_answer: "—",
  open: "Read and reply",
  close: "Collapse",
  lineLabel: "Your line to the player (may be empty)",
  linePlaceholder: "One line",
  signalLabel: "Which sign you are looking at (for «Not yet»)",
  noSignal: "None",
  yes: "Yes, ready",
  no: "Not yet",
  sending: "Sending…",
  sendFailed: "Not sent. Try again.",
  emailFailed: "The reply is saved, but the email to the player did not go.",
  emailAgain: "Send the email again",
  emailedNote: "The player was emailed.",
  conflict: "These answers were already replied to. Refresh the list.",
  unnamed: "Player",
};

const ES: AdminCopy = {
  title: "Listo para sacar la espada",
  lead: "Las respuestas de los jugadores, palabra por palabra. Responde «Sí, listo» o «Todavía no»: el jugador recibe un correo y ve la respuesta en el juego.",
  empty: "Nadie ha enviado respuestas todavía.",
  loading: "Abriendo la lista…",
  loadFailed: "No se pudo abrir la lista.",
  retry: "Otra vez",
  answered: "Respondido",
  verdictYes: "Sí, listo",
  verdictNo: "Todavía no",
  updatedNote: "actualizó las respuestas",
  sentOn: (d) => `Enviado el ${d}`,
  dna: { uniqueness: "Unicidad", myth: "Mito", tribe: "Tribu", shift: "Cambio", crossing: "Travesía" },
  signals: { A: "A Mío", B: "B Reconocieron", C: "C Necesario", D: "D Intercambio" },
  why: "Por qué está listo ahora",
  empty_answer: "—",
  open: "Leer y responder",
  close: "Cerrar",
  lineLabel: "Tu línea para el jugador (puede ir vacía)",
  linePlaceholder: "Una línea",
  signalLabel: "Qué señal miras (para «Todavía no»)",
  noSignal: "Ninguna",
  yes: "Sí, listo",
  no: "Todavía no",
  sending: "Enviando…",
  sendFailed: "No se envió. Inténtalo otra vez.",
  emailFailed: "La respuesta está guardada, pero el correo al jugador no salió.",
  emailAgain: "Enviar el correo otra vez",
  emailedNote: "Se envió el correo al jugador.",
  conflict: "Estas respuestas ya fueron respondidas. Actualiza la lista.",
  unnamed: "Jugador",
};

const COPY: Record<LineLang, AdminCopy> = { ru: RU, en: EN, es: ES };
export const adminCopyFor = (lang: LineLang): AdminCopy => COPY[lang];
