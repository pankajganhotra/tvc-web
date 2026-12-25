"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Phone from "../../components/Phone";
import { BRAND } from "../../lib/brand";

function Inner() {
  const qs = useSearchParams();
  const [code, setCode] = useState((qs.get("code") ?? "").toUpperCase());
  const [name, setName] = useState("");
  const [go, setGo] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => setSaved(code.length === 4 && !!localStorage.getItem(`tamasha:${code}`)), [code]);
  if (go || saved) return <Phone code={code} name={name} />;
  return (
    <main className="phone">
      <header className="bar"><span className="who">{BRAND.name}</span></header>
      <form className="write" onSubmit={(e) => { e.preventDefault(); setGo(true); }}>
        <h1 className="prompt">Join the game</h1>
        <label htmlFor="code">Room code</label>
        <input id="code" className="codebox" data-testid="code" value={code} maxLength={4} autoCapitalize="characters" autoComplete="off" spellCheck={false} placeholder="ABCD" onChange={(e) => setCode(e.target.value.replace(/[^a-z]/gi, "").toUpperCase())} />
        <label htmlFor="name">Your name</label>
        <input id="name" data-testid="name" value={name} maxLength={16} autoComplete="off" placeholder="What your friends call you" onChange={(e) => setName(e.target.value)} />
        <button className="btn" data-testid="join" disabled={code.length !== 4 || !name.trim()}>Join</button>
        <p className="meta">The code is on the host&apos;s screen.</p>
      </form>
    </main>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
