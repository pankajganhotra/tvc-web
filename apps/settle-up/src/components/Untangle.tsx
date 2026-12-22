"use client";
import { useId, useMemo, useState } from "react";

// Same maths as the app (lib/providers/app_provider.dart): pairwise debts from
// who paid and who shared, then min-cash-flow simplification (largest creditor
// meets largest debtor until everyone is square).
const PEOPLE = ["You", "Priya", "Aarav", "Rohan"] as const;
type P = 0 | 1 | 2 | 3;
type Exp = { what: string; amount: number; payer: P };
type Debt = { from: P; to: P; amount: number };

const START: Exp[] = [
  { what: "Villa, two nights", amount: 24000, payer: 1 },
  { what: "Scooter hire", amount: 3200, payer: 2 },
  { what: "Seafood dinner", amount: 4800, payer: 3 },
  { what: "Fuel and tolls", amount: 2000, payer: 0 },
];

const r2 = (n: number) => Math.round(n * 100) / 100;
const fmt = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

function rawDebts(exps: Exp[]): Debt[] {
  const m: number[][] = PEOPLE.map(() => PEOPLE.map(() => 0));
  for (const e of exps) {
    if (!(e.amount > 0)) continue;
    const share = e.amount / PEOPLE.length;
    PEOPLE.forEach((_, c) => {
      if (c !== e.payer) m[c][e.payer] += share;
    });
  }
  const out: Debt[] = [];
  for (let a = 0; a < 4; a++)
    for (let b = a + 1; b < 4; b++) {
      const net = r2(m[a][b] - m[b][a]);
      if (net > 0.005) out.push({ from: a as P, to: b as P, amount: net });
      else if (net < -0.005) out.push({ from: b as P, to: a as P, amount: -net });
    }
  return out;
}

function simplify(raw: Debt[]): Debt[] {
  const net = [0, 0, 0, 0];
  for (const d of raw) {
    net[d.from] -= d.amount;
    net[d.to] += d.amount;
  }
  const cr = net.map((v, i) => ({ i: i as P, v })).filter((x) => x.v > 0.005);
  const dr = net.map((v, i) => ({ i: i as P, v: -v })).filter((x) => x.v > 0.005);
  const out: Debt[] = [];
  while (cr.length && dr.length) {
    cr.sort((a, b) => b.v - a.v);
    dr.sort((a, b) => b.v - a.v);
    const pay = Math.min(cr[0].v, dr[0].v);
    out.push({ from: dr[0].i, to: cr[0].i, amount: r2(pay) });
    cr[0].v -= pay;
    dr[0].v -= pay;
    if (cr[0].v <= 0.005) cr.shift();
    if (dr[0].v <= 0.005) dr.shift();
  }
  return out;
}

// Node positions in a 400 x 300 box: a loose square, like people round a table.
const POS: [number, number][] = [
  [80, 70],
  [320, 70],
  [320, 230],
  [80, 230],
];

function Arrow({ d, i, k }: { d: Debt; i: number; k: string }) {
  const [x1, y1] = POS[d.from];
  const [x2, y2] = POS[d.to];
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  // bow each line a little so crossing diagonals stay readable
  const bow = 18;
  const nx = -uy * bow, ny = ux * bow;
  const sx = x1 + ux * 34, sy = y1 + uy * 34, ex = x2 - ux * 40, ey = y2 - uy * 40;
  const cx = (sx + ex) / 2 + nx, cy = (sy + ey) / 2 + ny;
  // label on the curve; diagonals cross in the middle, so theirs sit a third of the way along
  const t = Math.abs(dx) > 1 && Math.abs(dy) > 1 ? 0.3 : 0.5;
  const lx = (1 - t) ** 2 * sx + 2 * (1 - t) * t * cx + t * t * ex;
  const ly = (1 - t) ** 2 * sy + 2 * (1 - t) * t * cy + t * t * ey;
  return (
    <g className="ut-arrow" style={{ ["--i" as string]: i }}>
      <path d={`M${sx},${sy} Q${cx},${cy} ${ex},${ey}`} pathLength={1} markerEnd={`url(#${k})`} />
      <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="ut-amt">
        {fmt(d.amount)}
      </text>
    </g>
  );
}

export function Untangle() {
  const [exps, setExps] = useState<Exp[]>(START);
  const [mode, setMode] = useState<"raw" | "simple">("simple");
  const uid = useId().replace(/:/g, "");
  const raw = useMemo(() => rawDebts(exps), [exps]);
  const simple = useMemo(() => simplify(raw), [raw]);
  const shown = mode === "raw" ? raw : simple;
  const total = exps.reduce((s, e) => s + (e.amount > 0 ? e.amount : 0), 0);

  const set = (i: number, patch: Partial<Exp>) => setExps((xs) => xs.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  return (
    <div className="ut">
      <div className="ut-bill">
        <div className="ut-head">
          <p className="ut-title">Goa trip</p>
          <p className="ut-meta">4 people, split equally</p>
        </div>
        <ul className="ut-rows">
          {exps.map((e, i) => (
            <li key={e.what} className="ut-row">
              <label className="ut-what" htmlFor={`${uid}-a${i}`}>{e.what}</label>
              <span className="ut-money">
                <span aria-hidden="true">₹</span>
                <input
                  id={`${uid}-a${i}`}
                  inputMode="numeric"
                  value={e.amount ? String(e.amount) : ""}
                  onChange={(ev) => {
                    const n = Number(ev.target.value.replace(/[^\d.]/g, ""));
                    set(i, { amount: Number.isFinite(n) ? Math.min(n, 10_000_000) : 0 });
                  }}
                />
              </span>
              <div className="ut-payer" role="radiogroup" aria-label={`Who paid for ${e.what}`}>
                {PEOPLE.map((p, j) => (
                  <button
                    key={p}
                    type="button"
                    role="radio"
                    aria-checked={e.payer === j}
                    aria-label={p}
                    className="ut-who"
                    onClick={() => set(i, { payer: j as P })}
                  >
                    {p[0]}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <p className="ut-total">
          <span>Total</span>
          <span className="num">{fmt(r2(total))}</span>
        </p>
        <p className="ut-hint">Change an amount or tap who paid. The payments update as you type.</p>
      </div>

      <div className="ut-graph">
        <div className="ut-seg" role="radiogroup" aria-label="Show payments">
          <button type="button" role="radio" aria-checked={mode === "raw"} onClick={() => setMode("raw")}>
            Every IOU <span className="num">{raw.length}</span>
          </button>
          <button type="button" role="radio" aria-checked={mode === "simple"} onClick={() => setMode("simple")}>
            Settle Up <span className="num">{simple.length}</span>
          </button>
        </div>
        <svg viewBox="0 0 400 300" className={`ut-svg ${mode}`} aria-hidden="true">
          <defs>
            <marker id={uid} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" className="ut-head-m" />
            </marker>
          </defs>
          <g key={mode + JSON.stringify(shown)}>
            {shown.map((d, i) => (
              <Arrow key={`${d.from}-${d.to}`} d={d} i={i} k={uid} />
            ))}
          </g>
          {PEOPLE.map((p, i) => (
            <g key={p} className={`ut-node${i === 0 ? " me" : ""}`}>
              <circle cx={POS[i][0]} cy={POS[i][1]} r="28" />
              <text x={POS[i][0]} y={POS[i][1]} textAnchor="middle" dominantBaseline="central">{p}</text>
            </g>
          ))}
        </svg>
        <ol className="ut-list" aria-live="polite">
          {shown.length === 0 && <li>Everyone is square.</li>}
          {shown.map((d) => (
            <li key={`${d.from}-${d.to}`}>
              <span>
                {PEOPLE[d.from]} {d.from === 0 ? "pay" : "pays"} {PEOPLE[d.to]}
              </span>
              <span className="num">{fmt(d.amount)}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
