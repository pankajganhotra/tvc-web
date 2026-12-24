import type { Metadata } from "next";

export const metadata: Metadata = { title: "TVC demos: see your website before you pay for one" };
const CONTACT = "https://thevibecoder.co.in/#contact";
const EXAMPLES = [
  { href: "/sample-restaurant", img: "/shots/restaurant.webp", kind: "Restaurant or café", does: "Guests pick dishes and send the order on WhatsApp." },
  { href: "/sample-clinic", img: "/shots/clinic.webp", kind: "Clinic, salon or gym", does: "Clients choose a service and a time, then request a visit." },
  { href: "/sample-boutique", img: "/shots/boutique.webp", kind: "Boutique or shop", does: "Shoppers browse the collection and ask about a piece." },
];
const RULES = [
  ["Built from public facts only", "Name, area, phone and what the business offers, taken from its public listing. We never add prices, reviews or photos it hasn't published."],
  ["Private by design", "Search engines are told not to list it, and every page says it is a concept by TVC, not the official site."],
  ["Gone in 60 days", "Each demo deletes itself after 60 days, or the same day the owner asks us to remove it."],
];

export default function Home() {
  return (
    <div className="home">
      <header className="h-hero">
        <a className="h-mark" href="https://thevibecoder.co.in">tvc<span>.</span> <small>demos</small></a>
        <h1>See your business&apos;s website before you pay for one.</h1>
        <p className="h-lede">A TVC demo is a concept website we build for one local business from its public listing. We send the owner a private link. If they like it, we build the real one.</p>
        <a className="h-btn" href={CONTACT}>Ask for a demo of your business</a>
        <div className="h-fan" aria-hidden="true">{EXAMPLES.map((e) => <img key={e.href} src={e.img} alt="" width={1200} height={750} decoding="async" />)}</div>
      </header>
      <main>
        <section aria-labelledby="ex" className="h-sec">
          <h2 id="ex">Three kinds of demo</h2>
          <ul className="h-ex">{EXAMPLES.map((e) => (
            <li key={e.href}>
              <a href={e.href}>
                <span className="h-shot"><img src={e.img} alt={`Example ${e.kind.toLowerCase()} demo, desktop view`} width={1440} height={900} loading="lazy" /></span>
                <span className="h-kind">{e.kind}</span>
                <span className="h-does">{e.does}</span>
                <span className="h-open">Open the example</span>
              </a>
            </li>))}</ul>
          <p className="h-note">The businesses in these examples are made up. Photos are for illustration only.</p>
        </section>
        <section aria-labelledby="how" className="h-sec">
          <h2 id="how">How a demo works</h2>
          <ol className="h-rules">{RULES.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}</ol>
        </section>
      </main>
      <footer className="h-foot">
        <p>Made by <a href="https://thevibecoder.co.in">TVC, The Vibe Coder</a></p>
      </footer>
    </div>
  );
}
