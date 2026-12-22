"use client";
import { useEffect, useState } from "react";

// Email capture that posts to /api/signup. Without JS the form posts and the route redirects back with ?joined=.
export default function Signup({ source, button, done, hint, btnClass = "btn" }: { source: string; button: string; done: string; hint: string; btnClass?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  useEffect(() => {
    const j = new URLSearchParams(window.location.search).get("joined");
    if (j === "1") setState("ok");
    if (j === "0") setState("err");
  }, []);
  if (state === "ok") return <p className="signup-msg" role="status">{done}</p>;
  return (
    <form
      className="signup"
      method="post"
      action="/api/signup"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setState("busy");
        const r = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: f.get("email"), website: f.get("website"), source }),
        }).catch(() => null);
        setState(r?.ok ? "ok" : "err");
      }}
    >
      <input type="hidden" name="source" value={source} />
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="sr" htmlFor={`email-${source}`}>Email</label>
      <input id={`email-${source}`} type="email" name="email" required maxLength={254} placeholder="you@gmail.com" autoComplete="email" />
      <button className={btnClass} type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending…" : button}</button>
      <small className="signup-hint" role={state === "err" ? "alert" : undefined}>{state === "err" ? "That didn't go through. Check the email and try again." : hint}</small>
    </form>
  );
}
