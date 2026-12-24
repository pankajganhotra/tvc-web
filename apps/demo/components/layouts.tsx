"use client";
import { useEffect, useState } from "react";
import type { Layout, Prospect, Service } from "@/lib/types";
import { waLink } from "@/lib/palette";
import { IMG, COPY, card, kindLabel } from "@/lib/kinds";

const tel = (p: Prospect) => `tel:${p.phone.replace(/\s/g, "")}`;

function Hero({ p, l, wa }: { p: Prospect; l: Layout; wa: string }) {
  const c = COPY[l], img = IMG[l];
  const sec = l === "food" ? "#menu" : l === "booking" ? "#services" : "#collection";
  return (
    <header className="hero">
      <nav className="pill" aria-label="Site">
        <a className="mark" href="#top">{p.name}</a>
        <ul><li><a href={sec}>{c.section}</a></li><li><a href="#visit">Visit</a></li></ul>
        <a className="btn sm" href={wa}>WhatsApp</a>
      </nav>
      <div className="hero-img">
        <picture>
          {img.heroTall && <source media="(max-width: 700px)" srcSet={img.heroTall} />}
          <img srcSet={img.hero.join(", ")} sizes={l === "booking" ? "(min-width: 900px) 44vw, 100vw" : "100vw"} alt="" fetchPriority="high" decoding="async" />
        </picture>
      </div>
      <div className="hero-copy" id="top">
        <p className="eyebrow">{kindLabel(p.type)} in {p.area}</p>
        <h1>{p.name}</h1>
        <p className="lede">{c.lede}</p>
        <div className="actions">
          <a className="btn" href={wa}>{c.cta}</a>
          <a className="btn ghost" href={tel(p)}>Call {p.phone}</a>
        </div>
      </div>
    </header>
  );
}

function Visit({ p, wa }: { p: Prospect; wa: string }) {
  const q = encodeURIComponent(p.address ?? p.area);
  return (
    <section className="visit reveal" id="visit" aria-labelledby="v">
      <div className="visit-copy">
        <h2 id="v">Visit us</h2>
        <dl className="facts">
          <div><dt>Address</dt><dd>{p.address ?? p.area}</dd></div>
          <div><dt>Opening hours</dt><dd>{p.hours ?? "Call us to check today's hours"}</dd></div>
          <div><dt>Phone</dt><dd><a href={tel(p)}>{p.phone}</a></dd></div>
        </dl>
        <div className="actions">
          <a className="btn" href={wa}>Message on WhatsApp</a>
          <a className="btn line" href={`https://www.google.com/maps/search/?api=1&query=${q}`}>Get directions</a>
        </div>
      </div>
      <div className="map">
        <iframe title={`Map of ${p.address ?? p.area}`} src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}

function Foot({ p }: { p: Prospect }) {
  return <footer className="foot"><p className="foot-name">{p.name}</p><p>{p.area}</p><p className="fine">Photos are for illustration only.</p></footer>;
}

function Card({ l, i, s, children }: { l: Layout; i: number; s: Service; children?: React.ReactNode }) {
  return (
    <li className="card reveal">
      <div className="ph"><img src={card(l, i)} alt="" loading="lazy" decoding="async" width={640} height={800} /></div>
      <div className="card-body">
        <h3>{s.name}</h3>
        {s.note && <p className="note">{s.note}</p>}
        {s.price && <p className="price">{s.price}</p>}
      </div>
      {children}
    </li>
  );
}

/** Phone-only actions, shown once the hero (which has the same buttons) scrolls away. */
function MobileBar({ p, wa, label }: { p: Prospect; wa: string; label: string }) {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const h = document.querySelector(".hero-copy .actions");
    if (!h) return setHide(false);
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting));
    io.observe(h); return () => io.disconnect();
  }, []);
  return <div className="mbar" data-hide={hide}><a className="btn" href={wa}>{label}</a><a className="btn ghost dark" href={tel(p)} aria-label={`Call ${p.phone}`}>Call</a></div>;
}

export function Booking({ p }: { p: Prospect }) {
  const [svc, setSvc] = useState(p.services[0]?.name ?? "");
  const [when, setWhen] = useState("Morning");
  const [who, setWho] = useState("");
  const msg = `Hi ${p.name}, I'd like to book ${svc} (${when.toLowerCase()} preferred).${who ? " Name: " + who : ""}`;
  const wa = waLink(p.phone, `Hi ${p.name}, I'd like to book a visit.`);
  return (
    <>
      <Hero p={p} l="booking" wa={wa} />
      <main>
        <section className="split" id="services" aria-labelledby="s">
          <div>
            <h2 id="s">Services</h2>
            <ul className="cards two">{p.services.map((s, i) => (
              <Card key={s.name} l="booking" i={i} s={s}>
                <button type="button" className="pick" aria-pressed={svc === s.name} onClick={() => setSvc(s.name)}>{svc === s.name ? "Selected" : "Choose"}<span className="sr"> {s.name}</span></button>
              </Card>))}</ul>
          </div>
          <aside className="panel" aria-labelledby="b">
            <h2 id="b">Request a visit</h2>
            <fieldset><legend>Service</legend>
              <div className="chips">{p.services.map((s) => (
                <button key={s.name} type="button" aria-pressed={svc === s.name} onClick={() => setSvc(s.name)}>{s.name}</button>))}</div>
            </fieldset>
            <fieldset><legend>Preferred time of day</legend>
              <div className="chips">{["Morning", "Afternoon", "Evening"].map((t) => (
                <button key={t} type="button" aria-pressed={when === t} onClick={() => setWhen(t)}>{t}</button>))}</div>
            </fieldset>
            <label className="field">Your name<input value={who} onChange={(e) => setWho(e.target.value)} autoComplete="name" /></label>
            <a className="btn wide" href={waLink(p.phone, msg)}>Send request on WhatsApp</a>
            <p className="fine">Your request opens as a WhatsApp message to {p.name}. We reply to confirm a time.</p>
          </aside>
        </section>
        <Visit p={p} wa={wa} />
      </main>
      <Foot p={p} />
      <MobileBar p={p} wa={wa} label="Book on WhatsApp" />
    </>
  );
}

export function Food({ p }: { p: Prospect }) {
  const [qty, setQty] = useState<Record<string, number>>({});
  const items = Object.entries(qty).filter(([, n]) => n > 0);
  const total = items.reduce((a, [, n]) => a + n, 0);
  const set = (k: string, d: number) => setQty((q) => ({ ...q, [k]: Math.max(0, (q[k] ?? 0) + d) }));
  const msg = `Hi ${p.name}, I'd like to order:\n` + items.map(([k, n]) => `${n} x ${k}`).join("\n");
  const wa = waLink(p.phone, `Hi ${p.name}, I'd like to place an order.`);
  return (
    <>
      <Hero p={p} l="food" wa={wa} />
      <main>
        <section id="menu" aria-labelledby="m">
          <div className="sec-head"><h2 id="m">Menu</h2><p>Tap + to add a dish. Your list goes to us on WhatsApp.</p></div>
          <ul className="cards">{p.services.map((s, i) => (
            <Card key={s.name} l="food" i={i} s={s}>
              <span className="step">
                <button type="button" aria-label={`Remove one ${s.name}`} onClick={() => set(s.name, -1)} disabled={!qty[s.name]}>−</button>
                <output aria-live="polite">{qty[s.name] ?? 0}</output>
                <button type="button" aria-label={`Add one ${s.name}`} onClick={() => set(s.name, 1)}>+</button>
              </span>
            </Card>))}</ul>
        </section>
        <Visit p={p} wa={wa} />
      </main>
      <Foot p={p} />
      <div className={`bar ${total ? "on" : ""}`}>
        {total
          ? <a className="btn wide" href={waLink(p.phone, msg)}>Send order ({total} item{total > 1 ? "s" : ""}) on WhatsApp</a>
          : <MobileBar p={p} wa={wa} label="Order on WhatsApp" />}
      </div>
    </>
  );
}

export function Store({ p }: { p: Prospect }) {
  const wa = waLink(p.phone, `Hi ${p.name}, I'd like to know more about your collection.`);
  return (
    <>
      <Hero p={p} l="store" wa={wa} />
      <main>
        <section id="collection" aria-labelledby="c">
          <div className="sec-head"><h2 id="c">The collection</h2><p>See something you like? Ask about it and we&apos;ll send more photos and details.</p></div>
          <ul className="cards edit">{p.services.map((s, i) => (
            <Card key={s.name} l="store" i={i} s={s}>
              <a className="ask" href={waLink(p.phone, `Hi ${p.name}, I'm interested in: ${s.name}`)}>Ask about this<span className="sr">: {s.name}</span></a>
            </Card>))}</ul>
        </section>
        <Visit p={p} wa={wa} />
      </main>
      <Foot p={p} />
      <MobileBar p={p} wa={wa} label="Ask on WhatsApp" />
    </>
  );
}
