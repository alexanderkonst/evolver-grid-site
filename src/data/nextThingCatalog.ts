/**
 * The catalog the one-next-thing recommender picks from.
 * Spec: docs/specs/my-ai/one-next-thing.md §4, §8. Nodes: ./nextThingNodes.ts.
 *
 * Each item names the growth-tree node it moves the player to (`node`), so its shift is the node's
 * *Стало*; an item may carry its own rule-11 line (`shift`) when it says the shift more exactly,
 * otherwise the card shows the node's line. Every `route` exists in src/App.tsx today.
 * `rank` is the curated order inside a node (lower first). `live` = a screen exists now.
 *
 * Small on purpose (spec §10.4): growing it is a content job per node. No `person` items yet (§10.1).
 */

import type { Lang, NodeId, ShiftLine } from "./nextThingNodes";

export type ItemKind = "infographic" | "course" | "practice" | "button" | "person";

export interface CatalogItem {
  id: string;
  kind: ItemKind;
  node: NodeId;
  rank: number;
  live: boolean;
  route: string;
  /** RU and EN; ES for the moon call (roadmap 4.3), the English stands in where it is missing. */
  title: Record<Lang, string> & { es?: string };
  /** The item's own rule-11 line; absent = the node's line. */
  shift?: Record<Lang, ShiftLine>;
}

const BOOK = "/game/learn/book";

export const NEXT_THING_CATALOG: readonly CatalogItem[] = [
  // T1 Дар назван
  { id: "button-top-talent", kind: "button", node: "T1", rank: 1, live: true, route: "/zone-of-genius/entry",
    title: { ru: "Узнать свой дар", en: "Discover your gift", es: "Descubre tu don" } },
  { id: "info-S01", kind: "infographic", node: "T1", rank: 2, live: true, route: BOOK,
    title: { ru: "Ты не потерян. Ты не назван.", en: "You're not lost. You're unnamed.", es: "No estás perdido. Estás sin nombrar." } },

  // T3 Жизнь видна целиком
  { id: "info-S04", kind: "infographic", node: "T3", rank: 1, live: true, route: BOOK,
    title: { ru: "Жизнь ломается не вся сразу, а по одной области, тихо", en: "Life doesn't fail all at once. It fails one area at a time, quietly.", es: "La vida no falla de golpe. Falla un área a la vez, en silencio." } },
  { id: "button-qol", kind: "button", node: "T3", rank: 2, live: true, route: "/game/learn/qol-assessment",
    title: { ru: "Оценить качество жизни по областям", en: "Rate your quality of life by area", es: "Valora tu calidad de vida por áreas" } },
  { id: "info-S03", kind: "infographic", node: "T3", rank: 3, live: true, route: BOOK,
    title: { ru: "Собери всё, из чего можешь строить", en: "Map everything you can build with", es: "Reúne todo aquello con lo que puedes construir" } },

  // T4 Известно, ради чего
  { id: "info-primitives-04", kind: "infographic", node: "T4", rank: 1, live: true, route: BOOK,
    title: { ru: "Миф поляризует людей и делает реальность вокруг себя связнее", en: "Myth polarizes people and makes reality more coherent around it", es: "El mito polariza a las personas y hace más coherente la realidad a su alrededor" } },
  { id: "info-primitives-05", kind: "infographic", node: "T4", rank: 2, live: true, route: BOOK,
    title: { ru: "Миф зовёт тех, кто проходит переход", en: "The myth calls people who are walking through a transition", es: "El mito llama a quienes están atravesando una transición" } },

  // T5 Известно, для кого
  { id: "info-S02", kind: "infographic", node: "T5", rank: 1, live: true, route: BOOK,
    title: { ru: "Твой гений указывает на миссию", en: "Your genius points toward a mission", es: "Tu genio apunta hacia una misión" } },
  { id: "info-ideal-client-01", kind: "infographic", node: "T5", rank: 2, live: true, route: BOOK,
    title: { ru: "Твой идеальный клиент — это ты", en: "Your Ideal Client Is You", es: "Tu cliente ideal eres tú" } },

  // T6 Свой ритм
  { id: "practice-today", kind: "practice", node: "T6", rank: 1, live: true, route: "/game/learn/today",
    title: { ru: "Практика на сегодня", en: "Today's practice", es: "La práctica de hoy" } },
  { id: "course-activate-dormant-potential", kind: "course", node: "T6", rank: 2, live: true,
    route: "/grow/activate-your-dormant-potential",
    title: { ru: "Пробуди дремлющий потенциал", en: "Activate Your Dormant Potential", es: "Activa tu potencial dormido" } },

  // T7 Дар дошёл до человека
  { id: "info-clients-friends", kind: "infographic", node: "T7", rank: 1, live: true, route: BOOK,
    title: { ru: "Самые близкие тебе клиенты могут быть друзьями, с которых ты ничего не брал", en: "Your most aligned clients may be friends you never charged", es: "Tus clientes más afines pueden ser amigos a los que nunca cobraste" } },

  // T8 Нашёл своих
  { id: "button-matches", kind: "button", node: "T8", rank: 1, live: true, route: "/game/collaborate/matches",
    title: { ru: "Найти человека по пути", en: "Find someone on your way", es: "Encuentra a alguien en tu camino" } },
  { id: "info-primitives-10", kind: "infographic", node: "T8", rank: 2, live: true, route: BOOK,
    title: { ru: "Сооснователи — два сигнала, которые усиливают или сталкиваются", en: "Co-founders are two signals that amplify or collide", es: "Los cofundadores son dos señales que se amplifican o chocan" } },

  // T9 Мастерство упаковано
  { id: "info-ideal-client-07", kind: "infographic", node: "T9", rank: 1, live: true, route: BOOK,
    title: { ru: "Твой метод уже существует", en: "Your Method Already Exists", es: "Tu método ya existe" } },

  // Branch ②.1 Одна практика
  { id: "practice-library", kind: "practice", node: "B2.1", rank: 1, live: true, route: "/game/learn/library",
    title: { ru: "Библиотека практик", en: "The practice library", es: "La biblioteca de prácticas" } },
  // Branch ②.2 Тренинг до результата
  { id: "course-consciousness-meets-science", kind: "course", node: "B2.2", rank: 1, live: true,
    route: "/grow/consciousness-meets-science",
    title: { ru: "Сознание встречает науку", en: "Consciousness Meets Science", es: "La consciencia se encuentra con la ciencia" } },
];
