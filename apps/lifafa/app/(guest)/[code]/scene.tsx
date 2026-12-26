"use client";

import { useEffect, useRef, useState } from "react";
import { initials, type Fx } from "@/lib/themes";

/** The lifafa the guest opens. The tap starts the flowers and the music; nothing plays before it. */
export function Scene({ names, hi, cover, dateLabel, fx, music, children }: { names: string; hi: string; cover: string; dateLabel: string; fx: Fx; music: string; children: React.ReactNode }) {
  const [state, setState] = useState<"shut" | "opening" | "open">("shut");
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  const toggle = (on: boolean) => {
    const a = audio.current;
    if (!a) return;
    if (!on) return a.pause();
    a.volume = 0.7;
    a.play().catch(() => setPlaying(false)); // a blocked or missing track must not stop the invite
  };
  function open() {
    setState("opening");
    toggle(true);
    setTimeout(() => setState("open"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1300);
  }
  useEffect(() => {
    const hide = () => { if (document.hidden) audio.current?.pause(); };
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, []);

  return (
    <>
      <noscript><style>{".lf{display:none!important}"}</style></noscript>
      <div inert={state === "shut"}>{children}</div>
      {state !== "open" && (
        <div className="lf" data-state={state} role="dialog" aria-modal="true" aria-label={`Invitation from ${names}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt="" className="lf-bg" fetchPriority="high" />
          <div className="lf-copy">
            <p lang="hi" className="lf-hi">{hi}</p>
            <p className="lf-names">{names}</p>
            {dateLabel && <p className="font-semibold">{dateLabel}</p>}
            <button type="button" autoFocus onClick={open} disabled={state === "opening"} className="lf-seal" aria-label={`Open the invitation from ${names}`}>
              <span>{initials(names)}</span>
            </button>
            <p>Tap the seal to open, with music.</p>
          </div>
        </div>
      )}
      {state !== "shut" && <Falling fx={fx} />}
      <audio ref={audio} src={`/music/${music}.m4a`} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {state !== "shut" && (
        <button type="button" onClick={() => toggle(!playing)} aria-pressed={playing} aria-label={playing ? "Turn the music off" : "Turn the music on"} className="lf-music press">
          <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V6l10-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" />{!playing && <path d="M3 3l18 18" />}
          </svg>
        </button>
      )}
    </>
  );
}

type P = { x: number; y: number; vx: number; vy: number; s: number; r: number; w: number; k: number; t: number; life: number };

/** Flowers, sparks or stars over the page: a burst on opening, then a light drift. Never blocks taps. */
function Falling({ fx }: { fx: Fx }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current, x = cv?.getContext("2d");
    if (!cv || !x || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = 0, H = 0, raf = 0, last = 0;
    const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; };
    size(); addEventListener("resize", size);
    const blooms = new Image(); if (fx === "genda") blooms.src = "/art/blooms.webp";
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const petals = fx === "genda" || fx === "gulab";
    const make = (burst: boolean): P => petals
      ? { x: rnd(0, W), y: burst ? rnd(-H * 0.9, -20) : -30, vx: rnd(-14, 14), vy: rnd(48, 105), s: rnd(0.55, 1.1), r: rnd(0, 6.28), w: rnd(-1.4, 1.4), k: (Math.random() * 10) | 0, t: rnd(0, 6), life: 60 }
      : fx === "sparks"
        ? { x: W * rnd(0.05, 0.95), y: H * rnd(0.72, 0.9), vx: rnd(-26, 26), vy: rnd(-250, -130), s: rnd(0.8, 2.1), r: 0, w: 0, k: 0, t: 0, life: rnd(1.4, 2.6) }
        : { x: rnd(0, W), y: rnd(0, H * 0.3), vx: 0, vy: 0, s: rnd(0.7, 2), r: 0, w: rnd(1, 2.6), k: 0, t: rnd(0, 6), life: rnd(5, 12) };
    let ps: P[] = Array.from({ length: petals ? 46 : fx === "sparks" ? 70 : 46 }, () => make(true));
    const drift = petals ? 11 : fx === "sparks" ? 60 : 46;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      const fade = Math.max(0, 1 - Math.max(0, scrollY - (petals ? H * 0.5 : 0)) / (H * 0.7)); // all of it belongs to the painting, never over the words and forms
      for (const p of ps) {
        p.t += dt; p.life -= dt * (fx === "sparks" && p.vy > 0 ? 2.4 : 1);
        if (petals) {
          p.x += (p.vx + Math.sin(p.t * 1.6) * 24) * dt; p.y += p.vy * dt; p.r += p.w * dt;
          x.globalAlpha = fade; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(p.s, p.s * (0.55 + 0.45 * Math.abs(Math.cos(p.t * 1.7))));
          if (fx === "genda" && p.k < 5 && blooms.complete && blooms.naturalWidth) x.drawImage(blooms, p.k * 96, 0, 96, 96, -17, -17, 34, 34);
          else {
            x.fillStyle = fx === "genda" ? ["#F59A0C", "#FFB627", "#E8740C"][p.k % 3] : ["#B3122F", "#D43A55", "#EE8FA0", "#8C0F26"][p.k % 4];
            x.beginPath(); x.moveTo(0, 9); x.bezierCurveTo(-12, 2, -8, -10, 0, -7); x.bezierCurveTo(8, -10, 12, 2, 0, 9); x.fill();
          }
          x.restore();
        } else if (fx === "sparks") {
          p.vy += 130 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          x.globalAlpha = Math.max(0, Math.min(1, p.life)) * fade; x.strokeStyle = "#FFCF6B"; x.lineWidth = p.s;
          x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * 0.05, p.y - p.vy * 0.05); x.stroke();
        } else {
          x.globalAlpha = (0.25 + 0.75 * Math.abs(Math.sin(p.t * p.w * 0.5))) * Math.min(1, Math.max(0, p.life)) * fade; x.fillStyle = "#FFF3CF";
          x.beginPath(); x.arc(p.x, p.y, p.s, 0, 6.29); x.fill();
        }
      }
      x.globalAlpha = 1;
      ps = ps.filter((p) => p.life > 0 && p.y < H + 40);
      if (scrollY < H * 0.6 && ps.length < drift && Math.random() < (petals ? 0.03 : 0.6)) ps.push(make(false));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, [fx]);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-20 size-full" />;
}

/** Days, hours and minutes to the first function. Empty until mounted so server and browser agree. */
export function Countdown({ to }: { to: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(new Date(to).getTime() - Date.now());
    tick(); const i = setInterval(tick, 20000);
    return () => clearInterval(i);
  }, [to]);
  if (left !== null && left <= 0) return null;
  const m = left === null ? null : Math.floor(left / 60000);
  const parts: [string, number | null][] = [["days", m && Math.floor(m / 1440)], ["hours", m && Math.floor(m / 60) % 24], ["minutes", m && m % 60]];
  return (
    <dl className="iv-count" aria-label="Time left">
      {parts.map(([k, v]) => <div key={k}><dd>{v ?? "\u00A0"}</dd><dt>{k}</dt></div>)}
    </dl>
  );
}
