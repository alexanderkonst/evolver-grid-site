import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import { BOOK_CHAPTERS, BOOK_CLAIM, BOOK_TITLE } from "@/data/infographicBook";
import bookMd from "../../../docs/assets/infographics/BOOK.md?raw";
import { buildBookWizardTree, parseBookVersion, pathTo } from "@/lib/bookWizardTree";
import type { WizardNode } from "@/lib/bookWizardTree";

/**
 * BookWizard: the read-only holon navigator of the Book at /book/wizard (issue #646, W3 of epic #580).
 *
 * Walk the Book by level: Book > chapter > section > idea > card. At each level: the claim, the children,
 * the cards beneath (what a change here would touch), the version and the relations. Nothing is written
 * and nothing is asked of an AI: no forms, no network. Not linked from the game, the intro, the reveal,
 * the themes, the quiz or the map; it is reached by its address. The place of the node is in the URL
 * (`?n=ch:3.2`) so a view can be shared.
 */

const INK = "#0a1628";
const MUTED = "rgba(26,30,58,0.7)";
const LEVEL_LABEL: Record<WizardNode["level"], string> = {
  book: "Book",
  chapter: "Chapter",
  section: "Section",
  idea: "Idea",
  card: "Card",
};
const CHILD_LABEL: Record<WizardNode["level"], string> = {
  book: "Chapters",
  chapter: "Sections and ideas",
  section: "Ideas",
  idea: "Cards",
  card: "",
};
const KIND_LABEL = { supports: "supports", contrasts: "contrasts with", precedes: "comes before", "example-of": "is an example of" } as const;

const claimTag = (status?: string) => (status === "signed" ? "signed" : status ? "draft, not yet signed" : undefined);

const Row = ({ node }: { node: WizardNode }) => (
  <li>
    <Link
      to={`?n=${encodeURIComponent(node.id)}`}
      className="block rounded-lg px-3 py-2 hover:bg-black/5 focus-visible:outline focus-visible:outline-2"
      data-testid={`wizard-child-${node.id}`}
    >
      <span className="text-xs uppercase tracking-wide" style={{ color: MUTED }}>
        {LEVEL_LABEL[node.level]}
        {node.number ? ` ${node.number}` : ""}
        {node.status ? ` · ${node.status}${node.version ? ` ${node.version}` : ""}` : ""}
        {node.coming ? " · coming" : ""}
      </span>
      <span className="block font-medium" style={{ color: INK }}>
        {node.title}
      </span>
      {node.level !== "idea" && node.claim && (
        <span className="block text-sm" style={{ color: MUTED }}>
          {node.claim}
        </span>
      )}
      {node.level !== "card" && (
        <span className="block text-xs" style={{ color: MUTED }}>
          {node.cardIds.length} card{node.cardIds.length === 1 ? "" : "s"}
        </span>
      )}
    </Link>
  </li>
);

const Detail = ({ node }: { node: WizardNode }) => {
  const tag = claimTag(node.claimStatus);
  return (
    <section aria-label="This node" className="rounded-xl bg-white/70 p-5" style={{ boxShadow: "0 0 0 1px rgba(212,175,55,0.3)" }}>
      <p className="text-xs uppercase tracking-wide" style={{ color: MUTED }}>
        {LEVEL_LABEL[node.level]}
        {node.number ? ` ${node.number}` : ""}
      </p>
      <h2 className="text-2xl font-semibold mt-1" style={{ color: INK }}>
        {node.title}
      </h2>
      {node.note && (
        <p className="text-sm mt-1" style={{ color: MUTED }}>
          {node.note}
        </p>
      )}
      <dl className="mt-4 grid gap-3 text-sm">
        <div>
          <dt className="font-semibold">Claim</dt>
          <dd data-testid="wizard-claim">
            {node.claim ?? "No claim in book.yaml."}
            {node.claim && tag && <span style={{ color: MUTED }}> ({tag})</span>}
          </dd>
        </div>
        {(node.status || node.version) && (
          <div>
            <dt className="font-semibold">Version</dt>
            <dd>{[node.status, node.version].filter(Boolean).join(" ")}</dd>
          </div>
        )}
        {node.caption && (
          <div>
            <dt className="font-semibold">Caption</dt>
            <dd>{node.caption}</dd>
          </div>
        )}
        <div>
          <dt className="font-semibold">Relations</dt>
          <dd>
            {node.relations.length === 0 ? (
              "none"
            ) : (
              <ul className="list-none p-0 m-0">
                {node.relations.map((r) => (
                  <li key={`${r.direction}-${r.kind}-${r.number}`}>
                    {r.direction === "out" ? `${KIND_LABEL[r.kind]} ` : `${r.number} ${r.title} ${KIND_LABEL[r.kind]} this`}
                    {r.direction === "out" && (
                      <Link to={`?n=${encodeURIComponent(`ch:${r.number}`)}`} className="underline">
                        {r.number} {r.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </dd>
        </div>
        {node.level !== "card" && (
          <div>
            <dt className="font-semibold">A change here would touch</dt>
            <dd data-testid="wizard-touch">
              {node.cardIds.length} card{node.cardIds.length === 1 ? "" : "s"}
              {node.cardIds.length > 0 && (
                <span className="block text-xs break-words" style={{ color: MUTED }}>
                  {node.cardIds.join(", ")}
                </span>
              )}
            </dd>
          </div>
        )}
      </dl>
      {node.image && (
        <img src={node.image} alt={node.title} className="mt-4 w-full max-w-xs rounded-lg" loading="lazy" />
      )}
    </section>
  );
};

const BookWizard = () => {
  const [params] = useSearchParams();
  const tree = useMemo(
    () => buildBookWizardTree(BOOK_TITLE, BOOK_CHAPTERS, BOOK_CLAIM, parseBookVersion(bookMd)),
    [],
  );
  const wanted = params.get("n") ?? "book";
  const node = tree.byId.get(wanted) ?? tree.root;
  const trail = pathTo(tree, node.id);
  const childLabel = CHILD_LABEL[node.level];

  return (
    <ErrorBoundary>
      <main className="max-w-4xl mx-auto p-6 pb-24" style={{ color: INK }}>
        <Helmet>
          <title>Book navigator</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <p className="text-sm mb-2" style={{ color: MUTED }}>
          Book navigator · read only
        </p>
        <nav aria-label="Where you are" className="text-sm mb-6 flex flex-wrap gap-x-2">
          {trail.map((n, i) => (
            <span key={n.id}>
              {i > 0 && <span aria-hidden="true">› </span>}
              {i === trail.length - 1 ? (
                <span aria-current="page" className="font-medium">
                  {n.level === "book" ? "Book" : n.number ?? n.title}
                </span>
              ) : (
                <Link to={n.id === "book" ? "?" : `?n=${encodeURIComponent(n.id)}`} className="underline">
                  {n.level === "book" ? "Book" : n.number ?? n.title}
                </Link>
              )}
            </span>
          ))}
        </nav>

        <Detail node={node} />

        {node.children.length > 0 && (
          <section aria-label={childLabel} className="mt-8">
            <h3 className="text-lg font-semibold mb-2">{childLabel}</h3>
            <ul className="list-none p-0 m-0 divide-y divide-black/10">
              {node.children.map((c) => (
                <Row key={c.id} node={c} />
              ))}
            </ul>
          </section>
        )}
      </main>
    </ErrorBoundary>
  );
};

export default BookWizard;
