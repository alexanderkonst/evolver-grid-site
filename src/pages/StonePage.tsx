import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GameShellV2 from "@/components/game/GameShellV2";
import ExcaliburStoneSection from "@/components/excalibur/ExcaliburStoneSection";
import { RITES, ritePath, type RiteId } from "@/data/initiationRites";
import { useSessionUserId } from "@/hooks/useSessionUserId";
import { toLineLang, type LineLang } from "@/lib/uniquenessLine";

/**
 * R4g (judge FAIL of row 4, 2026-12-25): the one stone (row 28) and the two rites (4.2) reachable by a new
 * player, signed out, in one tap from a link. Public route `/game/stone` (also `/game/excalibur`, `/excalibur`).
 *
 * The stone and its four signals are the same section as on the Excalibur page (4.1); a guest sees the stone and
 * is told in one line that marking a signal needs an account. The two rites open at `/rite/myth` and
 * `/rite/mission`, which are already public (a guest sees the door and a sign-in link). No new state, no DB.
 */
const COPY: Record<LineLang, { title: string; ritesTitle: string; ritesLead: string; guest: string; signIn: string; back: string }> = {
  en: {
    title: "The stone",
    ritesTitle: "The two rites",
    ritesLead: "Say what you believe, then who you are for. Each rite is three short screens.",
    guest: "You can look at the stone now. To mark a signal, sign in.",
    signIn: "Sign in",
    back: "Back to the village",
  },
  ru: {
    title: "Камень",
    ritesTitle: "Два обряда",
    ritesLead: "Скажи, во что веришь, а потом для кого ты. В каждом обряде три коротких экрана.",
    guest: "Камень можно увидеть уже сейчас. Чтобы отметить знак, войди в аккаунт.",
    signIn: "Войти",
    back: "Назад в деревню",
  },
  es: {
    title: "La piedra",
    ritesTitle: "Los dos ritos",
    ritesLead: "Di en qué crees y luego para quién eres. Cada rito son tres pantallas cortas.",
    guest: "Ya puedes ver la piedra. Para marcar una señal, inicia sesión.",
    signIn: "Iniciar sesión",
    back: "Volver al pueblo",
  },
};

const RITE_ORDER: RiteId[] = ["myth", "mission"];

const StonePage = () => {
  const { i18n } = useTranslation();
  const lang = toLineLang(i18n.resolvedLanguage);
  const copy = COPY[lang];
  const userId = useSessionUserId();

  return (
    <GameShellV2>
      <div className="px-4 pt-6 max-w-xl mx-auto" data-testid="stone-page">
        <Link to="/village" className="text-sm text-[#2c3150] underline min-h-[44px] inline-flex items-center">
          {copy.back}
        </Link>
        <h1 className="sr-only">{copy.title}</h1>
      </div>
      <ExcaliburStoneSection />
      {userId === null ? (
        <p className="px-4 pt-2 max-w-xl mx-auto text-sm text-[rgba(44,49,80,0.75)]" data-testid="stone-guest-note">
          {copy.guest}{" "}
          <Link to={`/auth?redirect=${encodeURIComponent("/game/stone")}`} className="underline text-[#2c3150]">
            {copy.signIn}
          </Link>
        </p>
      ) : null}
      <section aria-labelledby="stone-rites-title" className="px-4 pt-6 pb-10 max-w-xl mx-auto" data-testid="stone-rites">
        <h2 id="stone-rites-title" className="text-xl font-semibold text-[#2c3150]">
          {copy.ritesTitle}
        </h2>
        <p className="text-sm text-[rgba(44,49,80,0.75)] mt-1">{copy.ritesLead}</p>
        <ul className="mt-4 space-y-3">
          {RITE_ORDER.map((id) => (
            <li key={id}>
              <Link
                to={ritePath(id)}
                data-rite={id}
                className="block min-h-[44px] rounded-lg border border-[#2c3150]/30 bg-white/60 p-4 text-[#2c3150]"
              >
                <span className="block text-base font-semibold">{RITES[id].question[lang]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </GameShellV2>
  );
};

export default StonePage;
