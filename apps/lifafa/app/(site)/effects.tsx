"use client";
import { useEffect } from "react";

// Cookieless visit count (TVC-12) and one-time fade-up of sections.
export default function Effects() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const q = new URLSearchParams(window.location.search);
    if (!sessionStorage.getItem("v")) {
      sessionStorage.setItem("v", "1");
      fetch("/api/visit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ utm_source: q.get("utm_source") ?? "", ref: document.referrer }), keepalive: true }).catch(() => {});
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    document.querySelectorAll("main section:not(.hero) .w > *").forEach((e) => { e.classList.add("fu"); io.observe(e); });
    return () => io.disconnect();
  }, []);
  return null;
}
