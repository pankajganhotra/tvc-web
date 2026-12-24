"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Host from "../../components/Host";

function Inner() {
  const code = (useSearchParams().get("code") ?? "").toUpperCase();
  const [tok, setTok] = useState<string | null | undefined>(undefined);
  useEffect(() => setTok(localStorage.getItem(`tamasha:host:${code}`)), [code]);
  if (tok === undefined) return null;
  if (!tok) return <main className="stage center"><h1>This room isn't yours</h1><a className="link" href="/">Start a new game</a></main>;
  return <Host code={code} hostToken={tok} />;
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
