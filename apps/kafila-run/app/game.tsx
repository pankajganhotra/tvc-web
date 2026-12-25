"use client";
import { useEffect, useRef, useState } from "react";

// Browser port of the Caravan Dash rules (lib/game/kafila_game.dart): three lanes, hop barricades,
// officers can't be hopped, speed and row density climb with the score, the march grows every 150 m.
type Mode = "idle" | "run" | "paused" | "over";
type Obs = { lane: number; y: number; low: boolean };

const C = {
  asphalt: "#24282C", walk: "#3A3F45", seam: "#32363C", dash: "rgba(242,238,232,.8)", curbA: "#EE7205", curbB: "#F2EEE8",
  post: "#1B1E21", glow: "rgba(255,210,122,.33)", bulb: "#FFE3A3", shirt: "#1F9E8F", shirtDk: "#167A6E", trousers: "#2D3A4A",
  hair: "#2B1D14", flag: "#EE7205", pole: "#D9D4CC", placard: "#F2EEE8", uniform: "#24324A", uniformDk: "#1A2436",
  shield: "rgba(184,204,224,.6)", shieldEdge: "#DDE7F0", shadow: "rgba(0,0,0,.33)",
};
const SKIN = ["#F1C27D", "#C68642", "#8D5524", "#E0AC69"];
const BEST = "kafila-run-best";

export default function Game() {
  const cv = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ start: () => void; resume: () => void } | null>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [hud, setHud] = useState({ score: 0, best: 0 });

  useEffect(() => {
    const canvas = cv.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let W = 0, H = 0, raf = 0, last = 0, visible = true;
    let m: Mode = "idle";
    let lane = 1, x = 0, jumpT = 0, speed = 0, spawn = 0, score = 0, offset = 0, shake = 0, clock = 0, shown = -1;
    let obs: Obs[] = [];
    let trail: number[] = [];
    const skins = [1, 3, 0, 2, 1, 0, 3];
    let best = Number(localStorage.getItem(BEST) || 0);
    setHud({ score: 0, best });

    const walkW = () => W * 0.11;
    const laneW = () => (W - walkW() * 2) / 3;
    const laneX = (l: number) => walkW() + laneW() * (l + 0.5);
    const fig = () => laneW() * 0.52;
    const runnerY = () => H * 0.5;
    const followers = () => Math.min(7, 3 + Math.floor(score / 150));
    const set = (n: Mode) => { m = n; setMode(n); };

    const fit = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      x = laneX(lane); trail = Array.from({ length: 7 }, () => x);
      draw();
    };

    const rrect = (x0: number, y0: number, w: number, h: number, r: number) => { ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fill(); };
    const person = (px: number, py: number, s: number, skin: string, step: number, lead: boolean) => {
      const bob = Math.sin(step) * s * 0.03;
      ctx.fillStyle = C.shadow; ctx.beginPath(); ctx.ellipse(px, py + s * 0.5, s * 0.32, s * 0.1, 0, 0, 7); ctx.fill();
      ctx.fillStyle = C.trousers; rrect(px - s * 0.2, py + s * 0.12 + bob, s * 0.17, s * 0.36 + Math.sin(step) * s * 0.05, s * 0.06); rrect(px + s * 0.03, py + s * 0.12 + bob, s * 0.17, s * 0.36 - Math.sin(step) * s * 0.05, s * 0.06);
      ctx.fillStyle = C.shirt; rrect(px - s * 0.26, py - s * 0.22 + bob, s * 0.52, s * 0.42, s * 0.14);
      ctx.fillStyle = C.shirtDk; rrect(px - s * 0.26, py + s * 0.06 + bob, s * 0.52, s * 0.14, s * 0.07);
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(px, py - s * 0.36 + bob, s * 0.16, 0, 7); ctx.fill();
      ctx.fillStyle = C.hair; ctx.beginPath(); ctx.arc(px, py - s * 0.4 + bob, s * 0.16, Math.PI, 0); ctx.fill();
      if (lead) {
        ctx.fillStyle = C.pole; ctx.fillRect(px + s * 0.24, py - s * 0.95 + bob, s * 0.05, s * 0.9);
        const wave = Math.sin(step * 1.3) * s * 0.05;
        ctx.fillStyle = C.flag; ctx.beginPath(); ctx.moveTo(px + s * 0.29, py - s * 0.95 + bob); ctx.lineTo(px + s * 0.75, py - s * 0.86 + wave + bob); ctx.lineTo(px + s * 0.29, py - s * 0.66 + bob); ctx.fill();
      } else {
        ctx.fillStyle = C.pole; ctx.fillRect(px - s * 0.02, py - s * 0.75 + bob, s * 0.04, s * 0.3);
        ctx.fillStyle = C.placard; rrect(px - s * 0.24, py - s * 0.92 + bob, s * 0.48, s * 0.24, s * 0.04);
        ctx.fillStyle = C.flag; ctx.fillRect(px - s * 0.15, py - s * 0.84 + bob, s * 0.3, s * 0.035); ctx.fillRect(px - s * 0.15, py - s * 0.77 + bob, s * 0.2, s * 0.035);
      }
    };
    const barricade = (bx: number, by: number) => {
      const w = laneW() * 0.78, h = fig() * 0.26;
      ctx.fillStyle = C.shadow; rrect(bx - w / 2, by + h * 0.6, w, h * 0.5, h * 0.2);
      ctx.fillStyle = C.post; ctx.fillRect(bx - w * 0.36, by, w * 0.06, h * 1.1); ctx.fillRect(bx + w * 0.3, by, w * 0.06, h * 1.1);
      ctx.save(); ctx.beginPath(); ctx.roundRect(bx - w / 2, by - h / 2, w, h, h * 0.2); ctx.clip();
      ctx.fillStyle = C.curbB; ctx.fillRect(bx - w / 2, by - h / 2, w, h);
      ctx.fillStyle = C.flag; for (let i = -2; i < 10; i++) { const sx = bx - w / 2 + i * h * 1.2; ctx.beginPath(); ctx.moveTo(sx, by + h / 2); ctx.lineTo(sx + h * 0.6, by + h / 2); ctx.lineTo(sx + h * 1.2, by - h / 2); ctx.lineTo(sx + h * 0.6, by - h / 2); ctx.fill(); }
      ctx.restore();
    };
    const officer = (ox: number, oy: number) => {
      const s = fig() * 1.08;
      ctx.fillStyle = C.shadow; ctx.beginPath(); ctx.ellipse(ox, oy + s * 0.42, s * 0.36, s * 0.1, 0, 0, 7); ctx.fill();
      ctx.fillStyle = C.uniform; rrect(ox - s * 0.3, oy - s * 0.25, s * 0.6, s * 0.62, s * 0.15);
      ctx.fillStyle = SKIN[2]; ctx.beginPath(); ctx.arc(ox, oy - s * 0.4, s * 0.16, 0, 7); ctx.fill();
      ctx.fillStyle = C.uniformDk; rrect(ox - s * 0.19, oy - s * 0.6, s * 0.38, s * 0.13, s * 0.05);
      ctx.fillStyle = C.shield; rrect(ox - s * 0.32, oy - s * 0.12, s * 0.64, s * 0.48, s * 0.06);
      ctx.strokeStyle = C.shieldEdge; ctx.lineWidth = Math.max(1.5, s * 0.03); ctx.beginPath(); ctx.roundRect(ox - s * 0.32, oy - s * 0.12, s * 0.64, s * 0.48, s * 0.06); ctx.stroke();
    };

    const draw = () => {
      if (!W) return;
      ctx.save();
      if (shake > 0 && !still.matches) ctx.translate((Math.random() - 0.5) * shake * 22, (Math.random() - 0.5) * shake * 22);
      const ww = walkW(), lw = laneW();
      ctx.fillStyle = C.walk; ctx.fillRect(-20, -20, W + 40, H + 40);
      ctx.fillStyle = C.seam; const tile = ww * 1.4;
      for (let y = (offset % tile) - tile; y < H; y += tile) { ctx.fillRect(0, y, ww, 2); ctx.fillRect(W - ww, y, ww, 2); }
      ctx.fillStyle = C.asphalt; ctx.fillRect(ww, -20, W - ww * 2, H + 40);
      const seg = H / 14;
      for (let y = (offset % (seg * 2)) - seg * 2; y < H; y += seg * 2) {
        ctx.fillStyle = C.curbA; ctx.fillRect(ww - 6, y, 6, seg); ctx.fillRect(W - ww, y, 6, seg);
        ctx.fillStyle = C.curbB; ctx.fillRect(ww - 6, y + seg, 6, seg); ctx.fillRect(W - ww, y + seg, 6, seg);
      }
      ctx.fillStyle = C.dash; const dl = H / 18;
      for (let y = (offset % (dl * 2.4)) - dl * 2.4; y < H; y += dl * 2.4) for (const k of [1, 2]) ctx.fillRect(ww + lw * k - 2, y, 4, dl);
      const lamp = H / 3;
      for (let y = (offset % lamp) - lamp; y < H + lamp; y += lamp) for (const lx of [ww * 0.5, W - ww * 0.5]) {
        ctx.fillStyle = C.glow; ctx.beginPath(); ctx.arc(lx, y, ww * 0.45, 0, 7); ctx.fill();
        ctx.fillStyle = C.post; ctx.beginPath(); ctx.arc(lx, y, ww * 0.22, 0, 7); ctx.fill();
        ctx.fillStyle = C.bulb; ctx.beginPath(); ctx.arc(lx, y, ww * 0.11, 0, 7); ctx.fill();
      }
      for (const o of obs) if (o.y < runnerY()) o.low ? barricade(laneX(o.lane), o.y) : officer(laneX(o.lane), o.y);
      const s = fig(), gap = s * 0.95, n = followers();
      for (let i = n - 1; i >= 0; i--) person(trail[i], runnerY() + gap * (i + 1), s * 0.92, SKIN[skins[i]], clock * 9 + i, false);
      const lift = jumpT > 0 ? Math.sin(Math.PI * (jumpT / 0.6)) : 0;
      person(x, runnerY() - lift * s * 0.55, s * (1 + lift * 0.18), SKIN[0], clock * 9, true);
      for (const o of obs) if (o.y >= runnerY()) o.low ? barricade(laneX(o.lane), o.y) : officer(laneX(o.lane), o.y);
      ctx.restore();
    };

    const reset = () => {
      lane = 1; x = laneX(1); trail = trail.map(() => x); jumpT = 0; obs = []; score = 0; shown = -1;
      speed = H * 0.5; spawn = 1.2; shake = 0;
    };
    const spawnRow = () => {
      const lanes = [0, 1, 2].sort(() => Math.random() - 0.5);
      const count = score > 120 && Math.random() < 0.35 ? 2 : 1;
      for (const l of lanes.slice(0, count)) obs.push({ lane: l, y: -fig(), low: Math.random() < 0.45 });
    };
    const over = () => {
      shake = 0.35;
      best = Math.max(best, Math.floor(score));
      localStorage.setItem(BEST, String(best));
      setHud({ score: Math.floor(score), best });
      set("over");
    };
    const step = (dt: number) => {
      clock += dt; if (shake > 0) shake = Math.max(0, shake - dt);
      const scroll = m === "run" ? speed : m === "idle" ? H * 0.5 * 0.45 : 0;
      offset += scroll * dt;
      x += (laneX(lane) - x) * Math.min(1, dt * 14);
      for (let i = 0; i < trail.length; i++) { const t = i === 0 ? x : trail[i - 1]; trail[i] += (t - trail[i]) * Math.min(1, dt * 9); }
      if (m !== "run") return;
      if (jumpT > 0) { jumpT += dt; if (jumpT >= 0.6) jumpT = 0; }
      score += dt * 10;
      speed = Math.min(H * 1.35, speed + H * 0.012 * dt);
      spawn -= dt;
      if (spawn <= 0) { spawnRow(); spawn = Math.max(fig() * 2.4, H * (0.42 - score / 6000)) / speed; }
      const ry = runnerY(), s = fig(), lift = jumpT > 0 ? Math.sin(Math.PI * (jumpT / 0.6)) : 0;
      for (const o of obs) {
        o.y += speed * dt;
        const reach = o.low ? s * 0.3 : s * 0.55;
        if (Math.abs(o.y - ry) < reach && Math.abs(laneX(o.lane) - x) < laneW() * 0.5) {
          if (o.low && lift > 0.3) continue;
          over(); break;
        }
      }
      obs = obs.filter((o) => o.y < H + s * 2);
      const f = Math.floor(score);
      if (f !== shown) { shown = f; setHud((h) => ({ ...h, score: f })); }
    };
    const frame = (t: number) => {
      const dt = Math.min(0.033, (t - (last || t)) / 1000); last = t;
      step(dt); draw();
      if (animate()) raf = requestAnimationFrame(frame);
    };
    const animate = () => visible && !document.hidden && (m === "run" || shake > 0 || (m === "idle" && !still.matches));
    const loop = () => {
      cancelAnimationFrame(raf); last = 0;
      if (animate()) raf = requestAnimationFrame(frame); else draw();
    };

    const move = (d: number) => { if (m === "run") lane = Math.max(0, Math.min(2, lane + d)); };
    const hop = () => { if (m === "run" && jumpT === 0) jumpT = 0.0001; };
    const start = () => { reset(); set("run"); loop(); canvas.focus({ preventScroll: true }); };
    const resume = () => { set("run"); loop(); canvas.focus({ preventScroll: true }); };
    const pause = () => { if (m === "run") { set("paused"); loop(); } };
    api.current = { start, resume };

    const onKey = (e: KeyboardEvent) => {
      if (m !== "run") return;
      const k = e.key.toLowerCase();
      if (k === "arrowleft" || k === "a") move(-1);
      else if (k === "arrowright" || k === "d") move(1);
      else if (k === "arrowup" || k === "w" || k === " ") hop();
      else if (k === "escape" || k === "p") return pause();
      else return;
      e.preventDefault();
    };
    let px0 = 0, py0 = 0;
    const down = (e: PointerEvent) => { px0 = e.clientX; py0 = e.clientY; };
    const up = (e: PointerEvent) => {
      if (m !== "run") return;
      const dx = e.clientX - px0, dy = e.clientY - py0;
      if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1);
      else if (dy < -28) hop();
      else if (Math.hypot(dx, dy) < 12) {
        const r = canvas.getBoundingClientRect(), tx = (e.clientX - r.left) / r.width;
        tx < 1 / 3 ? move(-1) : tx > 2 / 3 ? move(1) : hop();
      }
    };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (!visible) pause(); loop(); }, { threshold: 0.25 });
    const onVis = () => { if (document.hidden) pause(); loop(); };
    const ro = new ResizeObserver(fit);

    fit(); reset(); loop();
    io.observe(canvas); ro.observe(canvas);
    addEventListener("keydown", onKey);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointerup", up);
    document.addEventListener("visibilitychange", onVis);
    still.addEventListener("change", loop);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      removeEventListener("keydown", onKey);
      canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointerup", up);
      document.removeEventListener("visibilitychange", onVis); still.removeEventListener("change", loop);
    };
  }, []);

  return (
    <div className={`stage ${mode}`}>
      <canvas ref={cv} tabIndex={-1} role="img" aria-label="Caravan Dash, playable in the browser: a flag-bearer leads the march down a three-lane road" />
      {mode !== "idle" && <p className="hud" aria-hidden="true"><b>{hud.score}</b> m <span>Best {hud.best}</span></p>}
      {mode === "idle" && (
        <div className="veil">
          <button className="btn go" type="button" onClick={() => api.current?.start()}>Start the march</button>
          <p className="keys">Swipe, or tap the sides to change lane and the middle to hop. On a keyboard: arrow keys.</p>
        </div>
      )}
      {mode === "paused" && (
        <div className="veil">
          <button className="btn go" type="button" onClick={() => api.current?.resume()}>Resume</button>
        </div>
      )}
      {mode === "over" && (
        <div className="veil" role="status">
          <p className="stopped">March stopped</p>
          <p className="metres"><b>{hud.score}</b> metres marched</p>
          <p className="best">Best {hud.best}</p>
          <button className="btn go" type="button" onClick={() => api.current?.start()}>Run again</button>
        </div>
      )}
    </div>
  );
}
