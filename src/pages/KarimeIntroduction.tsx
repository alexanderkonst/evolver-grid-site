// v1.6 (2026-12-23): Christmas polish: mightier phoenix rising from the fire, real neon, heart-chakra palette, manifesto, thread lit by scroll, fire answers the CTA.
// v1.0 (2026-12-18): upgraded from the Unique Business sessions of 2026-12-12 and 2026-12-17
// (myth v3.0, ideal client v3.0, the threshold). Previous version frozen at /karima/v0.9.
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SEO from "@/components/SEO";
import GameShellV2 from "@/components/game/GameShellV2";
import KarimeIntroductionBackground from "@/components/landing/KarimeIntroductionBackground";
import { useSkin } from "@/contexts/SkinContext";
import "./KarimeIntroduction.css";

// Direct contact with Karima.
const WHATSAPP_URL =
  "https://wa.me/14157070563?text=Hi%20Karima%2C%20I%27d%20love%20to%20arrange%20a%20free%20chemistry%20call%20with%20you%2C%20can%20you%20send%20me%20the%20calendar%20link%20please%3F";
const TELEGRAM_HANDLE_URL = "https://t.me/doctoraquantum";
const PORTRAIT = "/karime/introduction/karima-soft-portrait.png";
// v1.1 hero (2026-12-18): golden-ratio phoenix scene at twilight; the neon ring's thread runs into the moss.
const HERO_IMAGE = "/karime/introduction/phoenix-hero.jpg";

const BIOGRAPHY = [
  "I was born in Mexico. For over a decade, I worked in international policy: shaping national policies for digital development and technological inclusion within the Mexican government, and leading global technology governance projects at the World Economic Forum. I was selected as a Global Leadership Fellow and hold a master’s in public policy from Oxford.",
  "Alongside my leadership in policy, I have spent twenty-two years in the healing arts, leading hundreds of sacred plant ceremonies across three continents and seven countries. I have been instructed and initiated in the traditions of Mexico and other Indigenous peoples of Latin America.",
  "Today, my focus is conscious, heart-centered leadership. I see life’s ruptures as openings for initiation. In helping people turn difficulty into purpose, I hold a larger picture: leaders with the courage and wisdom to guide themselves and their communities through inevitable and difficult change.",
];

const AUDIENCE = [
  "I work with highly educated, international, spiritually oriented people who carry significant responsibility and have already done inner work. They suspect there is something big to heal or discover in what they are going through, but don’t know how to find it on their own.",
  "Individuals who recognize that vulnerable experiences can become rites of passage, and seek to turn difficulty into a fuller expression of who they are. As leaders, they see the same possibility in the collective: rupture can open a path to evolution.",
  "A heartbreak is not only a breakup. Some of the deepest ones happen inside a relationship that is still standing, through a project ending, a life chapter closing, or a cherished dream falling away.",
  "I am also available to serve individuals navigating other life circumstances, as well as couples and groups.",
];

// The threshold, in the words of the people who arrive at it (sessions 2026-12-12, 2026-12-17).
const THRESHOLD = [
  "It feels like a birth canal: tight, dark, narrow. You can’t go back to how you used to feel, and you don’t yet know how to birth yourself.",
  "You’ve seen this pattern before. The same story returns in another shape: the same kind of partner, the same illness, the next blow.",
  "You don’t want someone to put out this fire. You want someone to cross it with you, so it can change you.",
];

// Light layers cut from the hero image: each breathes on its own rhythm (fire flickers, the neon on the ground and the lotus glow, moon shimmers).
const HERO_LAYERS = ["moon", "lotus", "ring", "cannabis", "fire"];

// Slow embers rising from the fire (decorative).
const EMBERS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  animationDelay: `${(i * 1.7) % 9}s`,
  animationDuration: `${7 + ((i * 3) % 6)}s`,
  "--ki-drift": `${((i * 29) % 60) - 30}px`,
}) as React.CSSProperties);

// A handful of sparks that fly up when the reader reaches for "Cross the fire with me" (v1.6).
const BURST = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 41) % 100}%`,
  animationDelay: `${(i % 7) * 0.09}s`,
  "--ki-drift": `${((i * 29) % 120) - 60}px`,
  "--ki-rise": `${220 + ((i * 53) % 220)}px`,
}) as React.CSSProperties);

// The neon thread: it leaves the phoenix's ring (8 o'clock), slips behind the cannabis, sinks into the moss,
// and re-emerges here, running down the left side of the whole page as a long, quiet sinusoid to the very end.
const NeonThread = () => {
  const ref = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.scrollHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { w, h } = box;
  let d = "";
  if (w && h) {
    const phone = w < 761;
    const x0 = phone ? 0.36 * w : 0.42 * w; // where the thread leaves the hero image
    const xc = phone ? 12 : Math.max(26, (w - 1200) / 2 - 56); // its lane on the left
    const amp = phone ? 7 : 20;
    const period = phone ? 900 : 1500; // a long, stretched sine
    const entry = phone ? 260 : 420;
    // Right under the hero it turns left above the credential logos (never crossing them),
    // rounds the corner left of the first logo, and only then starts its long sine.
    const lift = phone ? 14 : 20;
    d = `M ${x0} 0 C ${x0} ${lift * 1.2}, ${x0 - 40} ${lift}, ${x0 - 80} ${lift}`;
    d += ` L ${xc + 40} ${lift} C ${xc + 12} ${lift}, ${xc} ${lift + 18}, ${xc} ${lift + 60}`;
    d += ` C ${xc} ${entry * 0.6}, ${xc + amp} ${entry * 0.8}, ${xc} ${entry}`;
    const step = period / 4;
    let y = entry, k = 0;
    while (y < h) {
      const xa = xc + (k % 2 === 0 ? -amp : amp);
      d += ` S ${xa} ${y + step * 1.1}, ${xc} ${y + step * 2}`;
      y += step * 2; k++;
    }
  }
  // v1.6: the thread lights up as the reader descends, as if they were crossing the fire; at the end the light reaches the invitation.
  const litRef = useRef<SVGGElement>(null);
  useEffect(() => {
    const lit = litRef.current; const svg = ref.current;
    const path = lit?.querySelector("path");
    if (!lit || !svg || !path) return;
    const len = path.getTotalLength();
    lit.style.strokeDasharray = `${len}`;
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = svg.getBoundingClientRect().top + window.scrollY;
      const reach = window.scrollY + window.innerHeight * 0.8 - top; // how far down the page the light has come
      const p = Math.max(0, Math.min(1, reach / Math.max(1, h)));
      lit.style.strokeDashoffset = `${len * (1 - p)}`;
      svg.closest(".karime-introduction")?.classList.toggle("ki-arrived", window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [d, h]);
  return (
    <svg ref={ref} className="ki-thread" aria-hidden="true" width={w || 1} height={h || 1} viewBox={`0 0 ${w || 1} ${h || 1}`}>
      {d && <path className="ki-thread-base" d={d} />}
      {d && (
        <g ref={litRef} className="ki-thread-lit">
          <path className="ki-thread-glow" d={d} />
          <path className="ki-thread-core" d={d} />
        </g>
      )}
    </svg>
  );
};

const KarimeIntroduction = () => {
  const { pushTemporarySkin } = useSkin();
  const [searchParams] = useSearchParams();
  const referrer = (searchParams.get("from") || "").trim().slice(0, 40);

  useEffect(() => pushTemporarySkin("karime"), [pushTemporarySkin]);

  return (
    <GameShellV2 hideNavigation hideLogo defaultRailMinimized>
      <SEO
        title="Karima Kuri · An introduction"
        description="Karima Kuri brings international policy, shamanic healing arts and transpersonal coaching together in service of conscious, heart-centered leadership."
        path="/karima"
        ogTitle="An initiation into a spiritually connected and heart-centered life"
        ogImage="https://findyourtoptalent.com/karime/introduction/karima-soft-portrait.png"
        ogImageAlt="Karima Kuri Tiscareño in ceremony"
      />
      <div className="karime-introduction" lang="en">
        <a className="ki-skip-link" href="#ki-main">Skip to introduction</a>
        <section className="ki-hero ki-hero-night" aria-labelledby="ki-title">
          <div className="ki-atmosphere" aria-hidden="true">
            <div className="ki-scene">
              <img src={HERO_IMAGE} alt="" fetchPriority="high" width="2624" height="1632" />
              {HERO_LAYERS.map((name) => (
                <img key={name} className={`ki-layer ki-layer-${name}`} src={`/karime/introduction/hero-layer-${name}.webp`} alt="" width="2624" height="1632" decoding="async" />
              ))}
              <img className="ki-layer ki-layer-pulse" src="/karime/introduction/hero-layer-ring.webp" alt="" width="2624" height="1632" decoding="async" />
              <div className="ki-mist" />
            </div>
            <div className="ki-embers">{EMBERS.map((e, i) => <span key={i} style={e} />)}</div>
            <div className="ki-burst">{BURST.map((e, i) => <span key={i} style={e} />)}</div>
          </div>
          <header className="ki-header ki-container">
            <div className="ki-brand">
              <a href="#" className="ki-brand-link" aria-label="Karima Kuri, back to top">
                <div className="ki-wordmark">Karima Kuri<span>Ceremonialist · Healing Artist · Guidance to Leadership</span></div>
              </a>
            </div>
            <nav className="ki-nav" aria-label="Karima’s introduction">
              <a href="#ki-threshold">Is this you?</a>
              <a href="#ki-about">Meet Karima</a>
              <a href="#ki-work">The work</a>
            </nav>
            <a href="#ki-contact" className="ki-header-contact">
              Let’s connect <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </header>

          <div className="ki-hero-content ki-container">
            {referrer && <p className="ki-eyebrow ki-referrer">An introduction, by way of {referrer}</p>}
            <p className="ki-hero-lead">Treat heartbreak, illness and crisis as problems to fix, and they return, louder.</p>
            <h1 id="ki-title">Treat them as <em>rites of passage</em> and the crisis dissolves into growth and gifts.</h1>
            <a className="ki-button" href="#ki-contact">
              Cross the fire with me <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="ki-hero-bottom ki-container">
            <p>15+ years in international policy and systems change.<br /><span>Twenty-two years in healing arts and ceremony.</span></p>
            <a href="#ki-threshold" className="ki-scroll-link">
              <span>The introduction</span><ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <div className="ki-below">
          <NeonThread />
        <main id="ki-main" tabIndex={-1}>
          <div className="ki-credential-band">
            <div className="ki-container">
              <ul className="ki-credentials" aria-label="Background and qualifications">
                <li><div className="ki-logo"><img src="/karime/introduction/logos/oxford.svg" alt="University of Oxford" loading="lazy" /></div><small>Master’s in Public Policy</small></li>
                <li><div className="ki-logo"><img src="/karime/introduction/logos/wef.svg" alt="World Economic Forum" loading="lazy" /></div><small>Global Leadership Fellow</small></li>
                <li><div className="ki-logo ki-logo-sofia"><span className="ki-sofia-art"><img src="/karime/introduction/logos/sofia.png" alt="Sofia University" loading="lazy" /><img className="ki-sofia-lettering" src="/karime/introduction/logos/sofia.png" alt="" aria-hidden="true" loading="lazy" /></span></div><small>Transformational Life Coach</small></li>
                <li><div className="ki-logo"><span className="ki-healing-mark"><b>22</b><span>Years in the healing arts</span></span></div><small>Across three continents and seven countries</small></li>
              </ul>
            </div>
          </div>
          <section id="ki-threshold" className="ki-about ki-section" aria-labelledby="ki-threshold-heading">
            <div className="ki-container">
              <div className="ki-section-heading">
                <p className="ki-eyebrow">01 · Is this you?</p>
                <h2 id="ki-threshold-heading">There is no way <em>but through it</em></h2>
              </div>
              <div className="ki-prose">
                {THRESHOLD.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <figure className="ki-photo ki-photo-wide ki-photo-natural ki-photo-captioned">
                <img src="/karime/introduction/karima-fire.jpg" alt="Karima kneeling by a ceremonial fire at night, one hand raised, a circle of people behind her" width="1350" height="1080" loading="lazy" decoding="async" />
                <figcaption>Fire ceremony · Mexico</figcaption>
                <img className="ki-smoke" src="/karime/introduction/smoke-spiral.png" alt="" aria-hidden="true" loading="lazy" />
              </figure>
              <div className="ki-conviction">
                <p>Waiting has a cost. Each time the passage is postponed, it comes back heavier, and you hold everything together for everyone else one more time.</p>
              </div>
            </div>
          </section>

          <section id="ki-for-you" className="ki-for-you ki-section" aria-labelledby="ki-for-you-heading">
            <div className="ki-container ki-audience-layout">
              <div className="ki-section-heading">
                <p className="ki-eyebrow">02 · Who I serve</p>
                <h2 id="ki-for-you-heading">Who I <em>work with</em></h2>
              </div>
              <figure className="ki-audience-portrait">
                <img src="/karime/introduction/karima-open-ceremony.jpg" alt="Karima seated with her arms raised, surrounded by flowers, candles and tropical greenery" width="2829" height="4241" loading="lazy" decoding="async" />
              </figure>
              <div className="ki-prose ki-audience-copy">
                {AUDIENCE.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          </section>

          <section id="ki-about" className="ki-about ki-section" aria-labelledby="ki-about-heading">
            <div className="ki-container">
              {referrer && (
                <p className="ki-personal-note">
                  {referrer} told me she had spoken with you about my work, and that you were curious. So, briefly.
                </p>
              )}

              <div className="ki-section-heading">
                <p className="ki-eyebrow">03 · Meet Karima</p>
                <h2 id="ki-about-heading">A curandera &amp; <em>a ceremonialist</em></h2>
                <p className="ki-heading-support">Also a former Global Leadership Fellow at the World Economic Forum and an Oxford alum</p>
              </div>
              <div className="ki-story-grid">
                <figure className="ki-portrait">
                  <img src={PORTRAIT} alt="Karima Kuri Tiscareño holding ceremonial feathers in warm light" width="1241" height="1268" loading="lazy" decoding="async" />
                  <figcaption>
                    <span>Karima Kuri Tiscareño</span>
                    <span>Born in Mexico. Working worldwide.</span>
                  </figcaption>
                </figure>
                <div className="ki-prose ki-story">
                  {BIOGRAPHY.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>
              <div className="ki-conviction">
                <blockquote>“A healer is awakened through experience.”</blockquote>
                <p>Not through courses, but through the passages I have crossed myself.</p>
                <blockquote>“The way we lead ourselves through pain and confusion is the way we will lead others through chaos and uncertainty.”</blockquote>
                <p>My work is to assist people through life’s difficult passages: tending to the deeper layers of the hurt, shedding false identities that block connection to Spirit, and making room for a more loving way of living and leading.</p>
              </div>
            </div>
          </section>

          <section className="ki-manifesto" aria-label="Manifesto">
            <div className="ki-container ki-manifesto-inner">
              <img className="ki-manifesto-rose" src="/karime/introduction/rose.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
              <p className="ki-manifesto-line">I turn venom <em>into medicine</em></p>
            </div>
          </section>

          <section id="ki-work" className="ki-work ki-section" aria-labelledby="ki-work-heading">
            <div className="ki-container">
              <div className="ki-section-heading">
                <p className="ki-eyebrow">04 · The components of this work</p>
                <h2 id="ki-work-heading">Shamanic <em>healing arts</em></h2>
              </div>
              <div className="ki-healing-components">
                <div><h3>Ceremony with ancient flowers</h3><p>Sacred cannabis, quantum rose and blue lotus. Through deep relaxation, presence and an open heart, these ceremonies invite connection with the Divine Mother and Divine Father, remembrance of the womb–heart–crown connection, and a fuller claiming of the phase of womanhood and manhood each individual is stepping into.</p></div>
                <div><h3>Ceremony with sacred mushrooms</h3><p>Rooted in the Indigenous traditions of Mexico, these ceremonies aim to create loving spaces for remembering our true nature, feeling interconnected with all that is, and opening to unity consciousness.</p></div>
                <div><h3>Microdosing protocols</h3><p>With the intention of supporting nervous system regulation, healing and spiritual stabilization.</p></div>
                <div><h3>Shamanic limpias</h3><p>Cleansing work assisted by the elemental energies of fire and water, tobacco, sacred smokes and herbal remedies.</p></div>
              </div>
              <div className="ki-work-pair">
              <figure className="ki-photo ki-photo-tall">
                <img src="/karime/introduction/karima-smoke.jpg" alt="Karima offering sacred smoke from a clay vessel during a ceremony" width="734" height="1100" loading="lazy" decoding="async" />
              </figure>
              <div className="ki-coaching-component ki-section-heading">
                <h2>Transpersonal <em>coaching</em></h2>
                <p>Working with the mental, emotional, energetic, physical and spiritual bodies as a whole. These containers aim to purify, harmonize and reconnect a person with their true essence, supporting the metabolization of difficult life experiences and stabilization through the passage.</p>
              </div>
              </div>
            </div>
          </section>

          <section id="ki-expectations" className="ki-expectations ki-section" aria-labelledby="ki-expectations-heading">
            <div className="ki-container">
              <div className="ki-section-heading">
                <p className="ki-eyebrow">05 · Ways of working together</p>
                <h2 id="ki-expectations-heading">Individuals, couples <em>and groups</em></h2>
              </div>
              <p className="ki-journeys-intro">Personalized journeys and containers, blending ceremonial work, healing sessions and transpersonal coaching.</p>
              <figure className="ki-photo ki-photo-wide">
                <img src="/karime/introduction/karima-circle.jpg" alt="Karima speaking in a group circle around an altar of flowers and candles in an open-air temple" width="1800" height="1201" loading="lazy" decoding="async" />
              </figure>
              <ul className="ki-container-types">
                <li>One-on-one</li>
                <li>Couples</li>
                <li>Groups<span>Women only and mixed groups</span></li>
              </ul>
            </div>
          </section>

          <section id="ki-contact" className="ki-contact ki-section" aria-labelledby="ki-contact-heading">
            {/* The sanctuary film from v0.9, now the quiet backdrop of the invitation. */}
            <KarimeIntroductionBackground />
            <div className="ki-container ki-contact-inner">
              <p className="ki-eyebrow">06 · An invitation</p>
              <p className="ki-manifesto-close">For those ready to cross the fire, not put it out</p>
              <h2 id="ki-contact-heading">Book a free 30-min <em>chemistry call</em></h2>
              <a className="ki-button" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Arrange my free chemistry call <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </section>
        </main>

        <footer className="ki-footer">
          <div className="ki-container ki-footer-inner">
            <a href="#" className="ki-wordmark">Karima Kuri<span>Tiscareño</span></a>
            <p>Ceremonialist · Healing Artist · Guidance to Leadership</p>
            <div className="ki-footer-links">
              <a href={TELEGRAM_HANDLE_URL} target="_blank" rel="noopener noreferrer">Telegram <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
        </footer>
        </div>
      </div>
    </GameShellV2>
  );
};

export default KarimeIntroduction;
