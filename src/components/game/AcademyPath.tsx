import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Lock } from "lucide-react";
import { ACADEMY_COURSES } from "@/lib/placeColor";
import { courseSalesPath, getCourseSales } from "@/data/courseSales";
import CardLines from "@/components/CardLines";
import { cardLines } from "@/lib/cardLines";
import { tr } from "@/lib/villageCopy";
import { GOLD_TEXT_STYLE, Ornament } from "@/lib/landingDesign";
import { BOOK_CARDS, BOOK_TITLE } from "@/data/infographicBook";
import type { TFunction } from "i18next";
import { BODY_STYLE, EYEBROW_STYLE, TITLE_STYLE } from "@/pages/Library";
import { PLACE_BACK_LINK_CLASS } from "@/components/game/VillagePlaceHeader";
import AppIcon from "@/components/AppIcon";
import { appIconForCourse } from "@/lib/appIcons";
import { getJourneyModule, moduleText } from "@/data/journeyModules";
import { questRoute } from "@/lib/questBoard";

/**
 * AcademyPath — the Academy (/game/learn): the two courses we have, shown as one path
 * (Sasha, 2026-10-30). A player may start with either; each card opens the course's own
 * sales page (/academy/<slug>). Below them, the courses that open after these two, quiet:
 * each line opens its sales page; no checkout (Stripe is not touched here).
 *
 * Every course card, the two big ones and the five quiet rows, carries the three lines of row 22
 * (For whom · How it works · The shift, docs/templates/course-as-app.md step 2a); the words come
 * from the course's own `card` (src/data/courseSales.ts) and `courseCard.<slug>.*` in the catalogs.
 * The page's own words are translated (EN / RU / ES): `academyPath.*`.
 *
 * The Library rooms and their routes (/library, /game/learn/library/*) stay as they were;
 * they are only no longer listed here.
 */

/** Courses after these two, opened one after another as paid upgrades (Sasha 2026-10-30 21:49).
 *  Copy is Sasha's (2026-10-30 21:01; $27 and the live group added 22:3x); the English lives here as the source,
 *  ru / es under `academyPath.next.<slug>.{title,note}`.
 *  Each line opens its sales page (/academy/<slug>, src/data/courseSales.ts). No checkout here. */
const NEXT_COURSES: { slug: string; title: string; note: string }[] = [
  { slug: "founder-academy", title: "Founder Academy", note: "$111 · recorded" },
  { slug: "integral-mystery-school", title: "Integral Mystery School", note: "$111 · recorded · after Founder Academy" },
  // Mini-training from Integral Mystery School Level 2, Training 2 (2026-12-11).
  { slug: "inspirited-leadership", title: "Inspirited Leadership", note: "Mini-training · Integral Mystery School, Level 2" },
  // Mini-training from Founder Academy Level 1, Training 3 (row 36a, 2026-12-28).
  { slug: "uniqueness", title: "Uniqueness", note: "Mini-training · Founder Academy, Level 1" },
  // The course made from the /27 article (working title "Activation of Inner Vision").
  { slug: "activation-of-inner-vision", title: "Advanced micro-course", note: "$27 · unlocks after Integral Mystery School" },
  {
    slug: "live-group",
    title: "Live group",
    note: "1 month · $333 · live version of Founder Academy + Integral Mystery School · Join the waitlist",
  },
];

const cardStyle = {
  boxShadow: "0 8px 24px -12px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(212, 175, 55, 0.22)",
};

const numberStyle = {
  background: "linear-gradient(135deg, rgba(244, 212, 114, 0.95) 0%, rgba(212, 175, 55, 0.85) 100%)",
  color: "#0a1628",
  fontFamily: "'DM Sans', system-ui, sans-serif",
  fontVariantNumeric: "tabular-nums lining-nums",
  border: "0.5px solid rgba(122, 81, 8, 0.45)",
} as const;

/** The three lines of one course, in the reader's language. Same markup for the big cards and the quiet rows. */
const CourseLines = ({ slug, t, compact }: { slug: string; t: TFunction; compact?: boolean }) => {
  const sales = getCourseSales(slug);
  if (!sales) return null;
  return (
    <CardLines
      lines={cardLines(sales.card, `courseCard.${slug}`, t)}
      testId="academy-lines"
      className={`m-0 grid gap-1.5 ${compact ? "mt-1.5" : "mt-3"}`}
      rowClassName="grid gap-0.5"
      labelClassName="m-0 text-[10.5px]"
      labelStyle={EYEBROW_STYLE}
      textClassName="m-0 text-[15px] leading-snug"
      textStyle={BODY_STYLE}
    />
  );
};

const J8 = getJourneyModule("webinar");

const AcademyPath = () => {
  const { t } = useTranslation();
  return (
    <div className="p-6 pb-24 lg:p-10 lg:pb-12 max-w-3xl mx-auto">
      {/* Issue #443 (A10): the same «← Village» every place carries (WP-15). */}
      <Link to="/village" className={`${PLACE_BACK_LINK_CLASS} mb-2`}>{t("village.backVillage")}</Link>
      <div className="text-center mb-10">
        <h1 className="text-5xl sm:text-6xl font-semibold mb-4 tracking-tight leading-[1.05]" style={TITLE_STYLE}>
          <span className="bg-clip-text text-transparent" style={GOLD_TEXT_STYLE}>
            {tr(t, "academyPath.title", "Learning")}
          </span>
        </h1>
        <Ornament className="my-5" />
        <p className="text-base sm:text-lg italic max-w-xl mx-auto leading-relaxed" style={BODY_STYLE}>
          {tr(t, "academyPath.sub", "Two courses, one path. Start with either.")}
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 list-none p-0 m-0">
        {ACADEMY_COURSES.map((course, i) => (
          <li key={course.slug}>
            <Link
              to={courseSalesPath(course.slug)}
              className="block h-full rounded-2xl p-5 text-left transition-all duration-300 liquid-glass-strong hover:scale-[1.012] hover:shadow-[0_12px_36px_-14px_rgba(10,22,40,0.25)] motion-reduce:transition-none motion-reduce:hover:scale-100"
              style={cardStyle}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex-shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full text-sm font-semibold"
                    style={numberStyle}
                  >
                    {i + 1}
                  </span>
                  {/* App icon v6 (#559): Potential, Crossing; the icon follows the active skin. */}
                  {appIconForCourse(course.slug) && <AppIcon app={appIconForCourse(course.slug)!} size={56} />}
                </div>
                <div className="min-w-0">
                  <div className="text-lg font-semibold mb-1 leading-snug" style={{ ...TITLE_STYLE, fontWeight: 600 }}>
                    {tr(t, `courseCard.${course.slug}.name`, course.title)}
                  </div>
                  <div className="text-sm italic" style={BODY_STYLE}>
                    {t(course.taglineKey)}
                  </div>
                </div>
                {/* Row 22: three short lines under the name. */}
                <CourseLines slug={course.slug} t={t} />
              </div>
            </Link>
          </li>
        ))}
      </ol>

      {/* C1: the five elements as a playable 3D model. */}
      <Link
        to="/game/learn/elements"
        className="mt-3.5 block rounded-2xl p-5 text-left transition-all duration-300 liquid-glass-strong hover:scale-[1.012] hover:shadow-[0_12px_36px_-14px_rgba(10,22,40,0.25)] motion-reduce:transition-none motion-reduce:hover:scale-100"
        style={cardStyle}
      >
        <div className="text-lg font-semibold mb-1 leading-snug" style={{ ...TITLE_STYLE, fontWeight: 600 }}>
          {tr(t, "academyPath.elements.title", "The five elements")}
        </div>
        <div className="text-sm italic" style={BODY_STYLE}>
          {tr(t, "academyPath.elements.sub", "Four orbit, one sits in the center. Turn the model and find the fifth.")}
        </div>
      </Link>

      {/* The Book of Infographics (C4): public, a guest can read it. */}
      <Link
        to="/game/learn/book"
        className="block mt-3.5 rounded-2xl p-5 text-left transition-all duration-300 liquid-glass-strong hover:scale-[1.012] hover:shadow-[0_12px_36px_-14px_rgba(10,22,40,0.25)] motion-reduce:transition-none motion-reduce:hover:scale-100"
        style={cardStyle}
      >
        <div className="text-lg font-semibold mb-1 leading-snug" style={{ ...TITLE_STYLE, fontWeight: 600 }}>
          {tr(t, "academyPath.book.title", BOOK_TITLE)}
        </div>
        <div className="text-sm italic" style={BODY_STYLE}>
          {String(t("academyPath.book.sub", { defaultValue: "The game journey in pictures · {{n}} cards", n: BOOK_CARDS.length }))}
        </div>
      </Link>

      {/* Step 8 of the path (row 27): the short talk, My AI, and «Am I ready to commit to FMF?». No booking with anyone. */}
      {J8 ? (
        <Link
          to={questRoute(J8.id)}
          data-testid="academy-j8"
          className="block mt-3.5 rounded-2xl p-5 text-left transition-all duration-300 liquid-glass-strong hover:scale-[1.012] hover:shadow-[0_12px_36px_-14px_rgba(10,22,40,0.25)] motion-reduce:transition-none motion-reduce:hover:scale-100"
          style={cardStyle}
        >
          <div className="text-[10.5px] mb-1" style={EYEBROW_STYLE}>
            {moduleText(J8, "eyebrow", t)}
          </div>
          <div className="text-lg font-semibold mb-1 leading-snug" style={{ ...TITLE_STYLE, fontWeight: 600 }}>
            {moduleText(J8, "headline", t)}
          </div>
          <div className="text-sm italic" style={BODY_STYLE}>
            {moduleText(J8, "silhouette", t)}
          </div>
        </Link>
      ) : null}

      <section className="mt-10" aria-label={tr(t, "academyPath.nextLabel", "Courses after these two")}>
        <p className="text-[10.5px] text-center mb-3" style={EYEBROW_STYLE}>
          {tr(t, "academyPath.unlocks", "Unlocks after these two · one by one")}
        </p>
        <ul className="list-none p-0 m-0 divide-y divide-[rgba(212,175,55,0.16)] opacity-80" data-testid="next-courses">
          {NEXT_COURSES.map((c, i) => (
            <li key={c.title} data-testid="next-course" data-slug={c.slug}>
              <Link
                to={courseSalesPath(c.slug)}
                className="block py-3 rounded-md transition-opacity hover:opacity-100 focus-visible:opacity-100"
              >
                {/* Head: lock, step, icon, name. The meta line stands under it, never to the right, so it cannot run past the card's edge. */}
                <div className="flex items-center gap-x-3 min-w-0">
                  <Lock className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" style={{ color: "var(--skin-text-muted, rgba(26,30,58,0.6))" }} />
                  <span className="text-xs tabular-nums flex-shrink-0" style={BODY_STYLE} aria-label={String(t("academyPath.step", { defaultValue: "Step {{n}}", n: i + 1 }))}>
                    {i + 1}
                  </span>
                  {/* App icon v6 (#559): Vision (Activation of Inner Vision). */}
                  {appIconForCourse(c.slug) && <AppIcon app={appIconForCourse(c.slug)!} size={28} className="flex-shrink-0" />}
                  <span className="min-w-0 break-words text-base font-semibold" style={{ ...TITLE_STYLE, fontWeight: 600 }}>
                    {tr(t, `academyPath.next.${c.slug}.title`, c.title)}
                  </span>
                </div>
                <div className="mt-0.5 min-w-0 break-words text-sm italic pl-[26px]" style={BODY_STYLE} data-testid="next-course-meta">
                  {tr(t, `academyPath.next.${c.slug}.note`, c.note)}
                </div>
                <div className="pl-[26px]">
                  <CourseLines slug={c.slug} t={t} compact />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AcademyPath;
