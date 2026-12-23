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
      (x) =>
        typeof x?.text !== "string" ||
        !x.text.trim() ||
        !Number.isFinite(x.score) ||
        x.score < 0 ||
        x.score > 10 ||
        !Array.isArray(x.sources) ||
        !x.sources.every((v: string) => ["page", "linkedin", "profile"].includes(v)) ||
        !x.sources.some((v: string) => v === "page" || v === "linkedin"),
    )
  )
    throw Error("Invalid DNA");
  return {
    sources: items.map((x) => x.sources),
    artifacts: items.map((x) => x.text),
    scores: items.map((x) => x.score),
  };
}

export function reservationAdjustment(hold: number, measuredCost?: number) {
  return measuredCost === undefined ? 0 : measuredCost - hold;
}

export function deliveryState(status: string, lease: string | null, now = Date.now()) {
  return status === "sending" && (!lease || Date.parse(lease) <= now) ? "ready" : status;
}

export type Inputs = { linkedin: string; page: string };
export function sourceUrl(value: string) {
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !url.port &&
      value.length <= 2048 &&
      /\.[a-z]{2,}$/i.test(url.hostname)
    )
      return url;
  } catch {
    /* incomplete form */
  }
}
export function validInputs({ linkedin, page }: Inputs) {
  const host = sourceUrl(linkedin)?.hostname;
  return !!sourceUrl(page) && (linkedin === "" || host === "linkedin.com" || !!host?.endsWith(".linkedin.com"));
}

export function validUpload(file: Pick<File, "name" | "size">) {
  return /\.(pdf|docx)$/i.test(file.name) && file.size > 0 && file.size <= 10 * 1024 * 1024;
}
