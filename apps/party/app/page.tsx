"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { API } from "../components/api";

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
    } catch { setErr("Couldn't create a room. Try again."); setBusy(false); }
  }
  return (
    <main className="stage center">
      <h1>Tamasha</h1>
      <p className="meta">Fool your friends. Phones are the buzzers.</p>
      <button className="btn" data-testid="new-game" onClick={create} disabled={busy}>New game</button>
      {err && <p className="err" role="alert">{err}</p>}
      <p><a className="link" href="/join">Join a game</a> · <a className="link" href="/packs">Packs</a></p>
    </main>
  );
}
