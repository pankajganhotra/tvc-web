"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { Evening, type HostView, type Snapshot } from "../../party/evening";
import { GAME_LIST } from "../../party/games";
import { randomRoom } from "../../party/protocol";
import type { Theme } from "../../party/theme";
import { makeTransport } from "../../party/transport";
import { DrawHost, TambolaHost } from "./HostGames";
import { themeStyle } from "./hooks";

const KEY = "party-host-v1";

export default function HostApp({ theme, initial, tkind }: { theme: Theme; initial?: string[]; tkind: string | null }) {
  const [playlist, setPlaylist] = useState<string[] | null>(initial ?? null);
  const [view, setView] = useState<HostView | null>(null);
  const [error, setError] = useState("");
  const ev = useRef<Evening | null>(null);

  useEffect(() => {
    if (!playlist) return;
    let stop = false, timer: ReturnType<typeof setInterval>, snapAt = 0;
    (async () => {
      try {
        let saved: Snapshot | null = null;
        try { saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null"); } catch { /* ignore */ }
        const resume = saved && JSON.stringify(saved.playlist) === JSON.stringify(playlist) ? saved : null;
        const e = new Evening(resume?.code ?? randomRoom(), playlist, theme, { now: Date.now, rand: Math.random }, makeTransport(tkind));
        if (resume) e.restore(resume);
        await e.open();
        if (stop) return e.close();
        ev.current = e;
        e.subscribe(() => setView(e.hostView()));
        setView(e.hostView());
        timer = setInterval(() => {
          e.tick();
          if (Date.now() - snapAt > 2000) { snapAt = Date.now(); try { sessionStorage.setItem(KEY, JSON.stringify(e.snapshot())); } catch { /* full */ } }
        }, 200);
      } catch (err) { setError(err instanceof Error ? err.message : "Could not open the room"); }
    })();
    return () => { stop = true; clearInterval(timer); ev.current?.close(); ev.current = null; };
  }, [playlist, theme, tkind]);

  const act = (i: Record<string, unknown>) => ev.current?.hostIntent(i);
  const game = (i: Record<string, unknown>) => ev.current?.hostIntent({ k: "game", i });

  return (
    <main className="pt pt-host" style={themeStyle(theme.tokens)} data-theme={theme.id}>
      {error && <p className="pt-err" role="alert">{error}</p>}
      {!playlist && <Picker theme={theme} onGo={setPlaylist} />}
      {playlist && !view && !error && <p className="pt-muted" role="status">Opening the room…</p>}
      {view && <Stage view={view} theme={theme} tkind={tkind} act={act} game={game} />}
    </main>
  );
}

function Picker({ theme, onGo }: { theme: Theme; onGo: (p: string[]) => void }) {
  const [sel, setSel] = useState<string[]>([]);
  return (
    <section className="pt-center">
      <p className="pt-eyebrow">{theme.name}</p>
      <h1 className="pt-title">Plan your evening</h1>
      <p className="pt-lede">{theme.tagline} Pick the games in the order you want to play them. One score runs across all of them.</p>
      <ul className="pt-picker">
        {GAME_LIST.map((g) => {
          const at = sel.indexOf(g.id);
          return (
            <li key={g.id}>
              <button className={"pt-card" + (at >= 0 ? " on" : "")} aria-pressed={at >= 0} data-testid={`pick-${g.id}`}
                onClick={() => setSel(at >= 0 ? sel.filter((x) => x !== g.id) : [...sel, g.id])}>
                <b>{at >= 0 ? `${at + 1}. ` : ""}{g.title}</b><span>{g.blurb}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <button className="pt-btn" data-testid="open-room" disabled={!sel.length} onClick={() => onGo(sel)}>Open the room</button>
    </section>
  );
}

function Stage({ view, theme, tkind, act, game }: { view: HostView; theme: Theme; tkind: string | null; act: (i: Record<string, unknown>) => unknown; game: (i: Record<string, unknown>) => unknown }) {
  const [msg, setMsg] = useState("");
  const run = (i: Record<string, unknown>) => { const r = act(i) as { ok: boolean; error?: string } | undefined; setMsg(r && !r.ok ? r.error ?? "" : ""); };
  const sorted = [...view.players].sort((a, b) => b.total + b.live - (a.total + a.live));
  const board = (
    <ol className="pt-board" aria-label="Scores" data-testid="board">
      {sorted.map((p, i) => <li key={p.id}><span>{i + 1}</span><b>{p.name}</b><em>{p.total + p.live}</em></li>)}
    </ol>
  );
  const rail = <p className="pt-rail" aria-label="Games tonight">{view.playlist.map((g, i) => <span key={g.id} className={i === view.index ? "on" : i < view.index ? "past" : ""}>{g.title}</span>)}</p>;

  if (view.phase === "lobby") return <Lobby view={view} theme={theme} tkind={tkind} run={run} msg={msg} rail={rail} />;
  if (view.phase === "final") {
    return (
      <section className="pt-center" data-testid="final">
        <p className="pt-eyebrow">That is the evening</p>
        <h1 className="pt-title">{sorted[0] ? `${sorted[0].name} takes it` : "Thanks for playing"}</h1>
        {board}
      </section>
    );
  }
  const g = view.game as { game: string };
  return (
    <div className="pt-split">
      <section className="pt-main">
        {rail}
        {g?.game === "draw" && <DrawHost v={g as never} theme={theme} onSkip={() => game({ k: "skip" })} />}
        {g?.game === "tambola" && <TambolaHost v={g as never} onHost={game} />}
        {view.phase === "between" && (
          <div className="pt-between" data-testid="between">
            <h2>{view.finished?.title} is over</h2>
            <button className="pt-btn" data-testid="next" onClick={() => run({ k: "next" })}>
              {view.index + 1 >= view.playlist.length ? "Show final scores" : `Next: ${view.playlist[view.index + 1].title}`}
            </button>
          </div>
        )}
      </section>
      <aside className="pt-side"><h2>Scores</h2>{board}</aside>
    </div>
  );
}

function Lobby({ view, theme, tkind, run, msg, rail }: { view: HostView; theme: Theme; tkind: string | null; run: (i: Record<string, unknown>) => void; msg: string; rail: React.ReactNode }) {
  const [qr, setQr] = useState("");
  const url = useMemo(() => typeof window === "undefined" ? "" : `${location.origin}/p?code=${view.code}&theme=${theme.id}${tkind ? `&t=${tkind}` : ""}`, [view.code, theme.id, tkind]);
  useEffect(() => { if (url) QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#000", light: "#fff" } }).then(setQr); }, [url]);
  return (
    <section className="pt-lobby">
      <div>
        {rail}
        <p className="pt-eyebrow">Join on your phone</p>
        <p className="pt-code" data-testid="big-code" aria-label={`Room code ${view.code.split("").join(" ")}`}>{view.code}</p>
        <p className="pt-lede">Scan the code, or open <b>{url ? new URL(url).host + "/p" : ""}</b> and type the letters.</p>
        <ul className="pt-names" data-testid="players" aria-live="polite">
          {view.players.length ? view.players.map((p) => <li key={p.id}>{p.name}</li>) : <li className="pt-muted">Waiting for the first player…</li>}
        </ul>
        <button className="pt-btn" data-testid="start" disabled={!view.canStart} onClick={() => run({ k: "start" })}>
          {view.canStart ? "Start" : `Need ${view.minPlayers} player${view.minPlayers > 1 ? "s" : ""}`}
        </button>
        {msg && <p className="pt-err" role="alert">{msg}</p>}
      </div>
      <div className="pt-qr" dangerouslySetInnerHTML={{ __html: qr }} aria-label="QR code to join" role="img" />
    </section>
  );
}
