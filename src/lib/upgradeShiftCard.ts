/**
 * Roadmap row 6 (issue #759): the $37 upgrade-shift card (Book id `uniqueness-visibility`, section 2.1).
 * The card is a picture with its own words, so each page language gets its own picture: the Book's Russian and
 * Spanish variants (docs/assets/infographics/book/see-yourself/<id>.ru|es.png) are served from public/infographics/zone-of-genius/:
 * the Book build keeps public/infographics/book/ to the listed cards only, so variants live in their own folder (as the ADP course's do).
 * Any other language falls back to the English card.
 */
const EN = "/infographics/book/see-yourself/uniqueness-visibility.png";
const VARIANTS = new Set(["ru", "es"]);

export function upgradeShiftCardSrc(language?: string | null): string {
  const lang = (language ?? "").toLowerCase().split("-")[0];
  return VARIANTS.has(lang) ? `/infographics/zone-of-genius/uniqueness-visibility.${lang}.png` : EN;
}
