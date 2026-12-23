"use client";
import { useEffect, useState } from "react";
import { Chart } from "./Chart";
import type { Quiz as Q } from "../lib/data";

const KEY = "setuplab.quiz.v1";
export function Quiz({ questions }: { questions: Q[] }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [best, setBest] = useState<number | null>(null);
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v && typeof v.best === "number") setBest(v.best); } catch {} }, []);
  const done = i >= questions.length;
  const score = answers.filter((a, k) => a === questions[k].answer).length;
  function pick(n: number) { if (picked == null) setPicked(n); }
  function next() {
    const a = [...answers, picked!]; setAnswers(a); setPicked(null);
    if (i + 1 >= questions.length) {
      const s = a.filter((x, k) => x === questions[k].answer).length;
      try { const prev = JSON.parse(localStorage.getItem(KEY) || "{}"); const b = Math.max(s, prev.best ?? 0); localStorage.setItem(KEY, JSON.stringify({ best: b, last: s, at: new Date().toISOString().slice(0, 10) })); setBest(b); } catch {}
    }
    setI(i + 1);
  }
  if (done) return (
    <div className="quiz-done card">
      <p className="eyebrow">Your score</p>
      <p className="score">{score} <span>of {questions.length}</span></p>
      <p>Saved in this browser only. No account, nothing sent anywhere.{best != null && ` Best so far: ${best} of ${questions.length}.`}</p>
      <button className="btn" onClick={() => { setI(0); setAnswers([]); setPicked(null); }}>Try again</button>
    </div>);
  const q = questions[i], revealed = picked != null;
  return (
    <div className="card quiz">
      <p className="eyebrow">Question {i + 1} of {questions.length} · {q.setup}{best != null && ` · best ${best}/${questions.length}`}</p>
      <h2 className="q-prompt">{q.prompt}</h2>
      <Chart candles={q.candles} boxes={q.boxes} markers={q.markers} lines={q.lines} hideAfter={revealed ? null : q.hideAfter} label={`Historical Nifty 50 chart for question ${i + 1}`} />
      <div role="radiogroup" aria-label="Answers" className="opts">
        {q.options.map((o, k) => {
          const cls = revealed ? (k === q.answer ? "opt right" : k === picked ? "opt wrong" : "opt") : "opt";
          return <button key={k} role="radio" aria-checked={picked === k} className={cls} onClick={() => pick(k)} disabled={revealed && k !== picked && k !== q.answer}>{o}{revealed && k === q.answer ? " (correct)" : revealed && k === picked ? " (not this one)" : ""}</button>;
        })}
      </div>
      {revealed && <div className="why" role="status"><p>{q.why}</p><button className="btn" onClick={next}>{i + 1 >= questions.length ? "See score" : "Next question"}</button></div>}
    </div>);
}
