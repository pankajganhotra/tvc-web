"use client";
import { useEffect, useRef, useState } from "react";

const COLORS = ["#22E6F2", "#FF3DA8", "#FFD23F", "#22E6F2", "#FF3DA8", "#FFD23F"];

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ROWS = 6, BH = 28, GAP = 6, TOP = 20;
    let w = 0, h = 0, cols = 0, bw = 0, raf = 0, last = 0;
    let bricks: number[] = []; // 0 = gone, else timer-less hit points
    let ball = { x: 0, y: 0, vx: 0, vy: 0 };
    let px = 0, pw = 0;

    const reset = () => {
      cols = Math.max(6, Math.round(w / 90));
      bw = (w - GAP * (cols + 1)) / cols;
      bricks = Array.from({ length: cols * ROWS }, (_, i) => (i % 7 === 3 ? 2 : 1));
      pw = Math.min(140, w * 0.25);
      ball = { x: w / 2, y: h - 60, vx: 220, vy: -300 };
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      reset();
    };
    const draw = () => {
      ctx.fillStyle = "#0A0820"; ctx.fillRect(0, 0, w, h);
      bricks.forEach((b, i) => {
        if (!b) return;
        const x = GAP + (i % cols) * (bw + GAP), y = TOP + Math.floor(i / cols) * (BH + GAP);
        ctx.fillStyle = b === 2 ? "#6b6894" : COLORS[Math.floor(i / cols)];
        ctx.fillRect(x, y, bw, BH);
        ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(x, y, bw, 4);
      });
      ctx.fillStyle = "#F4F2FF"; ctx.fillRect(px - pw / 2, h - 30, pw, 12);
      ctx.fillStyle = "#FFD23F"; ctx.fillRect(ball.x - 6, ball.y - 6, 12, 12);
    };
    const step = (dt: number) => {
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x < 6) { ball.x = 6; ball.vx = Math.abs(ball.vx); }
      if (ball.x > w - 6) { ball.x = w - 6; ball.vx = -Math.abs(ball.vx); }
      if (ball.y < 6) { ball.y = 6; ball.vy = Math.abs(ball.vy); }
      px += (ball.x - px) * Math.min(1, dt * 8); // auto-paddle follows ball
      if (ball.y > h - 36 && ball.y < h - 14 && ball.vy > 0 && Math.abs(ball.x - px) < pw / 2 + 6) {
        ball.vy = -Math.abs(ball.vy);
        ball.vx = ((ball.x - px) / (pw / 2)) * 280 + (ball.vx > 0 ? 40 : -40);
      }
      if (ball.y > h + 20) { ball.x = px; ball.y = h - 40; ball.vy = -300; }
      const c = Math.floor((ball.x - GAP) / (bw + GAP)), r = Math.floor((ball.y - TOP) / (BH + GAP));
      if (c >= 0 && c < cols && r >= 0 && r < ROWS && bricks[r * cols + c]) {
        bricks[r * cols + c]--; ball.vy = -ball.vy;
        setScore((s) => s + 100);
        if (!bricks.some(Boolean)) { bricks = Array.from({ length: cols * ROWS }, (_, i) => (i % 7 === 3 ? 2 : 1)); }
      }
    };
    const loop = (t: number) => {
      const dt = Math.min(0.033, (t - (last || t)) / 1000); last = t;
      step(dt); draw(); raf = requestAnimationFrame(loop);
    };
    const apply = () => {
      cancelAnimationFrame(raf); last = 0;
      if (mq.matches) {
        // static frame: pre-broken wall, ball resting
        bricks = bricks.map((b, i) => (i % 5 === 0 || i % 11 === 4 ? 0 : b));
        ball = { x: w * 0.62, y: h - 120, vx: 0, vy: 0 }; px = w * 0.6; draw();
      } else raf = requestAnimationFrame(loop);
    };
    resize(); px = w / 2; apply();
    const onResize = () => { resize(); px = w / 2; apply(); };
    window.addEventListener("resize", onResize);
    mq.addEventListener("change", apply);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); mq.removeEventListener("change", apply); };
  }, []);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <p aria-hidden="true" style={{ position: "absolute", right: 16, bottom: 12, margin: 0, fontFamily: "var(--font-pixel)", fontSize: 16, color: "#FFD23F", background: "#0A0820", padding: "6px 10px", border: "2px solid #FFD23F" }}>
        SCORE {String(score).padStart(6, "0")}
      </p>
    </>
  );
}
