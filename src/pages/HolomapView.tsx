/**
 * /holomaps — mandala navigation v1 (holomap presentation etalon § Built and seen, rungs 1–4; Sasha 2026-12-17: «build please»).
 * Reads /holomaps.json (generated from the holomap cards). Unlisted, no auth, no DB.
 * Rung 1: aspect groups and shocks drawn. Rung 2: maps within maps (parent ↔ children, dive animation).
 * Rung 3: the staged reveal, 11 steps («Walk»). Rung 4: the person's address, kept in this browser only.
 */
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  childrenOf,
  readAddresses,
  REVEAL_STEPS,
  segmentPoint,
  shockBoundaries,
  transitionOf,
  wedgePath,
  writeAddress,
  type Address,
  type Holomap,
  type Shock,
} from "@/lib/holomapView";
import "./HolomapView.css";

const R0 = 70;
const R1 = 220;
const store = typeof window !== "undefined" ? window.localStorage : null;

function Mandala({
  labels,
  center,
  selected,
  here,
  shocks,
  onPick,
  onDouble,
}: {
  labels: string[];
  center: string;
  selected: number | null;
  here?: number | null;
  shocks?: Shock[];
  onPick: (i: number) => void;
  onDouble?: (i: number) => void;
}) {
  const n = labels.length;
  return (
    <svg className="hm-mandala" viewBox="-260 -260 520 520" role="group" aria-label={center}>
      {labels.map((label, i) => {
        const mid = segmentPoint(i + 0.5, n, (R0 + R1) / 2);
        return (
          <g
            key={i}
            className={`hm-seg${selected === i ? " is-on" : ""}${here === i ? " is-here" : ""}`}
            style={{ animationDelay: `${i * 40}ms` }}
            role="button"
            tabIndex={0}
            aria-label={label + (here === i ? " (you are here)" : "")}
            onClick={() => onPick(i)}
            onDoubleClick={() => onDouble?.(i)}
            onKeyDown={(e) => (e.key === "Enter" ? onPick(i) : null)}
          >
            <path d={wedgePath(i, n, R0, R1)} />
            <text x={mid.x} y={mid.y} textAnchor="middle" dominantBaseline="middle">
              {label.length > 18 ? label.slice(0, 17) + "…" : label}
            </text>
          </g>
        );
      })}
      {shockBoundaries(shocks).map(({ after, shock }) => {
        const a = segmentPoint(after + 1, n, R0 - 4);
        const b = segmentPoint(after + 1, n, R1 + 14);
        const t = segmentPoint(after + 1, n, R1 + 30);
        return (
          <g key={shock.name} className="hm-shock">
            <title>{`${shock.name}: ${shock.meaning}`}</title>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
            <text x={t.x} y={t.y} textAnchor="middle" dominantBaseline="middle">
              {shock.name}
            </text>
          </g>
        );
      })}
      {here != null && <circle className="hm-here-dot" cx={segmentPoint(here + 0.5, n, R1 - 18).x} cy={segmentPoint(here + 0.5, n, R1 - 18).y} r={5} />}
      <circle className="hm-core" r={R0 - 6} />
      <text className="hm-core-t" textAnchor="middle" dominantBaseline="middle">
        {center.length > 16 ? center.slice(0, 15) + "…" : center}
      </text>
    </svg>
  );
}

function Groups({ m, highlight }: { m: Holomap; highlight?: string[] }) {
  if (!m.groups?.length) return null;
  return (
    <div className="hm-groups">
      {m.groups.map((g) => (
        <div key={g.name} className="hm-group">
          <strong>{g.name}</strong>
          <span>
            {g.aspects.map((a) => (
              <em key={a} className={highlight?.includes(a) ? "is-on" : ""}>
                {a}
              </em>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function Walk({ m, addr, setAddr }: { m: Holomap; addr?: Address; setAddr: (a: Address) => void }) {
  const [step, setStep] = useState(0);
  const here = addr?.stage ?? null;
  const needHere = step >= 6 && here == null;
  const st = (i: number) => m.stages[i];
  const body = (() => {
    switch (step) {
      case 0:
        return <p className="hm-big">{m.title}</p>;
      case 1:
        return <p>{m.one_line}. {m.number} stages, read on {m.aspects.length || "its"} aspects.</p>;
      case 2:
        return <ol>{m.stages.map((s) => <li key={s.n}><strong>{s.name}</strong>{s.center ? `: ${s.center}` : ""}</li>)}</ol>;
      case 3:
        return m.aspects.length ? <Groups m={m} /> : <p>This map reads its stages as a whole; it has no aspect grid yet.</p>;
      case 4:
        return <p>Read it left to right: {m.cycle}. Find the stage that sounds like you now, in your own words. The map does not grade you; it shows where you stand and what the next move is.</p>;
      case 5:
        return (
          <div className="hm-pick">
            <p>Which stage sounds most like you now?</p>
            {m.stages.map((s, i) => (
              <button key={s.n} className={here === i ? "is-on" : ""} onClick={() => setAddr({ ...addr, stage: i })}>
                {s.name}
                {s.voice ? <span>«{s.voice}»</span> : null}
              </button>
            ))}
          </div>
        );
      case 6:
        return (
          <p>
            You grow from <strong>{here! > 0 ? st(here! - 1).name : "the beginning"}</strong> toward{" "}
            <strong>{here! < m.stages.length - 1 ? st(here! + 1).name : "what comes after this map"}</strong>.
          </p>
        );
      case 7:
        return m.aspects.length ? (
          <dl>{m.aspects.map((a) => <div key={a}><dt>{a}</dt><dd>{m.cells[a]?.[here!]}</dd></div>)}</dl>
        ) : (
          <p>{st(here!).center ?? st(here!).name}</p>
        );
      case 8:
        return m.aspects.length ? (
          <div className="hm-pick">
            <p>Which aspect lags behind (your bottleneck)?</p>
            <div className="hm-row">{m.aspects.map((a) => <button key={a} className={addr?.lag === a ? "is-on" : ""} onClick={() => setAddr({ ...addr!, lag: a })}>{a}</button>)}</div>
            <p>Which one leads (your growth driver)?</p>
            <div className="hm-row">{m.aspects.map((a) => <button key={a} className={addr?.lead === a ? "is-on" : ""} onClick={() => setAddr({ ...addr!, lead: a })}>{a}</button>)}</div>
          </div>
        ) : (
          <p>This map has no aspects to compare yet.</p>
        );
      case 9:
        return (
          <div>
            {[addr?.lag, addr?.lead].filter(Boolean).map((a) => (
              <section key={a}>
                <h3>{a}, across the stages</h3>
                <ol>{m.stages.map((s, i) => <li key={s.n} className={i === here ? "is-here" : ""}><strong>{s.name}:</strong> {m.cells[a!]?.[i]}</li>)}</ol>
              </section>
            ))}
            {!addr?.lag && !addr?.lead && <p>Pick a bottleneck and a driver in the step before.</p>}
          </div>
        );
      default: {
        if (here! >= m.stages.length - 1) return <p>You are at the last stage of this map. The next move lives on the map above it.</p>;
        const sh = (m as Holomap & { shocks?: Shock[] }).shocks?.find((s) => s.between[0] === here! + 1);
        return (
          <div>
            <h3>{st(here!).name} → {st(here! + 1).name}</h3>
            {sh && <p className="hm-shock-note"><strong>{sh.name}:</strong> {sh.meaning}</p>}
            <dl>
              {m.aspects.map((a) => {
                const t = transitionOf(m, a, here!);
                return <div key={a} className={a === addr?.lag || a === addr?.lead ? "is-on" : ""}><dt>{a}</dt><dd>{t.shift || `${t.from} → ${t.to}`}</dd></div>;
              })}
            </dl>
          </div>
        );
      }
    }
  })();
  return (
    <section className="hm-panel hm-walk" aria-live="polite">
      <p className="hm-coord">Step {step + 1} of 11 · {REVEAL_STEPS[step]}</p>
      {needHere ? <p>Pick your stage in step 6 first.</p> : body}
      <div className="hm-row">
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button disabled={step === 10 || (step === 5 && here == null)} onClick={() => setStep(needHere ? 5 : step + 1)}>Next</button>
      </div>
    </section>
  );
}

export default function HolomapView() {
  const [maps, setMaps] = useState<Holomap[] | null>(null);
  const [err, setErr] = useState(false);
  const [mapId, setMapId] = useState<string | null>(null);
  const [stage, setStage] = useState<number | null>(null);
  const [aspect, setAspect] = useState<string | null>(null);
  const [trans, setTrans] = useState<number | null>(null);
  const [walk, setWalk] = useState(false);
  const [addrs, setAddrs] = useState<Record<string, Address>>(() => readAddresses(store));

  useEffect(() => {
    fetch("/holomaps.json")
      .then((r) => r.json())
      .then((d) => setMaps(d.holomaps ?? []))
      .catch(() => setErr(true));
  }, []);

  const m = useMemo(() => maps?.find((x) => x.id === mapId) ?? null, [maps, mapId]);
  const ms = m as (Holomap & { shocks?: Shock[] }) | null;
  const pickMap = (id: string | null) => {
    setMapId(id);
    setStage(null);
    setAspect(null);
    setTrans(null);
    setWalk(false);
  };

  if (err) return <main className="hm"><p className="hm-note">The maps did not load.</p></main>;
  if (!maps) return <main className="hm"><p className="hm-note">Loading…</p></main>;

  const roots = maps.filter((x) => !x.parent || !maps.some((p) => p.id === x.parent));
  const parent = m?.parent ? maps.find((p) => p.id === m.parent) : null;
  const kids = m ? childrenOf(maps, m.id) : [];
  const here = m ? addrs[m.id]?.stage ?? null : null;

  return (
    <main className="hm">
      <nav className="hm-crumbs">
        <button onClick={() => pickMap(null)}>All maps</button>
        {parent && <> / <button onClick={() => pickMap(parent.id)}>{parent.title}</button></>}
        {m && <span> / {m.title}</span>}
      </nav>

      {!m && (
        <div className="hm-dive" key="root">
          <h1 className="hm-h">Holomaps</h1>
          <Mandala labels={roots.map((x) => x.title)} center={`${maps.length} maps`} selected={null} onPick={(i) => pickMap(roots[i].id)} />
          <ul className="hm-list">
            {roots.map((x) => (
              <li key={x.id}>
                <button onClick={() => pickMap(x.id)}>{x.title}</button>
                <span>
                  {x.one_line}
                  {addrs[x.id] != null && <b className="hm-tag"> · you: {x.stages[addrs[x.id].stage]?.name}</b>}
                  {childrenOf(maps, x.id).length > 0 && <b className="hm-tag"> · contains {childrenOf(maps, x.id).map((k) => k.title).join(", ")}</b>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {m && (
        <div className="hm-dive" key={m.id}>
          <h1 className="hm-h">{m.title}</h1>
          <p className="hm-sub">{m.one_line}</p>
          <p className="hm-coord">{m.number} segments · {m.lens_type} lens · {m.cycle}</p>
          <div className="hm-row">
            <button className={walk ? "" : "is-on"} onClick={() => setWalk(false)}>Explore</button>
            <button className={walk ? "is-on" : ""} onClick={() => setWalk(true)}>Walk it, step by step</button>
          </div>
          <Mandala
            labels={m.stages.map((s) => s.name)}
            center={m.title}
            selected={stage}
            here={here}
            shocks={ms?.shocks}
            onPick={(i) => { setStage(i); setTrans(null); setWalk(false); }}
            onDouble={(i) => (i < m.stages.length - 1 ? (setTrans(i), setWalk(false)) : null)}
          />
          {ms?.shocks?.length ? (
            <p className="hm-note">
              Marked lines are shocks: moves that need a force from outside. {ms.shocks.map((s) => s.name).join(" · ")}
            </p>
          ) : null}
          {kids.length > 0 && (
            <div className="hm-kids">
              <p className="hm-coord">Maps inside this one</p>
              {kids.map((k) => <button key={k.id} onClick={() => pickMap(k.id)}>{k.title} ↘</button>)}
            </div>
          )}

          {walk && (
            <Walk m={m} addr={addrs[m.id]} setAddr={(a) => setAddrs(writeAddress(store, m.id, a))} />
          )}

          {!walk && (
            <>
              <Groups m={m} highlight={aspect ? [aspect] : undefined} />
              <p className="hm-note">Click a stage to read it. Double-click to see the move into the next stage.</p>
            </>
          )}

          {!walk && stage !== null && trans === null && (
            <section className="hm-panel" aria-live="polite">
              <h2>{m.stages[stage].n}. {m.stages[stage].name}{here === stage ? " · you are here" : ""}</h2>
              {m.stages[stage].center && <p>{m.stages[stage].center}</p>}
              {m.stages[stage].voice && <p className="hm-voice">«{m.stages[stage].voice}»</p>}
              {m.aspects.length > 0 && (
                <dl>
                  {m.aspects.map((a) => (
                    <div key={a}>
                      <dt><button onClick={() => setAspect(a)}>{a}</button></dt>
                      <dd>{m.cells[a]?.[stage] ?? ""}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <button className="hm-mark" onClick={() => setAddrs(writeAddress(store, m.id, { ...addrs[m.id], stage }))}>
                {here === stage ? "This is where I am ✓" : "This is where I am"}
              </button>
            </section>
          )}

          {!walk && trans !== null && (
            <section className="hm-panel" aria-live="polite">
              <h2>{m.stages[trans].name} → {m.stages[trans + 1].name}</h2>
              {ms?.shocks?.filter((s) => s.between[0] === trans + 1).map((s) => (
                <p key={s.name} className="hm-shock-note"><strong>{s.name}:</strong> {s.meaning}</p>
              ))}
              {m.aspects.length === 0 && <p>This map has no aspect grid yet; the move is between the two stages above.</p>}
              <dl>
                {m.aspects.map((a) => {
                  const t = transitionOf(m, a, trans);
                  return (
                    <div key={a}>
                      <dt>{a}</dt>
                      <dd>{t.from} → {t.to}{t.shift && <em className="hm-shift">{t.shift}</em>}</dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          )}

          {!walk && aspect && (
            <section className="hm-panel">
              <h2>{aspect}, across all stages</h2>
              <ol>
                {m.stages.map((s, i) => (
                  <li key={s.n} className={i === here ? "is-here" : ""}><strong>{s.name}:</strong> {m.cells[aspect]?.[i] ?? ""}</li>
                ))}
              </ol>
            </section>
          )}
        </div>
      )}
      <p className="hm-foot">
        Your stage is kept only in this browser. Data: <a href="/holomaps.json">/holomaps.json</a> · <Link to="/etalon">Etalon</Link>
      </p>
    </main>
  );
}
