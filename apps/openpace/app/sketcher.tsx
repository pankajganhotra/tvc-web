"use client";
import { useMemo, useRef, useState } from "react";

// Route sketcher on a made-up orienteering map. 1 map unit = 10 m, so the 600 x 420 map is 6 x 4.2 km.
type Pt = [number, number];
const SAMPLE: Pt[] = [[92, 330], [150, 268], [236, 250], [300, 176], [388, 150], [470, 92], [520, 160], [478, 246], [396, 300], [300, 318], [196, 352], [112, 346]];
const M_PER_UNIT = 10, ZONE = 20; // privacy zone radius: 200 m

const len = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const fmt = (min: number) => {
  const t = Math.round(min * 60), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
};

export default function Sketcher() {
  const svg = useRef<SVGSVGElement>(null);
  const [pts, setPts] = useState<Pt[]>(SAMPLE);
  const [pace, setPace] = useState(330); // seconds per km
  const [zone, setZone] = useState(true);

  const { km, marks } = useMemo(() => {
    let total = 0, next = 1000;
    const marks: { p: Pt; n: number }[] = [];
    for (let i = 1; i < pts.length; i++) {
      const d = len(pts[i - 1], pts[i]) * M_PER_UNIT;
      while (total + d >= next) {
        const f = (next - total) / d;
        marks.push({ p: [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f], n: next / 1000 });
        next += 1000;
      }
      total += d;
    }
    return { km: total / 1000, marks };
  }, [pts]);

  const add = (e: React.PointerEvent<SVGSVGElement>) => {
    const s = svg.current; if (!s) return;
    const ctm = s.getScreenCTM(); if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    setPts((a) => (a.length >= 40 ? a : [...a, [Math.round(Math.max(4, Math.min(596, p.x))), Math.round(Math.max(4, Math.min(416, p.y)))]]));
  };

  const line = pts.map((p) => p.join(",")).join(" ");
  const start = pts[0], end = pts[pts.length - 1];
  const tri = start ? `${start[0]},${start[1] - 12} ${start[0] - 10.4},${start[1] + 6} ${start[0] + 10.4},${start[1] + 6}` : "";

  return (
    <div className="sketch day">
      <svg ref={svg} viewBox="0 0 600 420" onPointerUp={add} role="img"
        aria-label={`Made-up orienteering map with a ${km.toFixed(1)} km route. Click or tap the map to add points.`}>
        <defs>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" className="zfill" /><path d="M0 0v6" className="zhatch" /></pattern>
          <mask id="hide">
            <rect width="600" height="420" fill="white" />
            {zone && start && <circle cx={start[0]} cy={start[1]} r={ZONE} fill="black" />}
            {zone && end && pts.length > 1 && <circle cx={end[0]} cy={end[1]} r={ZONE} fill="black" />}
          </mask>
        </defs>
        <rect width="600" height="420" className="paper" />
        <path className="open" d="M0 0h210c-20 40 10 70-30 110S60 150 0 170z" />
        <path className="open" d="M420 300c40-30 120-20 180-40v160H380c-10-50 10-90 40-120z" />
        <path className="forest" d="M240 40c60-30 150-20 190 20s10 90-50 100-120 40-160 10-40-100 20-130z" />
        <path className="forest" d="M20 230c50-20 120 0 140 40s-30 90-80 100S0 340 0 300z" />
        <path className="forest" d="M470 180c40-10 90 10 110 40s-20 50-70 40-80-70-40-80z" />
        <path className="lake" d="M330 210c30-16 80-10 90 16s-30 50-70 44-50-44-20-60z" />
        <g className="contour">
          <path d="M120 60c60-20 120 10 110 60s-80 60-130 30-40-80 20-90z" />
          <path d="M140 80c30-10 70 5 64 36s-50 34-76 18-20-48 12-54z" />
          <path d="M440 330c50-20 110 0 120 30s-60 50-110 40-60-60-10-70z" />
          <path d="M0 400c120-30 200 10 300-10s180-60 300-40" />
          <path d="M0 120c60 20 100-10 150 20s30 80 100 90 120-20 170 10" />
        </g>
        <path className="track" d="M0 300c80-10 140-60 220-70s150 30 230 10 110-80 150-100" />
        <path className="track" d="M300 0c-10 60 20 110 0 170s-40 120-20 250" />
        <g mask="url(#hide)">
          <polyline className={pts === SAMPLE ? "course draw" : "course"} points={line} pathLength={1} key={pts === SAMPLE ? "sample" : "user"} />
          {marks.map((k) => (
            <g key={k.n} className="km"><circle cx={k.p[0]} cy={k.p[1]} r="9" /><text x={k.p[0]} y={k.p[1] + 4}>{k.n}</text></g>
          ))}
        </g>
        {zone && start && <circle cx={start[0]} cy={start[1]} r={ZONE} fill="url(#hatch)" className="zone" />}
        {zone && end && pts.length > 1 && <circle cx={end[0]} cy={end[1]} r={ZONE} fill="url(#hatch)" className="zone" />}
        {!zone && start && <polygon className="mark" points={tri} />}
        {!zone && end && pts.length > 1 && <g className="mark"><circle cx={end[0]} cy={end[1]} r="9" /><circle cx={end[0]} cy={end[1]} r="14" /></g>}
        <g className="scale" aria-hidden="true"><path d="M20 404h100" /><path d="M20 398v12M120 398v12" /><text x="126" y="409">1 km</text></g>
      </svg>

      <div className="readout" aria-live="polite">
        <div><small>Distance</small><b>{km.toFixed(2)}<i> km</i></b></div>
        <div><small>Time</small><b>{fmt(km * (pace / 60))}</b></div>
        <div><small>Points</small><b>{pts.length}</b></div>
      </div>

      <div className="controls">
        <label className="pace">
          <span>Pace <b>{fmt(pace / 60)}</b> min/km</span>
          <input type="range" min={180} max={540} step={5} value={pace} onChange={(e) => setPace(+e.target.value)} />
        </label>
        <div className="tools">
          <button type="button" onClick={() => setPts((a) => a.slice(0, -1))} disabled={!pts.length}>Undo</button>
          <button type="button" onClick={() => setPts([])} disabled={!pts.length}>Clear</button>
          <button type="button" onClick={() => setPts(SAMPLE)}>Sample</button>
          <button type="button" aria-pressed={zone} onClick={() => setZone((z) => !z)}>Privacy zone {zone ? "on" : "off"}</button>
        </div>
      </div>
    </div>
  );
}
