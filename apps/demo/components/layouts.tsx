"use client";
import { useState } from "react";
import { COPY, type Prospect } from "@/lib/types";
import { waLink } from "@/lib/palette";

const Contact = ({ p }: { p: Prospect }) => (
  <dl className="facts">
    <div><dt>Area</dt><dd>{p.area}</dd></div>
    {p.address && <div><dt>Address</dt><dd>{p.address}</dd></div>}
    {p.hours && <div><dt>Hours</dt><dd>{p.hours}</dd></div>}
    <div><dt>Phone</dt><dd><a href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a></dd></div>
  </dl>
);
const Price = ({ v }: { v?: string }) => (v ? <span className="price">{v}</span> : null);

export function Booking({ p }: { p: Prospect }) {
  const [svc, setSvc] = useState(p.services[0]?.name ?? "");
  const [when, setWhen] = useState("Morning");
  const [who, setWho] = useState("");
  const c = COPY[p.type];
  const msg = `Hi ${p.name}, I'd like to ${c ? "ask about" : "book"} ${svc} (${when.toLowerCase()} preferred).${who ? " Name: " + who : ""}`;
  return (
    <main>
      <header className="hero">
        <p className="kicker">{p.area}</p>
        <h1>{p.name}</h1>
        <a className="btn" href={`tel:${p.phone.replace(/\s/g, "")}`}>Call {p.phone}</a>
      </header>
      <section className="panel" aria-labelledby="b">
        <h2 id="b">{c?.h2 ?? "Request a visit"}</h2>
        <fieldset><legend>{c?.legend ?? "Choose a service"}</legend>
          <div className="chips">{p.services.map((s) => (
            <button key={s.name} type="button" aria-pressed={svc === s.name} onClick={() => setSvc(s.name)}>{s.name}</button>))}</div>
        </fieldset>
        <fieldset><legend>{c?.whenLegend ?? "Preferred time of day"}</legend>
          <div className="chips">{(c?.when ?? ["Morning", "Afternoon", "Evening"]).map((t) => (
            <button key={t} type="button" aria-pressed={when === t} onClick={() => setWhen(t)}>{t}</button>))}</div>
        </fieldset>
        <label className="field">Your name<input value={who} onChange={(e) => setWho(e.target.value)} autoComplete="name" /></label>
        <a className="btn wide" href={waLink(p.phone, msg)}>{c?.send ?? "Send request on WhatsApp"}</a>
        <p className="fine">Sample screen. Nothing is booked here; this only opens a WhatsApp message.</p>
      </section>
      <section className="list" aria-labelledby="s">
        <h2 id="s">{c?.list ?? "What we do"}</h2>
        <ol>{p.services.map((s, i) => (
          <li key={s.name}><span className="n">{String(i + 1).padStart(2, "0")}</span><span className="t">{s.name}{s.note && <small>{s.note}</small>}</span><Price v={s.price} /></li>))}</ol>
      </section>
      <Contact p={p} />
    </main>
  );
}

export function Food({ p }: { p: Prospect }) {
  const [qty, setQty] = useState<Record<string, number>>({});
  const items = Object.entries(qty).filter(([, n]) => n > 0);
  const total = items.reduce((a, [, n]) => a + n, 0);
  const set = (k: string, d: number) => setQty((q) => ({ ...q, [k]: Math.max(0, (q[k] ?? 0) + d) }));
  const msg = `Hi ${p.name}, I'd like to order:\n` + items.map(([k, n]) => `${n} x ${k}`).join("\n");
  return (
    <main>
      <header className="hero">
        <p className="kicker">{p.area}</p>
        <h1>{p.name}</h1>
        <p className="lede">Pick your dishes and send your list on WhatsApp.</p>
      </header>
      <section className="list" aria-labelledby="m">
        <h2 id="m">Menu</h2>
        <ul className="menu">{p.services.map((s) => (
          <li key={s.name}>
            <span className="t">{s.name}{s.note && <small>{s.note}</small>}</span><Price v={s.price} />
            <span className="step">
              <button type="button" aria-label={`Remove one ${s.name}`} onClick={() => set(s.name, -1)} disabled={!qty[s.name]}>−</button>
              <output>{qty[s.name] ?? 0}</output>
              <button type="button" aria-label={`Add one ${s.name}`} onClick={() => set(s.name, 1)}>+</button>
            </span>
          </li>))}</ul>
        <p className="fine">Sample screen. Nothing is ordered here; this only opens a WhatsApp message.</p>
      </section>
      <Contact p={p} />
      <div className={`bar ${total ? "on" : ""}`}><a className="btn wide" href={total ? waLink(p.phone, msg) : "#m"}>{total ? `Send order (${total} item${total > 1 ? "s" : ""}) on WhatsApp` : "Add a dish to order"}</a></div>
    </main>
  );
}

export function Store({ p }: { p: Prospect }) {
  const c = COPY[p.type];
  return (
    <main>
      <header className="hero">
        <p className="kicker">{p.area}</p>
        <h1>{p.name}</h1>
        <p className="lede">{c?.lede ?? "See something you like? Ask about it on WhatsApp."}</p>
      </header>
      <section className="list" aria-labelledby="c">
        <h2 id="c">{c?.list ?? "The collection"}</h2>
        <ol className="rows">{p.services.map((s, i) => (
          <li key={s.name}>
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <span className="t">{s.name}{s.note && <small>{s.note}</small>}</span><Price v={s.price} />
            <a className="link" href={waLink(p.phone, `Hi ${p.name}, I'm interested in: ${s.name}`)}>{c?.ask ?? "Ask about this"}</a>
          </li>))}</ol>
      </section>
      <Contact p={p} />
    </main>
  );
}
