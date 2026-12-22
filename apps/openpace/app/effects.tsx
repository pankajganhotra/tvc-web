"use client";
import { useEffect } from "react";

export default function Effects() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    document.querySelectorAll<HTMLElement>("[data-n]").forEach((e) => {
      const t = +(e.dataset.n || 0);
      const d = +(e.dataset.d || 0);
      const s = performance.now();
      const f = (n: number) => {
        const p = Math.min((n - s) / 1200, 1);
        e.textContent = (t * p).toFixed(d);
        if (p < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
  }, []);
  return null;
}
