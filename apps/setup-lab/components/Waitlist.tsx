"use client";
import { useRef, useState } from "react";

export function Waitlist({ source = "site" }: { source?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const lock = useRef(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return; // double-submit guard
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setState("error"); setMsg("That email does not look right. Check it and try again."); return; }
    lock.current = true; setState("busy"); setMsg("");
    try {
      const r = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, website: f.get("website"), source }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setState("done"); return; }
      setState("error"); setMsg(j.error || "Could not save that. Please try again in a minute.");
    } catch { setState("error"); setMsg("Network problem. Please try again."); }
    finally { lock.current = false; }
  }
  if (state === "done") return <p className="wl-done" role="status">You are on the list. One email when membership opens, nothing else.</p>;
  return (
    <form onSubmit={submit} noValidate className="wl" aria-describedby="wl-note">
      <label htmlFor="wl-email" className="sr">Email address</label>
      <input id="wl-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <button type="submit" disabled={state === "busy"}>{state === "busy" ? "Saving..." : "Join the waitlist"}</button>
      <p id="wl-note" className="wl-note">One email when membership opens. No calls, no tips, no groups.</p>
      {state === "error" && <p className="wl-err" role="alert">{msg}</p>}
    </form>
  );
}
