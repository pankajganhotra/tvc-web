"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { API } from "../components/api";
import { BRAND } from "../lib/brand";
import { BellArt } from "../components/Bell";

const STEPS = [
  ["Read the question", "A strange-but-true fact appears on the big screen, with one word missing."],
  ["Write a fake", "Everyone types an answer on their phone that sounds true enough to fool the room."],
  ["Find the truth", "All the answers go up together. Points for picking the real one, and for every friend you fooled."],
];

export default function Home() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function create() {
    setBusy(true); setErr("");
    try {
      const r = await fetch(API + "/rooms", { method: "POST" });
      if (!r.ok) throw new Error();
      const { code, hostToken } = await r.json();
      localStorage.setItem(`tamasha:host:${code}`, hostToken);
      router.push(`/host?code=${code}`);
    } catch { setErr("Couldn't create a room. Check your connection and try again."); setBusy(false); }
  }
  return (
    <main className="home">
      <header className="brandbar"><b>{BRAND.name}</b><nav><a className="link" href="/packs">Packs</a><a className="link" href="/join">Join a game</a></nav></header>
      <section className="hero">
        <BellArt className="hero-bell" />
        <h1 className="prompt">Lie well. Spot the truth.</h1>
        <p className="lede">{BRAND.pitch} 3 to 12 players, one big screen, no app and no sign-up.</p>
        <div className="cta">
          <button className="btn" data-testid="new-game" onClick={create} disabled={busy}>{busy ? "Opening a room…" : "Host a game"}</button>
          <a className="btn ghost" href="/join">I have a code</a>
        </div>
        {err && <p className="err" role="alert">{err}</p>}
        <p className="meta">Host on a laptop or TV. Streaming? The host screen also works as an OBS overlay.</p>
      </section>
      <ol className="steps">{STEPS.map(([h, p], i) => <li key={h}><span>{i + 1}</span><h2>{h}</h2><p>{p}</p></li>)}</ol>
    </main>
  );
}
