"use client";
import { useEffect, useState } from "react";

// Waitlist for the Play release. Posts to /api/signup; without JS the form posts and the route
// redirects back with ?joined=.
export default function Signup({ source }: { source: string }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  useEffect(() => {
    const j = new URLSearchParams(window.location.search).get("joined");
    if (j === "1") setState("ok");
    if (j === "0") setState("err");
  }, []);

  if (state === "ok")
    return (
      <p className="signup-ok" role="status">
        You&rsquo;re on the list. We&rsquo;ll email you once, when Hisaab is on Google Play.
      </p>
    );

  return (
    <form
      className="signup"
      method="post"
      action="/api/signup"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget).entries());
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(f.email ?? "").trim())) return setState("err");
        setState("busy");
        const r = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(f),
        }).catch(() => null);
        setState(r?.ok ? "ok" : "err");
      }}
    >
      <input type="hidden" name="source" value={source} />
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="sr" htmlFor={`email-${source}`}>Email</label>
      <div className="signup-row">
        <input
          id={`email-${source}`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={state === "err"}
          aria-describedby={`hint-${source}`}
          onChange={() => state === "err" && setState("idle")}
        />
        <button className="btn" type="submit" disabled={state === "busy"}>
          {state === "busy" ? "Adding you" : "Tell me at launch"}
        </button>
      </div>
      <p id={`hint-${source}`} className={state === "err" ? "hint bad" : "hint"} role={state === "err" ? "alert" : undefined}>
        {state === "err" ? "That email didn't go through. Check it and try again." : "One email when it's on Google Play. Nothing else."}
      </p>
    </form>
  );
}
