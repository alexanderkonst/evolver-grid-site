import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { GraduationCap } from "lucide-react";
import AppIcon from "@/components/AppIcon";
import CardLines from "@/components/CardLines";
import { cardLines } from "@/lib/cardLines";
import { tr } from "@/lib/villageCopy";
import { GOLD_TEXT_STYLE } from "@/lib/landingDesign";
import { BODY_STYLE, EYEBROW_STYLE, TITLE_STYLE } from "@/pages/Library";
import { PLACE_BACK_LINK_CLASS } from "@/components/game/VillagePlaceHeader";
import {
  filterTiles,
  getCourseTiles,
  tileCategories,
  tileLevels,
  type CourseTile,
} from "@/data/courseStore";
import { telegramHref } from "@/data/courseSales";
import type { CourseCategory, CourseLevel } from "@/data/courses/types";

/**
 * CourseStore — panel 3 of the Learn space (/game/learn/courses): the educational app store.
 * Panel 2 (SectionsPanel, Learn) lists the courses; this panel shows them as tiles.
 *
 * One tile per course (docs/templates/course-as-app.md, step 2): icon, bold short name, result
 * tagline, level + category chips, version. Tapping the tile opens the course landing
 * (/academy/<slug>); "Start" opens the course page. Level and category filter client-side.
 * Data: src/data/courseStore.ts. The page's words, the chips, the names and taglines and the one action of
 * every tile are translated (EN / RU / ES): `courseStore.*` and `courseCard.<slug>.{title,name,tagline}`.
 * One column, so the three lines of a tile each stand on one line (the shift on two at most); every tile
 * ends in one action at the same depth: Start, Ask on Telegram or Join the waitlist (roadmap row 22).
 * No animation and no transform: the ornament of the other Academy pages (a looping spin) is left out on purpose, so reduced motion needs no case.
 */

const chipBase =
  "inline-flex items-center min-h-[32px] rounded-full px-3 text-xs border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(212,175,55,0.7)]";
const chipOff = "border-[rgba(212,175,55,0.35)] bg-transparent hover:bg-[rgba(212,175,55,0.12)]";
const chipOn = "border-[rgba(122,81,8,0.55)] bg-[rgba(212,175,55,0.3)] font-semibold";

/** The level / category values are the data's English; the chips show them in the reader's language. */
const LEVEL_KEY: Record<CourseLevel, string> = { Fundamental: "fundamental", Intermediate: "intermediate", Advanced: "advanced" };
const CATEGORY_KEY: Record<CourseCategory, string> = { General: "general", "Mind & Consciousness": "mindConsciousness" };

const cardStyle = {
  boxShadow: "0 8px 24px -12px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(212, 175, 55, 0.22)",
};

function FilterRow<T extends string>({
  id,
  label,
  allLabel,
  values,
  valueLabel,
  active,
  onChange,
}: {
  id: string;
  label: string;
  allLabel: string;
  values: T[];
  valueLabel: (value: T) => string;
  active: T | null;
  onChange: (value: T | null) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2" data-testid={`store-filter-${id}`}>
      <span className="text-[10.5px] mr-1" style={EYEBROW_STYLE}>{label}</span>
      <button type="button" aria-pressed={active === null} onClick={() => onChange(null)} className={`${chipBase} ${active === null ? chipOn : chipOff}`} style={BODY_STYLE}>
        {allLabel}
      </button>
      {values.map((v) => (
        <button key={v} type="button" aria-pressed={active === v} onClick={() => onChange(active === v ? null : v)} className={`${chipBase} ${active === v ? chipOn : chipOff}`} style={BODY_STYLE}>
          {valueLabel(v)}
        </button>
      ))}
    </div>
  );
}

const actionClass =
  "ml-auto inline-flex items-center min-h-[44px] px-3 text-sm underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(212,175,55,0.7)] rounded-md";

/** The one action of a tile: Start (the course has a page), Ask on Telegram, or Join the waitlist (the landing holds the form). */
function TileAction({ tile, name }: { tile: CourseTile; name: string }) {
  const { t } = useTranslation();
  if (tile.cta.kind === "start") {
    return (
      <Link
        to={tile.cta.to}
        data-testid="store-start"
        aria-label={tr(t, "courseStore.action.startAria", "Start {{name}}").replace("{{name}}", name)}
        className={actionClass}
        style={BODY_STYLE}
      >
        {tr(t, "courseStore.action.start", "Start")}
      </Link>
    );
  }
  if (tile.cta.kind === "telegram") {
    return (
      <a data-testid="store-action" href={telegramHref(tile.cta.message)} target="_blank" rel="noopener noreferrer" className={actionClass} style={BODY_STYLE}>
        {tr(t, "courseStore.action.telegram", "Ask on Telegram")}
      </a>
    );
  }
  return (
    <Link data-testid="store-action" to={tile.landingPath} className={actionClass} style={BODY_STYLE}>
      {tr(t, "courseStore.action.waitlist", "Join the waitlist")}
    </Link>
  );
}

function Tile({ tile }: { tile: CourseTile }) {
  const { t } = useTranslation();
  const name = tr(t, `courseCard.${tile.slug}.name`, tile.name);
  const chip = "rounded-full border border-[rgba(212,175,55,0.35)] px-2.5 py-0.5 text-xs";
  return (
    <li data-testid="store-tile" data-slug={tile.slug} className="rounded-2xl p-4 liquid-glass-strong flex flex-col gap-3" style={cardStyle}>
      <Link
        to={tile.landingPath}
        data-testid="store-tile-link"
        className="flex items-start gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(212,175,55,0.7)]"
      >
        {tile.app ? (
          <AppIcon app={tile.app} size={64} />
        ) : (
          <span aria-hidden="true" className="flex-shrink-0 w-16 h-16 rounded-xl inline-flex items-center justify-center border border-[rgba(212,175,55,0.35)] bg-[rgba(212,175,55,0.08)]" style={BODY_STYLE}>
            <GraduationCap className="w-7 h-7" />
          </span>
        )}
        <span className="flex-1 min-w-0">
          <span className="block text-lg font-semibold leading-snug" style={{ ...TITLE_STYLE, fontWeight: 600 }}>{name}</span>
          <span className="block text-base leading-snug" style={BODY_STYLE}>{tr(t, `courseCard.${tile.slug}.tagline`, tile.tagline)}</span>
        </span>
      </Link>
      {/* Row 22: three short lines, For whom · How it works · The shift (course-as-app.md step 2a). */}
      <CardLines
        lines={cardLines(tile.card, `courseCard.${tile.slug}`, t)}
        testId="tile-lines"
        className="m-0 grid gap-2"
        rowClassName="grid gap-0.5"
        labelClassName="m-0 text-[10.5px]"
        labelStyle={EYEBROW_STYLE}
        textClassName="m-0 text-[15px] leading-snug"
        textStyle={BODY_STYLE}
      />
      {/* The foot: chips on the left, the one action on the right; pinned to the bottom so every tile's action stands at the same depth. */}
      <div className="mt-auto flex flex-wrap items-center gap-2" data-testid="tile-foot">
        {tile.level && <span data-testid="chip-level" className={chip} style={BODY_STYLE}>{tr(t, `course.levels.${LEVEL_KEY[tile.level]}`, tile.level)}</span>}
        {tile.category && <span data-testid="chip-category" className={chip} style={BODY_STYLE}>{tr(t, `course.categories.${CATEGORY_KEY[tile.category]}`, tile.category)}</span>}
        {tile.version && <span data-testid="tile-version" className="text-xs tabular-nums" style={BODY_STYLE}>v{tile.version}</span>}
        <TileAction tile={tile} name={name} />
      </div>
    </li>
  );
}

const CourseStore = () => {
  const { t } = useTranslation();
  const tiles = useMemo(() => getCourseTiles(), []);
  const levels = useMemo(() => tileLevels(tiles), [tiles]);
  const categories = useMemo(() => tileCategories(tiles), [tiles]);
  const [level, setLevel] = useState<CourseLevel | null>(null);
  const [category, setCategory] = useState<CourseCategory | null>(null);
  const shown = filterTiles(tiles, level, category);

  return (
    <div className="p-6 pb-24 lg:p-10 lg:pb-12 max-w-3xl mx-auto">
      <Link to="/game/learn" className={`${PLACE_BACK_LINK_CLASS} mb-2`}>{tr(t, "courseStore.back", "← Learning")}</Link>
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-semibold mb-4 tracking-tight leading-[1.05]" style={TITLE_STYLE}>
          <span className="bg-clip-text text-transparent" style={GOLD_TEXT_STYLE}>{tr(t, "courseStore.title", "Courses")}</span>
        </h1>
        <div aria-hidden="true" className="h-px max-w-md mx-auto my-5" style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.5), transparent)" }} />
        <p className="text-base sm:text-lg italic max-w-xl mx-auto leading-relaxed" style={BODY_STYLE}>
          {tr(t, "courseStore.sub", "Each one is an app with one result. Pick the result you want.")}
        </p>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        <FilterRow<CourseLevel>
          id="level"
          label={tr(t, "courseStore.level", "Level")}
          allLabel={tr(t, "courseStore.all", "All")}
          values={levels}
          valueLabel={(v) => tr(t, `course.levels.${LEVEL_KEY[v]}`, v)}
          active={level}
          onChange={setLevel}
        />
        <FilterRow<CourseCategory>
          id="category"
          label={tr(t, "courseStore.category", "Category")}
          allLabel={tr(t, "courseStore.all", "All")}
          values={categories}
          valueLabel={(v) => tr(t, `course.categories.${CATEGORY_KEY[v]}`, v)}
          active={category}
          onChange={setCategory}
        />
      </div>

      {shown.length > 0 ? (
        <ul aria-label={tr(t, "courseStore.list", "Courses")} className="grid grid-cols-1 gap-3.5 list-none p-0 m-0">
          {shown.map((tile) => <Tile key={tile.slug} tile={tile} />)}
        </ul>
      ) : (
        <p role="status" className="text-center text-sm italic" style={BODY_STYLE}>{tr(t, "courseStore.empty", "No course matches these filters.")}</p>
      )}
    </div>
  );
};

export default CourseStore;
