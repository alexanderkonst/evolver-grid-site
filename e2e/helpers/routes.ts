import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * The route table of the app, read from src/App.tsx with its nesting, and the internal links written
 * in src/. No browser, no app dependencies: plain text scanning, so the check is cheap and exact.
 *
 * A <Route> tag ends at the first `>` outside `{...}` and outside quotes (an element prop holds JSX, which has
 * its own `>`). A tag that does not end in `/>` opens a nested level, closed by </Route>.
 */

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const APP = path.join(ROOT, "src", "App.tsx");

export type RouteDef = {
  /** Full pattern, e.g. /game/learn/path/:pathId. */
  pattern: string;
  /** Something was rendered at this node (an element prop). Pathless/index layout nodes without one are skipped. */
  hasElement: boolean;
  redirectTo?: string;
};

const stripComments = (s: string) => s.replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, "").replace(/\/\*[\s\S]*?\*\//g, "");

function readTag(src: string, from: number): { tag: string; end: number } {
  let depth = 0;
  let quote = "";
  for (let i = from; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") quote = c;
    else if (c === "{") depth++;
    else if (c === "}") depth--;
    else if (c === ">" && depth === 0 && src[i - 1] !== "=") return { tag: src.slice(from, i + 1), end: i + 1 };
  }
  throw new Error("unterminated <Route> tag");
}

const join = (base: string, seg: string | undefined): string => {
  if (seg === undefined) return base;
  if (seg.startsWith("/")) return seg;
  return `${base.replace(/\/$/, "")}/${seg}`.replace(/\/$/, "") || "/";
};

export function readRoutes(): RouteDef[] {
  const full = stripComments(fs.readFileSync(APP, "utf8"));
  const start = full.indexOf("<Routes>");
  const end = full.indexOf("</Routes>");
  if (start < 0 || end < 0) throw new Error("no <Routes> block in App.tsx");
  const src = full.slice(start, end);
  const out: RouteDef[] = [];
  const stack: string[] = ["/"];
  const re = /<Route\b|<\/Route>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m[0] === "</Route>") {
      stack.pop();
      continue;
    }
    const { tag, end: tagEnd } = readTag(src, m.index);
    re.lastIndex = tagEnd;
    const selfClosing = tag.endsWith("/>");
    const p = /\bpath="([^"]*)"/.exec(tag)?.[1];
    const isIndex = /\bindex\b/.test(tag.replace(/element=\{[\s\S]*\}/, ""));
    const pattern = isIndex ? stack[stack.length - 1] : join(stack[stack.length - 1], p);
    const hasElement = /\belement=/.test(tag);
    const redirectTo = /<Navigate\s+to="([^"]+)"/.exec(tag)?.[1];
    if (p !== undefined || isIndex) out.push({ pattern, hasElement, redirectTo });
    if (!selfClosing) stack.push(p !== undefined ? pattern : stack[stack.length - 1]);
  }
  return out;
}

const segs = (p: string) => p.split("/").filter(Boolean);

/** Does a concrete path match a route pattern (react-router v6 semantics: :param, trailing *)? */
export function matches(pattern: string, concrete: string): boolean {
  const a = segs(pattern);
  const b = segs(concrete);
  for (let i = 0; i < a.length; i++) {
    if (a[i] === "*") return true;
    if (i >= b.length) return false;
    if (a[i].startsWith(":") || b[i].startsWith(":")) continue; // a ${...} in a link matches any segment
    if (a[i] !== b[i]) return false;
  }
  return a.length === b.length;
}

/** A path the router would send to the catch-all NotFound: no route matches, apart from the "*" itself. */
export function hasRoute(routes: RouteDef[], concrete: string): boolean {
  return routes.some((r) => r.pattern !== "*" && r.pattern !== "/*" && matches(r.pattern, concrete));
}

/** Concrete URL for a pattern: :param becomes a sample value, a trailing * becomes nothing. */
export function concretise(pattern: string): string {
  const s = segs(pattern)
    .filter((x) => x !== "*")
    .map((x) => (x.startsWith(":") ? "sample" : x));
  return "/" + s.join("/");
}

export type SrcLink = { href: string; file: string; line: number };

function* walk(dir: string): Generator<string> {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(tsx?|jsx?)$/.test(e.name) && !/\.(test|spec)\./.test(e.name)) yield p;
  }
}

/**
 * Internal links written as literals in src/: navigate("/x"), to="/x", href="/x", `to: "/x"`, `route: "/x"`.
 * A template literal keeps its static prefix and turns each ${...} into a :param segment, so
 * `/game/learn/path/${id}` is the link /game/learn/path/:x, not /game/learn/path.
 */
export function readSrcLinks(): SrcLink[] {
  const found: SrcLink[] = [];
  const re =
    /(?:navigate\(\s*|\bto=\{?\s*|\bhref=\{?\s*|\b(?:to|route|href|link)\s*:\s*)(["'`])(\/[^"'`\s]*)\1/g;
  for (const file of walk(path.join(ROOT, "src"))) {
    const text = fs.readFileSync(file, "utf8");
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      let href = m[2];
      if (m[1] === "`") href = href.replace(/\$\{[^}]*\}/g, ":x");
      href = href.split(/[?#]/)[0];
      if (!href || href === "/" || /^\/(?:api|assets|images|img|karime|equilibrium|ignite|notebooklm)/.test(href)) continue;
      if (/\.[a-z0-9]{2,5}$/i.test(href)) continue; // static file, served by the host, not the router
      found.push({ href: href.replace(/\/$/, ""), file: path.relative(ROOT, file), line: text.slice(0, m.index).split("\n").length });
    }
  }
  return found;
}
