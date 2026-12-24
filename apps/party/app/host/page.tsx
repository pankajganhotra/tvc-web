"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Host from "../../components/Host";

function Inner() {
  const qs = useSearchParams();
  const code = (qs.get("code") ?? "").toUpperCase();
  const [tok, setTok] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    // OBS browser sources have their own storage: the overlay link carries the host token in the hash.
    const t = new URLSearchParams(location.hash.slice(1)).get("t");
    if (t) localStorage.setItem(`tamasha:host:${code}`, t);
    setTok(localStorage.getItem(`tamasha:host:${code}`));
  }, [code]);
  if (tok === undefined) return null;
  if (!tok) return <main className="stage center"><h1 className="prompt">This room isn&apos;t yours</h1><a className="btn" href="/">Start a new game</a></main>;
  return <Host code={code} hostToken={tok} obs={qs.get("obs") === "1"} />;
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
