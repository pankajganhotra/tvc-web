export type Size = "square" | "story";
export type ThemeId = "lights" | "sunrise" | "confetti";

export const SIZES: Record<Size, { label: string; w: number; h: number }> = {
  square: { label: "WhatsApp (square)", w: 1080, h: 1080 },
  story: { label: "Story (9:16)", w: 1080, h: 1920 },
};

export const THEMES: Record<ThemeId, { label: string }> = {
  lights: { label: "Festive lights" },
  sunrise: { label: "Sunrise" },
  confetti: { label: "Confetti" },
};

export const MAX_NAME = 40;
export const MAX_MESSAGE = 160;

/** Greedy word wrap. `measure` returns text width; over-long words are hard-split. */
export function wrapText(text: string, maxWidth: number, measure: (s: string) => number): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const word of para.split(/\s+/).filter(Boolean)) {
      let w = word;
      while (measure(w) > maxWidth && w.length > 1) {
        let n = w.length - 1;
        while (n > 1 && measure(w.slice(0, n)) > maxWidth) n--;
        if (line) lines.push(line);
        line = "";
        lines.push(w.slice(0, n));
        w = w.slice(n);
      }
      const next = line ? `${line} ${w}` : w;
      if (line && measure(next) > maxWidth) {
        lines.push(line);
        line = w;
      } else line = next;
    }
    lines.push(line);
  }
  return lines;
}

// Small deterministic PRNG so previews and downloads match.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Ctx = CanvasRenderingContext2D;

function bgLights(ctx: Ctx, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#1b1146");
  g.addColorStop(1, "#4a1d6b");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const colors = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0", "#f78c6b"];
  // a drooping string of bulbs across the top
  const n = 9;
  ctx.strokeStyle = "#0d0830";
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const x = (w / n) * i;
    const y = 70 + Math.sin((i / n) * Math.PI * 2) * 30;
    if (i) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
  }
  ctx.stroke();
  for (let i = 0; i <= n; i++) {
    const x = (w / n) * i;
    const y = 70 + Math.sin((i / n) * Math.PI * 2) * 30;
    const c = colors[i % colors.length];
    const glow = ctx.createRadialGradient(x, y + 30, 4, x, y + 30, 70);
    glow.addColorStop(0, c);
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - 80, y - 40, 160, 160);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(x, y + 30, 16, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const r = rng(7);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  for (let i = 0; i < 70; i++) {
    ctx.beginPath();
    ctx.arc(r() * w, 220 + r() * (h - 220), 1 + r() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function bgSunrise(ctx: Ctx, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#ffb347");
  g.addColorStop(0.55, "#ff7e6b");
  g.addColorStop(1, "#7b2d8e");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h * 0.82;
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  for (let i = 0; i < 12; i++) {
    const a0 = Math.PI + (i * Math.PI) / 12;
    const a1 = a0 + Math.PI / 24;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, h, a0, a1);
    ctx.fill();
  }
  ctx.fillStyle = "#fff3c4";
  ctx.beginPath();
  ctx.arc(cx, cy, w * 0.17, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "#4b1d5e";
  ctx.fillRect(0, cy, w, h - cy);
  ctx.fillStyle = "#3a1549";
  ctx.beginPath();
  ctx.moveTo(0, cy);
  for (let x = 0; x <= w; x += 60) ctx.lineTo(x, cy - 40 - ((x / 60) % 3) * 30);
  ctx.lineTo(w, cy);
  ctx.fill();
}

function bgConfetti(ctx: Ctx, w: number, h: number) {
  ctx.fillStyle = "#fff8ec";
  ctx.fillRect(0, 0, w, h);
  const colors = ["#e63946", "#f4a261", "#2a9d8f", "#457b9d", "#8338ec", "#ffbe0b"];
  const r = rng(42);
  for (let i = 0; i < Math.round((w * h) / 9000); i++) {
    ctx.save();
    ctx.translate(r() * w, r() * h);
    ctx.rotate(r() * Math.PI);
    ctx.fillStyle = colors[Math.floor(r() * colors.length)];
    const s = 14 + r() * 26;
    if (i % 3 === 0) {
      ctx.beginPath();
      ctx.arc(0, 0, s / 2.2, 0, Math.PI * 2);
      ctx.fill();
    } else ctx.fillRect(-s / 2, -s / 5, s, s / 2.5);
    ctx.restore();
  }
  // calm panel so text stays readable
  ctx.fillStyle = "rgba(255,248,236,0.93)";
  const m = w * 0.08;
  ctx.fillRect(m, h * 0.2, w - m * 2, h * 0.6);
}

const BG: Record<ThemeId, (ctx: Ctx, w: number, h: number) => void> = {
  lights: bgLights,
  sunrise: bgSunrise,
  confetti: bgConfetti,
};

const INK: Record<ThemeId, { head: string; body: string; shadow: boolean }> = {
  lights: { head: "#ffd166", body: "#ffffff", shadow: true },
  sunrise: { head: "#ffffff", body: "#fff3e0", shadow: true },
  confetti: { head: "#b5179e", body: "#2a2118", shadow: false },
};

export function drawGreeting(
  canvas: HTMLCanvasElement,
  opts: { theme: ThemeId; size: Size; headline: string; names: string; message: string },
): void {
  const { w, h } = SIZES[opts.size];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  BG[opts.theme](ctx, w, h);
  const ink = INK[opts.theme];
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  if (ink.shadow) {
    ctx.shadowColor = "rgba(0,0,0,0.35)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
  }
  const maxW = w * 0.78;
  const font = (wt: number, px: number) => `${wt} ${px}px system-ui, sans-serif`;
  const block = (text: string, wt: number, px: number, lh: number, color: string) => {
    ctx.font = font(wt, px);
    const lines = wrapText(text, maxW, (s) => ctx.measureText(s).width);
    return { lines, px, lh, wt, color };
  };
  const head = block(opts.headline, 800, opts.size === "story" ? 118 : 104, 1.12, ink.head);
  const msg = opts.message.trim() ? block(opts.message, 500, 52, 1.35, ink.body) : null;
  const names = opts.names.trim() ? block(opts.names, 700, 60, 1.25, ink.head) : null;
  const gap = 56;
  const hOf = (b: { lines: string[]; px: number; lh: number }) => b.lines.length * b.px * b.lh;
  const parts = [head, msg, names].filter((b): b is NonNullable<typeof b> => !!b);
  const total = parts.reduce((s, b) => s + hOf(b), 0) + gap * (parts.length - 1);
  let y = (h - total) / 2 + (opts.theme === "sunrise" ? -h * 0.06 : 0);
  for (const b of parts) {
    ctx.font = font(b.wt, b.px);
    ctx.fillStyle = b.color;
    for (const line of b.lines) {
      y += b.px * b.lh;
      ctx.fillText(line, w / 2, y - b.px * (b.lh - 1) * 0.5 - b.px * 0.2);
    }
    y += gap;
  }
}
