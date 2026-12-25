"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BRAND } from "../../lib/brand";

/** Couples match-score card, 9:16 for Reels/Stories. Couples mode links here with real names + score. */
function Inner() {
  const qs = useSearchParams();
  const [site, setSite] = useState("");
  useEffect(() => setSite(location.host), []);
  const a = (qs.get("a") ?? "").slice(0, 16), b = (qs.get("b") ?? "").slice(0, 16);
  const score = Math.max(0, Math.min(100, Math.round(Number(qs.get("score")))));
  if (!a || !b || Number.isNaN(score)) return <main className="stage center"><h1 className="prompt">Play couples mode to get your card</h1><a className="btn" href="/">Back to the game</a></main>;
  const C = 2 * Math.PI * 88;
  return (
    <main className="cardpage">
      <article className="sharecard" aria-label={`${a} and ${b} match ${score} percent`}>
        <p className="eyebrow">Couples match</p>
        <h1 className="prompt">{a} <span>&amp;</span> {b}</h1>
        <div className="dial">
          <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" /><circle cx="100" cy="100" r="88" className="arc" strokeDasharray={`${(score / 100) * C} ${C}`} /></svg>
          <p><b>{score}</b><span>%</span></p>
        </div>
        <p className="lede">{score >= 80 ? "They finish each other's answers." : score >= 50 ? "They know each other. Mostly." : "Lots left to learn. That's the fun part."}</p>
        <footer><b>{BRAND.name}</b>{site && <span>Play free at {site}</span>}</footer>
      </article>
    </main>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
