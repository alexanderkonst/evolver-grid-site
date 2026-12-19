import { useTranslation } from "react-i18next";

// Issue #678: the tagline is ONE word per language: EN «I», ES «YO», RU «Я».
// The lockup images carry that word, so they are chosen by the active language.
// EN files keep their original names in src/assets; ES and RU live in src/assets/lockups/<lang>/.
// Built by scripts/tagline-lockups/build.py (--lang es / ru writes the second set).
import mainEn from "@/assets/you-be-original-main-lockup.webp";
import lockupEn from "@/assets/you-be-original-lockup.webp";
import holoEn from "@/assets/you-be-original-holo.webp";
import holoTransparentEn from "@/assets/you-be-original-holo-transparent.png";
import mainEs from "@/assets/lockups/es/you-be-original-main-lockup-es.webp";
import lockupEs from "@/assets/lockups/es/you-be-original-lockup-es.webp";
import holoEs from "@/assets/lockups/es/you-be-original-holo-es.webp";
import holoTransparentEs from "@/assets/lockups/es/you-be-original-holo-transparent-es.png";
import mainRu from "@/assets/lockups/ru/you-be-original-main-lockup-ru.webp";
import lockupRu from "@/assets/lockups/ru/you-be-original-lockup-ru.webp";
import holoRu from "@/assets/lockups/ru/you-be-original-holo-ru.webp";
import holoTransparentRu from "@/assets/lockups/ru/you-be-original-holo-transparent-ru.png";

export interface TaglineLockups {
  main: string;
  lockup: string;
  holo: string;
  holoTransparent: string;
}

export const TAGLINE_LOCKUPS: Record<"en" | "es" | "ru", TaglineLockups> = {
  en: { main: mainEn, lockup: lockupEn, holo: holoEn, holoTransparent: holoTransparentEn },
  es: { main: mainEs, lockup: lockupEs, holo: holoEs, holoTransparent: holoTransparentEs },
  ru: { main: mainRu, lockup: lockupRu, holo: holoRu, holoTransparent: holoTransparentRu },
};

/** The lockup set for a language code («es-MX» counts as «es»); anything unknown gets English. */
export const lockupsFor = (lng: string | undefined): TaglineLockups => {
  const base = (lng ?? "en").toLowerCase().split("-")[0] as keyof typeof TAGLINE_LOCKUPS;
  return TAGLINE_LOCKUPS[base] ?? TAGLINE_LOCKUPS.en;
};

/** Lockup images and their alt text («I» / «YO» / «Я») for the active language. */
export const useTaglineLockups = (): TaglineLockups & { alt: string } => {
  const { t, i18n } = useTranslation();
  return { ...lockupsFor(i18n.resolvedLanguage ?? i18n.language), alt: t("brandLockup.alt") };
};
