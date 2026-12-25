"use client";
import { useEffect, useState } from "react";
import { colourOf } from "../lib/look";
import Bell from "./Bell";
import { useCountdown, useRoom, type View } from "./useRoom";

const key = (code: string) => `tamasha:${code}`;

export default function Phone({ code, name }: { code: string; name: string }) {
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const [text, setText] = useState("");
  useEffect(() => { setToken(localStorage.getItem(key(code))); }, [code]);
  const { view, error, online, send } = useRoom(code, token === undefined ? null : { role: "player", name, token }, (j) => localStorage.setItem(key(code), j.token));
  const left = useCountdown(view?.deadline ?? null);
  const v: View | null = view;

  if (!v) return <main className="phone"><p className="wait">{online ? "Joining…" : "Connecting…"}</p>{error && <p className="err" role="alert">{error}</p>}<a className="link" href={`/join?code=${code}`}>Back</a></main>;
  const me = v.players.find((p: View) => p.id === v.me);
  const colour = colourOf(v.players, v.me);
  const gained = v.result?.gained[v.me] ?? 0;

  return (
    <main className="phone" data-phase={v.phase} style={{ "--me": colour } as React.CSSProperties}>
      <header className="bar"><span className="who" data-testid="me">{me?.name}</span><span>{me?.score ?? 0} pts</span>{left !== null && <span className="clock">{left}s</span>}</header>
      {!online && <p className="err">Reconnecting…</p>}
      {error && <p className="err" role="alert">{error}</p>}

      {v.phase === "lobby" && (
        <section className="wait" data-testid="wait">
          <span className="swatch" aria-hidden="true" />
          <h1 className="prompt">You&apos;re in.</h1>
          <p>This is your colour on the big screen. The host starts when everyone is here.</p>
        </section>
      )}

      {v.phase === "bluff" && (v.myFake ? (
        <section className="wait" data-testid="wait"><p className="meta">Locked in</p><p className="prompt">“{v.myFake}”</p><p>Waiting for the others.</p></section>
      ) : (
        <form className="write" onSubmit={(e) => { e.preventDefault(); send({ t: "fake", text }); setText(""); }}>
          <p className="prompt">{v.prompt?.text}</p>
          <label htmlFor="fake">Your fake answer</label>
          <input id="fake" data-testid="fake" value={text} maxLength={40} autoComplete="off" placeholder="Something they'll believe" onChange={(e) => setText(e.target.value)} />
          <p className="count" aria-live="polite">{40 - text.length} characters left</p>
          <button className="btn" data-testid="submit-fake" disabled={!text.trim()}>Lock it in</button>
        </form>
      ))}

      {v.phase === "vote" && (v.myVote ? (
        <section className="wait" data-testid="wait"><p className="prompt">Vote locked.</p><p>Eyes on the big screen.</p></section>
      ) : (
        <section className="vote">
          <h1 className="prompt">Which one is true?</h1>
          {v.options.map((o: View) => <button key={o.id} className="opt" data-testid="option" disabled={o.mine} onClick={() => send({ t: "vote", id: o.id })}>{o.text}{o.mine && <small>Yours</small>}</button>)}
        </section>
      ))}

      {v.phase === "reveal" && (
        <section className="wait" data-testid="wait"><p className="score">+{gained}</p><p>{gained ? "Nice. Look at the big screen to see who fell for it." : "Nothing this round. Look at the big screen."}</p></section>
      )}

      {v.phase === "buzzer" && (
        v.buzzWinner ? <section className="wait"><p className="prompt">{v.buzzWinner === me?.name ? "You rang first!" : `${v.buzzWinner} rang first.`}</p></section>
          : <section className="ring"><p className="prompt">{v.prompt?.text}</p><Bell colour={colour} onRing={() => send({ t: "buzz" })} /></section>
      )}

      {v.phase === "final" && (
        <section className="vote">
          <h1 className="prompt">Final scores</h1>
          <ol className="podium" data-testid="scoreboard">{[...v.players].sort((a: View, b: View) => b.score - a.score).map((p: View, i: number) => <li key={p.id} style={{ "--c": colourOf(v.players, p.id), "--i": i } as React.CSSProperties}><span>{i + 1}</span><i aria-hidden="true" />{p.name}<b>{p.score}</b></li>)}</ol>
        </section>
      )}
    </main>
  );
}
