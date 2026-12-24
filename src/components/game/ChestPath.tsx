import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const paths = {
  en: {
    enneagram: "Enneagram", design: "Human Design",
    title: "Preparation", course: "Start the basic course",
    read: "Read your profiles. Which strengths do you recognize in your everyday life?",
    test: "Take the Quality of Life test", moon: "Come back in one moon.", back: "Back to the chest",
    ai: "Help your AI get to know you",
    guided: "Sign in to an AI chat and tell it about your top talent.",
    faster: "Keep going in the same chat. Give your AI an example to remember.",
    prompt: "My top talent is {talent}. Ask me when I last used it and remember my example for our next conversation.",
    check: "In a new chat, ask what it remembers about you. Then update your answers at the chest.",
    update: "Update my answers",
  },
  ru: {
    enneagram: "Эннеаграмма", design: "Human Design",
    title: "Подготовка", course: "Начать базовый курс",
    read: "Прочитай свои профили. Какие сильные стороны ты замечаешь в повседневной жизни?",
    test: "Пройти тест на качество жизни", moon: "Вернись через одну луну.", back: "К сундуку",
    ai: "Помоги своему ИИ узнать тебя",
    guided: "Войди в свой аккаунт в чате с ИИ и расскажи ему о своём главном таланте.",
    faster: "Продолжи в том же чате. Поделись примером, который ИИ сможет запомнить.",
    prompt: "Мой главный талант — {talent}. Спроси меня, когда я в последний раз применял его, и запомни мой пример для следующего разговора.",
    check: "В новом чате спроси, что ИИ помнит о тебе. Затем обнови ответы у сундука.",
    update: "Обновить ответы",
  },
  es: {
    enneagram: "Eneagrama", design: "Diseño Humano",
    title: "Preparación", course: "Empezar el curso básico",
    read: "Lee tus perfiles. ¿Qué fortalezas reconoces en tu día a día?",
    test: "Hacer el test de calidad de vida", moon: "Vuelve dentro de una luna.", back: "Volver al cofre",
    ai: "Ayuda a tu IA a conocerte",
    guided: "Inicia sesión en un chat de IA y cuéntale cuál es tu mayor talento.",
    faster: "Sigue en el mismo chat. Dale a tu IA un ejemplo que pueda recordar.",
    prompt: "Mi mayor talento es {talent}. Pregúntame cuándo lo usé por última vez y recuerda mi ejemplo para nuestra próxima conversación.",
    check: "En un chat nuevo, pregunta qué recuerda de ti. Después actualiza tus respuestas en el cofre.",
    update: "Actualizar mis respuestas",
  },
};

function usePathCopy() {
  const lang = useTranslation().i18n.language.split("-")[0];
  return paths[lang === "ru" || lang === "es" ? lang : "en"];
}

const action = "inline-flex items-center justify-center min-h-[48px] rounded-full bg-amber-100 px-6 py-3 text-slate-950";

export function Preparation() {
  const copy = usePathCopy();
  return <>
    <h1 tabIndex={-1} className="font-serif text-4xl text-amber-100">{copy.title}</h1>
    <Link className={action} to="/grow/activate-your-dormant-potential">{copy.course}</Link>
    <div className="rounded-2xl border border-white/20 bg-white/5 p-4">
      <p>{copy.read}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-x-5 text-amber-100 underline underline-offset-4">
        <a className="py-3" href="https://www.myersbriggs.org/my-mbti-personality-type/">MBTI ↗</a>
        <a className="py-3" href="https://www.enneagraminstitute.com/type-descriptions/">{copy.enneagram} ↗</a>
        <a className="py-3" href="https://www.jovianarchive.com/get_your_chart">{copy.design} ↗</a>
      </div>
    </div>
    <Link className="rounded-full border border-amber-100 py-3 text-amber-100" to="/quality-of-life-map/assessment">{copy.test}</Link>
    <p className="mt-4 font-serif text-2xl">{copy.moon}</p>
    <Link className="py-3 underline" to="/game/chest">{copy.back}</Link>
  </>;
}

export function ChestAIPath({ talent, mode }: { talent?: string; mode: "guided" | "faster" }) {
  const copy = usePathCopy();
  return <section className="mx-auto my-6 max-w-lg space-y-4 rounded-3xl bg-slate-900 p-6 text-center text-white">
    <h2 className="font-serif text-3xl text-amber-100">{copy.ai}</h2>
    <p>{copy[mode]}</p>
    <blockquote className="select-all rounded-xl bg-white/10 p-4 text-left">{copy.prompt.replace("{talent}", talent?.trim() || "…")}</blockquote>
    <p>{copy.check}</p>
    <Link className={action} to="/game/chest?edit=1">{copy.update}</Link>
  </section>;
}
