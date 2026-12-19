import { useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, List, X } from "lucide-react";
import type { BookCard } from "@/data/infographicBook";
import { breadcrumb, chapterStep } from "@/lib/infographicBookNav";
import type { Crumb, Placed, Whereabouts } from "@/lib/infographicBookNav";
import { Breadcrumbs, WhereStrip } from "./BookNav";

const SWIPE_PX = 50;
const MUTED = "var(--skin-text-muted, rgba(26,30,58,0.7))";

/** A card image that never shows the browser's broken-image icon: on error it shows the title. */
export const CardImage = ({ card, className, eager, decorative }: { card: BookCard; className?: string; eager?: boolean; decorative?: boolean }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`flex items-center justify-center p-4 text-center text-sm infographic-book-lower ${className ?? ""}`} style={{ color: MUTED, background: "rgba(10,22,40,0.05)" }}>
        {card.title}
      </div>
    );
  }
  return (
    <img
      src={card.image}
      alt={decorative ? "" : card.caption ? `${card.title}. ${card.caption}` : card.title}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

const navBtn =
  "flex-shrink-0 w-11 h-11 rounded-full inline-flex items-center justify-center text-white bg-white/10 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:opacity-25 disabled:pointer-events-none transition-colors";

/**
 * The card, full screen, with the whole book around it: breadcrumb (tap a part or chapter to go back there),
 * "n / total" in the current cut, the strip of the cut with this card's place, prev / next card, prev / next chapter,
 * Contents. Keys: ← → card, [ ] chapter. Swipe left / right.
 */
export const BookViewer = ({
  where,
  onClose,
  onGo,
  onContents,
  onCrumb,
}: {
  where: Whereabouts;
  onClose: () => void;
  onGo: (target: Placed) => void;
  onContents: () => void;
  onCrumb: (crumb: Crumb) => void;
}) => {
  const { placed, view, slot, prev, next } = where;
  const { card } = placed;
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prevChapter = chapterStep(view, card.id, -1);
  const nextChapter = chapterStep(view, card.id, 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prev) onGo(prev);
      else if (e.key === "ArrowRight" && next) onGo(next);
      else if (e.key === "[" && prevChapter) onGo(prevChapter);
      else if (e.key === "]" && nextChapter) onGo(nextChapter);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, prevChapter, nextChapter, onGo]);

  // Warm the neighbours so stepping does not flash.
  useEffect(() => {
    for (const n of [prev, next]) if (n) new Image().src = n.card.image;
  }, [prev, next]);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const s = touchStart.current;
    touchStart.current = null;
    if (!s) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) {
      const target = dx < 0 ? next : prev;
      if (target) onGo(target);
    }
  };

  const crumbs = breadcrumb({ cardId: card.id }).map((c, i) => (i === 0 ? { ...c, label: "Book" } : c));
  const title = `${placed.leaf.number} ${placed.leaf.title}, card ${placed.inLeaf} of ${placed.leaf.cards.length}`;

  return (
    <DialogPrimitive.Root open onOpenChange={(o) => !o && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-modal bg-black/90" />
        <DialogPrimitive.Content
          ref={contentRef}
          className="infographic-book-viewer fixed inset-0 z-modal flex flex-col text-white outline-none bg-black/95"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            contentRef.current?.focus();
          }}
          aria-describedby={undefined}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          data-testid="book-viewer"
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>

          <div className="flex items-start justify-between gap-3 px-4 pt-3">
            <Breadcrumbs crumbs={crumbs} onPick={onCrumb} tone="light" />
            <DialogPrimitive.Close className={navBtn} aria-label="Close">
              <X className="w-5 h-5" aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>

          <div className="px-4 pt-1 flex items-center justify-between gap-3">
            <div className="text-xs text-white/70 tabular-nums" aria-live="polite" data-testid="book-viewer-position">
              <div>
                Card {placed.inLeaf} of {placed.leaf.cards.length} in this chapter
              </div>
              <div>
                {where.position} / {where.total} in {view.id === "main" ? "the book" : `cut ${view.id}: ${slot.label}`}
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0" role="group" aria-label="Chapters">
              <button type="button" className={navBtn} onClick={() => prevChapter && onGo(prevChapter)} disabled={!prevChapter} aria-label="Previous chapter" title="Previous chapter  [">
                <ChevronsLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button type="button" className={navBtn} onClick={() => nextChapter && onGo(nextChapter)} disabled={!nextChapter} aria-label="Next chapter" title="Next chapter  ]">
                <ChevronsRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="px-4">
            <WhereStrip view={view} activeSlotKey={slot.key} progress={where.inSlot / where.slotTotal} tone="light" />
          </div>

          <div className="flex-1 min-h-0 flex items-center gap-2 px-2 sm:px-4">
            <button type="button" className={`${navBtn} hidden sm:inline-flex`} onClick={() => prev && onGo(prev)} disabled={!prev} aria-label="Previous card">
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <div className="flex-1 min-w-0 h-full flex items-center justify-center">
              <CardImage key={card.id} card={card} eager decorative className="max-h-full max-w-full w-auto h-auto object-contain select-none rounded-md" />
            </div>
            <button type="button" className={`${navBtn} hidden sm:inline-flex`} onClick={() => next && onGo(next)} disabled={!next} aria-label="Next card">
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <div className="px-4 pt-2 pb-4 text-center">
            <div className="text-base font-semibold infographic-book-lower">{card.title}</div>
            {card.caption && <p className="text-sm text-white/75 mt-1 max-w-xl mx-auto">{card.caption}</p>}
            <div className="flex items-center justify-center gap-3 sm:gap-4 mt-3" role="group" aria-label="Move through the book">
              <button type="button" className={`${navBtn} sm:hidden`} onClick={() => prev && onGo(prev)} disabled={!prev} aria-label="Previous card">
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
              <button type="button" onClick={onContents} className="h-11 px-4 rounded-full inline-flex items-center gap-2 text-sm bg-white/10 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label="Contents">
                <List className="w-4 h-4" aria-hidden="true" /> Contents
              </button>
              <button type="button" className={`${navBtn} sm:hidden`} onClick={() => next && onGo(next)} disabled={!next} aria-label="Next card">
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
