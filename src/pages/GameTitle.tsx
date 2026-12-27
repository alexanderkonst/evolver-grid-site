import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { FONTS_HREF } from "@/lib/gameFonts";
import { hasSeenCinematicIntro, readGuestTalentName, shouldShowWelcomeBack } from "@/lib/firstVisit";
import { tr } from "@/lib/villageCopy";
import { journeyStepRows } from "@/lib/journeyLabels";
import { useSceneSrc } from "@/lib/sceneSrc";
import BrandLockup from "@/components/BrandLockup";
import "./GameTitle.css";

/**
 * GameTitle — "THE GAME OF BEING ME" title screen, the homepage at `/`.
 *
 * Source of truth: docs/02-strategy/game_of_being_you.md (§2, §4, §5).
 * Reference mockup: docs/assets/game-of-being-you/homepage_mockup_v0.2.html.
 * Copy says "Uniqueness", never "Genius" (route paths keep their old names).
 * The previous homepage (JourneyPage) stays reachable at `/journey`.
 */

const HERO_SRC = "/game/hero_forest.webp";
/** Title door etalon (Sasha, 2026-12-09, «4-ая – ОНО»): his hand Я inside the crystal at the exact screen centre,
 *  rays as the 3D axes. Each language has its own hand word (Sasha 2026-12-19 «давай поставим буквы на сайт»):
 *  Я (ru), I (en), YO (es: Y as the grail, O as the vesica piscis). Layers are art objects with alpha, normal blend. */
const DOOR_HERO = "/game/door/hero_door.webp";
const DOOR_SIGN: Record<string, string> = {
  ru: "/game/door/ya_ru.png?v=7",
  en: "/game/door/i_en.png?v=6",
  es: "/game/door/yo_es.png?v=12",
};
// Optical stem axes in the original 512px artwork, not the alpha bounding boxes.
const DOOR_SIGN_AXIS: Record<string, number> = { en: 239, ru: 323, es: 201 };
const DOOR_MENU: Record<string, { start: string; items: [string, string][] }> = {
  ru: {
    start: "СТАРТ",
    items: [
      ["Новая игра", "Открой свою Уникальность"],
      ["Загрузить игру", "Продолжи свой путь"],
      ["Об игре", "История · Комната инвестора"],
      ["Code", ""],
    ],
  },
  en: {
    start: "START",
    items: [
      ["New Game", "Discover your Uniqueness"],
      ["Load Game", "Continue your journey"],
      ["About", "The story · Investor Room"],
      ["Code", ""],
    ],
  },
  es: {
    start: "INICIO",
    items: [
      ["Nueva partida", "Descubre tu Unicidad"],
      ["Cargar partida", "Continúa tu camino"],
      ["Sobre el juego", "La historia · Sala del inversor"],
      ["Code", ""],
    ],
  },
};
// The Telegram contact CTA now lives inside the room itself (InvestorRoom.tsx).
const INVESTOR_HREF = "/investor";
// Sasha, 2026-12-16 20:25 MST: «просто саму ссылку на гитхаб поставь на слово Code».
const CODE_HREF = "https://github.com/alexanderkonst/evolver-grid-site";
/** New Game · Load Game · About · Code (the cursor wraps over these). Multiplayer removed (Sasha, 2026-12-09); Code added (Sasha, 2026-12-16). */
const MENU_COUNT = 4;

type MenuItem = {
  key: string;
  label: string;
  hint: string;
  to: string;
};

// Chapter 01 is the Journey itself (WP-4): the same steps, order and «optional» marks as
// Home, `/ignite` and the Quest Board pane, read from JOURNEY_MAIN. No copy of the
// list lives on this page. The page is English-only, so no `t`.
const JOURNEY_STEPS = journeyStepRows();

type SolidName = "cube" | "icosa" | "dodeca" | "octa" | "tetra";

const SOLID_NAMES: Record<SolidName, string> = {
  cube: "cube",
  icosa: "icosahedron",
  dodeca: "dodecahedron",
  octa: "octahedron",
  tetra: "tetrahedron",
};

const PATHS: {
  solid: SolidName;
  /** Key under `intro.elements.*` in src/locales (the same five captions as the intro, in RU and ES). */
  key: string;
  name: string;
  element: string;
  line: string;
  unique?: boolean;
}[] = [
  { solid: "cube", key: "body", name: "Body", element: "Earth", line: "Vitality and foundation" },
  { solid: "icosa", key: "emotions", name: "Emotions", element: "Water", line: "Mastery of inner weather" },
  { solid: "dodeca", key: "uniqueness", name: "Uniqueness", element: "Ether", line: "Your unique gift, refracted into the world", unique: true },
  { solid: "octa", key: "mind", name: "Mind", element: "Air", line: "Clarity and perception" },
  { solid: "tetra", key: "spirit", name: "Spirit", element: "Fire", line: "The fire that moves you" },
];

/* ---------- Platonic solid geometry (vertices → edges by min distance) ---------- */

type Vec = [number, number, number];

const PHI = (1 + Math.sqrt(5)) / 2;
const INV_PHI = 1 / PHI;

const signs = (v: Vec): Vec[] => {
  const out: Vec[] = [];
  for (const a of [1, -1]) {
    for (const b of [1, -1]) {
      for (const c of [1, -1]) {
        const w: Vec = [v[0] * a, v[1] * b, v[2] * c];
        if (!out.some((u) => u[0] === w[0] && u[1] === w[1] && u[2] === w[2])) out.push(w);
      }
    }
  }
  return out;
};

const cyclic = (list: Vec[]): Vec[] => {
  const out: Vec[] = [];
  for (const v of list) out.push(v, [v[1], v[2], v[0]], [v[2], v[0], v[1]]);
  return out;
};

const CUBE = signs([1, 1, 1]);
const RAW_SOLIDS: Record<SolidName, Vec[]> = {
  cube: CUBE,
  tetra: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]],
  octa: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
  icosa: cyclic(signs([0, 1, PHI])),
  dodeca: CUBE.concat(cyclic(signs([0, INV_PHI, PHI]))),
};

type Shape = { verts: Vec[]; edges: [number, number][] };
const shapeCache = new Map<SolidName, Shape>();

const dist = (a: Vec, b: Vec) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

const getShape = (name: SolidName): Shape => {
  const cached = shapeCache.get(name);
  if (cached) return cached;
  const raw = RAW_SOLIDS[name];
  const radius = Math.max(...raw.map((v) => Math.hypot(v[0], v[1], v[2])));
  const verts = raw.map((v): Vec => [v[0] / radius, v[1] / radius, v[2] / radius]);
  let min = Infinity;
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) min = Math.min(min, dist(verts[i], verts[j]));
  }
  const edges: [number, number][] = [];
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) {
      if (Math.abs(dist(verts[i], verts[j]) - min) < 1e-4) edges.push([i, j]);
    }
  }
  const shape = { verts, edges };
  shapeCache.set(name, shape);
  return shape;
};

const usePrefersReducedMotion = () => {
  const [reduce, setReduce] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduce;
};

/** Lightweight canvas wireframe: plain 2D projection, paused when off-screen. */
const PlatonicSolid = ({
  solid,
  label,
  index,
  accent,
  reduceMotion,
}: {
  solid: SolidName;
  label: string;
  index: number;
  accent: boolean;
  reduceMotion: boolean;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const shape = getShape(solid);
    const phase = index * 1.3;
    const speed = 0.00009 + index * 0.000012;
    let size = 0;
    let dpr = 1;
    let raf = 0;

    // Stroke colours come from the semantic scene tokens so the wireframes
    // follow the skin (WP-1). Re-read when <html data-skin> changes.
    let accentRgb = "188, 215, 230";
    let inkRgb = "238, 234, 226";
    const readSceneColors = () => {
      const styles = getComputedStyle(canvas);
      accentRgb = styles.getPropertyValue("--scene-accent-rgb").trim() || accentRgb;
      inkRgb = styles.getPropertyValue("--scene-ink-rgb").trim() || inkRgb;
    };
    readSceneColors();
    const skinObserver = new MutationObserver(() => {
      readSceneColors();
      if (!raf) draw(0); // paused or reduced-motion: repaint the static frame
    });
    skinObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-skin"] });

    const draw = (t: number) => {
      if (!size) return;
      const a = phase + t * speed;
      const b = 0.5 + Math.sin(t * 0.00005 + phase) * 0.35;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const radius = size * 0.36;
      const c = size / 2;
      const pts = shape.verts.map((v) => {
        const x = v[0] * ca + v[2] * sa;
        const z0 = -v[0] * sa + v[2] * ca;
        const y = v[1] * cb - z0 * sb;
        const z = v[1] * sb + z0 * cb;
        const f = 3.2 / (3.2 + z);
        return { x: c + x * radius * f, y: c + y * radius * f, z };
      });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.lineWidth = 1;
      for (const [i, j] of shape.edges) {
        const p = pts[i], q = pts[j];
        const alpha = 0.55 - ((p.z + q.z) / 2) * 0.3;
        ctx.strokeStyle = accent
          ? `rgba(${accentRgb},${alpha})`
          : `rgba(${inkRgb},${alpha * 0.85})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      draw(0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Reduced motion: one static frame, no rotation.
    let io: IntersectionObserver | undefined;
    if (!reduceMotion) {
      io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          if (!raf) raf = requestAnimationFrame(loop);
        } else {
          stop();
        }
      });
      io.observe(canvas);
    }

    return () => {
      stop();
      ro.disconnect();
      io?.disconnect();
      skinObserver.disconnect();
    };
  }, [solid, index, accent, reduceMotion]);

  return <canvas ref={ref} role="img" aria-label={label} />;
};

const TitleScreen = () => {
  const { t, i18n } = useTranslation();
  const doorLang = (i18n.language || "").slice(0, 2);
  const door = DOOR_SIGN[doorLang] ? doorLang : null;
  const openedByStart = useRef(false);
  const reduceMotion = usePrefersReducedMotion();
  const heroSrc = useSceneSrc(HERO_SRC);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  // LOAD GAME → /auth on the Log in tab (a returning player, not a signup),
  // or into the Digital Village (/village) when a session already exists.
  const [loadTo, setLoadTo] = useState("/auth?mode=login");
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  // A guest who kept a result on this device is welcomed back instead of meeting the cold menu.
  const [talent] = useState(() => (shouldShowWelcomeBack() ? readGuestTalentName() : null));
  const continueRef = useRef<HTMLAnchorElement>(null);
  // Intro v2: the first NEW GAME on this browser plays the cinematic on its way to the Entry Portal.
  const [playIntro] = useState(() => !hasSeenCinematicIntro());

  const items: MenuItem[] = [
    { key: "new", label: "New Game", hint: "Discover your Uniqueness", to: "/village/reception" },
    { key: "load", label: "Load Game", hint: "Continue your journey", to: loadTo },
    // Sasha, 2026-11-02: ABOUT opens the Investor Room; TUTORIAL is gone from the menu.
    { key: "about", label: "About", hint: "The story · Investor Room", to: INVESTOR_HREF },
    { key: "code", label: "Code", hint: "", to: CODE_HREF },
  ].map((item, i) => (door ? { ...item, label: DOOR_MENU[door].items[i][0], hint: DOOR_MENU[door].items[i][1] } : item));

  // Fonts + tab title, scoped to this page so index.html (and every other
  // page) stays untouched.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS_HREF;
    document.head.appendChild(link);
    const prevTitle = document.title;
    document.title = "The Game of Being Me · FindYourTopTalent";
    return () => {
      link.remove();
      document.title = prevTitle;
    };
  }, []);

  // The intro's first frames, warm before NEW GAME so the cut from the title has no gap.
  useEffect(() => {
    if (!playIntro) return;
    const links = ["/game/intro/frames/f1-title.webp", "/game/intro/frames/f2-fifth.webp"].map((href) => {
      const l = document.createElement("link");
      l.rel = "preload";
      l.as = "image";
      l.href = href;
      document.head.appendChild(l);
      return l;
    });
    return () => links.forEach((l) => l.remove());
  }, [playIntro]);

  useEffect(() => {
    let cancelled = false;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!cancelled && data.session?.user?.id) setLoadTo("/village");
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToAbout = useCallback(() => {
    document
      .getElementById("about")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [reduceMotion]);

  const select = useCallback((i: number, focus = false) => {
    const next = (i + MENU_COUNT) % MENU_COUNT;
    setActive(next);
    if (focus) linkRefs.current[next]?.focus({ preventScroll: true });
  }, []);

  // Keyboard: Up/Down move the cursor, Enter activates. PRESS START hides on
  // the first input of any kind.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (window.scrollY > window.innerHeight * 0.6) return;
      if (door && !started && (e.key === "Enter" || e.key === " ")) {
        const el = document.activeElement;
        if (el && el !== document.body && !el.closest(".gt-start")) return;
        e.preventDefault();
        openedByStart.current = true;
        setStarted(true);
        return;
      }
      if (talent) {
        // One choice: Enter continues, nothing to move between.
        if (e.key === "Enter" && !document.activeElement?.closest(".gt-menu")) {
          e.preventDefault();
          setStarted(true);
          continueRef.current?.click();
        }
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setStarted(true);
        select(active + (e.key === "ArrowDown" ? 1 : -1), true);
      } else if (e.key === "Enter") {
        const el = document.activeElement;
        if (el && el.closest(".gt-menu")) return; // native link activation
        e.preventDefault();
        setStarted(true);
        linkRefs.current[active]?.click();
      } else if (e.key === " " && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
        // Space starts like Enter. A link has no native Space activation, so the menu is included;
        // any other focused control keeps its own Space.
        const el = document.activeElement;
        if (el && el !== document.body && !el.closest(".gt-menu")) return;
        e.preventDefault();
        setStarted(true);
        linkRefs.current[active]?.click();
      }
    };
    const onScroll = () => {
      if (window.scrollY > 8) setStarted(true);
    };
    // Issue #354: a press ON the PRESS START button must not hide it here. Hiding sets
    // pointer-events:none between pointerdown and click, so the click landed on the
    // covering div and PRESS START did nothing. The button's own onClick sets `started`.
    const onPointer = (e: PointerEvent) => {
      if ((e.target as Element | null)?.closest?.(".gt-start")) return;
      setStarted(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [active, select, talent, door, started]);

  // The door: once START opens the menu, the cursor lands on its first item.
  useEffect(() => {
    if (!door || !started || !openedByStart.current) return;
    openedByStart.current = false;
    const id = window.setTimeout(() => (talent ? continueRef.current : linkRefs.current[0])?.focus({ preventScroll: true }), 60);
    return () => window.clearTimeout(id);
  }, [door, started, talent]);

  return (
    <div className="gt-root">
      <div className="gt-grain" aria-hidden="true" />
      {/* Row 26 round 4 (judge FAIL round 3, fix 3): the home page header carries the logo, Sasha's gold hand
          mark of the language, top-left across from the language chip (fixed top-3 right-3), same height band. */}
      <div className="gt-brand fixed top-3 left-3 z-50">
        <BrandLockup height={36} />
      </div>
      <main>
        <section
          className={`gt-screen${door ? " gt-door" : ""}${door && started ? " is-open" : ""}`}
          aria-label="Title screen"
        >
          <img
            className="gt-screen__img"
            src={door ? DOOR_HERO : heroSrc}
            alt="A vertical beam of light descends through a crystal dodecahedron over a moonlit mountain lake; four small crystal solids (tetrahedron, icosahedron, cube, octahedron) rest on the misty horizon, catching its spectrum"
            decoding="async"
            style={reduceMotion ? { animation: "none" } : undefined}
          />
          {door && <img className="gt-door__sign" src={DOOR_SIGN[door]} alt="" aria-hidden="true" decoding="async"
            style={{ "--gt-sign-axis": `${DOOR_SIGN_AXIS[door] / 512 * 100}%` } as CSSProperties} />}
          {/* Lunar: an iridescent shimmer in the crystal's own light rays (lunar-world.css). */}
          <div
            className="gt-iris"
            aria-hidden="true"
            style={{ "--gt-hero": `url(${heroSrc})`, ...(reduceMotion ? { animation: "none" } : {}) } as CSSProperties}
          />
          <div className="gt-screen__copy">
            <header className="gt-screen__head">
            <h1>The Game of Being&nbsp;Me</h1>
            <p className="gt-sub">Self-Discovery · Growth · Quality of Life · Uniqueness · Tribe · Village · Collective</p>
            </header>
            {talent ? (
              <nav className="gt-menu-wrap" aria-label={tr(t, "village.welcomeBack", "Welcome back")}>
                <p className="gt-tagline gt-back">{tr(t, "village.welcomeBack", "Welcome back")}</p>
                <p className="gt-tagline gt-back">
                  {String(t("village.yourTalent", { name: talent, defaultValue: "Your top talent: {{name}}" }))}
                </p>
                <ul className="gt-menu">
                  <li className="is-active">
                    <Link ref={continueRef} to="/village">
                      <span className="gt-cur" aria-hidden="true">▸</span>
                      {tr(t, "village.continue", "Continue")}
                    </Link>
                  </li>
                </ul>
              </nav>
            ) : (
            <nav className="gt-menu-wrap" aria-label="Game menu">
              <ul className="gt-menu">
                {items.map((item, i) => {
                  const inner = (
                    <>
                      <span className="gt-cur" aria-hidden="true">▸</span>
                      {item.label}
                    </>
                  );
                  const common = {
                    ref: (el: HTMLAnchorElement | null) => {
                      linkRefs.current[i] = el;
                    },
                    onMouseEnter: () => {
                      if (i !== active) setStarted(true);
                      select(i);
                    },
                    onFocus: () => select(i),
                  };
                  return (
                    <li key={item.key} className={i === active ? "is-active" : undefined}>
                      {item.to.startsWith("http") ? (
                        <a {...common} href={item.to} target="_blank" rel="noopener noreferrer">
                          {inner}
                        </a>
                      ) : item.to.startsWith("#") ? (
                        <a
                          {...common}
                          href={item.to}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToAbout();
                          }}
                        >
                          {inner}
                        </a>
                      ) : (
                        <Link {...common} to={item.to} state={item.key === "new" && playIntro ? { intro: true } : undefined}>
                          {inner}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="gt-hint" aria-live="polite">{items[active].hint}</p>
              <hr className="gt-rule" />
              <p className="gt-tagline">Bring the full force of who you are to what you build.</p>
            </nav>
            )}
          </div>
          {/* Issue #270: PRESS START is a real control. It does what Enter does on the first
              menu item (NEW GAME, or Continue for a returning player). */}
          <button
            type="button"
            className={`gt-start${started ? " is-gone" : ""}`}
            tabIndex={started ? -1 : 0}
            aria-hidden={started || undefined}
            onClick={() => {
              if (door) {
                openedByStart.current = true;
                setStarted(true);
                return;
              }
              setStarted(true);
              (talent ? continueRef.current : linkRefs.current[0])?.click();
            }}
          >
            {door ? DOOR_MENU[door].start : "PRESS START"}
          </button>
        </section>

        <section className="gt-sec gt-fifth" id="fifth" aria-labelledby="gt-fifth-h">
          <div className="gt-center">
            <h2 id="gt-fifth-h">{tr(t, "intro.fifthHeading", "You Are The Fifth Element")}</h2>
            <ul className="gt-paths">
              {PATHS.map((p, i) => (
                <li key={p.solid} className={p.unique ? "is-unique" : undefined}>
                  <div className="gt-solid">
                    <img
                      className={`gt-gem gt-gem--${p.solid}`}
                      src={`/game/gems/gem_${p.solid}.png`}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      style={{ animationDelay: `${-i * 1.7}s` }}
                    />
                    <PlatonicSolid
                      solid={p.solid}
                      label={`Crystal ${SOLID_NAMES[p.solid]} inside its rotating wireframe`}
                      index={i}
                      accent={!!p.unique}
                      reduceMotion={reduceMotion}
                    />
                  </div>
                  <span className="gt-mono">{tr(t, `intro.elements.${p.key}.name`, p.name)}</span>
                  {/* Roast 2026-11-27: "Body · Earth" in text, not "BODYEARTH"; the dot is for text and readers only. */}
                  <span className="gt-sep">{" · "}</span>
                  <span className="gt-mono gt-element">{tr(t, `intro.elements.${p.key}.element`, p.element)}</span>
                  <p>{tr(t, `intro.elements.${p.key}.line`, p.line)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="gt-book gt-sec" id="how" aria-labelledby="gt-how-h">
          <div className="gt-book__inner">
            <p className="gt-mono gt-chapter">Chapter 01</p>
            <p className="gt-mono gt-label">The path of uniqueness</p>
            <h2 id="gt-how-h">{JOURNEY_STEPS.length} steps. One light, refracted into you.</h2>
            <ol className="gt-levels">
              {JOURNEY_STEPS.map((step, i) => {
                // Issue #270: the mission opens when the top talent is saved. Until this browser
                // has one, step 02 says so, in words and aria-disabled, not by dimming alone.
                const locked = step.id === "discover-mission" && !talent;
                return (
                  <li
                    key={step.id}
                    className={i === 0 ? "is-current" : locked ? "is-locked" : undefined}
                    aria-disabled={locked ? true : undefined}
                  >
                    <span className="gt-node">{String(step.no).padStart(2, "0")}</span>
                    <div>
                      <h3>{step.label}</h3>
                      {step.optional && <span className="gt-mono">{step.optional}</span>}
                      {i === 0 && <span className="gt-mono">You are here</span>}
                      {locked && <span className="gt-mono">Locked · opens when your top talent is saved</span>}
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="gt-mono gt-folio">— 1 —</p>
          </div>
        </section>

        <section className="gt-sec" id="about" aria-labelledby="gt-about-h">
          <div className="gt-about">
            <p className="gt-mono">About</p>
            <h2 id="gt-about-h">A game designed to make you more yourself.</h2>
            <p className="gt-body">
              FindYourTopTalent turns self-discovery into a game you actually want to play — and a business that pays you for being who you are. Created by Aleksandr Konstantinov and built with Evolver, an AI co-founder.
            </p>
            <Link className="gt-enter" to={INVESTOR_HREF}>ENTER THE INVESTOR ROOM →</Link>
          </div>
        </section>
      </main>
      <footer className="gt-foot">
        <p className="gt-mono">© 2026 FindYourTopTalent</p>
        {/* Intro v2: after one view NEW GAME goes straight in; this plays it again. */}
        <p className="gt-mono">
          <Link className="gt-replay" to="/village/reception" state={{ intro: true }}>
            {tr(t, "intro.replay", "Replay intro")}
          </Link>
        </p>
      </footer>
    </div>
  );
};

/**
 * The homepage: the title menu. Intro v2 (Sasha, 2026-11-02) moved the intro behind NEW GAME:
 * the cinematic plays on the way to the Entry Portal (src/components/game/IntroSequence.tsx),
 * so the wordless first minute (WP-18, WordlessIntro) no longer opens the homepage.
 */
const GameTitle = () => <TitleScreen />;

export default GameTitle;
