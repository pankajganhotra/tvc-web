"use client";
import { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { captureUtm, joinWaitlist } from "@/lib/track";

const packs: [string, string][] = [
  ["pro_all", "Pro, all themes, ₹199 lifetime"],
  ["gulal", "Gulal (festive) pack"],
  ["neon_arcade", "Neon Arcade pack"],
  ["none_free_only", "None, I'd only use free"],
];

export default function Waitlist() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  useEffect(captureUtm, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) { setState("ok"); return; } // honeypot
    const email = String(f.get("email") || "").trim();
    const pack = String(f.get("pack") || "");
    if (!email || !pack) return;
    setState("busy");
    setState((await joinWaitlist(email, pack, f.get("tester") === "on")) ? "ok" : "err");
  }
  return (
    <section className="panel" id="join" aria-labelledby="join-h">
      <h2 id="join-h">Get early access</h2>
      <p className="muted">Not built yet. Join the waitlist and we&apos;ll email you when it&apos;s ready.</p>
      {state === "ok" ? <p className="ok" role="status">Thanks, you&apos;re on the list.</p> : (
        <form onSubmit={submit}>
          <label className="field"><span>Email</span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
          <fieldset>
            <legend>Which pack would you buy for ₹199?</legend>
            <RadioGroup name="pack" required aria-label="Pack">
              {packs.map(([v, l]) => (
                <label key={v} className="opt"><RadioGroupItem value={v} /> {l}</label>
              ))}
            </RadioGroup>
          </fieldset>
          <label className="opt"><Checkbox name="tester" /> I&apos;ll test early builds on my Android phone (need a Gmail)</label>
          <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Join the waitlist"}</button>
          {state === "err" && <p className="err" role="alert">Couldn&apos;t save that. Please try again.</p>}
        </form>
      )}
    </section>
  );
}
