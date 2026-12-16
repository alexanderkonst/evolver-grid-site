import SEO from "@/components/SEO";
import Door from "@/components/doors/Door";
import RabbitHole, { type HoleNode } from "@/components/doors/RabbitHole";
import OtherDoors from "@/components/doors/OtherDoors";
import "@/components/doors/doors.css";
import "./TheoryPage.css";

/**
 * TheoryPage: door 1 of the six (issue #699). Route: /theory (public, no auth, no DB, no AI calls,
 * no game shell). English only, like /etalon.
 *
 * Face: Collaborative Theory of Everything = sector 1 of docs/core/project-map.md (layers 1.1 onward).
 * Shape: docs/templates/meta-template.md §9a (the door and its rabbit hole);
 * reference rendering docs/specs/door-rabbit-hole/demo.html.
 *
 * Copy sources (nothing here is invented; every line below traces to one of these):
 *   - docs/core/project-map.md sector 1 (1.1 to 1.8)
 *   - docs/core/etalon.md Level 3, row 1: etalon = the universal etalon (self-relation);
 *     calibration = formalization, taxonomies, the knowledge graph;
 *     attunement = modular applied theories, research collaboration
 *   - docs/01-vision/universal_ontology_formalization.md (structure: the method, the types and
 *     registers, the open seams, the licence) and docs/01-vision/README.md (the naming rule)
 *   - the constellation of applied theories as already published on /etalon (step 07, "Built on")
 *
 * The page does not claim a finished theory of everything. The source says: «None of these files
 * calls itself a theory of everything. That name is earned when the theory predicts something that
 * can be checked.» The breakthrough claimed is in HOW the theory is built: open, registered,
 * modular, collaborative.
 *
 * Licence of the ontology: CC BY-NC-SA 4.0.
 * Templates followed: meta-template §9a + site-routing-change (new route) + module-form §12 (landing copy law).
 */

const TITLE = "Theory: a collaborative theory of everything";
const DESCRIPTION =
  "A theory of everything built together, one module at a time: open, every claim registered, applied theories as modules.";

const REPO = "https://github.com/alexanderkonst/evolver-grid-site/blob/main/docs";
const FORMALIZATION = `${REPO}/01-vision/universal_ontology_formalization.md`;
const VISION_README = `${REPO}/01-vision/README.md`;
const PROJECT_MAP = `${REPO}/core/project-map.md`;
const APPLICATION_LAYER = `${REPO}/01-vision/phase_shift_technology_library.md`;
const LICENCE = "https://creativecommons.org/licenses/by-nc-sa/4.0/";
// The same public conversation channel the site already uses (/products closing, /collective).
const JOIN = "https://t.me/integralevolution";

const HOLE: HoleNode = {
  title: "Hero's Journey to a theory of everything built together",
  cards: [
    {
      title: "Start from one invariant",
      body: "At the root sits one primary invariant: the universal etalon, and the self-relation through which a whole keeps its identity while its presentation changes.",
      action: { label: "Read Step 1", href: FORMALIZATION, external: true },
    },
    {
      title: "Formalize it",
      body: "Every insight is translated into mathematics and physics, step by step. Every step is typed, and every claim carries a register: established, mapping, postulate or open.",
      kids: {
        title: "How a step is made",
        cards: [
          {
            title: "Translate",
            body: "State the insight as a mathematical object or relation.",
            action: { label: "See the method", href: FORMALIZATION, external: true },
          },
          {
            title: "Derive",
            body: "Where the object allows, derive physics from it.",
            action: { label: "See the method", href: FORMALIZATION, external: true },
          },
          {
            title: "Check",
            body: "Compare with existing results: the theorem or measurement it matches, contradicts or refines. Cite the source.",
            action: { label: "See the method", href: FORMALIZATION, external: true },
          },
          {
            title: "Apply",
            body: "Name the application hook or a testable prediction. A pass that yields nothing is recorded as open, not skipped silently.",
            action: { label: "See the method", href: FORMALIZATION, external: true },
          },
        ],
      },
    },
    {
      title: "Map the fields of knowledge",
      body: "A holonic taxonomy of the fields of knowledge, taxonomies and evolutionary maps of primitives, and a knowledge graph to learn from.",
      action: { label: "See the map", href: PROJECT_MAP, external: true },
    },
    {
      title: "Grow modular applied theories",
      body: "From the same root, applied theories grow as modules: applied business building, AI development, evolutionary holonic linguistics, strategic holonavigation, and others.",
      action: { label: "Read the application layer", href: APPLICATION_LAYER, external: true },
    },
    {
      title: "Build it together",
      body: "The formalization is public as an open diary of the search. Each part ends with its open seams, and those seams are the next tasks.",
      action: { label: "Join the collaboration", href: JOIN, external: true },
    },
  ],
};

const HOW_BUILT: { title: string; body: string }[] = [
  {
    title: "Built in the open",
    body: "The formalization is public as an open diary of the search, not a proof.",
  },
  {
    title: "Every claim carries its register",
    body: "Established, mapping, postulate or open. A mapping is a correspondence, not a proof, and it never upgrades to established by repetition.",
  },
  {
    title: "Checked before it is called a result",
    body: "Every number or sign the draft derives passes three questions first: unused constants, input check, hand count. The answers are written next to it.",
  },
  {
    title: "The name is earned",
    body: "None of these files calls itself a theory of everything. That name is earned when the theory predicts something that can be checked.",
  },
];

export default function TheoryPage() {
  return (
    <main className="th">
      <SEO title={TITLE} description={DESCRIPTION} path="/theory" />

      <Door
        name="Theory"
        fn="A theory of everything built together, one module at a time."
        action={{ label: "Join the collaboration", href: JOIN, external: true }}
        holeId="th-hole"
        arrowLabel="Into the rabbit hole: the journey to a theory built together"
        image="hexagram"
      />

      <RabbitHole id="th-hole" root={HOLE} />

      <section className="th-sec" aria-labelledby="th-how">
        <div className="th-wrap">
          <h2 id="th-how">How this theory is built</h2>
          <ul className="th-list">
            {HOW_BUILT.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="th-note">
            Read how the three layers fit, vision, theory and application, in the{" "}
            <a href={VISION_README} target="_blank" rel="noopener noreferrer">vision README</a>.
          </p>
        </div>
      </section>

      <OtherDoors current="theory" />

      <section className="th-sec th-close" aria-labelledby="th-close-h">
        <div className="th-wrap">
          <h2 id="th-close-h">Bring your field</h2>
          <p className="th-lede">Research collaboration is part of the theory's own map: the people who read it, check it and extend it.</p>
          <a className="door__cta" href={JOIN} target="_blank" rel="noopener noreferrer">Join the collaboration</a>
          <p className="th-licence">
            © 2026 Alexander Konstantinov. The universal ontology and its formalization are licensed{" "}
            <a href={LICENCE} target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
