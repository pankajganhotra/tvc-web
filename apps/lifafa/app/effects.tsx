"use client";
import { useEffect } from "react";

export default function Effects() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (!sessionStorage.getItem("v")) {
      sessionStorage.setItem("v", "1");
      fetch("/api/visit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ utm_source: q.get("utm_source") ?? "", ref: document.referrer }), keepalive: true }).catch(() => {});
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            const t = e.target as HTMLElement;
            t.classList.add("in");
            t.querySelectorAll<HTMLElement>(".bar i").forEach((i) => (i.style.width = i.dataset.w + "%"));
            io.unobserve(t);
          }
        }),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".fu").forEach((e) => io.observe(e));
    const cleanups: (() => void)[] = [() => io.disconnect()];
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
      document.querySelectorAll<HTMLElement>(".btn.p[data-petals]").forEach((b) => {
        let done = false;
        const on = () => {
          if (done) return;
          done = true;
          for (let i = 0; i < 12; i++) {
            const p = document.createElement("span");
            p.className = "petal";
            const a = (i / 12) * 6.283;
            p.style.setProperty("--x", Math.cos(a) * 70 + "px");
            p.style.setProperty("--y", Math.sin(a) * 70 - 20 + "px");
            p.style.setProperty("--r", i * 40 + "deg");
            b.appendChild(p);
          }
          b.classList.add("go");
        };
        b.addEventListener("mouseenter", on);
        cleanups.push(() => b.removeEventListener("mouseenter", on));
      });
    }
    return () => cleanups.forEach((f) => f());
  }, []);
  return null;
}
