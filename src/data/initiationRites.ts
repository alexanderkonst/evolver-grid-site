import type { LineLang, LineNodeId } from "@/lib/uniquenessLine";

/**
 * The rite of a level: Вход → Порог → Возвращение (roadmap row 4, step 4.2).
 * Shape and copy rules: docs/templates/game-level.md §9 (the grammar of the three screens).
 * The shifts (Когда · Было · Стало, rule 11) are the Uniqueness line's, U6 and U7 in
 * docs/core/synthesis/uniqueness-line-2026-12.md §2; «Стало» is read from `LINE` so the door and the
 * line never say two different things.
 *
 * Applied first to myth and mission (roadmap 4.2). The reveal is not here: it keeps its meaning and copy
 * (02:55 rule). Copy is plain words, RU first (the player's language), EN and ES its twins.
 *
 * Where the answers live: `module_choices` (one row per player per step id, own rows only; no migration).
 * Each beat is one row: the door answer, the act with the date it was done, the return sentence.
 */

type Words = Record<LineLang, string>;

export type RiteId = "myth" | "mission";
export const RITE_IDS: readonly RiteId[] = ["myth", "mission"];

export const isRiteId = (v: string | undefined | null): v is RiteId => !!v && (RITE_IDS as readonly string[]).includes(v);

export type RiteBeat = "door" | "act" | "return";

/** `module_choices.step_id` of one beat (≤ 40 chars). The prefix keeps these rows out of the module follow-up. */
export const RITE_STEP_PREFIX = "rite-";
export const riteStepId = (rite: RiteId, beat: RiteBeat): string => `${RITE_STEP_PREFIX}${rite}-${beat}`;
export const isRiteStepId = (stepId: string): boolean => stepId.startsWith(RITE_STEP_PREFIX);

/** The route of a rite. */
export const ritePath = (rite: RiteId): string => `/rite/${rite}`;

export interface RiteDef {
  id: RiteId;
  /** The node of the Uniqueness line this rite moves the player across. */
  node: LineNodeId;
  /** Было: мог … (rule 11; the line's spec, U6/U7). */
  was: Words;
  /** Вход: one question, ≤ 12 words. */
  question: Words;
  /** A quiet hint inside the one field. */
  placeholder: Words;
  /** Порог: one act in life, one sentence. */
  act: Words;
  /** What the act asks, in real terms. */
  actCost: Words;
}

export const RITES: Record<RiteId, RiteDef> = {
  myth: {
    id: "myth",
    node: "myth",
    was: {
      ru: "объяснять себя через биографию",
      en: "explain myself through my biography",
      es: "explicarme a través de mi biografía",
    },
    // Sasha, 2026-12-19 06:17 MST: «MYTH поясним как убеждение вразрез общепринятому».
    question: {
      ru: "Во что ты веришь, хотя большинство вокруг считает иначе?",
      en: "What do you believe that most people around you do not?",
      es: "¿En qué crees, aunque la mayoría a tu alrededor piense distinto?",
    },
    placeholder: {
      ru: "Одна фраза, своими словами",
      en: "One sentence, in your own words",
      es: "Una frase, con tus palabras",
    },
    act: {
      ru: "Скажи эту фразу вслух одному человеку, который тебя знает, и послушай, что он ответит.",
      en: "Say this sentence out loud to one person who knows you, and listen to what they say back.",
      es: "Di esta frase en voz alta a una persona que te conoce y escucha qué te responde.",
    },
    actCost: {
      ru: "Один разговор, минут пять. Можно по телефону.",
      en: "One conversation, about five minutes. A call is fine.",
      es: "Una conversación, unos cinco minutos. Por teléfono vale.",
    },
  },
  mission: {
    id: "mission",
    node: "mission",
    was: {
      ru: "помогать всем подряд",
      en: "help anyone who came along",
      es: "ayudar a cualquiera que llegara",
    },
    question: {
      ru: "Кому твой дар нужнее всего прямо сейчас?",
      en: "Who needs your gift most right now?",
      es: "¿A quién le hace más falta tu don ahora mismo?",
    },
    placeholder: {
      ru: "Кто этот человек и что он сейчас проходит",
      en: "Who they are and what they are going through",
      es: "Quién es y qué está viviendo ahora",
    },
    act: {
      ru: "Найди одного такого человека и напиши ему одно сообщение: спроси, как у него с этим сейчас.",
      en: "Find one such person and send them one message: ask how it is going for them with this right now.",
      es: "Encuentra a una persona así y mándale un mensaje: pregúntale cómo le va con esto ahora.",
    },
    actCost: {
      ru: "Одно сообщение, минут десять.",
      en: "One message, about ten minutes.",
      es: "Un mensaje, unos diez minutos.",
    },
  },
};

/** The rite that carries a line node, if any. */
export const riteForNode = (node: LineNodeId): RiteDef | undefined => RITE_IDS.map((id) => RITES[id]).find((r) => r.node === node);

/** The words every rite shares. One plain voice: a quiet friend, not a system (game-level.md §9). */
export const RITE_COPY = {
  opens: { ru: "Откроется: могу", en: "This opens: I can", es: "Se abre: puedo" },
  doorCost: {
    ru: "Одна фраза. Её видишь только ты. Можно оставить пустым.",
    en: "One sentence. Only you see it. You can leave it empty.",
    es: "Una frase. Solo tú la ves. Puedes dejarla vacía.",
  },
  enter: { ru: "Войти", en: "Enter", es: "Entrar" },
  notNow: { ru: "Не сейчас", en: "Not now", es: "Ahora no" },
  notNowWaits: { ru: "Не сейчас, дверь подождёт", en: "Not now, the door will wait", es: "Ahora no, la puerta espera" },
  yourWords: { ru: "Твои слова", en: "Your words", es: "Tus palabras" },
  inLife: {
    ru: "Это делается в жизни, не здесь. Когда сделаешь, вернись и отметь.",
    en: "This happens in your life, not here. When it is done, come back and mark it.",
    es: "Esto pasa en tu vida, no aquí. Cuando esté hecho, vuelve y márcalo.",
  },
  did: { ru: "Сделал", en: "Done", es: "Hecho" },
  doneOn: { ru: "Сделано", en: "Done on", es: "Hecho el" },
  when: { ru: "Когда", en: "When", es: "Cuando" },
  was: { ru: "Было: мог", en: "Before: I could", es: "Antes: podía" },
  became: { ru: "Стало: могу", en: "Now: I can", es: "Ahora: puedo" },
  stem: { ru: "Теперь я могу…", en: "Now I can…", es: "Ahora puedo…" },
  dip: {
    ru: "Через пару дней это может показаться обычным. Это нормально.",
    en: "In a couple of days this may feel ordinary. That is normal.",
    es: "En un par de días puede parecerte algo corriente. Es normal.",
  },
  keep: { ru: "Положить на линию", en: "Put it on my line", es: "Ponerlo en mi línea" },
  onLine: { ru: "Теперь это на твоей линии.", en: "This is on your line now.", es: "Esto ya está en tu línea." },
  nextDoor: { ru: "Следующая дверь", en: "The next door", es: "La siguiente puerta" },
  seeLine: { ru: "Моя линия", en: "My line", es: "Mi línea" },
  reading: { ru: "Читаю твоё сохранение…", en: "Reading your save…", es: "Leyendo tu partida…" },
  failed: {
    ru: "Сейчас не получилось. Попробуй ещё раз через минуту.",
    en: "It did not go through just now. Try again in a minute.",
    es: "Ahora no ha salido. Inténtalo de nuevo en un minuto.",
  },
  retry: { ru: "Ещё раз", en: "Try again", es: "Otra vez" },
} satisfies Record<string, Words>;
