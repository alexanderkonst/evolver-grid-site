export { doors, doorNames, labels, type Door } from "../../supabase/functions/_shared/businessDna";
export type DnaResult = {
  status: string;
  linkedin?: string;
  page?: string;
  sources?: string[][];
  artifacts: string[];
  scores: number[];
};
export const dnaCopy = {
  ru: {
    page: "Ссылка на личную страницу",
    pasted: "Вставь заголовок и раздел About из LinkedIn (от 200 символов)",
    invalid: "Проверь обе ссылки HTTPS и доступность личной страницы.",
    profile: "Профиль",
    title: "ДНК бизнеса одной кнопкой",
    sub: "Шесть артефактов твоего бизнеса за пару минут. Потом Саша проверит и скажет, куда дальше.",
    build: "Собрать мою ДНК бизнеса · $13",
    send: "Отправить Саше на проверку",
    waiting: "На проверке у Саши",
    cap: "Скоро снова",
    soon: "Скоро",
    finish: "Проверяем точность…",
    answers: "Сначала отправь ответы о готовности выше.",
    error: "Не получилось. Попробуй ещё раз.",
    door: "Следующий шаг",
    compare: "Сравнить ДНК бизнеса",
    time: "2–4 минуты",
    retry: "Повторить",
  },
  en: {
    page: "Personal page URL",
    pasted: "Paste your LinkedIn headline and About (at least 200 characters)",
    invalid: "Check both HTTPS links and make sure your page is public.",
    profile: "Profile",
    title: "Business DNA in one click",
    sub: "Six artifacts of your business in a couple of minutes. Then Sasha checks them and tells you where to go next.",
    build: "Build my business DNA · $13",
    send: "Send to Sasha for review",
    waiting: "With Sasha for review",
    cap: "Back soon",
    soon: "Soon",
    finish: "Checking specificity…",
    answers: "Send your readiness answers above first.",
    error: "Something went wrong. Please try again.",
    door: "Next step",
    compare: "Compare business DNA",
    time: "2–4 minutes",
    retry: "Retry",
  },
  es: {
    page: "URL de tu página personal",
    pasted: "Pega tu titular y la sección Acerca de de LinkedIn (mínimo 200 caracteres)",
    invalid: "Comprueba ambos enlaces HTTPS y que tu página sea pública.",
    profile: "Perfil",
    title: "ADN de tu negocio en un clic",
    sub: "Seis artefactos de tu negocio en un par de minutos. Luego Sasha los revisa y te dice a dónde seguir.",
    build: "Crear mi ADN de negocio · $13",
    send: "Enviar a Sasha para revisión",
    waiting: "En revisión con Sasha",
    cap: "Pronto de nuevo",
    soon: "Pronto",
    finish: "Revisando la precisión…",
    answers: "Envía primero tus respuestas sobre preparación arriba.",
    error: "Algo salió mal. Inténtalo de nuevo.",
    door: "Siguiente paso",
    compare: "Comparar ADN de negocios",
    time: "2–4 minutos",
    retry: "Reintentar",
  },
};
