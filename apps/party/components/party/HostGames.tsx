"use client";
import { CLAIMS, CLAIM_LABEL } from "../../party/games/tambola";
import type { Stroke } from "../../party/games/draw";
import type { Theme } from "../../party/theme";
import { ViewCanvas } from "./DrawCanvas";
import { secsLeft, useNow } from "./hooks";

type DrawV = { phase: string; drawerName: string; mask: string; endAt: number; turn: number; turns: number; strokes: Stroke[]; feed: { who: string; text: string }[]; guessedNames: string[]; word?: string; gained?: { name: string; pts: number }[] };

export function DrawHost({ v, onSkip }: { v: DrawV; theme: Theme; onSkip: () => void }) {
  const now = useNow();
  const left = secsLeft(v.endAt, now);
  if (v.phase === "done") return <p className="pt-title" data-testid="draw-done">Pencils down</p>;
  return (
    <div className="pt-draw">
      <header className="pt-row">
        <span className="pt-eyebrow">Round {v.turn} of {v.turns}: {v.drawerName} is drawing</span>
        {v.phase === "draw" && <span className="pt-timer" aria-label={`${left} seconds left`}>{left}</span>}
      </header>
      <ViewCanvas strokes={v.strokes} label={`${v.drawerName}'s drawing`} />
      <p className="pt-mask" data-testid="mask" aria-label={v.phase === "reveal" ? `The word was ${v.word}` : "The word, letters hidden"}>{v.mask}</p>
      {v.phase === "reveal" && <p className="pt-lede" data-testid="reveal">{v.gained?.length ? v.gained.map((g) => `${g.name} +${g.pts}`).join(", ") : "Nobody got it this time."}</p>}
      {v.phase === "draw" && (
        <>
          <ul className="pt-feed" aria-live="polite">{v.feed.map((f, i) => <li key={i}><b>{f.who}</b> {f.text}</li>)}{v.guessedNames.map((n) => <li key={n} className="good">{n} got it</li>)}</ul>
          <button className="pt-btn ghost" onClick={onSkip}>Skip this drawing</button>
        </>
      )}
    </div>
  );
}

type TamV = { called: number[]; last: number | null; paceMs: number; nextAt: number | null; paused: boolean; ended: boolean; winners: Record<string, string | null> };

export function TambolaHost({ v, onHost }: { v: TamV; onHost: (i: Record<string, unknown>) => void }) {
  const set = new Set(v.called);
  const now = useNow();
  return (
    <div className="pt-tambola">
      <div className="pt-caller">
        <p className="pt-eyebrow">{v.ended ? "Game over" : v.paused ? "Paused" : v.last === null ? "First number coming up" : `Next in ${secsLeft(v.nextAt, now)}`}</p>
        <p className="pt-ball" data-testid="last-number" aria-live="polite">{v.last ?? "–"}</p>
        <ul className="pt-claims" data-testid="claims">
          {CLAIMS.map((c) => <li key={c} className={v.winners[c] ? "won" : ""}><b>{CLAIM_LABEL[c]}</b> {v.winners[c] ?? "open"}</li>)}
        </ul>
        {!v.ended && (
          <div className="pt-row">
            <button className="pt-btn ghost" onClick={() => onHost({ k: v.paused ? "resume" : "pause" })}>{v.paused ? "Resume" : "Pause"}</button>
            <button className="pt-btn ghost" onClick={() => onHost({ k: "call" })}>Call now</button>
            <label className="pt-pace">Pace
              <select value={v.paceMs} onChange={(e) => onHost({ k: "pace", ms: Number(e.target.value) })}>
                {[3000, 6000, 10000, 15000].map((ms) => <option key={ms} value={ms}>{ms / 1000} s</option>)}
              </select>
            </label>
            <button className="pt-btn ghost" onClick={() => onHost({ k: "end" })}>End game</button>
          </div>
        )}
      </div>
      <ol className="pt-grid" aria-label="Numbers 1 to 90">
        {Array.from({ length: 90 }, (_, i) => i + 1).map((n) => <li key={n} className={set.has(n) ? (n === v.last ? "on last" : "on") : ""} aria-label={`${n}${set.has(n) ? " called" : ""}`}>{n}</li>)}
      </ol>
    </div>
  );
}
