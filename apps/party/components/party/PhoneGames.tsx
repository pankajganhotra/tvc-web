"use client";
import { useEffect, useRef, useState } from "react";
import { CLAIMS, CLAIM_LABEL, type Claim, type Ticket } from "../../party/games/tambola";
import type { Stroke } from "../../party/games/draw";
import type { Theme } from "../../party/theme";
import { PadCanvas } from "./DrawCanvas";
import { secsLeft, useNow } from "./hooks";

type Send = (i: Record<string, unknown>) => void;
type DrawV = { phase: string; role: "drawer" | "guesser"; word?: string; mask: string; endAt: number; drawerName: string; colors?: number; got?: number | null };

export function DrawPhone({ v, send }: { v: DrawV; send: Send; theme: Theme }) {
  const now = useNow();
  const [color, setColor] = useState(0), [width, setWidth] = useState(2), [clearKey, setClearKey] = useState(0);
  const [guess, setGuess] = useState("");
  const left = secsLeft(v.endAt, now);
  const turnKey = `${v.drawerName}:${v.endAt}`; // a new turn clears the pad
  const seen = useRef(turnKey);
  useEffect(() => { if (seen.current !== turnKey) { seen.current = turnKey; setClearKey((k) => k + 1); } }, [turnKey]);

  if (v.phase === "reveal") return <p className="pt-center-text" data-testid="draw-reveal">The word was <b>{v.word}</b>.{v.role === "guesser" && v.got ? ` You got +${v.got}.` : ""}</p>;
  if (v.phase === "done") return <p className="pt-center-text">All the drawings are in.</p>;
  if (v.role === "drawer") {
    return (
      <section className="pt-drawer">
        <p className="pt-eyebrow">Draw: <b data-testid="my-word">{v.word}</b> · {left}s</p>
        <PadCanvas color={color} width={width} clearKey={clearKey} onStroke={(s: Stroke) => send({ k: "stroke", c: s.c, w: s.w, p: s.p })} />
        <div className="pt-tools" role="group" aria-label="Colours">
          {Array.from({ length: v.colors ?? 10 }, (_, i) => <button key={i} className={"pt-swatch" + (i === color ? " on" : "")} style={{ background: `var(--p-draw${i})` }} aria-label={`Colour ${i + 1}`} aria-pressed={i === color} onClick={() => setColor(i)} />)}
        </div>
        <div className="pt-row">
          {[1, 2, 4].map((w) => <button key={w} className={"pt-btn ghost" + (w === width ? " on" : "")} aria-pressed={w === width} onClick={() => setWidth(w)}>{w === 1 ? "Thin" : w === 2 ? "Medium" : "Thick"}</button>)}
          <button className="pt-btn ghost" onClick={() => { setClearKey((k) => k + 1); send({ k: "clear" }); }}>Clear</button>
        </div>
      </section>
    );
  }
  return (
    <section className="pt-guesser">
      <p className="pt-eyebrow">{v.drawerName} is drawing · {left}s</p>
      <p className="pt-mask" data-testid="phone-mask">{v.mask}</p>
      {v.got ? <p className="pt-good" data-testid="got-it">Got it. +{v.got}</p> : (
        <form onSubmit={(e) => { e.preventDefault(); if (guess.trim()) { send({ k: "guess", text: guess }); setGuess(""); } }}>
          <label htmlFor="guess" className="pt-sr">Your guess</label>
          <input id="guess" data-testid="guess" className="pt-input" value={guess} maxLength={40} autoComplete="off" autoCapitalize="none" onChange={(e) => setGuess(e.target.value)} />
          <button className="pt-btn" data-testid="send-guess">Guess</button>
        </form>
      )}
    </section>
  );
}

type TamV = { called: number[]; last: number | null; ended: boolean; ticket: Ticket; notice: string; winners: Record<string, string | null> };

export function TambolaPhone({ v, send }: { v: TamV; send: Send }) {
  const [marks, setMarks] = useState<number[]>([]);
  const [auto, setAuto] = useState(false);
  const called = new Set(v.called);
  const marked = (n: number) => marks.includes(n) || (auto && called.has(n));
  return (
    <section className="pt-ticketwrap">
      <p className="pt-eyebrow">Last number <b data-testid="phone-last">{v.last ?? "–"}</b></p>
      <table className="pt-ticket" data-testid="ticket"><tbody>
        {v.ticket.map((row, r) => (
          <tr key={r}>{row.map((n, c) => n === 0 ? <td key={c} className="blank" /> : (
            <td key={c}><button className={"pt-cell" + (marked(n) ? " on" : "")} aria-pressed={marked(n)} aria-label={`${n}${called.has(n) ? ", called" : ""}`}
              onClick={() => setMarks((m) => (m.includes(n) ? m.filter((x) => x !== n) : [...m, n]))}>{n}</button></td>
          ))}</tr>
        ))}
      </tbody></table>
      <label className="pt-check"><input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} /> Mark called numbers for me</label>
      {v.notice && <p className="pt-note" role="status" data-testid="notice">{v.notice}</p>}
      {!v.ended && (
        <div className="pt-claimrow" role="group" aria-label="Claims">
          {CLAIMS.map((c: Claim) => <button key={c} className="pt-btn ghost" disabled={!!v.winners[c]} data-testid={`claim-${c}`} onClick={() => send({ k: "claim", claim: c })}>{CLAIM_LABEL[c]}</button>)}
        </div>
      )}
      {v.ended && <p className="pt-center-text">Tambola is over. Well played.</p>}
    </section>
  );
}
