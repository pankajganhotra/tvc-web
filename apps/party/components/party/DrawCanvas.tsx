"use client";
import { useEffect, useRef } from "react";
import type { Stroke } from "../../party/games/draw";

const W = 1000, H = 750; // logical space, same on host and phones
const cssColor = (i: number) => `var(--p-draw${i})`;

function paint(g: CanvasRenderingContext2D, s: Stroke, el: HTMLElement) {
  g.strokeStyle = getComputedStyle(el).getPropertyValue(`--p-draw${s.c}`).trim() || "#000";
  g.lineWidth = s.w * 5; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath();
  s.p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  if (s.p.length === 1) g.lineTo(s.p[0][0] + 0.1, s.p[0][1]);
  g.stroke();
}

/** Read-only canvas for the big screen. */
export function ViewCanvas({ strokes, label }: { strokes: Stroke[]; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    g.clearRect(0, 0, W, H);
    strokes.forEach((s) => paint(g, s, c));
  }, [strokes, strokes.length]);
  return <canvas ref={ref} width={W} height={H} className="pt-canvas" role="img" aria-label={label} />;
}

/** The drawer's pad. Sends batches of up to 12 points about every 80 ms. */
export function PadCanvas({ color, width, onStroke, clearKey }: { color: number; width: number; onStroke: (s: Stroke) => void; clearKey: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const cur = useRef<{ pts: [number, number][]; sent: number } | null>(null);
  const opts = useRef({ color, width, onStroke });
  opts.current = { color, width, onStroke };

  useEffect(() => { const c = ref.current!; c.getContext("2d")!.clearRect(0, 0, W, H); }, [clearKey]);

  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const at = (e: PointerEvent): [number, number] => {
      const r = c.getBoundingClientRect();
      return [Math.max(0, Math.min(1000, Math.round(((e.clientX - r.left) / r.width) * W))), Math.max(0, Math.min(1000, Math.round(((e.clientY - r.top) / r.height) * H)))];
    };
    const flush = (final: boolean) => {
      const s = cur.current; if (!s) return;
      while (s.pts.length - s.sent > (final ? 0 : 11)) {
        const from = Math.max(0, s.sent - 1), to = Math.min(s.pts.length, from + 12);
        const stroke: Stroke = { c: opts.current.color, w: opts.current.width, p: s.pts.slice(from, to) };
        paint(g, stroke, c); opts.current.onStroke(stroke);
        s.sent = to;
        if (to === s.pts.length) break;
      }
    };
    const down = (e: PointerEvent) => { e.preventDefault(); c.setPointerCapture(e.pointerId); cur.current = { pts: [at(e)], sent: 0 }; flush(false); };
    const move = (e: PointerEvent) => { if (cur.current) { cur.current.pts.push(at(e)); flush(false); } };
    const up = () => { flush(true); cur.current = null; };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move);
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    return () => { c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up); };
  }, []);

  return <canvas ref={ref} width={W} height={H} className="pt-canvas pt-pad" data-testid="pad" aria-label="Drawing pad" />;
}
export { cssColor };
