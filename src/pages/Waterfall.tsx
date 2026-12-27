import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ChestDoorLink } from "@/components/game/ChestPath";
import { getVillagePlace } from "@/data/villagePlaces";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { placeSaveFromSheet, placeState } from "@/lib/placeState";

const waterfall = getVillagePlace("waterfall")!;

export default function Waterfall() {
  const { t } = useTranslation();
  const sheet = useCharacterSheet();
  const locked = placeState(waterfall, placeSaveFromSheet(sheet)) === "closed";
  const [opened, setOpened] = useState(false);
  const name = t("village.place.waterfall.name");

  useEffect(() => {
    const previous = document.title;
    document.title = name;
    return () => { document.title = previous; };
  }, [name]);

  return (
    <main className="min-h-dvh bg-[#080d19] text-amber-50 flex flex-col items-center justify-center gap-6 p-6 text-center">
      <Link className="text-amber-200 underline" to="/village">{t("village.backVillage")}</Link>
      <h1 className="text-3xl font-serif">{name}</h1>
      <img
        className="my-4 max-w-full max-h-[55dvh] rounded-xl shadow-[0_0_60px_6px_rgba(255,187,55,0.38)]"
        src={waterfall.image}
        alt={t("village.place.waterfall.alt")}
      />
      {!sheet.isLoading && (locked ? (
        <>
          <p>{t("village.closed.waterfall")}</p>
          <ChestDoorLink withLine={false} />
        </>
      ) : opened ? (
        <p role="status" className="max-w-lg text-xl text-amber-100">
          {sheet.uniquenessPhrase || t("village.place.waterfall.empty")}
        </p>
      ) : sheet.uniquenessPhrase ? (
        <button className="rounded-full bg-amber-200 text-slate-950 px-6 py-3" onClick={() => setOpened(true)}>
          {t("village.place.waterfall.open")}
        </button>
      ) : (
        // Row 35: no sentence yet, so the chest asks its two questions and routes the player.
        <Link className="inline-flex min-h-[48px] items-center rounded-full bg-amber-200 text-slate-950 px-6 py-3" to="/game/chest">
          {t("village.place.waterfall.open")}
        </Link>
      ))}
    </main>
  );
}
