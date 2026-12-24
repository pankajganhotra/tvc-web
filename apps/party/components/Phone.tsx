"use client";
import { useEffect, useState } from "react";
import { useCountdown, useRoom, type View } from "./useRoom";

const key = (code: string) => `tamasha:${code}`;

export default function Phone({ code, name }: { code: string; name: string }) {
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const [text, setText] = useState("");
  useEffect(() => { setToken(localStorage.getItem(key(code))); }, [code]);
  const { view, error, online, send } = useRoom(code, token === undefined ? null : { role: "player", name, token }, (j) => localStorage.setItem(key(code), j.token));
  const left = useCountdown(view?.deadline ?? null);
  const v: View | null = view;

  if (!v) return <main className="phone"><p>{online ? "Joining…" : "Connecting…"}</p>{error && <p className="err" role="alert">{error}</p>}<a className="link" href={`/join?code=${code}`}>Back</a></main>;
  const me = v.players.find((p: View) => p.id === v.me);

  return (
    <main className="phone" data-phase={v.phase}>
      <header className="bar"><span data-testid="me">{me?.name}</span><span>{me?.score ?? 0} pts</span>{left !== null && <span className="timer">{left}s</span>}</header>
      {!online && <p className="err">Reconnecting…</p>}
      {error && <p className="err" role="alert">{error}</p>}

      {v.phase === "lobby" && <p className="big" data-testid="wait">You're in. Waiting for the host to start.</p>}

      {v.phase === "bluff" && (v.myFake ? <p className="big" data-testid="wait">Locked in: “{v.myFake}”. Waiting for others.</p> : (
        <form onSubmit={(e) => { e.preventDefault(); send({ t: "fake", text }); setText(""); }}>
          <p className="meta">{v.prompt?.text}</p>
          <label htmlFor="fake">Write a fake answer that fools your friends</label>
          <input id="fake" data-testid="fake" value={text} maxLength={40} autoComplete="off" onChange={(e) => setText(e.target.value)} />
          <button className="btn" data-testid="submit-fake" disabled={!text.trim()}>Submit</button>
        </form>
      ))}

      {v.phase === "vote" && (v.myVote ? <p className="big" data-testid="wait">Vote locked. Waiting for others.</p> : (
        <div>
          <p className="meta">Which one is real?</p>
          {v.options.map((o: View) => <button key={o.id} className="btn opt" data-testid="option" disabled={o.mine} onClick={() => send({ t: "vote", id: o.id })}>{o.text}{o.mine ? " (yours)" : ""}</button>)}
        </div>
      ))}

      {v.phase === "reveal" && (
        <p className="big" data-testid="wait">{v.result?.gained[v.me] ? `+${v.result.gained[v.me]}` : "+0"} this round. Look at the big screen.</p>
      )}

      {v.phase === "buzzer" && (
        v.buzzWinner ? <p className="big">{v.buzzWinner} buzzed first!</p>
          : <button className="buzzer" data-testid="buzz" onClick={() => send({ t: "buzz" })}>BUZZ</button>
      )}

      {v.phase === "final" && (
        <ol className="players" data-testid="scoreboard">{[...v.players].sort((a: View, b: View) => b.score - a.score).map((p: View) => <li key={p.id}>{p.name} <b>{p.score}</b></li>)}</ol>
      )}
    </main>
  );
}
