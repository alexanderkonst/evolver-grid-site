// Button chains: how shift buttons and modules stack into chains, what must be bought to unlock the next.
// Called by scripts/modules-graph.ts (one generator, two outputs). Reads:
//   docs/core/synthesis/technology-buttons-2026-12.md   columns Requires and Price (the home of the 214 technology buttons)
//   docs/core/synthesis/growth-tree-draft-2026-12.md    trunk T1–T9 and branches ①–⑨ (nodes and the modules that carry them)
//   the module registry (front matter requires, requires_soft, price, price_status), passed in
// Writes (by the caller): docs/core/synthesis/button-chains-2026-12.md. Never edit that file by hand.
import fs from "node:fs";

export const LADDER = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181, 6765, 10946, 17711, 28657];
export const PRICE_STATUSES = ["free", "not-sold", "live", "proposed"];
const TECH = "docs/core/synthesis/technology-buttons-2026-12.md";
const TREE = "docs/core/synthesis/growth-tree-draft-2026-12.md";

export type PMod = {
  id: string; name: string; kind: string; requires?: string[]; requires_soft?: string[]; price?: number; price_status?: string;
};

const cells = (l: string) => l.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim());
const safe = (s: string) => s.replace(/["\[\]()<>|`*#]/g, "'").replace(/\s+/g, " ").trim();
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);
const usd = (p: number) => (p === 0 ? "free" : `$${p}`);
const mid = (s: string) => "n_" + [...s].map((ch) => (/[a-zA-Z0-9]/.test(ch) ? ch : "_" + ch.codePointAt(0)!.toString(16))).join("");

type Tech = { num: string; name: string; hard: string[]; soft: string[]; price: number; free: boolean };

export function isLadder(n: number) { return LADDER.includes(n); }

function readTech(errors: string[]): Map<string, Tech> {
  const out = new Map<string, Tech>();
  for (const l of fs.readFileSync(TECH, "utf8").split("\n")) {
    const m = l.match(/^\| (\d+b?) \| /);
    if (!m) continue;
    const c = cells(l);
    if (c.length < 5 || !/Requires|—|hard:|soft:/.test(c[2]) || !/\*\*\d+\*\*/.test(c[3])) continue; // chain tables of §3.2 have other shapes
    const hard: string[] = [], soft: string[] = [];
    for (const part of c[2].split("<br>")) {
      const kind = part.trim().startsWith("hard:") ? hard : part.trim().startsWith("soft:") ? soft : null;
      if (!kind) continue;
      for (const e of part.matchAll(/(\d+b?) \[([BLT])\]/g)) kind.push(e[1]);
    }
    const price = Number(c[3].match(/\*\*(\d+)\*\*/)![1]);
    if (!isLadder(price)) errors.push(`technology ${m[1]}: price ${price} is not on the Fibonacci ladder`);
    out.set(m[1], { num: m[1], name: c[1], hard, soft, price, free: price === 0 });
  }
  return out;
}

function topo(ids: string[], edges: [string, string][]): string[] {
  // edges: [from(required), to(requiring)]; stable by numeric id
  const indeg = new Map(ids.map((i) => [i, 0]));
  for (const [, t] of edges) indeg.set(t, (indeg.get(t) ?? 0) + 1);
  const key = (s: string) => parseFloat(s.replace("b", ".5"));
  const ready = ids.filter((i) => indeg.get(i) === 0).sort((a, b) => key(a) - key(b));
  const order: string[] = [];
  while (ready.length) {
    const n = ready.shift()!; order.push(n);
    for (const [f, t] of edges) if (f === n) { indeg.set(t, indeg.get(t)! - 1); if (indeg.get(t) === 0) { ready.push(t); ready.sort((a, b) => key(a) - key(b)); } }
  }
  return order;
}

export function buildChains(mods: PMod[]) {
  const errors: string[] = [];
  const byId = new Map(mods.map((m) => [m.id, m]));
  const price = (id: string) => byId.get(id)?.price ?? 0;
  const tech = readTech(errors);
  if (tech.size !== 214) errors.push(`technology table: expected 214 priced rows, found ${tech.size}`);

  // ---------- technology graph
  const tEdges: [string, string, "hard" | "soft"][] = [];
  for (const t of tech.values()) {
    for (const r of t.hard) { if (!tech.has(r)) errors.push(`technology ${t.num}: requires unknown ${r}`); else tEdges.push([r, t.num, "hard"]); }
    for (const r of t.soft) { if (!tech.has(r)) errors.push(`technology ${t.num}: soft requires unknown ${r}`); else tEdges.push([r, t.num, "soft"]); }
  }
  for (const [f, t, k] of tEdges) if (k === "hard" && tech.get(t)!.free && !tech.get(f)!.free) errors.push(`technology ${t} is free but hard-requires paid ${f}`);
  const parent = new Map<string, string>();
  const find = (x: string): string => { while ((parent.get(x) ?? x) !== x) x = parent.get(x)!; return x; };
  for (const [f, t] of tEdges) { const a = find(f), b = find(t); if (a !== b) parent.set(a, b); }
  const comps = new Map<string, string[]>();
  for (const [f, t] of tEdges) for (const x of [f, t]) { const r = find(x); const arr = comps.get(r) ?? comps.set(r, []).get(r)!; if (!arr.includes(x)) arr.push(x); }
  const key = (s: string) => parseFloat(s.replace("b", ".5"));
  const chains = [...comps.values()].map((ids) => {
    const es = tEdges.filter(([f, t]) => ids.includes(f) && ids.includes(t)).map(([f, t]) => [f, t] as [string, string]);
    const order = topo(ids, es);
    if (order.length !== ids.length) errors.push(`technology chain with ${ids[0]}: cycle`);
    return { ids, order, tedges: tEdges.filter(([f, t]) => ids.includes(f) && ids.includes(t)) };
  }).sort((a, b) => key(a.order[0]) - key(b.order[0]));

  // ---------- module graph checks (acyclic, free-tier rule)
  const mEdges: [string, string, "hard" | "soft"][] = [];
  for (const m of mods) {
    for (const r of m.requires ?? []) {
      if (!byId.has(r)) errors.push(`${m.id}: requires "${r}" does not exist`);
      else if (r === m.id) errors.push(`${m.id}: requires itself`);
      else { mEdges.push([r, m.id, "hard"]); if ((m.price ?? 0) === 0 && m.price_status === "free" && (byId.get(r)!.price ?? 0) > 0) errors.push(`${m.id}: free module hard-requires paid ${r} (free tier is whole, D11)`); }
    }
    for (const r of m.requires_soft ?? []) { if (!byId.has(r)) errors.push(`${m.id}: requires_soft "${r}" does not exist`); else if (r === m.id) errors.push(`${m.id}: requires_soft itself`); else mEdges.push([r, m.id, "soft"]); }
  }
  {
    const ids = [...new Set(mEdges.flatMap(([f, t]) => [f, t]))];
    if (topo(ids, mEdges.map(([f, t]) => [f, t] as [string, string])).length !== ids.length) errors.push("module requirements contain a cycle");
  }

  // ---------- growth tree
  const tree = fs.readFileSync(TREE, "utf8").split("\n");
  const carriers = (cell: string) => [...cell.matchAll(/`([a-z0-9-]+)`/g)].map((x) => x[1]).filter((id) => byId.has(id));
  const trunk: { id: string; name: string; needs: string[]; carried: string[] }[] = [];
  {
    const names = new Map<string, string>();
    for (const l of tree) { const m = l.match(/^\| (T\d) \| \*\*(.+?)\*\*/); if (m) names.set(m[1], m[2]); }
    const h = tree.findIndex((l) => l.startsWith("| # | Proof"));
    for (let i = h + 2; i < tree.length && tree[i].startsWith("| T"); i++) {
      const c = cells(tree[i]);
      trunk.push({ id: c[0], name: names.get(c[0]) ?? c[0], needs: c[2].match(/T\d/g) ?? [], carried: carriers(c[6]) });
    }
  }
  if (trunk.length !== 9) errors.push(`growth tree: expected 9 trunk nodes, found ${trunk.length}`);
  const branches: { id: string; name: string; from: string; nodes: { id: string; name: string; carried: string[] }[] }[] = [];
  {
    const h = tree.findIndex((l) => l.startsWith("| Node | Когда"));
    for (let i = h + 2; i < tree.length && tree[i].startsWith("|"); i++) {
      const c = cells(tree[i]);
      const g = c[0].match(/^\*\*(.) (.+?)\*\* \(from (T\d)\)/);
      if (g) { branches.push({ id: g[1], name: g[2], from: g[3], nodes: [] }); continue; }
      const n = c[0].match(/^(.\.\d) (.+?)(?: \*\(.*\)\*)?$/);
      if (n && branches.length) branches[branches.length - 1].nodes.push({ id: n[1], name: n[2], carried: carriers(c[5]) });
    }
  }
  if (branches.length !== 9) errors.push(`growth tree: expected 9 branches, found ${branches.length}`);

  // ---------- render
  // the carrier counted for a node is the cheapest one that is not a text (a doc-module is read, not pressed; ties: the first listed): the bill of the path is the least it can cost today
  const primary = (ids: string[]) => ids.slice().sort((a, b) => Number(byId.get(a)!.kind === "doc-module") - Number(byId.get(b)!.kind === "doc-module") || price(a) - price(b))[0];
  const modLabel = (id: string) => `${cut(safe(byId.get(id)!.name), 28)} · ${usd(price(id))}`;
  const priced = (ids: string[]) => [...new Set(ids)].filter((i) => price(i) > 0);
  const total = (ids: string[]) => priced(ids).reduce((s, i) => s + price(i), 0);
  const list = (ids: string[]) => ids.map((i) => `${byId.get(i)!.name} (${usd(price(i))})`).join(" → ");
  const paidList = (ids: string[]) => priced(ids).map((i) => `${byId.get(i)!.name} ${usd(price(i))}`).join("; ") || "none (all free)";

  let md = "";
  // trunk
  const trunkById = new Map(trunk.map((t) => [t.id, t]));
  const closure = (id: string, seen = new Set<string>()): Set<string> => { if (seen.has(id)) return seen; seen.add(id); for (const n of trunkById.get(id)?.needs ?? []) closure(n, seen); return seen; };
  md += "```mermaid\nflowchart LR\n";
  for (const t of trunk) md += `  ${mid(t.id)}["${t.id} ${safe(cut(t.name, 26))}<br/>${primary(t.carried) ? safe(cut(byId.get(primary(t.carried))!.name, 24)) + " · " + usd(price(primary(t.carried))) : "no module"}"]\n`;
  for (const t of trunk) for (const n of t.needs) md += `  ${mid(n)} --> ${mid(t.id)}\n`;
  md += "```\n\n| Node | Carried by (the cheapest is counted) | Needs | Own unlock | To open it, all needed unlocks counted once |\n|---|---|---|---|---|\n";
  for (const t of trunk) {
    const nodes = [...closure(t.id)];
    const mine = nodes.map((n) => primary(trunkById.get(n)!.carried)).filter(Boolean) as string[];
    md += `| **${t.id}** ${t.name} | ${t.carried.length ? t.carried.map((i) => `\`${i}\``).join(", ") : "*(no module: gap)*"} | ${t.needs.join(", ") || "none"} | ${primary(t.carried) ? usd(price(primary(t.carried))) : "·"} | ${total(mine) === 0 ? "free" : "$" + total(mine) + " (" + paidList(mine) + ")"} |\n`;
  }
  const trunkMd = md; md = "";

  // branches
  const branchMd: string[] = [];
  for (const b of branches) {
    let s = `### ${b.id} ${b.name} (opens from ${b.from})\n\n`;
    s += "```mermaid\nflowchart LR\n";
    s += `  ${mid(b.from)}(["${b.from}"])\n`;
    const ordered = b.id === "④"; // the Excalibur test is cumulative: A, then B, then C, then D (growth tree §2.2)
    b.nodes.forEach((n, i) => {
      s += `  ${mid(n.id)}["${n.id} ${safe(cut(n.name, 24))}<br/>${primary(n.carried) ? safe(cut(byId.get(primary(n.carried))!.name, 22)) + " · " + usd(price(primary(n.carried))) : "no module"}"]\n`;
      if (!ordered || i === 0) s += `  ${mid(b.from)} -.-> ${mid(n.id)}\n`;
    });
    if (ordered) {
      s += `  ${mid(b.nodes[0].id)} -.-> ${mid(b.nodes[1].id)}\n`;
      for (let i = 1; i < b.nodes.length - 1; i++) s += `  ${mid(b.nodes[i].id)} --> ${mid(b.nodes[i + 1].id)}\n`;
    }
    s += "```\n\n| Chain | Modules in order (cheapest carrier of each node) | Paid unlocks | Total, USD |\n|---|---|---|---|\n";
    const firsts = b.nodes.map((n) => primary(n.carried)).filter(Boolean) as string[];
    s += `| ${b.id} ${b.name}${ordered ? " (ordered: A → B → C → D)" : " (any order)"} | ${list(firsts) || "*(no module yet)*"} | ${paidList(firsts)} | ${total(firsts)} |\n`;
    branchMd.push(s);
  }

  // module requirement graph
  const mIds = [...new Set(mEdges.flatMap(([f, t]) => [f, t]))].sort();
  let modG = "```mermaid\nflowchart LR\n";
  for (const i of mIds) modG += `  ${mid(i)}["${safe(cut(byId.get(i)!.name, 26))}<br/>${usd(price(i))}"]\n`;
  for (const [f, t, k] of mEdges) modG += `  ${mid(f)} ${k === "hard" ? "-->" : "-.->"} ${mid(t)}\n`;
  modG += "```\n";

  // technology chains
  const techName = (n: string) => tech.get(n)!.name;
  const techLabel = (n: string) => `${n} ${cut(safe(techName(n)), 26)}<br/>${usd(tech.get(n)!.price)}`;
  let techMd = "";
  const techRows: string[] = [];
  chains.forEach((c, i) => {
    const title = `Chain K${i + 1} · from ${c.order.filter((n) => !tEdges.some(([, t]) => t === n && c.ids.includes(n))).map((n) => `${n} ${techName(n)}`).join(" and ")}`;
    techMd += `#### ${title}\n\n\`\`\`mermaid\nflowchart LR\n`;
    for (const n of c.order) techMd += `  ${mid("t" + n)}["${techLabel(n)}"]\n`;
    for (const [f, t, k] of c.tedges) techMd += `  ${mid("t" + f)} ${k === "hard" ? "-->" : "-.->"} ${mid("t" + t)}\n`;
    techMd += "```\n\n";
    const paid = c.order.filter((n) => tech.get(n)!.price > 0);
    techRows.push(`| K${i + 1} · ${c.order.length} buttons | ${c.order.map((n) => `${n} ${techName(n)}`).join(" → ")} | ${paid.map((n) => `${n} ${usd(tech.get(n)!.price)}`).join("; ") || "none"} | ${paid.reduce((s, n) => s + tech.get(n)!.price, 0)} |`);
  });

  // suites A–E from technology-buttons §3.2 (the five v0.1 chains: order only, no requirement edges of their own)
  const suites: { title: string; nums: string[] }[] = [];
  {
    let cur: { title: string; nums: string[] } | null = null;
    for (const l of fs.readFileSync(TECH, "utf8").split("\n")) {
      const h = l.match(/^\*\*Chain (\d) · (.+?)\*\*/);
      if (h) { cur = { title: `Suite ${"ABCDE"[Number(h[1]) - 1]} · ${h[2].replace(/\s*\(.*$/, "")}`, nums: [] }; suites.push(cur); continue; }
      const r = l.match(/^\| (\d+) \| (\d+b?) \| /);
      if (r && cur) cur.nums.push(r[2]);
      if (/^\*Why it composes/.test(l)) cur = null;
    }
  }
  const suiteRows = suites.map((s) => {
    const ok = s.nums.filter((n) => tech.has(n));
    const paid = ok.filter((n) => tech.get(n)!.price > 0);
    return `| ${s.title} | ${ok.map((n) => `${n} ${techName(n)}`).join(" → ")} | ${paid.map((n) => `${n} ${usd(tech.get(n)!.price)}`).join("; ") || "none"} | ${paid.reduce((s2, n) => s2 + tech.get(n)!.price, 0)} |`;
  });

  // counts
  const hardN = tEdges.filter((e) => e[2] === "hard").length, softN = tEdges.filter((e) => e[2] === "soft").length;
  const mHard = mEdges.filter((e) => e[2] === "hard").length, mSoft = mEdges.filter((e) => e[2] === "soft").length;
  const techPaidTotal = [...tech.values()].reduce((s, t) => s + t.price, 0);
  const modPaid = mods.filter((m) => (m.price ?? 0) > 0);

  const doc = `# Button chains: how the shift buttons stack, and what must be bought to unlock the next · 2026-12-19 (v0.1)

> **Generated.** Do not edit by hand: it is rebuilt by \`scripts/modules-graph.ts\` (with \`scripts/button-chains.ts\`) from three single homes: the **Requires** and **Price** columns of [technology-buttons-2026-12.md](./technology-buttons-2026-12.md), the \`requires\` / \`price\` fields of the [module registry](../../modules/registry/README.md), and the trunk and branches of [growth-tree-draft-2026-12.md](./growth-tree-draft-2026-12.md). Run \`npm run modules:graph\`.
>
> Origin: Sasha, 2026-12-19 05:05 MST, verbatim: «Тогда у нас появится карта того, как разные кнопки сдвига складываются в цепочки, какие нужно купить для анлока, и проставь цены на все модули». Issue #744. **Status: Evolver's proposal *(guess)*, waiting on Sasha's check.** Every price is a proposal; every requirement carries its evidence (B, L, T: [technology-buttons §0.6](./technology-buttons-2026-12.md)).

**Reading.** An arrow \`A → B\` means *B requires A*: solid = hard (B cannot run without A's result), dotted = soft (the usual way in). Price = USD, one-time, an integer step of the Fibonacci ladder (0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, …); \`free\` = 0. The free tier is whole (roadmap D11): a free item never hard-requires a paid one, and the generator fails if one does. The price rules and the list of live prices that are **not** on the ladder: [prices-2026-12.md](../../modules/prices-2026-12.md).

**Counts (from the data).** ${tech.size} technology buttons: ${tEdges.length} requirement edges (${hardN} hard, ${softN} soft) join ${chains.reduce((s, c) => s + c.ids.length, 0)} of them into ${chains.length} chains; the other ${tech.size - chains.reduce((s, c) => s + c.ids.length, 0)} are single presses. ${mods.length} modules: ${mHard} hard and ${mSoft} soft module requirements; ${modPaid.length} modules carry a price above 0 (${modPaid.filter((m) => m.price_status === "live").length} live prices kept from the product brief, ${modPaid.filter((m) => m.price_status === "proposed").length} proposed). All 214 technology buttons together cost $${techPaidTotal} at the proposed prices; ${[...tech.values()].filter((t) => t.free).length} are free.

## 1. The trunk: T1 to T9 (the growth tree)

The trunk is the player's path; each node is carried by modules of the registry (the cheapest carrier is the one counted below). **To open it** counts every needed node once, so the number is the whole bill for that point of the path.

${trunkMd}
**T7 is the only paid step on the trunk, and only because its free carrier is missing:** the honest-story button is a gap in the growth tree (§5), so today the one carrier of T7 is the FMF Session. The shift itself (offer the gift to one living person) does not need a purchase; the bill above is the registry as it is, not the player's obligation. Because of the free-tier rule (D11), modules that follow T7 on the trunk list it as a *soft* requirement.
## 2. The nine branches ①–⑨

Each branch opens from a trunk node and, except ④, "can be walked in any order" (growth tree §2): so a branch has no requirement edges between its nodes, only the edge from its trunk node. ④ is the Excalibur test, cumulative by Sasha's design (A Моё → B Узнали → C Нужно → D Обмен).

${branchMd.join("\n")}
## 3. Module requirements (the registry's \`requires\` and \`requires_soft\`)

Only edges with evidence are written: the trunk's **Needs** column of the growth tree, the Excalibur order of ④, the product brief's ladder (PMF's «Я знаю, кто я и что даю» is the result of FMF) and the console-button register (conceptual architecture follows the one-sentence prism). A trunk edge that would make a free module wait for a paid one is written as **soft** (free tier is whole). All other ${mods.length - mIds.length} modules have no requirement.

${modG}
## 4. Technology buttons: the chains the requirement edges make

${techMd}
| Chain | Buttons in order | Paid unlocks (USD) | Total, USD |
|---|---|---|---|
${techRows.join("\n")}

## 5. The five suites (the v0.1 chains of technology-buttons §3.2), priced

The five suites are *orders* of buttons ([button-suites.md](./button-suites.md)), not requirement edges: a suite's step N does not require step N−1 unless an edge in §4 says so. Priced here so that Sasha sees what each route costs if all its buttons are unlocked.

| Suite | Buttons in order | Paid unlocks (USD) | Total, USD |
|---|---|---|---|
${suiteRows.join("\n")}

## 6. What this map shows *(counted by the generator)*

- ${chains.length} technology chains and ${tech.size - chains.reduce((s, c) => s + c.ids.length, 0)} single presses: most of the library is a set of independent shifts, not a ladder. That is the result of the rule «A requires B only when A's Было is B's Стало or the source says so»; if Sasha wants more chains, the proposal is to add edges by his reading, not by mine.
- The paid unlocks of the modules sit on the product ladder of the brief (FMF, PMF) and on the etalons that make deliverables; the whole free tier (the gift reveal, the screens of the game, the console's core buttons) stays at 0.
`;
  return { md: doc, errors, stats: { techEdges: tEdges.length, chains: chains.length, modEdges: mEdges.length } };
}
