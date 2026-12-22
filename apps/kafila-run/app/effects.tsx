"use client";
import { useEffect } from "react";

export default function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)),
      { threshold: 0.6 },
    );
    document.querySelectorAll(".swipes .card").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
  return null;
}
