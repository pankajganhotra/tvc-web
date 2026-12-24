"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { track } from "./api";
import { useCountdown, useRoom, type View } from "./useRoom";

export default function Host({ code, hostToken }: { code: string; hostToken: string }) {
  const { view, error, online, send } = useRoom(code, { role: "host", token: hostToken });
  const [qr, setQr] = useState("");
  const joinUrl = typeof window === "undefined" ? "" : `${location.origin}/join?code=${code}`;
  useEffect(() => { if (joinUrl) QRCode.toString(joinUrl, { type: "svg", margin: 1 }).then(setQr); }, [joinUrl]);
  const left = useCountdown(view?.deadline ?? null);

  if (!view) return <main className="stage"><p>{online ? "Loading…" : "Connecting…"}</p>{error && <p className="err">{error}</p>}</main>;
  const v: View = view;
  const ranked = [...v.players].sort((a: View, b: View) => b.score - a.score);

  return (
    <main className="stage" data-phase={v.phase}>
      <header className="bar"><span>Room <b data-testid="code">{code}</b></span>{left !== null && <span className="timer" data-testid="timer">{left}s</span>}</header>
      {error && <p className="err" role="alert">{error}</p>}

      {v.phase === "lobby" && (
        <section className="center">
          <h1>Join at <b>{joinUrl.replace(/^https?:\/\//, "").replace(/\?.*/, "")}</b></h1>
          <p className="code" data-testid="big-code">{code}</p>
          <div className="qr" dangerouslySetInnerHTML={{ __html: qr }} aria-label={`QR code to join room ${code}`} />
          <ul className="players" data-testid="players">{v.players.map((p: View) => <li key={p.id} className={p.connected ? "" : "off"}>{p.name}</li>)}</ul>
          <button className="btn" data-testid="start" disabled={v.players.length < v.minPlayers} onClick={() => send({ t: "start" })}>
            {v.players.length < v.minPlayers ? `Need ${v.minPlayers - v.players.length} more` : "Start game"}
          </button>
          <a className="link" href="/packs">Packs</a>
        </section>
      )}

      {(v.phase === "bluff" || v.phase === "vote") && (
        <section className="center">
          <p className="meta">Round {v.round} of {v.rounds}</p>
          <h1 data-testid="prompt">{v.prompt?.text}</h1>
          <p className="meta">{v.phase === "bluff" ? "Write a believable fake answer on your phone" : "Vote for the real answer"}</p>
          {v.phase === "vote" && <ol className="options">{v.options.map((o: View) => <li key={o.id}>{o.text}</li>)}</ol>}
          <ul className="players">{v.players.map((p: View) => <li key={p.id} className={p.answered ? "done" : ""}>{p.name}{p.answered ? " ✓" : ""}</li>)}</ul>
        </section>
      )}

      {v.phase === "reveal" && (
        <section className="center">
          <h1>{v.prompt?.text}</h1>
          <ul className="reveal" data-testid="reveal">
            {v.result.options.map((o: View) => (
              <li key={o.id} className={o.real ? "real" : ""}>
                <b>{o.text}</b> {o.real ? "(the truth)" : `by ${o.authors.join(", ") || "?"}`}
                <span>{o.voters.length ? `picked by ${o.voters.join(", ")}` : "no votes"}</span>
              </li>
            ))}
          </ul>
          <ul className="players">{ranked.map((p: View) => <li key={p.id}>{p.name} {p.score}{v.result.gained[p.id] ? ` (+${v.result.gained[p.id]})` : ""}</li>)}</ul>
          <button className="btn" data-testid="next" onClick={() => send({ t: "next" })}>{v.round < v.rounds ? "Next round" : "Continue"}</button>
        </section>
      )}

      {v.phase === "buzzer" && (
        <section className="center">
          <p className="meta">Bonus round: first to buzz wins {1000}</p>
          <h1 data-testid="prompt">{v.prompt?.text}</h1>
          {v.buzzWinner ? <><p className="big" data-testid="buzz-winner">{v.buzzWinner} buzzed first!</p><p>Answer: <b>{v.answer}</b></p></> : <p className="big">Buzz on your phone!</p>}
          <button className="btn" data-testid="next" onClick={() => send({ t: "next" })}>{v.buzzWinner ? "Final scores" : "Skip"}</button>
        </section>
      )}

      {v.phase === "final" && (
        <section className="center">
          <h1>Final scores</h1>
          <ol className="players" data-testid="scoreboard">{ranked.map((p: View) => <li key={p.id}>{p.name} <b>{p.score}</b></li>)}</ol>
          <button className="btn" data-testid="again" onClick={() => send({ t: "again" })}>Play again</button>
        </section>
      )}
    </main>
  );
}
