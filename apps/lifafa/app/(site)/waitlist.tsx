"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { MONTHS, monthLabel } from "./months";

const Warn = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8 4.5v4M8 11v.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
);

// Shagun Lifafa invites waitlist. Posts to /api/waitlist with the page's UTM tags.
// Without JS the form posts and the route redirects back with ?joined=.
export default function Waitlist() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [bad, setBad] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const clr = (e: React.ChangeEvent<HTMLElement>) => { const n = (e.target as HTMLInputElement).name; if (bad.includes(n)) setBad(bad.filter((b) => b !== n)); };
  const [utm, setUtm] = useState<Record<string, string>>({});
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const j = q.get("joined");
    if (j === "1") setState("ok");
    if (j === "0") setState("err");
    const u: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = q.get(k);
      if (v) u[k] = v.slice(0, 60);
    }
    setUtm(u);
  }, []);
  if (state === "ok")
    return (
      <div className="signup-ok" role="status">
        <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" /><path d="M14 25l7 7 13-15" /></svg>
        <p>You&rsquo;re on the list. We&rsquo;ll open invites to you before your wedding month.</p>
      </div>
    );
  return (
    <form
      className="wl"
      ref={form}
      noValidate
      method="post"
      action="/api/waitlist"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget).entries());
        const miss = (["name", "contact", "month", "guests", "pay"] as const).filter((k) => !String(f[k] ?? "").trim());
        if (miss.length) {
          setBad(miss); setState("err");
          setMsg(miss.length === 1 ? "One answer is missing. Fill the highlighted field." : "A few answers are missing. Fill the highlighted fields.");
          form.current?.querySelector<HTMLElement>(`[name="${miss[0]}"]`)?.focus();
          return;
        }
        setBad([]); setMsg("");
        setState("busy");
        const r = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(f),
        }).catch(() => null);
        if (r?.ok) { setState("ok"); track("shagun_signup"); }
        else { setState("err"); setMsg("That didn't go through. Check your email or number and try again."); }
      }}
    >
      {Object.entries(utm).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Your name<input name="name" aria-invalid={bad.includes("name")} onChange={clr} maxLength={80} autoComplete="name" /></label>
      <label>Email or WhatsApp number<input name="contact" aria-invalid={bad.includes("contact")} onChange={clr} maxLength={254} placeholder="you@gmail.com or 98xxxxxxxx" autoComplete="email" /></label>
      <label>Wedding month<select name="month" aria-invalid={bad.includes("month")} onChange={clr} defaultValue="">
        <option value="" disabled>Choose a month</option>
        {MONTHS.map((m) => <option key={m} value={m}>{monthLabel(m)}</option>)}
        <option value="later">Later</option>
        <option value="unknown">Not fixed yet</option>
      </select></label>
      <label>Number of guests<input name="guests" aria-invalid={bad.includes("guests")} onChange={clr} type="number" inputMode="numeric" min={1} max={10000} placeholder="e.g. 250" /></label>
      <fieldset data-bad={bad.includes("pay")} onChange={clr}><legend>Would you pay &#8377;499 now for unlimited guests?</legend>
        <label className="r"><input type="radio" name="pay" value="yes" /> Yes</label>
        <label className="r"><input type="radio" name="pay" value="maybe" /> Maybe</label>
        <label className="r"><input type="radio" name="pay" value="no" /> No</label>
      </fieldset>
      <button className="btn p" type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Get invites first"}</button>
      <small className="signup-hint bad-wrap" role={state === "err" ? "alert" : undefined} style={{display:"block"}}>
        {state === "err" ? <span className="signup-hint bad"><Warn />{msg || "That didn't go through. Check your details and try again."}</span> : "We only contact you about Shagun Lifafa. No spam, no payment today."}
      </small>
    </form>
  );
}
