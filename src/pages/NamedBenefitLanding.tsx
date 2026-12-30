import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import "./CollectiveLanding.css";
import "./NamedBenefitLanding.css";

/**
 * NamedBenefitLanding: the one layout of the two «in one sentence» landings.
 *   /uniqueness       (A) the gift, named. Myth object: the Grail.  Next: /grow/uniqueness
 *   /unique-business  (B) the gift as a business. Myth object: Excalibur. Next: /game/stone
 * A comes before B; both pages say so and link to each other.
 *
 * Copy source: docs/02-strategy/uniqueness-named-benefit-2026-12-30.md (v2, fixed by the v3 roast).
 * Every word lives in src/locales/{en,ru,es}/common.json under `<ns>.*` (ns = uniquenessLanding |
 * uniqueBusinessLanding). Do not type copy here.
 *
 * Templates: module-form.md §12.2 (result named, one button in the reader's voice, one small
 * alternative line, one image) + §12b (hero → heart/mind/belly → other relevant → two keys:
 * phenomenological and named benefit; stitched navigation); Technology 217 (benefit named near
 * the top and again at the button); course-landing.md voice (gift first, no urgency, no claim
 * the source does not hold). Visual register: CollectiveLanding.css (Lunar «Moonlight»), no game
 * shell (marketing route).
 */

type Key = { title: string; body: string };

interface Props {
  ns: "uniquenessLanding" | "uniqueBusinessLanding";
  path: string;
  /** The page's one next step (the main button, top and bottom). */
  ctaTo: string;
  /** The other landing of the pair. */
  pairTo: string;
  /** Hero image, an existing asset; never a constructed path. */
  hero: ReactNode;
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function NamedBenefitLanding({ ns, path, ctaTo, pairTo, hero }: Props) {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLElement>(null);
  const keys = t(`${ns}.keys.items`, { returnObjects: true }) as Key[];
  const benefits = t(`${ns}.benefits.items`, { returnObjects: true }) as string[];

  // Same scroll reveal as /collective: content visible without JS, never under reduced motion.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("cl-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    root.classList.add("cl-anim");
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      root.classList.remove("cl-anim");
    };
  }, []);

  return (
    <main ref={rootRef} className="cl nb" data-landing={ns}>
      <SEO title={t(`${ns}.hero.title`)} description={t(`${ns}.seoDescription`)} path={path} />

      {/* 1. Hero: the result named, the benefit, the reader, one button, one small line */}
      <section className="cl-sec cl-hero" data-landing-section="hero">
        <div className="cl-wrap">
          <p className="cl-eyebrow" data-reveal>{t(`${ns}.hero.eyebrow`)}</p>
          <div className="nb-hero-img" data-reveal style={delay(40)}>{hero}</div>
          <h1 data-reveal style={delay(60)}>{t(`${ns}.hero.title`)}</h1>
          <p className="cl-lede" data-reveal style={delay(120)}>{t(`${ns}.hero.benefit`)}</p>
          <p className="cl-line nb-reader" data-reveal style={delay(160)}>{t(`${ns}.hero.reader`)}</p>
          <div className="cl-cta" data-reveal style={delay(200)}>
            <Link className="cl-btn" to={ctaTo}>{t(`${ns}.hero.cta`)}</Link>
            <span className="cl-note">{t(`${ns}.hero.note`)}</span>
            <Link className="cl-step-link nb-alt" to={pairTo}>{t(`${ns}.hero.alt`)}</Link>
          </div>
        </div>
      </section>

      {/* 2. The shift: from → to */}
      <section className="cl-sec" aria-labelledby={`${ns}-shift`} data-landing-section="shift">
        <div className="cl-wrap cl-narrow">
          <h2 id={`${ns}-shift`} data-reveal>{t(`${ns}.shift.title`)}</h2>
          <div className="nb-shift" data-reveal>
            <p className="nb-from"><b>{t(`${ns}.shift.fromLabel`)}</b> {t(`${ns}.shift.from`)}</p>
            <p className="nb-to"><b>{t(`${ns}.shift.toLabel`)}</b> {t(`${ns}.shift.to`)}</p>
          </div>
        </div>
      </section>

      {/* 3. Heart (essence) → mind (meaning) → belly (consequence) */}
      <section className="cl-sec" aria-labelledby={`${ns}-keys`} data-landing-section="keys">
        <div className="cl-wrap">
          <h2 id={`${ns}-keys`} data-reveal>{t(`${ns}.keys.title`)}</h2>
          <ol className="cl-cards nb-keys">
            {keys.map((k, i) => (
              <li key={k.title} className={`cl-card${i === 0 ? " cl-card-heart" : ""}`} data-reveal style={delay(i * 80)}>
                <h3>{k.title}</h3>
                <p className="cl-gives">{k.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. One Monday (phenomenological key: what the reader lives through) */}
      <section className="cl-sec" aria-labelledby={`${ns}-monday`} data-landing-section="monday">
        <div className="cl-wrap cl-narrow">
          <h2 id={`${ns}-monday`} data-reveal>{t(`${ns}.monday.title`)}</h2>
          <p className="cl-lede cl-sub nb-scene" data-reveal>{t(`${ns}.monday.scene`)}</p>
        </div>
      </section>

      {/* 5. What you get (named benefits, this page's own; no overlap with the pair) */}
      <section className="cl-sec" aria-labelledby={`${ns}-benefits`} data-landing-section="benefits">
        <div className="cl-wrap cl-narrow">
          <h2 id={`${ns}-benefits`} data-reveal>{t(`${ns}.benefits.title`)}</h2>
          <ul className="cl-terms">
            {benefits.map((b, i) => (
              <li key={b} data-reveal style={delay(i * 60)}>{b}</li>
            ))}
          </ul>
          {t(`${ns}.benefits.honest`, { defaultValue: "" }) && (
            <p className="cl-foot nb-honest" data-reveal>{t(`${ns}.benefits.honest`)}</p>
          )}
        </div>
      </section>

      {/* 6. The myth */}
      <section className="cl-sec" aria-labelledby={`${ns}-myth`} data-landing-section="myth">
        <div className="cl-wrap cl-narrow">
          <h2 id={`${ns}-myth`} data-reveal>{t(`${ns}.myth.title`)}</h2>
          <p className="cl-lede cl-sub" data-reveal>{t(`${ns}.myth.body`)}</p>
        </div>
      </section>

      {/* 7. The order: A before B, stitched both ways */}
      <section className="cl-sec" aria-labelledby={`${ns}-order`} data-landing-section="order">
        <div className="cl-wrap cl-narrow">
          <h2 id={`${ns}-order`} data-reveal>{t(`${ns}.order.title`)}</h2>
          <p className="cl-lede cl-sub" data-reveal>{t(`${ns}.order.body`)}</p>
          <p className="cl-pub-link" data-reveal>
            <Link className="cl-step-link" to={pairTo}>{t(`${ns}.order.link`)}</Link>
          </p>
        </div>
      </section>

      {/* 8. Closing: the benefit again, at the button (Technology 217) */}
      <section className="cl-sec cl-close" data-landing-section="close">
        <div className="cl-wrap">
          <p className="cl-lede cl-close-lede" data-reveal>{t(`${ns}.closing.lede`)}</p>
          <div className="cl-cta" data-reveal style={delay(80)}>
            <Link className="cl-btn" to={ctaTo}>{t(`${ns}.hero.cta`)}</Link>
            <span className="cl-note">{t(`${ns}.hero.note`)}</span>
          </div>
        </div>
      </section>
    </main>
  );
}
