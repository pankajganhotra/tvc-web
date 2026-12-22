"use client";
import { useEffect, useRef, useState } from "react";

// Playable browser version of the Brick Blocker rules: drag (or arrow keys) to move the paddle, tap to launch,
// where the ball meets the paddle sets its angle, grey bricks take two hits, each cleared wall is a little faster,
// three lives. Physics run in a fixed 360x540 field that is scaled to the canvas.
type Mode = "idle" | "run" | "paused" | "over";
const FW = 360, FH = 540, COLS = 8, BW = 40, BH = 18, GAP = 4, LEFT = (FW - COLS * BW - (COLS - 1) * GAP) / 2, TOP = 64;
const PY = 500, PH = 12, R = 6, BEST = "brick-blocker-best";
const HUE: Record<string, [string, string]> = {
  r: ["#E8412C", "#A82A1A"], y: ["#FFC93C", "#C98A0C"], g: ["#3DBB5A", "#23863B"], b: ["#3BA7E0", "#1F74A8"], a: ["#9AA3B5", "#5E6779"],
};
const SCREEN = "#13213C", GRID = "rgba(255,255,255,.04)", PADDLE = "#EAF2FF", PADDLE_EDGE = "#3BA7E0", BALL = "#FFFFFF", CRACK = "rgba(19,33,60,.7)";
const LAYOUTS = [
  ["rrrrrrrr", "yyyyyyyy", "gggggggg", "bbbbbbbb"],
  ["aaaaaaaa", "rryyyyrr", "rrggggrr", "..gggg..", "...bb..."],
  ["a......a", "ryryryry", "gbgbgbgb", "a.a..a.a", "yyyyyyyy"],
];
type Brick = { x: number; y: number; k: string; hp: number };
type Spark = { x: number; y: number; vx: number; vy: number; t: number; c: string };

export default function Game() {
  const cv = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ start: () => void; resume: () => void } | null>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [hud, setHud] = useState({ score: 0, best: 0, lives: 3, level: 1 });

  useEffect(() => {
    const canvas = cv.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let scale = 1, raf = 0, last = 0, visible = true, warm = false, m: Mode = "idle";
    let bricks: Brick[] = [], sparks: Spark[] = [];
    let px = FW / 2, pw = 76, target = FW / 2, keyDir = 0;
    let ball = { x: FW / 2, y: PY - R - 1, vx: 0, vy: 0, stuck: true };
    let score = 0, lives = 3, level = 0, serveT = 0;
    let best = Number(localStorage.getItem(BEST) || 0);
    const push = () => setHud({ score, best, lives, level: level + 1 });
    const set = (n: Mode) => { m = n; setMode(n); };

    const build = (n: number) => {
      bricks = [];
      LAYOUTS[n % LAYOUTS.length].forEach((row, r) => [...row].forEach((k, c) => {
        if (k !== ".") bricks.push({ x: LEFT + c * (BW + GAP), y: TOP + r * (BH + GAP), k, hp: k === "a" ? 2 : 1 });
      }));
    };
    const speed = () => 300 * Math.pow(1.08, level);
    const serve = () => { ball = { x: px, y: PY - R - 1, vx: 0, vy: 0, stuck: true }; serveT = 0; };
    const launch = () => {
      if (!ball.stuck) return;
      const a = (Math.random() * 0.6 - 0.3);
      ball.vx = Math.sin(a) * speed(); ball.vy = -Math.cos(a) * speed(); ball.stuck = false;
    };

    const fit = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      scale = canvas.width / FW;
      ctx.setTransform(scale, 0, 0, canvas.height / FH, 0, 0);
      draw();
    };

    const rr = (x: number, y: number, w: number, h: number, r: number) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
    const brick = (b: Brick) => {
      const [base, dark] = HUE[b.k];
      ctx.fillStyle = dark; rr(b.x, b.y, BW, BH, 4); ctx.fill();
      ctx.fillStyle = base; rr(b.x, b.y, BW, BH - 3, 4); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.35)"; rr(b.x + 3, b.y + 2, BW - 6, 4, 2); ctx.fill();
      if (b.k === "a") {
        ctx.fillStyle = dark; for (const dx of [5, BW - 5]) { ctx.beginPath(); ctx.arc(b.x + dx, b.y + BH / 2, 1.6, 0, 7); ctx.fill(); }
        if (b.hp === 1) { ctx.strokeStyle = CRACK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(b.x + 14, b.y + 2); ctx.lineTo(b.x + 20, b.y + 8); ctx.lineTo(b.x + 17, b.y + 12); ctx.lineTo(b.x + 25, b.y + 15); ctx.stroke(); }
      }
    };
    const draw = () => {
      ctx.fillStyle = SCREEN; ctx.fillRect(0, 0, FW, FH);
      ctx.fillStyle = GRID; for (let x = 0; x < FW; x += 24) ctx.fillRect(x, 0, 1, FH); for (let y = 0; y < FH; y += 24) ctx.fillRect(0, y, FW, 1);
      bricks.forEach(brick);
      for (const s of sparks) { ctx.globalAlpha = Math.max(0, 1 - s.t / 0.5); ctx.fillStyle = s.c; ctx.fillRect(s.x - 1.5, s.y - 1.5, 3, 3); }
      ctx.globalAlpha = 1;
      ctx.fillStyle = PADDLE_EDGE; rr(px - pw / 2, PY, pw, PH, PH / 2); ctx.fill();
      ctx.fillStyle = PADDLE; rr(px - pw / 2 + 8, PY + 2, pw - 16, PH - 5, 3); ctx.fill();
      ctx.fillStyle = BALL; ctx.beginPath(); ctx.arc(ball.x, ball.y, R, 0, 7); ctx.fill();
    };

    const hitBrick = (b: Brick) => {
      b.hp--;
      if (m === "run") score += b.k === "a" ? (b.hp ? 0 : 150) : 100;
      if (b.hp <= 0) {
        bricks = bricks.filter((o) => o !== b);
        if (!still.matches) for (let i = 0; i < 10; i++) { const a = Math.random() * 6.28, v = 60 + Math.random() * 120; sparks.push({ x: b.x + BW / 2, y: b.y + BH / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, c: HUE[b.k][0] }); }
      }
      if (m === "run") push();
    };
    const physics = (dt: number) => {
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x < R) { ball.x = R; ball.vx = Math.abs(ball.vx); }
      if (ball.x > FW - R) { ball.x = FW - R; ball.vx = -Math.abs(ball.vx); }
      if (ball.y < R) { ball.y = R; ball.vy = Math.abs(ball.vy); }
      if (ball.vy > 0 && ball.y + R >= PY && ball.y < PY + PH && Math.abs(ball.x - px) <= pw / 2 + R) {
        const off = Math.max(-1, Math.min(1, (ball.x - px) / (pw / 2)));
        const a = off * 1.05, v = speed();
        ball.vx = Math.sin(a) * v; ball.vy = -Math.cos(a) * v; ball.y = PY - R;
      }
      for (const b of bricks) {
        const cx = Math.max(b.x, Math.min(ball.x, b.x + BW)), cy = Math.max(b.y, Math.min(ball.y, b.y + BH));
        const dx = ball.x - cx, dy = ball.y - cy;
        if (dx * dx + dy * dy <= R * R) {
          const ox = Math.min(ball.x + R - b.x, b.x + BW - (ball.x - R)), oy = Math.min(ball.y + R - b.y, b.y + BH - (ball.y - R));
          if (ox < oy) ball.vx = ball.x < b.x + BW / 2 ? -Math.abs(ball.vx) : Math.abs(ball.vx);
          else ball.vy = ball.y < b.y + BH / 2 ? -Math.abs(ball.vy) : Math.abs(ball.vy);
          hitBrick(b); break;
        }
      }
    };
    const step = (dt: number) => {
      if (m === "idle") target = ball.stuck ? FW / 2 : ball.x + Math.sin(performance.now() / 700) * 18;
      if (keyDir) target = px + keyDir * 460 * dt;
      target = Math.max(pw / 2, Math.min(FW - pw / 2, target));
      px += (target - px) * Math.min(1, dt * (m === "idle" ? 7 : 30));
      sparks = sparks.filter((s) => (s.t += dt) < 0.5); for (const s of sparks) { s.x += s.vx * dt; s.y += s.vy * dt; }
      if (ball.stuck) {
        ball.x = px; ball.y = PY - R - 1;
        if (m === "idle" && (serveT += dt) > 0.8) launch();
        return;
      }
      const n = Math.ceil((Math.hypot(ball.vx, ball.vy) * dt) / (R * 0.8));
      for (let i = 0; i < n; i++) physics(dt / n);
      if (ball.y > FH + R) {
        if (m === "run") { lives--; push(); if (lives <= 0) return over(); }
        serve();
      }
      if (!bricks.length) {
        level = m === "run" ? level + 1 : level; build(m === "run" ? level : 0); serve();
        if (m === "run") push();
      }
    };
    const over = () => {
      best = Math.max(best, score); localStorage.setItem(BEST, String(best));
      push(); set("over"); loop();
    };
    const frame = (t: number) => {
      const dt = Math.min(0.033, (t - (last || t)) / 1000); last = t;
      step(dt); draw();
      if (animate()) raf = requestAnimationFrame(frame);
    };
    const animate = () => visible && !document.hidden && (m === "run" || (m === "idle" && warm && !still.matches));
    const loop = () => { cancelAnimationFrame(raf); last = 0; if (animate()) raf = requestAnimationFrame(frame); else draw(); };

    const start = () => { score = 0; lives = 3; level = 0; sparks = []; build(0); px = target = FW / 2; serve(); push(); set("run"); loop(); canvas.focus({ preventScroll: true }); };
    const resume = () => { set("run"); loop(); canvas.focus({ preventScroll: true }); };
    const pause = () => { if (m === "run") { keyDir = 0; set("paused"); loop(); } };
    api.current = { start, resume };

    const toField = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * FW; };
    const onMove = (e: PointerEvent) => { if (m === "run" && (e.pointerType === "mouse" || e.buttons)) target = toField(e); };
    const onDown = (e: PointerEvent) => { if (m !== "run") return; target = toField(e); canvas.setPointerCapture(e.pointerId); };
    const onUp = () => { if (m === "run") launch(); };
    const onKey = (e: KeyboardEvent) => {
      if (m !== "run") return;
      const k = e.key.toLowerCase(), down = e.type === "keydown";
      if (k === "arrowleft" || k === "a") keyDir = down ? -1 : keyDir === -1 ? 0 : keyDir;
      else if (k === "arrowright" || k === "d") keyDir = down ? 1 : keyDir === 1 ? 0 : keyDir;
      else if (down && (k === " " || k === "arrowup" || k === "enter")) launch();
      else if (down && (k === "escape" || k === "p")) return pause();
      else return;
      e.preventDefault();
    };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (!visible) pause(); loop(); }, { threshold: 0.25 });
    const onVis = () => { if (document.hidden) pause(); loop(); };
    const ro = new ResizeObserver(fit);

    build(0); serve(); setHud((h) => ({ ...h, best })); fit(); loop();
    // Hold the attract loop until the page has settled, so it doesn't compete with first load.
    const warmT = setTimeout(() => { warm = true; loop(); }, 2000);
    io.observe(canvas); ro.observe(canvas);
    canvas.addEventListener("pointermove", onMove); canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("pointerup", onUp);
    addEventListener("keydown", onKey); addEventListener("keyup", onKey);
    document.addEventListener("visibilitychange", onVis); still.addEventListener("change", loop);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(warmT); io.disconnect(); ro.disconnect();
      canvas.removeEventListener("pointermove", onMove); canvas.removeEventListener("pointerdown", onDown); canvas.removeEventListener("pointerup", onUp);
      removeEventListener("keydown", onKey); removeEventListener("keyup", onKey);
      document.removeEventListener("visibilitychange", onVis); still.removeEventListener("change", loop);
    };
  }, []);

  return (
    <div className={`screen ${mode}`}>
      <canvas ref={cv} tabIndex={-1} role="img" aria-label="Brick Blocker, playable in the browser: a paddle, a ball and a wall of glossy bricks" />
      {mode !== "idle" && (
        <p className="hud" aria-hidden="true">
          <span>Score <b>{hud.score}</b></span><span>Level {hud.level}</span><span aria-label={`${hud.lives} lives`}>{"●".repeat(Math.max(0, hud.lives))}{"○".repeat(Math.max(0, 3 - hud.lives))}</span>
        </p>
      )}
      {mode === "idle" && (
        <div className="veil">
          <button className="btn go" type="button" onClick={() => api.current?.start()}>Play a round</button>
          <p className="keys">Drag to move the paddle and tap to launch. On a keyboard: arrow keys and space.</p>
        </div>
      )}
      {mode === "paused" && (
        <div className="veil"><button className="btn go" type="button" onClick={() => api.current?.resume()}>Resume</button></div>
      )}
      {mode === "over" && (
        <div className="veil full" role="status">
          <p className="big">Game over</p>
          <p className="final"><b>{hud.score}</b> points, level {hud.level}</p>
          <p className="best">Best {hud.best}</p>
          <button className="btn go" type="button" onClick={() => api.current?.start()}>Play again</button>
        </div>
      )}
    </div>
  );
}
