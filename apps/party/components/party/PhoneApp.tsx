"use client";
import { useEffect, useRef, useState } from "react";
import { Phone } from "../../party/phone";
import { randomToken } from "../../party/protocol";
import type { Theme } from "../../party/theme";
import { makeTransport } from "../../party/transport";
import { DrawPhone, TambolaPhone } from "./PhoneGames";
import { themeStyle } from "./hooks";

type View = { phase: string; name?: string; game: { game: string } | null; board: { name: string; score: number }[]; gameTitle: string; waiting: boolean };

export default function PhoneApp({ theme, code: initialCode, tkind }: { theme: Theme; code: string; tkind: string | null }) {
  const [code, setCode] = useState(initialCode.toUpperCase());
  const [name, setName] = useState("");
  const [go, setGo] = useState(false);
  const [view, setView] = useState<View | null>(null);
  const [err, setErr] = useState("");
  const [online, setOnline] = useState(true);
  const phone = useRef<Phone | null>(null);

  // A reload on the same phone keeps its seat.
  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem("party-phone-v1") ?? "null");
      if (s && s.code === initialCode.toUpperCase() && s.name) { setName(s.name); setCode(s.code); setGo(true); }
    } catch { /* ignore */ }
  }, [initialCode]);

  useEffect(() => {
    if (!go) return;
    let token = "";
    try { const s = JSON.parse(sessionStorage.getItem("party-phone-v1") ?? "null"); token = s && s.code === code ? s.token : ""; } catch { /* ignore */ }
    if (!token) token = randomToken();
    sessionStorage.setItem("party-phone-v1", JSON.stringify({ code, name, token }));
    let p: Phone;
    try { p = new Phone(code, name, token, makeTransport(tkind)); } catch (e) { setErr(e instanceof Error ? e.message : "Could not connect"); setGo(false); return; }
    phone.current = p;
    p.onView((v) => { setView(v as View); setErr(""); });
    p.onError(setErr);
    p.onState(() => setOnline(p.online || !p.joined));
    p.connect().catch(() => { setErr("Could not connect. Check your connection."); setGo(false); });
    return () => { p.close(); phone.current = null; };
  }, [go, code, name, tkind]);

  const send = (i: Record<string, unknown>) => phone.current?.send(i);

  return (
    <main className="pt pt-phone" style={themeStyle(theme.tokens)} data-theme={theme.id}>
      {!online && <p className="pt-banner" role="status">Reconnecting…</p>}
      {!go && (
        <form className="pt-form" onSubmit={(e) => { e.preventDefault(); setGo(true); }}>
          <h1 className="pt-title">Join the evening</h1>
          <label htmlFor="code">Room code</label>
          <input id="code" data-testid="code" className="pt-input pt-codebox" value={code} maxLength={4} autoCapitalize="characters" autoComplete="off" spellCheck={false}
            onChange={(e) => setCode(e.target.value.replace(/[^a-z]/gi, "").toUpperCase())} />
          <label htmlFor="name">Your name</label>
          <input id="name" data-testid="name" className="pt-input" value={name} maxLength={16} autoComplete="off" onChange={(e) => setName(e.target.value)} />
          <button className="pt-btn" data-testid="join" disabled={code.length !== 4 || !name.trim()}>Join</button>
          {err && <p className="pt-err" role="alert">{err}</p>}
        </form>
      )}
      {go && !view && <p className="pt-muted" role="status" data-testid="connecting">Joining…{err && <span className="pt-err" role="alert"> {err}</span>}</p>}
      {go && view && <Body view={view} send={send} err={err} theme={theme} />}
    </main>
  );
}

function Body({ view, send, err, theme }: { view: View; send: (i: Record<string, unknown>) => void; err: string; theme: Theme }) {
  const me = view.board.findIndex((b) => b.name === view.name);
  return (
    <>
      <header className="pt-bar"><b>{view.name}</b><span data-testid="my-score">{me >= 0 ? `${view.board[me].score} pts` : ""}</span></header>
      {err && <p className="pt-err" role="alert" data-testid="phone-err">{err}</p>}
      {view.phase === "lobby" && <p className="pt-center-text" data-testid="wait">You are in. Watch the big screen.</p>}
      {view.phase === "playing" && view.waiting && <p className="pt-center-text" data-testid="wait">{view.gameTitle} is under way. You join the next game.</p>}
      {view.phase === "playing" && view.game?.game === "draw" && <DrawPhone v={view.game as never} send={send} theme={theme} />}
      {view.phase === "playing" && view.game?.game === "tambola" && <TambolaPhone v={view.game as never} send={send} />}
      {view.phase === "between" && <p className="pt-center-text" data-testid="wait">{view.gameTitle} is over. Watch the screen.</p>}
      {view.phase === "final" && <p className="pt-center-text" data-testid="wait">That is the evening. Thanks for playing.</p>}
      <ol className="pt-mini" aria-label="Scores">{view.board.slice(0, 5).map((b) => <li key={b.name}><span>{b.name}</span><em>{b.score}</em></li>)}</ol>
    </>
  );
}
