import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, RefObject } from "react";
import { Link, useSearchParams } from "react-router-dom";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, List, Search, X } from "lucide-react";
import GameShellV2 from "@/components/game/GameShellV2";
import ErrorBoundary from "@/components/ErrorBoundary";
import { BOOK_CLAIM, BOOK_TITLE } from "@/data/infographicBook";
import { BookContents, Breadcrumbs, ViewChips, ViewNote, WhereStrip } from "@/components/book/BookNav";
import { BookViewer, CardImage } from "@/components/book/BookViewer";
import {
  LEAVES,
  PLACED,
  VIEWS,
  breadcrumb,
  chapterOf,
  countsByPart,
  leafAnchor,
  locate,
  partNumberOf,
  searchCards,
  slotAnchor,
  slotOfLeaf,
  viewFromParam,
} from "@/lib/infographicBookNav";
import type { BookView, Crumb, Placed, ViewSlot } from "@/lib/infographicBookNav";
import type { BookChapter } from "@/data/infographicBook";
import "./InfographicBook.css";

/**
 * InfographicBook: the reader of The Book of Psychoactive Infographics, inside the Academy (/game/learn/book).
 * Spec row C4 (docs/02-strategy/game_launch_spec.md), then the full release: issue #727,
 * docs/specs/infographics-book/release.md.
 *
 * Public: a guest can read it (it is a lead magnet). The page state lives in the address, so every place is a link:
 *   ?view=main|2|3|4|6|7|12   the cut of the book (same cards, regrouped by a number)
 *   ?card=<id>                the card open full screen
 *   ?q=<words>                the search
 *   #ch-3.1  #slot-part-3     a chapter or a slot
 * Navigation law: docs/templates/holonavigation.md §13 (reader navigation).
 */

const INK = "var(--skin-text-primary, #0a1628)";
const MUTED = "var(--skin-text-muted, rgba(26,30,58,0.7))";
const CARD_SHADOW = "0 8px 24px -12px rgba(10, 22, 40, 0.28), 0 0 0 1px var(--skin-hairline, rgba(212, 175, 55, 0.22))";
const HAIR = "var(--skin-hairline, rgba(10,22,40,0.16))";

const reduceMotion = () => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const BAR_SELECTOR = "[data-book-bar]";
const LAND_BELOW_BAR = 12;

function scrollParent(el: HTMLElement): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
}

/** Scroll so the anchor's top lands just under the reading bar, whichever element the shell scrolls. */
function scrollToAnchor(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const bar = document.querySelector<HTMLElement>(BAR_SELECTOR);
  const scroller = scrollParent(el);
  // The bar sticks to the top of the scroller, so measure where it WILL be, not where it is now.
  const stuckBottom = (scroller?.getBoundingClientRect().top ?? 0) + (bar?.offsetHeight ?? 0);
  const delta = el.getBoundingClientRect().top - (stuckBottom + LAND_BELOW_BAR);
  const behavior = reduceMotion() ? "auto" : "smooth";
  if (scroller) scroller.scrollTo({ top: scroller.scrollTop + delta, behavior });
  else window.scrollTo({ top: window.scrollY + delta, behavior });
  return true;
}

/**
 * The chapter being read: the last chapter whose top has passed the reading bar. Scroll is caught in the capture
 * phase because the shell may scroll an inner pane, not the window.
 */
function useActiveLeaf(enabled: boolean, bar: RefObject<HTMLElement>, deps: unknown[]): string | undefined {
  const [active, setActive] = useState<string | undefined>(undefined);
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const edge = (bar.current?.getBoundingClientRect().bottom ?? 0) + LAND_BELOW_BAR + 12;
      let found: string | undefined;
      document.querySelectorAll<HTMLElement>("[data-leaf]").forEach((el) => {
        if (el.getBoundingClientRect().top <= edge) found = el.dataset.leaf;
      });
      setActive(found);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    measure();
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, bar, ...deps]);
  return enabled ? active : undefined;
}

/** True when the active skin sets light text (a dark page). Read from the skin token, so it follows the theme toggle. */
function useDarkSkin(): boolean {
  const read = () => {
    if (typeof document === "undefined") return true;
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--skin-text-primary").trim();
    const hex = /^#([0-9a-f]{6})$/i.exec(raw)?.[1];
    const rgb = hex ? [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) : (/rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(raw)?.slice(1, 4).map(Number) ?? [255, 255, 255]);
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] > 140;
  };
  const [dark, setDark] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setDark(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-skin", "class", "style"] });
    setDark(read());
    return () => mo.disconnect();
  }, []);
  return dark;
}

const ChapterHeading = ({ chapter, level }: { chapter: BookChapter; level: 2 | 3 }) => {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag className={`infographic-book-lower font-semibold tracking-tight ${level === 2 ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`} style={{ color: INK }}>
      <span className="tabular-nums mr-2" style={{ color: MUTED }}>
        {chapter.number}
      </span>{" "}
      {chapter.title}
    </Tag>
  );
};

const CardTile = ({ placed, onOpen, showWhere }: { placed: Placed; onOpen: (p: Placed) => void; showWhere?: boolean }) => (
  <li>
    <button
      type="button"
      onClick={() => onOpen(placed)}
      data-testid={`book-card-${placed.card.id}`}
      className="group block w-full text-left rounded-xl overflow-hidden transition-transform hover:scale-[1.015] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100"
      style={{ boxShadow: CARD_SHADOW, background: "var(--skin-card-fill, rgba(255,255,255,0.6))" }}
    >
      <CardImage card={placed.card} decorative className="block w-full aspect-[4/5] object-cover" />
      <span className="block p-3">
        <span className="block text-sm font-semibold leading-snug infographic-book-lower" style={{ color: INK }}>
          {placed.card.title}
        </span>
        {placed.card.caption && (
          <span className="block text-xs mt-1 leading-snug" style={{ color: MUTED }}>
            {placed.card.caption}
          </span>
        )}
        {showWhere && (
          <span className="block text-xs mt-2 tabular-nums" style={{ color: MUTED }}>
            {placed.leaf.number} · {placed.leaf.title}
          </span>
        )}
      </span>
    </button>
  </li>
);

const CardGrid = ({ cards, onOpen }: { cards: Placed[]; onOpen: (p: Placed) => void }) => (
  <ul className="list-none p-0 m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
    {cards.map((p) => (
      <CardTile key={p.card.id} placed={p} onOpen={onOpen} />
    ))}
  </ul>
);

/** One chapter: its heading, its note, and its card grid (or a quiet "coming" row). */
const LeafSection = ({ leaf, cards, level, onOpen }: { leaf: BookChapter; cards: Placed[]; level: 2 | 3; onOpen: (p: Placed) => void }) => (
  <section id={leafAnchor(leaf.number)} data-leaf={leaf.number} aria-label={`${leaf.number} ${leaf.title}`} >
    {cards.length > 0 ? (
      <>
        <div className="mb-4">
          <ChapterHeading chapter={leaf} level={level} />
          {leaf.note && (
            <p className="text-sm mt-1" style={{ color: MUTED }}>
              {leaf.note}
            </p>
          )}
        </div>
        <CardGrid cards={cards} onOpen={onOpen} />
      </>
    ) : (
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 opacity-70">
        <ChapterHeading chapter={leaf} level={3} />
        {leaf.note && (
          <span className="text-sm" style={{ color: MUTED }}>
            {leaf.note}
          </span>
        )}
        {leaf.coming && (
          <span className="text-sm italic sm:ml-auto" style={{ color: MUTED }}>
            coming
          </span>
        )}
      </div>
    )}
  </section>
);

/** One slot of the current cut: its heading and the chapters in it, in book order. */
const SlotSection = ({ view, slot, onOpen }: { view: BookView; slot: ViewSlot; onOpen: (p: Placed) => void }) => {
  const isMain = view.id === "main";
  const part = isMain ? chapterOf(slot.key.replace("part-", "")) : undefined;
  const leaves = slot.leaves.map((n) => LEAVES.find((l) => l.number === n)).filter((l): l is BookChapter => !!l);
  // A part that is itself the one chapter (parts 1 and 5) shows as one heading, not a heading over a heading.
  const partIsLeaf = !!part && leaves.length === 1 && leaves[0].number === part.number;
  return (
    <section id={slotAnchor(slot)} aria-label={isMain ? `${part?.number} ${part?.title}` : `${slot.label}: ${slot.hint}`}  data-testid={`book-slot-${slot.key}`}>
      {partIsLeaf ? (
        <LeafSection leaf={leaves[0]} cards={slot.cards} level={2} onOpen={onOpen} />
      ) : (
        <>
          <div className="mb-5">
            {isMain && part ? (
              <ChapterHeading chapter={part} level={2} />
            ) : (
              <h2 className="infographic-book-lower text-2xl sm:text-3xl font-semibold tracking-tight" style={{ color: INK }}>
                {slot.label}
                <span className="block text-base sm:text-lg font-normal mt-0.5" style={{ color: MUTED }}>
                  {slot.hint}
                </span>
              </h2>
            )}
            <p className="text-sm mt-1 tabular-nums" style={{ color: MUTED }}>
              {leaves.length} {leaves.length === 1 ? "chapter" : "chapters"} · {slot.cards.length} cards
            </p>
          </div>
          <div className="space-y-8 sm:pl-6">
            {leaves.map((leaf) => (
              <LeafSection key={leaf.number} leaf={leaf} cards={slot.cards.filter((p) => p.leaf.number === leaf.number)} level={3} onOpen={onOpen} />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

const InfographicBookPage = () => {
  const [params, setParams] = useSearchParams();
  const view = viewFromParam(params.get("view"));
  const cardId = params.get("card");
  const query = params.get("q") ?? "";
  const searching = query.trim().length > 0;
  const where = useMemo(() => (cardId ? locate(view, cardId) : undefined), [view, cardId]);
  const [contentsOpen, setContentsOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const activeLeaf = useActiveLeaf(!searching, barRef, [view.id]);
  const hits = useMemo(() => (searching ? searchCards(query) : []), [searching, query]);
  const counts = useMemo(() => countsByPart(), []);
  const dark = useDarkSkin();

  const update = useCallback(
    (changes: Record<string, string | null>, replace = true) => {
      setParams(
        (cur) => {
          const next = new URLSearchParams(cur);
          for (const [k, v] of Object.entries(changes)) {
            if (v === null || v === "" || (k === "view" && v === "main")) next.delete(k);
            else next.set(k, v);
          }
          return next;
        },
        { replace },
      );
    },
    [setParams],
  );

  // A link with #ch-3.1 or #slot-part-3 lands on that place once the page is in.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) window.setTimeout(() => scrollToAnchor(id), 60);
  }, []);

  // `/` jumps to search, like on every reading site.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const jump = useCallback(
    (id: string) => {
      setContentsOpen(false);
      if (searching) update({ q: null });
      window.setTimeout(() => scrollToAnchor(id), searching ? 80 : 120);
    },
    [searching, update],
  );

  const openCard = useCallback((p: Placed) => update({ card: p.card.id }, false), [update]);
  const goCard = useCallback((p: Placed) => update({ card: p.card.id }), [update]);
  const closeCard = useCallback(() => {
    const leaf = where?.placed.leaf.number;
    update({ card: null });
    if (leaf) window.setTimeout(() => scrollToAnchor(leafAnchor(leaf)), 120);
  }, [update, where]);

  const pickView = useCallback(
    (v: BookView) => {
      update({ view: v.id });
      window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
    },
    [update],
  );

  /** A breadcrumb crumb: the Book goes to the top, a part or chapter to its place. */
  const pickCrumb = useCallback(
    (c: Crumb) => {
      if (where || searching) update({ card: null, q: null });
      if (!c.number) {
        window.setTimeout(() => window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" }), 60);
        return;
      }
      const isPart = !c.number.includes(".");
      const target = isPart && view.id === "main" ? `slot-part-${c.number}` : leafAnchor(isPart ? (LEAVES.find((l) => partNumberOf(l.number) === c.number)?.number ?? c.number) : c.number);
      window.setTimeout(() => scrollToAnchor(target), 120);
    },
    [update, view.id, where, searching],
  );

  // The breadcrumb of the page follows the chapter you are reading.
  const here = activeLeaf ?? (where ? where.placed.leaf.number : undefined);
  const hereCrumbs = breadcrumb(here ? { number: here } : {});
  const hereSlot = here ? slotOfLeaf(view, here) : undefined;
  // In the bar: no "Book" crumb once you are inside it (the Contents button is the book); parts read "Part 3".
  const barCrumbs: Crumb[] = here
    ? hereCrumbs.slice(1).map((c) => (c.number && !c.number.includes(".") ? { ...c, label: `Part ${c.number}` } : c))
    : [{ label: "Book" }];

  const contents = <BookContents view={view} activeLeaf={here} onJump={jump} />;

  return (
    <GameShellV2>
      <ErrorBoundary>
        <div className="infographic-book p-4 sm:p-6 pb-24 lg:p-10 lg:pb-12 max-w-6xl mx-auto">
          <Link to="/game/learn" className="inline-flex items-center gap-1.5 text-sm mb-5 rounded-md hover:underline focus-visible:underline min-h-[44px]" style={{ color: MUTED }}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Learning
          </Link>

          <header className="mb-6">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] infographic-book-lower" style={{ color: INK }}>
              {BOOK_TITLE}
            </h1>
            <p className="mt-3 text-base max-w-xl" style={{ color: MUTED }}>
              {BOOK_CLAIM.claim}
            </p>
            <p className="mt-1 text-sm tabular-nums" style={{ color: MUTED }} data-testid="book-counts">
              {PLACED.length} cards · {counts.length} parts · {LEAVES.length} chapters
            </p>
          </header>

          <div className="flex items-center gap-2">
            <label className="relative flex-1 min-w-0">
              <span className="sr-only">Search the book</span>
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: MUTED }} aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="Search cards (press /)"
                className="w-full h-11 pl-9 pr-10 rounded-full text-base outline-none focus-visible:ring-2"
                style={{ color: INK, background: "var(--skin-input-fill, rgba(255,255,255,0.8))", boxShadow: `0 0 0 1px ${HAIR}` }}
                data-testid="book-search"
                autoComplete="off"
                enterKeyHint="search"
              />
              {searching && (
                <button type="button" onClick={() => update({ q: null })} className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-white/10" style={{ color: INK }} aria-label="Clear search">
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </label>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs flex-shrink-0" style={{ color: MUTED }} id="book-cut-label">
              Cut by
            </span>
            <ViewChips views={VIEWS} active={view} onPick={pickView} />
          </div>

          <div className="mt-3 mb-4">
            <ViewNote view={view} />
          </div>

          {/* Where you are: sticks to the top while you read. Contents, the breadcrumb of the chapter in view, the whole as one bar. */}
          <div
            className="sticky top-0 z-sticky -mx-4 sm:-mx-6 lg:-mx-10 px-4 sm:px-6 lg:px-10 pt-1.5 pb-0.5 mb-6 lg:pr-28"
            style={{ background: dark ? "rgb(10,10,26)" : "rgb(247,249,255)", boxShadow: `0 1px 0 ${HAIR}` }}
            ref={barRef}
            data-book-bar
            data-testid="book-bar"
            role="region"
            aria-label="Where you are in the whole"
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setContentsOpen(true)}
                className="flex-shrink-0 h-11 px-3 rounded-full inline-flex items-center gap-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ background: "var(--skin-cta-bg, #0a1628)", color: "var(--skin-cta-text, #fff)" }}
                aria-label="Contents"
                data-testid="book-contents-open"
              >
                <List className="w-4 h-4" aria-hidden="true" /> Contents
              </button>
              <div className="flex-1 min-w-0" data-testid="book-here">
                {searching ? (
                  <span className="text-sm" style={{ color: MUTED }}>
                    Search results
                  </span>
                ) : (
                  <Breadcrumbs crumbs={barCrumbs} onPick={pickCrumb} compact />
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
                  window.setTimeout(() => searchRef.current?.focus(), 200);
                }}
                className="flex-shrink-0 w-11 h-11 inline-flex items-center justify-center rounded-full hover:bg-white/10 focus-visible:outline focus-visible:outline-2"
                style={{ color: INK }}
                aria-label="Search"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <WhereStrip view={view} activeSlotKey={searching ? undefined : hereSlot?.key} onPick={(s) => jump(slotAnchor(s))} />
          </div>

          <div>
            <div className="min-w-0">
              {searching ? (
                <section aria-label="Search results" data-testid="book-results">
                  <p className="text-sm mb-4" style={{ color: MUTED }} aria-live="polite">
                    {hits.length === 0 ? `Nothing matches “${query.trim()}”. Try one word, or clear the search to read by chapter.` : `${hits.length} ${hits.length === 1 ? "card" : "cards"} for “${query.trim()}”`}
                  </p>
                  <ul className="list-none p-0 m-0 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                    {hits.map((p) => (
                      <CardTile key={p.card.id} placed={p} onOpen={openCard} showWhere />
                    ))}
                  </ul>
                </section>
              ) : (
                <div className="space-y-12">
                  {view.slots.map((slot) => (
                    <SlotSection key={slot.key} view={view} slot={slot} onOpen={openCard} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <DialogPrimitive.Root open={contentsOpen} onOpenChange={setContentsOpen}>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-modal bg-black/50" />
            <DialogPrimitive.Content
              className="infographic-book fixed inset-y-0 left-0 z-modal w-[min(22rem,90vw)] overflow-y-auto p-5 shadow-xl outline-none"
              style={{ background: "#0a1628", "--skin-text-primary": "#f5f1e8", "--skin-text-muted": "rgba(245,241,232,0.78)", "--skin-hairline": "rgba(245,241,232,0.2)", "--skin-accent-gold": "#d4af37" } as CSSProperties}
              aria-describedby={undefined}
              data-testid="book-contents-sheet"
            >
              <div className="flex items-center justify-between mb-4">
                <DialogPrimitive.Title className="text-lg font-semibold" style={{ color: INK }}>
                  Contents
                </DialogPrimitive.Title>
                <DialogPrimitive.Close className="w-11 h-11 inline-flex items-center justify-center rounded-full hover:bg-white/10" style={{ color: INK }} aria-label="Close contents">
                  <X className="w-5 h-5" aria-hidden="true" />
                </DialogPrimitive.Close>
              </div>
              <p className="text-xs mb-4" style={{ color: MUTED }}>
                {view.id === "main" ? "Parts and chapters" : `${view.name}: the same cards, regrouped`}. The number is how many cards.
              </p>
              {contents}
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

        {where && (
          <BookViewer
            where={where}
            onClose={closeCard}
            onGo={goCard}
            onContents={() => {
              closeCard();
              setContentsOpen(true);
            }}
            onCrumb={pickCrumb}
          />
        )}
      </ErrorBoundary>
    </GameShellV2>
  );
};

export default InfographicBookPage;
