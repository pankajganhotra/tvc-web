"use client";
import { useState } from "react";
import { joinWaitlist } from "@/lib/track";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function Waitlist({ id }: { id?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) { setState("ok"); return; } // honeypot
    const email = String(f.get("email") || "").trim();
    const pay = String(f.get("pay") || "");
    if (!email || !pay) return;
    setState("busy");
    setState((await joinWaitlist(email, pay)) ? "ok" : "err");
  }
  return (
    <section className="panel wl" id={id} aria-labelledby={`${id || "wl"}-h`}>
      <h2 id={`${id || "wl"}-h`}>Invoice Pro: saved clients, recurring invoices, a one-tap time tracker for $4/mo</h2>
      <p className="muted">Not built yet. Tell us if you&apos;d want it and we&apos;ll email you when it is.</p>
      {state === "ok" ? <p className="ok" role="status">Thanks, you&apos;re on the list.</p> : (
        <form onSubmit={submit}>
          <label className="field"><span>Email</span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
          <fieldset style={{ border: 0, padding: 0, margin: "0 0 16px" }}>
            <legend className="field" style={{ padding: 0, marginBottom: 6 }}>Would you pay $4/mo?</legend>
            <RadioGroup name="pay" required className="opts" aria-label="Would you pay $4/mo?">{["yes", "maybe", "no"].map((v) => (
              <label key={v} className="opt"><RadioGroupItem value={v} id={`pay-${v}`} /> {v[0].toUpperCase() + v.slice(1)}</label>
            ))}</RadioGroup>
          </fieldset>
          <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Join the Pro waitlist"}</button>
          {state === "err" && <p className="err" role="alert">Couldn&apos;t save that. Please try again.</p>}
        </form>
      )}
    </section>
  );
}
