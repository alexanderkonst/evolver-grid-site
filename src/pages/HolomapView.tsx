/**
 * /holomaps — mandala navigation v0 (holomap presentation etalon v0.4; Sasha 2026-12-17: «YES I WOULD LIKE IT»).
 * Reads /holomaps.json (generated from the holomap cards). Unlisted, no auth, no DB.
 * Level 1: all maps as one mandala. Level 2: one map, its stages as segments.
 * Click a stage → that stage's column. Click an aspect → the full row.
 * Double-click a stage → the transition into the next stage.
 */
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { segmentPoint, transitionOf, wedgePath, type Holomap } from "@/lib/holomapView";
import "./HolomapView.css";

const R0 = 70;
const R1 = 230;

function Mandala({
  labels,
  center,
  selected,
  onPick,
  onDouble,
}: {
  labels: string[];
  center: string;
  selected: number | null;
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
            className={`hm-seg${selected === i ? " is-on" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={label}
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
      <circle className="hm-core" r={R0 - 6} />
      <text className="hm-core-t" textAnchor="middle" dominantBaseline="middle">
        {center.length > 16 ? center.slice(0, 15) + "…" : center}
      </text>
    </svg>
  );
}

export default function HolomapView() {
  const [maps, setMaps] = useState<Holomap[] | null>(null);
  const [err, setErr] = useState(false);
  const [mapId, setMapId] = useState<string | null>(null);
  const [stage, setStage] = useState<number | null>(null);
  const [aspect, setAspect] = useState<string | null>(null);
  const [trans, setTrans] = useState<number | null>(null);

  useEffect(() => {
    fetch("/holomaps.json")
      .then((r) => r.json())
      .then((d) => setMaps(d.holomaps ?? []))
      .catch(() => setErr(true));
  }, []);

  const m = useMemo(() => maps?.find((x) => x.id === mapId) ?? null, [maps, mapId]);
  const pickMap = (id: string | null) => {
    setMapId(id);
    setStage(null);
    setAspect(null);
    setTrans(null);
  };

  if (err) return <main className="hm"><p className="hm-note">The maps did not load.</p></main>;
  if (!maps) return <main className="hm"><p className="hm-note">Loading…</p></main>;

  return (
    <main className="hm">
      <nav className="hm-crumbs">
        <button onClick={() => pickMap(null)}>All maps</button>
        {m && <span> / {m.title}</span>}
      </nav>

      {!m && (
        <>
          <h1 className="hm-h">Holomaps</h1>
          <Mandala labels={maps.map((x) => x.title)} center={`${maps.length} maps`} selected={null} onPick={(i) => pickMap(maps[i].id)} />
          <ul className="hm-list">
            {maps.map((x) => (
              <li key={x.id}>
                <button onClick={() => pickMap(x.id)}>{x.title}</button>
                <span>{x.one_line}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {m && (
        <>
          <h1 className="hm-h">{m.title}</h1>
          <p className="hm-sub">{m.one_line}</p>
          <p className="hm-coord">
            {m.number} segments · {m.lens_type} lens · {m.cycle}
          </p>
          <Mandala
            labels={m.stages.map((s) => s.name)}
            center={m.title}
            selected={stage}
            onPick={(i) => {
              setStage(i);
              setTrans(null);
            }}
            onDouble={(i) => (i < m.stages.length - 1 ? setTrans(i) : null)}
          />
          <p className="hm-note">Click a stage to read it. Double-click to see the move into the next stage.</p>

          {stage !== null && trans === null && (
            <section className="hm-panel" aria-live="polite">
              <h2>
                {m.stages[stage].n}. {m.stages[stage].name}
              </h2>
              {m.stages[stage].center && <p>{m.stages[stage].center}</p>}
              {m.stages[stage].voice && <p className="hm-voice">{m.stages[stage].voice}</p>}
              {m.aspects.length > 0 && (
                <dl>
                  {m.aspects.map((a) => (
                    <div key={a}>
                      <dt>
                        <button onClick={() => setAspect(a)}>{a}</button>
                      </dt>
                      <dd>{m.cells[a]?.[stage] ?? ""}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          )}

          {trans !== null && (
            <section className="hm-panel" aria-live="polite">
              <h2>
                {m.stages[trans].name} → {m.stages[trans + 1].name}
              </h2>
              {m.aspects.length === 0 && <p>This map has no aspect grid yet; the move is between the two stages above.</p>}
              <dl>
                {m.aspects.map((a) => {
                  const t = transitionOf(m, a, trans);
                  return (
                    <div key={a}>
                      <dt>{a}</dt>
                      <dd>
                        {t.from} → {t.to}
                        {t.shift && <em className="hm-shift">{t.shift}</em>}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          )}

          {aspect && (
            <section className="hm-panel">
              <h2>{aspect}, across all stages</h2>
              <ol>
                {m.stages.map((s, i) => (
                  <li key={s.n}>
                    <strong>{s.name}:</strong> {m.cells[aspect]?.[i] ?? ""}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </>
      )}
      <p className="hm-foot">
        Data: <a href="/holomaps.json">/holomaps.json</a> · <Link to="/etalon">Etalon</Link>
      </p>
    </main>
  );
}
