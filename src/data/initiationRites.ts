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

export type RiteBeat = "door" | "plan" | "act" | "return";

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
      ru: "Во что ты веришь вразрез с общим мнением?",
      en: "What do you believe that most people don't?",
      es: "¿Qué crees tú que la mayoría no cree?",
    },
    placeholder: {
      ru: "Одна фраза, своими словами",
      en: "One sentence, in your own words",
      es: "Una frase, con tus palabras",
    },
    act: {
      ru: "Что одно ты сделаешь в жизни, чтобы это проверить?",
      en: "What one thing will you do in life to test it?",
      es: "¿Qué una cosa harás en la vida para ponerlo a prueba?",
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
      ru: "Что в мире ты хочешь изменить?",
      en: "What in the world do you want to change?",
      es: "¿Qué quieres cambiar en el mundo?",
    },
    placeholder: {
      ru: "Одна фраза, своими словами",
      en: "One sentence, in your own words",
      es: "Una frase, con tus palabras",
    },
    act: {
      ru: "Какой один шаг ты сделаешь в жизни для этого?",
      en: "What one step will you take in life for it?",
      es: "¿Qué un paso darás en la vida por ello?",
    },
  },
};

/** The rite that carries a line node, if any. */
export const riteForNode = (node: LineNodeId): RiteDef | undefined => RITE_IDS.map((id) => RITES[id]).find((r) => r.node === node);

/** The words every rite shares. One plain voice: a quiet friend, not a system (game-level.md §9). */
export const RITE_COPY = {
  // The three stages, named on every screen (judge FAIL #4, row 4): the player sees where they are in the rite.
  stages: { ru: "Три шага", en: "Three steps", es: "Tres pasos" },
  stageDoor: { ru: "Вход", en: "Entry", es: "Entrada" },
  stageThreshold: { ru: "Порог", en: "Threshold", es: "Umbral" },
  stageReturn: { ru: "Возвращение", en: "Return", es: "Regreso" },
  opens: { ru: "Откроется: могу", en: "This opens: I can", es: "Se abre: puedo" },
  doorCost: {
    ru: "Одна фраза. Её видишь только ты. Можно оставить пустым.",
    en: "One sentence. Only you see it. You can leave it empty.",
    es: "Una frase. Solo tú la ves. Puedes dejarla vacía.",
  },
  enter: { ru: "Дальше", en: "Next", es: "Siguiente" },
  notNow: { ru: "Не сейчас", en: "Not now", es: "Ahora no" },
  notNowWaits: { ru: "Вернуться позже", en: "Come back later", es: "Volver más tarde" },
  signIn: { ru: "Войти, чтобы продолжить", en: "Sign in to continue", es: "Inicia sesión para continuar" },
  yourWords: { ru: "Твои слова", en: "Your words", es: "Tus palabras" },
  inLife: {
    ru: "Это делается в жизни, не здесь. Когда сделаешь, вернись и отметь.",
    en: "This happens in your life, not here. When it is done, come back and mark it.",
    es: "Esto pasa en tu vida, no aquí. Cuando esté hecho, vuelve y márcalo.",
  },
  did: { ru: "Сделано", en: "Done", es: "Hecho" },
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
  keep: { ru: "Сохранить сдвиг", en: "Save the shift", es: "Guardar el cambio" },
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
