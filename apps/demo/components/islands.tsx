"use client";
// Small client islands; the rest of each concept page is server-rendered.
import { useEffect, useState, useSyncExternalStore } from "react";
import type { COPY, Prospect } from "@/lib/types";
import { waLink } from "@/lib/palette";

type S = { qty: Record<string, number>; svc?: string; when: string; who: string };
let state: S = { qty: {}, when: "Morning", who: "" };
const subs = new Set<() => void>();
const set = (f: (s: S) => S) => { state = f(state); subs.forEach((l) => l()); };
const sub = (l: () => void) => (subs.add(l), () => subs.delete(l));
const useS = () => useSyncExternalStore(sub, () => state, () => state);

export function Step({ name }: { name: string }) {
  const n = useS().qty[name] ?? 0;
  const add = (d: number) => set((s) => ({ ...s, qty: { ...s.qty, [name]: Math.max(0, (s.qty[name] ?? 0) + d) } }));
  return (
    <span className="step">
      <button type="button" aria-label={`Remove one ${name}`} onClick={() => add(-1)} disabled={!n}>−</button>
      <output aria-live="polite">{n}</output>
      <button type="button" aria-label={`Add one ${name}`} onClick={() => add(1)}>+</button>
    </span>
  );
}

const tel = (p: Prospect) => `tel:${p.phone.replace(/\s/g, "")}`;

/** Phone-only actions, hidden while the hero (which has the same buttons) is on screen. */
export function MobileBar({ p, wa, label }: { p: Prospect; wa: string; label: string }) {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const h = document.querySelector(".hero-copy .actions");
    if (!h) return;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting));
    io.observe(h); return () => io.disconnect();
  }, []);
  return <div className="mbar" data-hide={hide}><a className="btn" href={wa}>{label}</a><a className="btn ghost dark" href={tel(p)} aria-label={`Call ${p.phone}`}>Call</a></div>;
}

export function OrderBar({ p, wa }: { p: Prospect; wa: string }) {
  const items = Object.entries(useS().qty).filter(([, n]) => n > 0);
  const total = items.reduce((a, [, n]) => a + n, 0);
  const msg = `Hi ${p.name}, I'd like to order:\n` + items.map(([k, n]) => `${n} x ${k}`).join("\n");
  return (
    <div className={`bar ${total ? "on" : ""}`}>
      {total
        ? <a className="btn wide" href={waLink(p.phone, msg)}>Send order ({total} item{total > 1 ? "s" : ""}) on WhatsApp</a>
        : <MobileBar p={p} wa={wa} label="Order on WhatsApp" />}
    </div>
  );
}

export function Pick({ name, first }: { name: string; first: string }) {
  const sel = (useS().svc ?? first) === name;
  return <button type="button" className="pick" aria-pressed={sel} onClick={() => set((s) => ({ ...s, svc: name }))}>{sel ? "Selected" : "Choose"}<span className="sr"> {name}</span></button>;
}

export function BookPanel({ p, copy: c }: { p: Prospect; copy?: (typeof COPY)[string] }) {
  const s = useS();
  const svc = s.svc ?? p.services[0]?.name ?? "";
  const opts = c?.when ?? ["Morning", "Afternoon", "Evening"];
  const when = opts.includes(s.when) ? s.when : opts[0];
  const msg = `Hi ${p.name}, I'd like to ${c ? "ask about" : "book"} ${svc} (${when.toLowerCase()} preferred).${s.who ? " Name: " + s.who : ""}`;
  return (
    <aside className="panel" aria-labelledby="b">
      <h2 id="b">{c?.h2 ?? "Request a visit"}</h2>
      <fieldset><legend>{c?.legend ?? "Service"}</legend>
        <div className="chips">{p.services.map((x) => (
          <button key={x.name} type="button" aria-pressed={svc === x.name} onClick={() => set((o) => ({ ...o, svc: x.name }))}>{x.name}</button>))}</div>
      </fieldset>
      <fieldset><legend>{c?.whenLegend ?? "Preferred time of day"}</legend>
        <div className="chips">{opts.map((t) => (
          <button key={t} type="button" aria-pressed={when === t} onClick={() => set((o) => ({ ...o, when: t }))}>{t}</button>))}</div>
      </fieldset>
      <label className="field">Your name<input value={s.who} onChange={(e) => { const v = e.target.value; set((o) => ({ ...o, who: v })); }} autoComplete="name" /></label>
      <a className="btn wide" href={waLink(p.phone, msg)}>{c?.send ?? "Send request on WhatsApp"}</a>
      <p className="fine">Your request opens as a WhatsApp message to {p.name}. We reply to confirm a time.</p>
    </aside>
  );
}

/** Google's map iframe is heavy; mount it only once its box is on screen. */
export function MapFrame({ q, label }: { q: string; label: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = document.querySelector(".map");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } });
    io.observe(el); return () => io.disconnect();
  }, []);
  return on
    ? <iframe title={`Map of ${label}`} src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`} referrerPolicy="no-referrer-when-downgrade" />
    : <a className="map-ph" href={`https://www.google.com/maps/search/?api=1&query=${q}`}>Open {label} in Google Maps</a>;
}
