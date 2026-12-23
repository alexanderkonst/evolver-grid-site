export const doors = ["fmf", "quiz", "uniqueness", "ai", "build", "modules"] as const;
export type Door = (typeof doors)[number];
export const doorNames = {
  ru: [
    "Групповая онлайн-сессия FMF / Экскалибур",
    "Квиз",
    "Сессия по уникальности",
    "Обучение ИИ",
    "Билд",
    "Подключение твоих модулей",
  ],
  en: [
    "Group online FMF / Excalibur session",
    "Quiz",
    "Uniqueness session",
    "AI training",
    "Build",
    "Join with your modules",
  ],
  es: [
    "Sesión grupal en línea de FMF / Excalibur",
    "Cuestionario",
    "Sesión de singularidad",
    "Formación en IA",
    "Construcción",
    "Incorporar tus módulos",
  ],
};
export const labels = {
  ru: ["Уникальность и тень", "Миф", "Племя (уникальный клиент)", "Переход", "Сдвиг", "Слоган (УТП)"],
  en: ["Uniqueness and shadow", "Myth", "Tribe (unique client)", "Transition", "Shift", "Tagline (USP)"],
  es: ["Singularidad y sombra", "Mito", "Tribu (cliente único)", "Transición", "Cambio", "Eslogan (propuesta única)"],
};
export function gate(complete: boolean, email: string, tests: string, link: string) {
  if (!complete) return "hidden";
  if (
    email &&
    tests
      .toLowerCase()
      .split(/[,;\s]+/)
      .includes(email.toLowerCase())
  )
    return "allowed";
  return /^https:\/\/buy\.stripe\.com\//.test(link) ? "payment" : "soon";
}
export function monthlyCap(setting?: string) {
  const cap = Number(setting ?? 50);
  return Number.isFinite(cap) && cap >= 0 ? cap : 0;
}
// Estimated USD per million tokens. Gateway responses may supply actual cost.
export function estimate(input: number, output: number, step: number, opus: boolean) {
  const [i, o] = step < 6 ? [1.5, 7.5] : opus ? [4, 20] : [15, 75];
  return (input * i + output * o) / 1e6;
}
export function result(text: string) {
  const items = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ""));
  if (
    !Array.isArray(items) ||
    items.length !== 6 ||
    items.some(
      (x) => typeof x?.text !== "string" || !x.text.trim() || !Number.isFinite(x.score) || x.score < 0 || x.score > 10,
    )
  )
    throw Error("Invalid DNA");
  return { artifacts: items.map((x) => x.text), scores: items.map((x) => x.score) };
}

export function reservationAdjustment(hold: number, measuredCost?: number) {
  return measuredCost === undefined ? 0 : measuredCost - hold;
}

export function deliveryState(status: string, lease: string | null, now = Date.now()) {
  return status === "sending" && (!lease || Date.parse(lease) <= now) ? "ready" : status;
}
