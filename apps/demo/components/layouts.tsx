import { COPY as TYPE_COPY, type Layout, type Prospect, type Service } from "@/lib/types";
import { waLink } from "@/lib/palette";
import { IMG, COPY, card, kindLabel } from "@/lib/kinds";
import { Step, MobileBar, OrderBar, Pick, BookPanel, MapFrame } from "./islands";

const tel = (p: Prospect) => `tel:${p.phone.replace(/\s/g, "")}`;

function Hero({ p, l, wa }: { p: Prospect; l: Layout; wa: string }) {
  const t = TYPE_COPY[p.type], img = IMG[l];
  const c = { ...COPY[l], ...(t?.list && { section: t.list }), ...(t?.lede && { lede: t.lede }), ...(t && l === "booking" && { cta: "Ask on WhatsApp" }) };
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
    <section className="visit" id="visit" aria-labelledby="v">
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
        <MapFrame q={q} label={p.address ?? p.area} />
      </div>
    </section>
  );
}

function Foot({ p }: { p: Prospect }) {
  return <footer className="foot"><p className="foot-name">{p.name}</p><p>{p.area}</p><p className="fine">Photos are for illustration only.</p></footer>;
}

function Card({ l, i, s, children }: { l: Layout; i: number; s: Service; children?: React.ReactNode }) {
  return (
    <li className="card">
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

export function Booking({ p }: { p: Prospect }) {
  const t = TYPE_COPY[p.type];
  const wa = waLink(p.phone, t ? `Hi ${p.name}, I'd like to know more.` : `Hi ${p.name}, I'd like to book a visit.`);
  const first = p.services[0]?.name ?? "";
  return (
    <>
      <Hero p={p} l="booking" wa={wa} />
      <main>
        <section className="split" id="services" aria-labelledby="s">
          <div>
            <h2 id="s">{t?.list ?? "Services"}</h2>
            <ul className="cards two">{p.services.map((s, i) => (
              <Card key={s.name} l="booking" i={i} s={s}><Pick name={s.name} first={first} /></Card>))}</ul>
          </div>
          <BookPanel p={p} copy={t} />
        </section>
        <Visit p={p} wa={wa} />
      </main>
      <Foot p={p} />
      <MobileBar p={p} wa={wa} label={t ? "Ask on WhatsApp" : "Book on WhatsApp"} />
    </>
  );
}

export function Food({ p }: { p: Prospect }) {
  const wa = waLink(p.phone, `Hi ${p.name}, I'd like to place an order.`);
  return (
    <>
      <Hero p={p} l="food" wa={wa} />
      <main>
        <section id="menu" aria-labelledby="m">
          <div className="sec-head"><h2 id="m">Menu</h2><p>Tap + to add a dish. Your list goes to us on WhatsApp.</p></div>
          <ul className="cards">{p.services.map((s, i) => (
            <Card key={s.name} l="food" i={i} s={s}><Step name={s.name} /></Card>))}</ul>
        </section>
        <Visit p={p} wa={wa} />
      </main>
      <Foot p={p} />
      <OrderBar p={p} wa={wa} />
    </>
  );
}

export function Store({ p }: { p: Prospect }) {
  const t = TYPE_COPY[p.type];
  const wa = waLink(p.phone, `Hi ${p.name}, I'd like to know more about your ${t ? "projects" : "collection"}.`);
  return (
    <>
      <Hero p={p} l="store" wa={wa} />
      <main>
        <section id="collection" aria-labelledby="c">
          <div className="sec-head"><h2 id="c">{t?.list ?? "The collection"}</h2><p>{t?.lede ?? "See something you like? Ask about it and we'll send more photos and details."}</p></div>
          <ul className="cards edit">{p.services.map((s, i) => (
            <Card key={s.name} l="store" i={i} s={s}>
              <a className="ask" href={waLink(p.phone, `Hi ${p.name}, I'm interested in: ${s.name}`)}>{t?.ask ?? "Ask about this"}<span className="sr">: {s.name}</span></a>
            </Card>))}</ul>
        </section>
        <Visit p={p} wa={wa} />
      </main>
      <Foot p={p} />
      <MobileBar p={p} wa={wa} label="Ask on WhatsApp" />
    </>
  );
}
