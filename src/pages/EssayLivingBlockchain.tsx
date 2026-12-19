/**
 * /essays/living-blockchain — public essay (Sasha 2026-12-17: «please write and publish an article that describes this»).
 * Source of truth: docs/08-content/essays/living_blockchain_of_evolution.md (rendered as is, front matter stripped).
 */
import { useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";
import raw from "../../docs/08-content/essays/living_blockchain_of_evolution.md?raw";
import "./HolomapView.css";

export const ESSAY_BODY = raw.replace(/^---[\s\S]*?---\s*/, "");

export default function EssayLivingBlockchain() {
  useEffect(() => {
    document.title = "A living blockchain of evolution · Aleksandr Konstantinov";
  }, []);
  return (
    <main className="hm hm-essay">
      <article>
        <ReactMarkdown>{ESSAY_BODY}</ReactMarkdown>
      </article>
      <p className="hm-foot">
        <Link to="/holomaps">Holomaps</Link> · <Link to="/etalon">Etalon</Link> · <Link to="/">Find your top talent</Link>
      </p>
    </main>
  );
}
