"use client";
import { useState } from "react";
import packs from "../../content/packs.json";
import { track } from "../../components/api";

export default function Packs() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <main className="stage center">
      <h1>Packs</h1>
      <p className="meta">Coming soon. Tell us which ones you'd buy. No payment now.</p>
      <ul className="options">
        {packs.packs.map((p) => (
          <li key={p.id}>
            <b>{p.title}</b><br />
            <button className="btn" data-testid="pack-interest" disabled={done.includes(p.id)} onClick={() => { track("pack_interest", p.id); setDone([...done, p.id]); }}>
              {done.includes(p.id) ? "Noted, thanks!" : "I'd pay ₹49. Notify me"}
            </button>
          </li>
        ))}
      </ul>
      <a className="link" href="/">Back</a>
    </main>
  );
}
