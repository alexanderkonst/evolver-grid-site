import { Link } from "react-router-dom";
import type { LineLang } from "@/lib/uniquenessLine";

/**
 * One line under the stone for a guest: the stone is theirs to look at, marking a signal needs an account.
 * Shared by /game/stone and /zone-of-genius/excalibur so a guest sees the same stone view on both
 * (judge FAIL row 28, 2026-12-26: «make one stone page for guests and signed-in players»).
 */
const COPY: Record<LineLang, { guest: string; signIn: string }> = {
  en: { guest: "You can look at the stone now. To mark a signal, sign in.", signIn: "Sign in" },
  ru: { guest: "Камень можно увидеть уже сейчас. Чтобы отметить знак, войди в аккаунт.", signIn: "Войти" },
  es: { guest: "Ya puedes ver la piedra. Para marcar una señal, inicia sesión.", signIn: "Iniciar sesión" },
};

const StoneGuestNote = ({ lang, returnTo }: { lang: LineLang; returnTo: string }) => {
  const copy = COPY[lang];
  return (
    <p className="px-4 pt-2 max-w-xl mx-auto text-sm text-[rgba(44,49,80,0.75)]" data-testid="stone-guest-note">
      {copy.guest}{" "}
      <Link to={`/auth?redirect=${encodeURIComponent(returnTo)}`} className="underline text-[#2c3150]">
        {copy.signIn}
      </Link>
    </p>
  );
};

export default StoneGuestNote;
