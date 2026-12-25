"use client";
import { useState } from "react";
import packs from "../../content/packs.json";
import { track } from "../../components/api";
import { BRAND } from "../../lib/brand";

export default function Packs() {
  const [done, setDone] = useState<string[]>([]);
  const vote = (id: string) => { track("pack_interest", id); setDone([...done, id]); };
  return (
    <main className="home">
      <header className="brandbar"><a className="link" href="/"><b>{BRAND.name}</b></a><nav><a className="link" href="/join">Join a game</a></nav></header>
      <section className="hero narrow">
        <h1 className="prompt">More questions are coming.</h1>
        <p className="lede">The free game has a starter set. Tell us which packs you would pay for and we will write those first. Nothing is charged now.</p>
      </section>
      <ul className="packs">
        {packs.packs.map((p, i) => (
          <li key={p.id} style={{ "--i": i } as React.CSSProperties}>
            <h2>{p.title}</h2>
            <p className="price">₹49</p>
            <button className="btn ghost" data-testid="pack-interest" disabled={done.includes(p.id)} onClick={() => vote(p.id)}>
              {done.includes(p.id) ? "Noted. Thank you" : "I'd pay ₹49. Notify me"}
            </button>
          </li>
        ))}
        <li className="all">
          <h2>Every pack, now and later</h2>
          <p className="price">₹149</p>
          <button className="btn" data-testid="pack-interest-all" disabled={done.includes("all")} onClick={() => vote("all")}>
            {done.includes("all") ? "Noted. Thank you" : "I'd pay ₹149. Notify me"}
          </button>
        </li>
      </ul>
    </main>
  );
}
