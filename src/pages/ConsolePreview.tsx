/**
 * /console/preview: the real instrument (the My AI crystal, the rite, the Console tab) with a sample chain,
 * for a tester or a first-time visitor. No sign-in, no model call: a guest cannot call the model, and the
 * two cards are a labelled sample (src/lib/console/previewSeed.ts). Row 9, judge 2026-12-21, fix 1.
 */
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import YourAiInstrument from "@/components/game/YourAiInstrument";
import { seedPreviewChain } from "@/lib/console/previewSeed";

const LIT = { earth: true, water: true, fire: true, air: true, ether: true };

const ConsolePreview = () => {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage;
  const [seededFor, setSeededFor] = useState<string | undefined | null>(null);
  useEffect(() => {
    seedPreviewChain(language);
    setSeededFor(language);
  }, [language]);
  return (
    <main className="min-h-screen px-5 py-8" style={{ background: "#0b0e13", color: "#e8eef2" }}>
      <h1 className="text-[22px]" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>
        {t("consolePreview.title")}
      </h1>
      <p className="mt-2 max-w-prose text-[14px]" style={{ color: "#9fb2bd" }}>{t("consolePreview.body")}</p>
      {seededFor === language && <YourAiInstrument key={language} preview enabled ownerId={null} lit={LIT} />}
    </main>
  );
};

export default ConsolePreview;
