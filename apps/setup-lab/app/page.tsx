import Link from "next/link";
import { Chart } from "../components/Chart";
import { Waitlist } from "../components/Waitlist";
import { FREE, LOCKED, NO_EDGE } from "../lib/content";
import { SETUPS, CUTOFF_LABEL } from "../lib/data";

export default function Home() {
  const hero = SETUPS.setups["fair-value-gap"].examples[0];
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Free chart-setup education · Nifty and Bank Nifty history</p>
            <h1>Learn how a setup <em>can</em> form. And how often it doesn&apos;t.</h1>
            <p className="lede">Three chart patterns, each tested on years of index history with the costs and the losing trades left in. No calls, no levels for tomorrow, no promises.</p>
            <p className="cta-row"><Link href="/setups/fair-value-gap" className="btn">Start with Fair Value Gap</Link><Link href="/quiz" className="btn btn-quiet">Take the quiz</Link></p>
          </div>
          <div className="specimen">
            <p className="specimen-tag">Specimen 01 · Fair Value Gap · Nifty 50 · history frozen {CUTOFF_LABEL}</p>
            <Chart animate candles={hero.candles} boxes={hero.boxes} markers={hero.markers} lines={hero.lines} label="Annotated historical Nifty 50 chart showing a fair value gap and what price did next" />
          </div>
        </div>
      </section>

      <section className="wrap band-section" id="setups">
        <h2>Three free setups</h2>
        <p className="lede-sm">Each page shows what the setup is, how it can form, examples that worked and examples that failed, and a backtest after costs.</p>
        <ul className="cards">
          {FREE.map((s, k) => { const n = SETUPS.setups[s.slug].instruments.nifty50; return (
            <li key={s.slug}><Link href={`/setups/${s.slug}`} className="setup-card">
              <span className="num">0{k + 1}</span><h3>{s.name}</h3><p>{s.short}</p>
              <span className="meta">Nifty 50 test: {n.trades} trades, {n.losing} of them losing</span><span className="go">Read the setup →</span></Link></li>); })}
        </ul>
        <h3 className="sub">Locked until membership opens</h3>
        <ul className="cards locked">
          {LOCKED.map((l) => <li key={l.name}><a href="#waitlist" className="setup-card is-locked"><span className="num" aria-hidden="true">Locked</span><h3>{l.name}</h3><p>{l.short}</p><span className="go">Join the waitlist →</span></a></li>)}
        </ul>
      </section>

      <section className="wrap honest">
        <div className="card">
          <h2>The sober bit</h2>
          <p><b>{NO_EDGE}</b> That is the main finding from tests of about 2,000 published strategies, and it matches what our own tests show. So every setup page shows trade count, losing trades, the worst drawdown, results after costs and a buy-and-hold comparison. No win-rate headline, no profit screenshot.</p>
          <p>You are here to read charts better, not to be told what to do with money.</p>
        </div>
      </section>

      <section className="wrap band-section quiz-cta">
        <h2>Five charts. Can you tell a real setup from a lookalike?</h2>
        <p className="lede-sm">Historical charts only. Your score stays in this browser: no account, nothing sent.</p>
        <Link href="/quiz" className="btn">Start the quiz</Link>
      </section>

      <section className="wrap band-section" id="waitlist">
        <div className="card wl-card">
          <p className="eyebrow">Membership opening soon</p>
          <h2>Get the other three setups when membership opens</h2>
          <p>Planned price: Rs 299 a month or Rs 2,499 a year. Nothing to pay today and nothing is sold yet. Leave an email and you get one message when it opens.</p>
          <Waitlist source="home" />
        </div>
      </section>
    </>
  );
}
