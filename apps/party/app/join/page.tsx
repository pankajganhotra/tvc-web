"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Phone from "../../components/Phone";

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
      <h1>Join a game</h1>
      <form onSubmit={(e) => { e.preventDefault(); setGo(true); }}>
        <label htmlFor="code">Room code</label>
        <input id="code" data-testid="code" value={code} maxLength={4} autoCapitalize="characters" autoComplete="off" onChange={(e) => setCode(e.target.value.toUpperCase())} />
        <label htmlFor="name">Your name</label>
        <input id="name" data-testid="name" value={name} maxLength={16} autoComplete="off" onChange={(e) => setName(e.target.value)} />
        <button className="btn" data-testid="join" disabled={code.length !== 4 || !name.trim()}>Join</button>
      </form>
    </main>
  );
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
