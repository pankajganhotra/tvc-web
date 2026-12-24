"use client";
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { colourOf } from "../lib/look";
import { ringBell, unlockAudio } from "../lib/bell";
import { useCountdown, useRoom, type View } from "./useRoom";

const Chip = ({ p, players, tail }: { p: View; players: View[]; tail?: React.ReactNode }) => (
  <li className={`chip${p.connected === false ? " off" : ""}${p.answered ? " done" : ""}`} style={{ "--c": colourOf(players, p.id) } as React.CSSProperties}>
    <i aria-hidden="true" />{p.name}{tail}
  </li>
);

function Timer({ left, deadline }: { left: number | null; deadline: number | null }) {
  const total = useRef<{ d: number | null; t: number }>({ d: null, t: 1 });
  if (deadline !== total.current.d) total.current = { d: deadline, t: Math.max(1, left ?? 1) };
  if (left === null) return null;
  return (
    <div className="timer" data-testid="timer" aria-label={`${left} seconds left`}>
      <span className="track"><span style={{ transform: `scaleX(${left / total.current.t})` }} /></span>
      <b>{left}s</b>
    </div>
  );
}

export default function Host({ code, hostToken, obs }: { code: string; hostToken: string; obs: boolean }) {
  const { view, error, online, send } = useRoom(code, { role: "host", token: hostToken });
  const [qr, setQr] = useState("");
  const joinUrl = typeof window === "undefined" ? "" : `${location.origin}/join?code=${code}`;
  const host = joinUrl.replace(/^https?:\/\//, "").replace(/\/join.*/, "");
  useEffect(() => { if (joinUrl) QRCode.toString(joinUrl, { type: "svg", margin: 1, color: { dark: "#15132B", light: "#F6EFDF" } }).then(setQr); }, [joinUrl]);
  const left = useCountdown(view?.deadline ?? null);
  const winner = view?.buzzWinner ?? null;
  useEffect(() => { if (winner) ringBell(520); }, [winner]);

  if (!view) return <main className="stage"><p className="meta">{online ? "Loading the room…" : "Connecting…"}</p>{error && <p className="err">{error}</p>}</main>;
  const v: View = view;
  const ranked = [...v.players].sort((a: View, b: View) => b.score - a.score);
  const byName = (n: string) => v.players.find((p: View) => p.name === n);
  const chipsFor = (names: string[]) => names.map((n) => { const p = byName(n); return p ? <Chip key={n} p={{ ...p, connected: true, answered: false }} players={v.players} /> : <li key={n} className="chip">{n}</li>; });
  const winColour = winner ? colourOf(v.players, byName(winner)?.id) : undefined;

  return (
    <main className={`stage${obs ? " obs" : ""}`} data-phase={v.phase} style={winColour ? ({ "--flash": winColour } as React.CSSProperties) : undefined}>
      <header className="bar">
        <span className="room">Room <b data-testid="code">{code}</b></span>
        {v.round > 0 && v.phase !== "lobby" && v.phase !== "final" && <span className="meta">Round {Math.min(v.round, v.rounds)} of {v.rounds}</span>}
        <Timer left={left} deadline={v.deadline} />
      </header>
      {error && <p className="err" role="alert">{error}</p>}

      {v.phase === "lobby" && (
        <section className="lobby">
          <div className="join">
            <p className="eyebrow">Grab your phone and go to</p>
            <p className="url">{host}<span>/join</span></p>
            <p className="eyebrow">and type</p>
            <p className="code" data-testid="big-code">{code}</p>
          </div>
          <div className="side">
            <div className="qr" dangerouslySetInnerHTML={{ __html: qr }} role="img" aria-label={`QR code to join room ${code}`} />
            <h2>{v.players.length ? `${v.players.length} in the room` : "Waiting for players"}</h2>
            <ul className="chips" data-testid="players">{v.players.map((p: View) => <Chip key={p.id} p={{ ...p, answered: false }} players={v.players} />)}</ul>
            <button className="btn" data-testid="start" disabled={v.players.length < v.minPlayers} onClick={() => { unlockAudio(); send({ t: "start" }); }}>
              {v.players.length < v.minPlayers ? `Need ${v.minPlayers - v.players.length} more to start` : "Start the game"}
            </button>
            {!obs && <a className="link" href={`/host?code=${code}&obs=1#t=${hostToken}`}>Streaming? Open the OBS overlay</a>}
          </div>
        </section>
      )}

      {(v.phase === "bluff" || v.phase === "vote") && (
        <section className="ask">
          <h1 className="prompt" data-testid="prompt">{v.prompt?.text}</h1>
          <p className="lede">{v.phase === "bluff" ? "Write a fake answer on your phone. Make it believable." : "One of these is true. Vote for it on your phone."}</p>
          {v.phase === "vote" && <ol className="answers">{v.options.map((o: View, i: number) => <li key={o.id} style={{ "--i": i } as React.CSSProperties}>{o.text}</li>)}</ol>}
          <ul className="chips foot">{v.players.map((p: View) => <Chip key={p.id} p={p} players={v.players} tail={p.answered ? <span className="tick" aria-label="done"> ✓</span> : null} />)}</ul>
        </section>
      )}

      {v.phase === "reveal" && (
        <section className="reveal-wrap">
          <div>
            <p className="prompt small">{v.prompt?.text}</p>
            <ul className="reveal" data-testid="reveal">
              {[...v.result.options].sort((a: View, b: View) => Number(a.real) - Number(b.real)).map((o: View, i: number) => (
                <li key={o.id} className={o.real ? "real" : ""} style={{ "--i": i } as React.CSSProperties}>
                  <p className="ans">{o.text}</p>
                  <p className="who">{o.real ? <b>The truth</b> : <>Fake by <b>{o.authors.join(", ") || "the house"}</b></>}</p>
                  {o.voters.length ? <div className="fooled"><span>{o.real ? "Found it" : "Fooled"}</span><ul className="chips">{chipsFor(o.voters)}</ul></div> : <p className="meta">Nobody picked it</p>}
                </li>
              ))}
            </ul>
          </div>
          <aside className="board">
            <h2>Scores</h2>
            <ol>{ranked.map((p: View) => <li key={p.id} style={{ "--c": colourOf(v.players, p.id) } as React.CSSProperties}><i aria-hidden="true" />{p.name}<b>{p.score}</b>{v.result.gained[p.id] ? <em>+{v.result.gained[p.id]}</em> : null}</li>)}</ol>
            <button className="btn" data-testid="next" onClick={() => send({ t: "next" })}>{v.round < v.rounds ? "Next round" : "Bonus round"}</button>
          </aside>
        </section>
      )}

      {v.phase === "buzzer" && (
        <section className={`ask buzz${winner ? " won" : ""}`}>
          {winner ? (
            <>
              <p className="big" data-testid="buzz-winner">{winner} buzzed first!</p>
              <p className="lede">The answer was <b>{v.answer}</b></p>
            </>
          ) : (
            <>
              <p className="eyebrow">Bonus round. First bell wins 1000</p>
              <h1 className="prompt" data-testid="prompt">{v.prompt?.text}</h1>
              <p className="lede">Know it? Ring the bell on your phone.</p>
            </>
          )}
          <button className="btn" data-testid="next" onClick={() => send({ t: "next" })}>{winner ? "Final scores" : "Skip"}</button>
        </section>
      )}

      {v.phase === "final" && (
        <section className="final">
          <p className="eyebrow">The best liar tonight</p>
          <h1 className="prompt">{ranked[0]?.name}</h1>
          <ol className="podium" data-testid="scoreboard">{ranked.map((p: View, i: number) => <li key={p.id} style={{ "--c": colourOf(v.players, p.id), "--i": i } as React.CSSProperties}><span>{i + 1}</span><i aria-hidden="true" />{p.name}<b>{p.score}</b></li>)}</ol>
          <button className="btn" data-testid="again" onClick={() => send({ t: "again" })}>Play again</button>
        </section>
      )}
    </main>
  );
}
