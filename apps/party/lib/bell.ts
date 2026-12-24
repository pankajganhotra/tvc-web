"use client";
/** Brass bell, synthesised (no audio file): inharmonic partials with exponential decay. */
let ctx: AudioContext | null = null;
export function unlockAudio() {
  try { ctx ??= new AudioContext(); if (ctx.state === "suspended") void ctx.resume(); } catch { /* no audio */ }
}
export function ringBell(base = 620) {
  unlockAudio();
  if (!ctx) return;
  const t = ctx.currentTime, out = ctx.createGain();
  out.gain.value = 0.32; out.connect(ctx.destination);
  [[1, 1, 2.2], [2.0, 0.5, 1.4], [2.76, 0.42, 1.1], [5.4, 0.22, 0.6], [8.93, 0.12, 0.35]].forEach(([m, a, d]) => {
    const o = ctx!.createOscillator(), g = ctx!.createGain();
    o.frequency.value = base * m; o.type = "sine";
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.05);
  });
}
export function buzzHaptic() { try { navigator.vibrate?.([70, 40, 140]); } catch { /* unsupported */ } }
