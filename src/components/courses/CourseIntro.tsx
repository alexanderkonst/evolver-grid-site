/**
 * CourseIntro: the block before episode 1 of a packaged course (docs/templates/course-packaging.md):
 * the goal, the shift in rule 11 form (Когда · Было · Стало), the named steps, and why they go in this order.
 * Text comes from `courseIntro.<slug>.*` in the catalogs and from `courseShifts` (the same shift line the skill tree shows).
 */
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { CourseConfig, CourseModule } from "@/data/courses/types";
import { courseLinePath, courseShiftOf } from "@/data/skillTrees";
import PackagingVideo from "@/components/courses/PackagingVideo";
import { courseName, moduleName } from "@/lib/courseText";
import { BODY_STYLE, EYEBROW_STYLE, TITLE_STYLE } from "@/pages/Library";

const CARD_STYLE: React.CSSProperties = {
    boxShadow: "0 8px 24px -12px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(212, 175, 55, 0.22)",
};

interface CourseIntroProps {
    slug: string;
    modules: CourseModule[];
    /** The course's English title, for the video's accessible name. */
    title?: string;
    packaging?: CourseConfig["packaging"];
}

const CourseIntro = ({ slug, modules, title, packaging }: CourseIntroProps) => {
    const { t, i18n } = useTranslation();
    const entry = courseShiftOf(slug);
    if (!entry) return null;
    const language = i18n.resolvedLanguage ?? i18n.language;
    const locale = language === "ru" || language === "es" ? language : "en";

    return (
        <section
            aria-labelledby="course-intro-title"
            data-testid="course-intro"
            className="space-y-4 rounded-2xl p-5 sm:p-6 liquid-glass-strong"
            style={CARD_STYLE}
        >
            <h2 id="course-intro-title" className="text-[10.5px]" style={EYEBROW_STYLE}>
                {t("courseIntro.heading")}
            </h2>
            <PackagingVideo
                youtubeId={packaging?.introYoutubeId}
                title={t("courseIntro.videoTitle", { course: courseName(t, slug, title ?? slug) })}
            />
            <div>
                <h3 className="text-base font-semibold" style={TITLE_STYLE}>{t("courseIntro.goal")}</h3>
                <p className="text-sm leading-relaxed" style={BODY_STYLE}>{t(`courseIntro.${slug}.goal`)}</p>
            </div>
            <div>
                <h3 className="text-base font-semibold" style={TITLE_STYLE}>{t("courseIntro.shift")}</h3>
                <p className="text-sm leading-relaxed" style={BODY_STYLE}>{entry.shift[locale]}</p>
            </div>
            <div>
                <h3 className="text-base font-semibold" style={TITLE_STYLE}>
                    {t("courseIntro.steps")}
                </h3>
                <ol className="list-decimal pl-5 text-sm leading-relaxed" style={BODY_STYLE}>
                    {modules.map(module => (
                        <li key={module.id}>{moduleName(t, module.id, module.title)}</li>
                    ))}
                </ol>
                <p className="mt-2 text-sm leading-relaxed" style={BODY_STYLE}>
                    {t(`courseIntro.${slug}.order`)}
                </p>
            </div>
            <p className="text-sm leading-relaxed" style={BODY_STYLE}>{t("courseIntro.outroNote")}</p>
            <p className="text-sm" style={BODY_STYLE}>
                <Link
                    to={`/game/learn/skill-trees?path=${courseLinePath(entry.lineId)}`}
                    className="underline underline-offset-4 hover:opacity-80"
                >
                    {t("courseIntro.seeOnTree")}
                </Link>
            </p>
        </section>
    );
};

export default CourseIntro;
