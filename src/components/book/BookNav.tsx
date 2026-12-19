import type { ReactNode } from "react";
import type { BookView, Crumb, ViewSlot } from "@/lib/infographicBookNav";
import { LEAVES, chapterOf, leafAnchor, slotAnchor } from "@/lib/infographicBookNav";

/**
 * The navigation pieces of the Book reader (spec docs/specs/infographics-book/release.md §4):
 * view chips, contents, the "where am I in the whole" strip, breadcrumbs. Presentational: the page owns the state.
 */

const INK = "var(--skin-text-primary, #0a1628)";
const MUTED = "var(--skin-text-muted, rgba(26,30,58,0.7))";
const GOLD = "var(--skin-accent-gold, #d4af37)";
const HAIR = "var(--skin-hairline, rgba(10,22,40,0.16))";
const TRACK = "color-mix(in srgb, var(--skin-text-primary, #0a1628) 16%, transparent)";
const TRACK_ON = "color-mix(in srgb, var(--skin-text-primary, #0a1628) 28%, transparent)";

const KIND_LABEL: Record<BookView["kind"], string> = {
  main: "the book's own cut",
  semantic: "a proposed reading",
  sitting: "a reading in sittings",
};

/** One chip per cut: the book, then the prisms 2, 3, 4, 6, 7, 12. A view of the same cards, never a copy. */
export const ViewChips = ({ views, active, onPick }: { views: readonly BookView[]; active: BookView; onPick: (view: BookView) => void }) => (
  <div role="group" aria-label="Cut of the book" className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
    {views.map((v) => {
      const on = v.id === active.id;
      return (
        <button
          key={v.id}
          type="button"
          aria-pressed={on}
          title={v.name}
          data-testid={`book-view-${v.id}`}
          onClick={() => onPick(v)}
          className="flex-shrink-0 min-w-[2.75rem] h-11 px-3 rounded-full text-sm font-medium tabular-nums transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={on ? { background: "var(--skin-cta-bg, #0a1628)", color: "var(--skin-cta-text, #fff)", boxShadow: `0 0 0 1px ${HAIR}` } : { background: "var(--skin-card-fill, rgba(255,255,255,0.7))", color: INK, boxShadow: `0 0 0 1px ${HAIR}` }}
        >
          {v.id === "main" ? "Book" : v.id}
        </button>
      );
    })}
  </div>
);

export const ViewNote = ({ view }: { view: BookView }) => (
  <p className="text-sm" style={{ color: MUTED }} data-testid="book-view-note">
    <span className="font-medium" style={{ color: INK }}>
      {view.name}
    </span>{" "}
    · {view.slots.length} {view.id === "main" ? "parts" : "slots"} · {KIND_LABEL[view.kind]}. {view.blurb}
    {view.kind !== "main" && " Same cards, regrouped."}
  </p>
);

/**
 * Where am I in the whole: the view's slots as one bar, widths by card count. The slot you are in is dark;
 * inside a viewer its fill shows how far through the slot you are.
 */
export const WhereStrip = ({
  view,
  activeSlotKey,
  progress,
  onPick,
  tone = "ink",
}: {
  view: BookView;
  activeSlotKey?: string;
  /** 0..1 inside the active slot (viewer only). */
  progress?: number;
  onPick?: (slot: ViewSlot) => void;
  tone?: "ink" | "light";
}) => {
  const light = tone === "light";
  const total = view.slots.reduce((n, s) => n + s.cards.length, 0) || 1;
  return (
    <ol className="flex w-full gap-[3px] list-none p-0 m-0" aria-label={`${view.name}: ${view.slots.length} ${view.id === "main" ? "parts" : "slots"}`} data-testid="book-where-strip">
      {view.slots.map((s) => {
        const on = s.key === activeSlotKey;
        const body = (
          <span className="relative block h-2.5 rounded-sm overflow-hidden" style={{ background: light ? "rgba(255,255,255,0.18)" : on ? TRACK_ON : TRACK }}>
            <span
              className="absolute inset-y-0 left-0 block"
              style={{ width: on ? (progress === undefined ? "100%" : `${Math.max(4, progress * 100)}%`) : "0%", background: on ? (light ? "#fff" : INK) : "transparent" }}
            />
          </span>
        );
        return (
          <li key={s.key} style={{ flexGrow: s.cards.length / total, flexBasis: 0, minWidth: 8 }} data-active={on || undefined}>
            {onPick ? (
              <button type="button" onClick={() => onPick(s)} className="block w-full py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1" aria-label={`${s.label}: ${s.hint}, ${s.cards.length} cards`} aria-current={on ? "location" : undefined}>
                {body}
              </button>
            ) : (
              <span className="block w-full py-2" aria-hidden="true">
                {body}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
};

/** Breadcrumb. `onPick` gets the part or chapter number; the Book crumb has none. */
export const Breadcrumbs = ({ crumbs, onPick, tone = "ink", trailing, compact }: { crumbs: Crumb[]; onPick: (crumb: Crumb) => void; tone?: "ink" | "light"; trailing?: ReactNode; compact?: boolean }) => {
  const color = tone === "light" ? "rgba(255,255,255,0.82)" : MUTED;
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className={`flex items-center gap-x-1.5 gap-y-0.5 list-none p-0 m-0 text-sm ${compact ? "flex-nowrap overflow-hidden whitespace-nowrap" : "flex-wrap"}`} style={{ color }}>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1 && !trailing;
          return (
            <li key={`${c.number ?? "book"}-${i}`} className={`flex items-center gap-1.5 ${last && compact ? "min-w-0 flex-shrink" : compact ? "flex-shrink-0" : "min-w-0"}`}>
              {i > 0 && <span aria-hidden="true">›</span>}
              {last ? (
                <span aria-current="page" className="font-medium truncate" style={{ color: tone === "light" ? "#fff" : INK }}>
                  {c.label}
                </span>
              ) : (
                <button type="button" onClick={() => onPick(c)} className="truncate max-w-[16rem] hover:underline focus-visible:underline text-left">
                  {c.label}
                </button>
              )}
            </li>
          );
        })}
        {trailing}
      </ol>
    </nav>
  );
};

/**
 * The contents: the whole holarchy, nested, with counts. In the main cut it is parts › chapters; in a prism it is
 * the slots › the chapters inside them. The chapter you are in is marked.
 */
export const BookContents = ({
  view,
  activeLeaf,
  onJump,
}: {
  view: BookView;
  activeLeaf?: string;
  onJump: (anchorId: string) => void;
}) => (
  <nav aria-label="Contents" data-testid="book-contents">
    <ol className="list-none p-0 m-0 space-y-3">
      {view.slots.map((slot) => {
        const partNo = view.id === "main" ? slot.key.replace("part-", "") : undefined;
        const part = partNo ? chapterOf(partNo) : undefined;
        const slotOn = slot.leaves.includes(activeLeaf ?? "");
        return (
          <li key={slot.key}>
            <button
              type="button"
              onClick={() => onJump(slotAnchor(slot))}
              className="w-full flex items-baseline justify-between gap-3 text-left py-1.5 rounded-md focus-visible:outline focus-visible:outline-2"
              style={{ color: INK, fontWeight: slotOn ? 700 : 600 }}
              aria-current={slotOn && slot.leaves.length === 1 ? "location" : undefined}
            >
              <span className="min-w-0">
                <span className="tabular-nums mr-1.5" style={{ color: MUTED }}>
                  {part ? part.number : slot.label}
                </span>
                {part ? <span className="infographic-book-lower">{part.title}</span> : <span className="text-sm font-normal block" style={{ color: MUTED }}>{slot.hint}</span>}
              </span>
              <span className="text-xs tabular-nums flex-shrink-0" style={{ color: MUTED }}>
                {slot.cards.length}
              </span>
            </button>
            {/* A part that is itself the only chapter (parts 1 and 5) has no list below it. */}
            {!(part && slot.leaves.length === 1 && slot.leaves[0] === part.number) && (
              <ol className="list-none p-0 m-0 ml-2 pl-3 border-l" style={{ borderColor: HAIR }}>
                {slot.leaves.map((n) => {
                  const ch = LEAVES.find((l) => l.number === n);
                  if (!ch) return null;
                  const on = n === activeLeaf;
                  return (
                    <li key={n}>
                      <button
                        type="button"
                        onClick={() => onJump(leafAnchor(n))}
                        aria-current={on ? "location" : undefined}
                        className="w-full flex items-baseline justify-between gap-3 text-left py-1 text-sm rounded-md focus-visible:outline focus-visible:outline-2"
                        style={{ color: on ? INK : MUTED, fontWeight: on ? 700 : 400, boxShadow: on ? `inset 2px 0 0 ${GOLD}` : undefined, paddingLeft: on ? 8 : 0 }}
                      >
                        <span className="min-w-0">
                          <span className="tabular-nums mr-1.5">{ch.number}</span>
                          <span className="infographic-book-lower">{ch.title}</span>
                          {ch.coming && <span className="italic"> · coming</span>}
                        </span>
                        <span className="text-xs tabular-nums flex-shrink-0">{ch.cards.length || ""}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
