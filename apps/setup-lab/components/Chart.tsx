import type { Box, Candle, Lines, Marker } from "../lib/data";

const W = 840, H = 360, PL = 8, PR = 70, PT = 20, PB = 30;

/** Hand-built SVG candlesticks on chart paper. Up candles hollow, down candles solid: readable without colour. */
export function Chart({ candles, boxes = [], markers = [], lines = {}, hideAfter = null, label, animate = false }: {
  candles: Candle[]; boxes?: Box[]; markers?: Marker[]; lines?: Lines; hideAfter?: number | null; label: string; animate?: boolean;
}) {
  const shown = hideAfter == null ? candles : candles.slice(0, hideAfter);
  const all = hideAfter == null ? candles : candles;
  const vals: number[] = [];
  for (const c of shown) vals.push(c[2], c[3]);
  for (const b of boxes) { if (b.hi != null) vals.push(b.hi); if (b.lo != null) vals.push(b.lo); }
  for (const k of Object.values(lines)) for (const v of k ?? []) if (v != null) vals.push(v);
  if (hideAfter != null) for (const c of candles.slice(hideAfter)) vals.push(c[2], c[3]);
  const lo = Math.min(...vals), hi = Math.max(...vals), pad = (hi - lo) * 0.06;
  const y = (p: number) => PT + (1 - (p - (lo - pad)) / (hi - lo + 2 * pad)) * (H - PT - PB);
  const n = all.length, step = (W - PL - PR) / n, x = (i: number) => PL + step * (i + 0.5), bw = Math.max(step * 0.56, 3);
  const ticks = Array.from({ length: 4 }, (_, k) => lo + ((hi - lo) * (k + 0.5)) / 4);
  const dateTicks = [0, Math.floor(n / 3), Math.floor((2 * n) / 3), n - 1].filter((v, i, a) => a.indexOf(v) === i);
  const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "2-digit", timeZone: "UTC" });
  const boxY = (b: Box) => {
    if (b.lo != null && b.hi != null) return [y(b.hi), y(b.lo)];
    const sl = shown.slice(Math.max(b.i0, 0), b.i1);
    return [y(Math.max(...sl.map((c) => c[2]))) - 6, y(Math.min(...sl.map((c) => c[3]))) + 6];
  };
  const path = (arr: (number | null)[]) =>
    arr.map((v, i) => (v == null ? "" : `${i && arr[i - 1] != null ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`)).join("");
  return (
    <figure className={`chart${animate ? " chart-animate" : ""}`}>
      <div className="chart-scroll">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="chart-svg">
          <defs>
            <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--grid)" strokeWidth="2" /></pattern>
          </defs>
          {ticks.map((t) => (<g key={t}><line x1={PL} x2={W - PR} y1={y(t)} y2={y(t)} className="gridline" /><text x={W - PR + 8} y={y(t) + 5} className="axis">{Math.round(t).toLocaleString("en-IN")}</text></g>))}
          {dateTicks.map((i) => (<text key={i} x={Math.min(Math.max(x(i), 44), W - PR - 44)} y={H - 8} textAnchor="middle" className="axis">{fmt(all[i][0])}</text>))}
          {hideAfter != null && <rect x={PL + step * hideAfter} y={PT} width={W - PR - PL - step * hideAfter} height={H - PT - PB} fill="url(#hatch)" opacity=".7" />}
          {boxes.map((b, k) => { const [t, bt] = boxY(b); return (
            <g key={k} className="box"><rect x={PL + step * Math.max(b.i0, 0)} y={t} width={step * (b.i1 - Math.max(b.i0, 0))} height={Math.max(bt - t, 2)} className={`hl hl-${b.kind}`} />
            <text x={PL + step * Math.max(b.i0, 0) + 4} y={Math.max(t - 6, 14)} className="badge-l">{String.fromCharCode(65 + k)}</text></g>); })}
          {(["up", "mid", "lo"] as const).map((k) => lines[k] && <path key={k} d={path(lines[k]!.slice(0, shown.length))} className={`band band-${k}`} fill="none" />)}
          {shown.map((c, i) => { const up = c[4] >= c[1]; return (
            <g key={i} className="candle">
              <line x1={x(i)} x2={x(i)} y1={y(c[2])} y2={y(c[3])} />
              <rect x={x(i) - bw / 2} y={y(Math.max(c[1], c[4]))} width={bw} height={Math.max(Math.abs(y(c[1]) - y(c[4])), 1.5)} className={up ? "up" : "down"} />
            </g>); })}
          {markers.filter((m) => hideAfter == null || m.i < hideAfter).map((m, k) => { const c = all[m.i]; const top = m.kind === "signal"; const cy = top ? y(c[2]) - 18 : y(c[3]) + 18; return (
            <g key={k} className={`mk mk-${m.kind}`}><line x1={x(m.i)} x2={x(m.i)} y1={top ? y(c[2]) - 3 : y(c[3]) + 3} y2={cy + (top ? 9 : -9)} /><circle cx={x(m.i)} cy={cy} r="10" /><text x={x(m.i)} y={cy + 5} textAnchor="middle">{k + 1}</text></g>); })}
        </svg>
      </div>
      <figcaption className="legend">
        {boxes.map((b, k) => <span key={"b" + k}><b className="badge-b">{String.fromCharCode(65 + k)}</b> {b.label}</span>)}
        {markers.filter((m) => hideAfter == null || m.i < hideAfter).map((m, k) => <span key={"m" + k}><b className={`badge-m mk-${m.kind}`}>{k + 1}</b> {m.label}</span>)}
        <span className="legend-key">Hollow candle = closed up. Solid = closed down.</span>
      </figcaption>
    </figure>
  );
}
