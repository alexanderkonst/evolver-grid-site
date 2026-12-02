import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import bookMd from "../../docs/assets/infographics/BOOK.md?raw";
import { LEVEL_LABEL, buildWizard, pathTo } from "@/data/bookWizard";
import type { Wizard, WizardNode } from "@/data/bookWizard";

/**
 * BookWizard: the read-only Wizard of the Book of Psychoactive Infographics (`/book/wizard`).
 * Issue #580 W3 (L3, read-only part). Template: docs/templates/infographic.md + book-change.md v1.
 *
 * Nested navigation by holon level: Book > chapter > section > idea > card. At each level: the claim, its
 * children, its cards, the version and the relations. Data: src/data/bookWizard.ts (BOOK.md's generated idea
 * flow + the reader data); nothing new is stored. There is no "Change this" form yet (W4), no write, no AI call.
 * Hidden: not linked from the game entry, intro, reveal, themes, quiz or map; noindex.
 */

const INK = "#0a1628";
const MUTED = "rgba(26,30,58,0.7)";
const GOLD = "rgba(212,175,55,0.35)";

const href = (id: string) => (id === "book" ? "/book/wizard" : `/book/wizard?at=${encodeURIComponent(id)}`);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block rounded-full px-2 py-0.5 text-xs" style={{ background: "rgba(10,22,40,0.07)", color: MUTED }}>
    {children}
  </span>
);

/** What a node is called in a list: "3.2 Choosing your client", a card's title, an idea's claim. */
const nameOf = (n: WizardNode) => (n.level === "chapter" || n.level === "section" ? `${n.id} ${n.title}` : n.title);

const NodeLink = ({ node }: { node: WizardNode }) => (
  <Link to={href(node.id)} className="underline-offset-2 hover:underline focus-visible:underline" style={{ color: INK }}>
    {nameOf(node)}
  </Link>
);

const Crumbs = ({ wizard, id }: { wizard: Wizard; id: string }) => {
  const path = pathTo(wizard, id);
  return (
    <nav aria-label="Where you are" className="text-sm mb-6">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 list-none p-0 m-0" style={{ color: MUTED }}>
        {path.map((pid, i) => {
          const n = wizard.nodes[pid];
          const label = n.level === "book" ? "Book" : n.level === "idea" ? "Idea" : n.level === "card" ? n.title : nameOf(n);
          return (
            <li key={pid} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">›</span>}
              {i === path.length - 1 ? (
                <span aria-current="page" style={{ color: INK }}>
                  {label}
                </span>
              ) : (
                <Link to={href(pid)} className="hover:underline focus-visible:underline">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-8" aria-label={title}>
    <h2 className="text-sm font-semibold uppercase tracking-wide mb-3" style={{ color: MUTED }}>
      {title}
    </h2>
    {children}
  </section>
);

const NodeView = ({ wizard, node }: { wizard: Wizard; node: WizardNode }) => {
  const children = node.children.map((c) => wizard.nodes[c]);
  const showCardGrid = node.level !== "card" && node.cards.length > 0;
  const ownVersion = node.version
    ? node.level === "book"
      ? `Book ${node.version} · ${wizard.date}`
      : `Card ${node.version}`
    : `No version of its own: part of Book ${wizard.version}`;

  return (
    <article>
      <p className="text-sm mb-2" style={{ color: MUTED }}>
        {LEVEL_LABEL[node.level]}
        {node.level !== "book" && node.level !== "idea" && node.level !== "card" ? ` ${node.id}` : ""}
      </p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">{node.level === "idea" ? node.claim : node.title}</h1>
      {node.note && (
        <p className="mt-1 text-sm" style={{ color: MUTED }}>
          {node.note}
        </p>
      )}

      <Section title="Claim">
        <p className="text-lg leading-snug max-w-2xl">{node.claim}</p>
        <p className="mt-2 flex flex-wrap items-center gap-2">
          {node.claimStatus && <Badge>{node.claimStatus === "signed" ? "signed" : "draft: not yet signed by Sasha"}</Badge>}
          {node.inherited && <Badge>from its section</Badge>}
          {node.unpublished && <Badge>card not in the Book yet</Badge>}
          {node.coming && <Badge>coming</Badge>}
        </p>
      </Section>

      <Section title="Version">
        <p className="text-base">
          {ownVersion}
          {node.status && <> · {node.status}</>}
        </p>
      </Section>

      {node.level === "card" && node.image && (
        <Section title="Card">
          <figure className="m-0">
            <img
              src={node.image}
              alt={node.caption ? `${node.title}. ${node.caption}` : node.title}
              loading="lazy"
              className="block w-full max-w-md rounded-xl bg-white/60"
              style={{ boxShadow: `0 8px 24px -12px rgba(10,22,40,0.18), 0 0 0 1px ${GOLD}` }}
            />
            {node.caption && (
              <figcaption className="mt-2 text-sm max-w-md" style={{ color: MUTED }}>
                {node.caption}
              </figcaption>
            )}
          </figure>
        </Section>
      )}

      {children.length > 0 && (
        <Section title={`Inside (${children.length})`}>
          <ul className="list-none p-0 m-0 space-y-2">
            {children.map((c) => (
              <li key={c.id} className="rounded-lg p-3" style={{ boxShadow: `0 0 0 1px ${GOLD}` }}>
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-xs uppercase tracking-wide" style={{ color: MUTED }}>
                    {LEVEL_LABEL[c.level]}
                  </span>
                  <NodeLink node={c} />
                  {c.cards.length > 0 && c.level !== "card" && (
                    <span className="text-xs" style={{ color: MUTED }}>
                      {c.cards.length} {c.cards.length === 1 ? "card" : "cards"}
                    </span>
                  )}
                </div>
                {c.level !== "idea" && c.level !== "card" && <p className="text-sm mt-1">{c.claim}</p>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {showCardGrid && (
        <Section title={`Cards (${node.cards.length})`}>
          <ul className="list-none p-0 m-0 grid grid-cols-2 md:grid-cols-4 gap-3">
            {node.cards.map((card) => (
              <li key={card.id}>
                <Link to={href(`card:${card.id}`)} className="block rounded-lg overflow-hidden bg-white/60 focus-visible:outline focus-visible:outline-2" style={{ boxShadow: `0 0 0 1px ${GOLD}` }}>
                  <img src={card.image} alt="" loading="lazy" decoding="async" className="block w-full aspect-[4/5] object-cover" />
                  <span className="block p-2 text-xs leading-snug">
                    <span className="font-semibold">{card.id}</span> · {card.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Relations">
        {node.relations.length === 0 && node.relatedBy.length === 0 ? (
          <p className="text-sm" style={{ color: MUTED }}>
            None stated.
          </p>
        ) : (
          <ul className="list-none p-0 m-0 space-y-1 text-sm">
            {node.relations.map((r) => (
              <li key={`to-${r.kind}-${r.to}`}>
                {r.kind} →{" "}
                {wizard.nodes[r.to] ? <NodeLink node={wizard.nodes[r.to]} /> : r.label}
              </li>
            ))}
            {node.relatedBy.map((r) => (
              <li key={`by-${r.kind}-${r.from}`}>
                <span style={{ color: MUTED }}>{r.kind} ← </span>
                <NodeLink node={wizard.nodes[r.from]} />
              </li>
            ))}
          </ul>
        )}
      </Section>
    </article>
  );
};

const BookWizard = () => {
  const [params] = useSearchParams();
  const wizard = useMemo(() => buildWizard(bookMd), []);
  const asked = params.get("at") ?? "book";
  const node = wizard.nodes[asked] ?? wizard.nodes[wizard.rootId];

  return (
    <div className="min-h-screen" style={{ background: "#faf7f0", color: INK }}>
      <Helmet>
        <title>Book Wizard (read-only)</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <ErrorBoundary>
        <main className="max-w-3xl mx-auto p-6 pb-24 lg:p-10">
          <p className="text-xs mb-4" style={{ color: MUTED }}>
            Book Wizard · read-only · Book {wizard.version}
          </p>
          <Crumbs wizard={wizard} id={node.id} />
          {asked !== node.id && (
            <p role="status" className="mb-6 text-sm" style={{ color: MUTED }}>
              “{asked}” is not in the Book. Showing the Book.
            </p>
          )}
          <NodeView wizard={wizard} node={node} />
        </main>
      </ErrorBoundary>
    </div>
  );
};

export default BookWizard;
