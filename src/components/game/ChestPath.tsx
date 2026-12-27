import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { reopensOn } from "@/lib/chestKey";

const paths = {
  en: {
    enneagram: "Enneagram", design: "Human Design",
    title: "Preparation", course: "Start the basic course",
    read: "Read your profiles. Which strengths do you recognize in your everyday life?",
    test: "Take the Quality of Life test", moon: "Come back in one moon.", back: "Back to the chest",
    step1: "Step 1", step2: "Step 2", step3: "Step 3",
    testWhen: "After the base course, so you can see what changed.",
    moonOn: "The chest asks you again on {date}.",
    ai: "Help your AI get to know you",
    guided: "Sign in to an AI chat and tell it about your top talent.",
    faster: "Keep going in the same chat. Give your AI an example to remember.",
    prompt: "My top talent is {talent}. Ask me when I last used it and remember my example for our next conversation.",
    check: "In a new chat, ask what it remembers about you. Then update your answers at the chest.",
    update: "Update my answers",
    then: "Then your AI learns you too: after the test you get a line to tell it your top talent, so it starts to know you.",
    doorLine: "In the jungle behind the village there is a chest. It opens for those who know themselves.",
    doorGo: "Go to the chest",
  },
  ru: {
    enneagram: "Эннеаграмма", design: "Human Design",
    title: "Подготовка", course: "Начать базовый курс",
    read: "Прочитай свои профили. Какие сильные стороны ты замечаешь в повседневной жизни?",
    test: "Пройти тест на качество жизни", moon: "Вернись через одну луну.", back: "К сундуку",
    step1: "Шаг 1", step2: "Шаг 2", step3: "Шаг 3",
    testWhen: "После базового курса, чтобы увидеть, что изменилось.",
    moonOn: "Сундук спросит тебя снова {date}.",
    ai: "Помоги своему ИИ узнать тебя",
    guided: "Войди в свой аккаунт в чате с ИИ и расскажи ему о своём главном таланте.",
    faster: "Продолжи в том же чате. Поделись примером, который ИИ сможет запомнить.",
    prompt: "Мой главный талант — {talent}. Спроси меня, когда я в последний раз применял его, и запомни мой пример для следующего разговора.",
    check: "В новом чате спроси, что ИИ помнит о тебе. Затем обнови ответы у сундука.",
    update: "Обновить ответы",
    then: "Потом твой ИИ узнает тебя: после теста ты получишь фразу, чтобы рассказать ему о своём главном таланте.",
    doorLine: "В джунглях за деревней есть сундук. Он открывается тем, кто знает себя.",
    doorGo: "К сундуку",
  },
  es: {
    enneagram: "Eneagrama", design: "Diseño Humano",
    title: "Preparación", course: "Empezar el curso básico",
    read: "Lee tus perfiles. ¿Qué fortalezas reconoces en tu día a día?",
    test: "Hacer el test de calidad de vida", moon: "Vuelve dentro de una luna.", back: "Volver al cofre",
    step1: "Paso 1", step2: "Paso 2", step3: "Paso 3",
    testWhen: "Después del curso básico, para ver qué cambió.",
    moonOn: "El cofre te preguntará de nuevo el {date}.",
    ai: "Ayuda a tu IA a conocerte",
    guided: "Inicia sesión en un chat de IA y cuéntale cuál es tu mayor talento.",
    faster: "Sigue en el mismo chat. Dale a tu IA un ejemplo que pueda recordar.",
    prompt: "Mi mayor talento es {talent}. Pregúntame cuándo lo usé por última vez y recuerda mi ejemplo para nuestra próxima conversación.",
    check: "En un chat nuevo, pregunta qué recuerda de ti. Después actualiza tus respuestas en el cofre.",
    update: "Actualizar mis respuestas",
    then: "Después tu IA también te conocerá: tras el test recibes una frase para contarle tu mayor talento.",
    doorLine: "En la selva detrás de la aldea hay un cofre. Se abre para quienes se conocen a sí mismos.",
    doorGo: "Ir al cofre",
  },
};

function usePathCopy() {
  return paths[pathLang(useTranslation().i18n.language)];
}

function pathLang(language: string) {
  const lang = language.split("-")[0];
  return lang === "ru" || lang === "es" ? lang : "en";
}

/** «The chest asks you again on 26 January»: one moon after the saved answers, in the player's language. */
export function useMoonLine(answeredAt?: string) {
  const { i18n } = useTranslation();
  const copy = paths[pathLang(i18n.language)];
  if (!answeredAt) return copy.moon;
  const date = reopensOn(answeredAt).toLocaleDateString(pathLang(i18n.language), { day: "numeric", month: "long" });
  return copy.moonOn.replace("{date}", date);
}

const action = "inline-flex items-center justify-center min-h-[48px] rounded-full bg-amber-100 px-6 py-3 text-slate-950";

/** The way from the village to the chest: one line and one link (row 35). */
export function ChestDoorLink({ withLine = true }: { withLine?: boolean }) {
  const copy = usePathCopy();
  return <div className="mt-3 text-center">
    {withLine && <p className="mb-2">{copy.doorLine}</p>}
    <Link className="inline-flex min-h-[44px] items-center text-amber-200 underline underline-offset-4" to="/game/chest">{copy.doorGo}</Link>
  </div>;
}

/** The step after the Zone of Genius test, named on the chest itself so the AI path is visible before the test. */
export function ChestThen() {
  return <p className="text-sm text-white/80">{usePathCopy().then}</p>;
}

export function Preparation({ answeredAt }: { answeredAt?: string }) {
  const copy = usePathCopy();
  const moonLine = useMoonLine(answeredAt);
  const step = "text-xs uppercase tracking-[0.2em] text-amber-100/80";
  return <>
    <h1 tabIndex={-1} className="font-serif text-4xl text-amber-100">{copy.title}</h1>
    <ol className="m-0 flex list-none flex-col gap-3 p-0">
      <li className="flex flex-col gap-2">
        <span className={step}>{copy.step1}</span>
        <Link className={action} to="/grow/activate-your-dormant-potential">{copy.course}</Link>
      </li>
      <li className="rounded-2xl border border-white/20 bg-white/5 p-4">
        <span className={step}>{copy.step2}</span>
        <p>{copy.read}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-x-5 text-amber-100 underline underline-offset-4">
          <a className="py-3" href="https://www.myersbriggs.org/my-mbti-personality-type/">MBTI ↗</a>
          <a className="py-3" href="https://www.enneagraminstitute.com/type-descriptions/">{copy.enneagram} ↗</a>
          <a className="py-3" href="https://www.jovianarchive.com/get_your_chart">{copy.design} ↗</a>
        </div>
      </li>
      <li className="flex flex-col gap-2" data-testid="qol-step">
        <span className={step}>{copy.step3}</span>
        <Link className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-amber-100 px-6 py-3 text-amber-100" to="/quality-of-life-map/assessment">{copy.test}</Link>
        <span className="text-sm text-white/80">{copy.testWhen}</span>
      </li>
    </ol>
    <p className="mt-4 font-serif text-2xl">{moonLine}</p>
    <Link className="inline-flex min-h-[44px] items-center justify-center underline" to="/game/chest">{copy.back}</Link>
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
