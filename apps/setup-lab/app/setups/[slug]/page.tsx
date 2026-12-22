import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Chart } from "../../../components/Chart";
import { Disclaimer } from "../../../components/Shell";
import { Waitlist } from "../../../components/Waitlist";
import { FREE, NO_EDGE, NO_EDGE_SRC } from "../../../lib/content";
import { SETUPS, CUTOFF_LABEL } from "../../../lib/data";

export function generateStaticParams() { return FREE.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = FREE.find((x) => x.slug === slug);
  return s ? { title: s.name, description: `${s.short} How it can form, historical examples including failures, and a backtest with costs.` } : {};
}
const pct = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(1)}%`;
const d = (s: string) => new Date(s + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = FREE.find((x) => x.slug === slug);
  if (!s) notFound();
  const data = SETUPS.setups[s.slug];
  const inst = Object.values(data.instruments);
  const [lead, ...rest] = data.examples;
  return (
    <div className="wrap page">
      <Disclaimer top />
      <p className="eyebrow">Free setup · history frozen {CUTOFF_LABEL}</p>
      <h1>{s.name}</h1>
      <p className="lede">{s.short}</p>

      <section aria-labelledby="what"><h2 id="what">What it is</h2>{s.what.map((p, i) => <p key={i}>{p}</p>)}</section>

      <section aria-labelledby="forms"><h2 id="forms">How it can form</h2>{s.forms.map((p, i) => <p key={i}>{p}</p>)}
        <div className="card">
          <p className="ex-head"><b>Nifty 50, {d(lead.entry)}</b> <span className={`tag tag-${lead.outcome}`}>{lead.outcome === "worked" ? "Moved the way the setup describes" : "Failed"}</span></p>
          <Chart candles={lead.candles} boxes={lead.boxes} markers={lead.markers} lines={lead.lines} label={`Annotated historical Nifty 50 chart: ${s.name}, ${d(lead.entry)}`} />
        </div>
      </section>

      <section aria-labelledby="ex"><h2 id="ex">More historical examples</h2>
        <p>Chosen to show both sides, not to flatter the setup. Each result is one trade after costs, on one day in the past.</p>
        {rest.map((e, i) => (
          <div className="card" key={i}>
            <p className="ex-head"><b>Nifty 50, {d(e.entry)} to {d(e.exit)}</b>
              <span className={`tag tag-${e.outcome}`}>{e.outcome === "worked" ? "Worked" : "Failed"}: {e.movePct > 0 ? "+" : "−"}{Math.abs(e.movePct).toFixed(2)}% after costs ({e.direction})</span></p>
            <Chart candles={e.candles} boxes={e.boxes} markers={e.markers} lines={e.lines} label={`Historical Nifty 50 example ${i + 2}: ${s.name}, ${d(e.entry)}, ${e.outcome}`} />
          </div>))}
      </section>

      <section aria-labelledby="bt"><h2 id="bt">Backtest, with costs and losses</h2>
        <p className="callout"><b>{NO_EDGE}</b> {NO_EDGE_SRC}</p>
        <p>{s.rules}</p>
        {s.caveat && <p className="note"><b>Limit of this test.</b> {s.caveat}</p>}
        <div className="tbl-wrap"><table>
          <caption>Daily bars, {inst[0].period[0].slice(0, 4)} to {CUTOFF_LABEL}. Costs per side: {SETUPS.costPerSidePct.toFixed(2)}% (brokerage, STT, slippage).</caption>
          <thead><tr><th scope="col">Measure</th>{inst.map((i) => <th scope="col" key={i.label}>{i.label}</th>)}</tr></thead>
          <tbody>
            <tr><th scope="row">Trades tested</th>{inst.map((i) => <td key={i.label}>{i.trades}</td>)}</tr>
            <tr><th scope="row">Losing trades</th>{inst.map((i) => <td key={i.label}>{i.losing}</td>)}</tr>
            <tr><th scope="row">Worst drawdown</th>{inst.map((i) => <td key={i.label}>{pct(i.maxDrawdownPct)}</td>)}</tr>
            <tr><th scope="row">Result before costs</th>{inst.map((i) => <td key={i.label}>{pct(i.returnBeforeCostsPct)}</td>)}</tr>
            <tr><th scope="row">Result after costs</th>{inst.map((i) => <td key={i.label}><b>{pct(i.returnAfterCostsPct)}</b></td>)}</tr>
            <tr><th scope="row">Buy and hold, same period</th>{inst.map((i) => <td key={i.label}>{pct(i.buyHoldPct)}</td>)}</tr>
          </tbody></table></div>
        <p className="small">Index tested as if tradable, no leverage, one position at a time. Past results describe the past only. They are not a forecast, and a real account would see different fills.</p>
      </section>

      <section aria-labelledby="mist"><h2 id="mist">Common mistakes</h2><ul className="plain">{s.mistakes.map((m, i) => <li key={i}>{m}</li>)}</ul></section>

      <section aria-labelledby="cr"><h2 id="cr">Credits</h2>
        <p>{s.credit.text} <a href={s.credit.href} rel="noopener noreferrer">{s.credit.licence}</a>. Backtests were run offline with backtesting.py (AGPL-3.0); only the resulting numbers are published here. Price history: Yahoo Finance daily bars, frozen on {CUTOFF_LABEL}.</p></section>

      <section className="next card"><h2>Keep learning</h2>
        <p><Link href="/quiz" className="btn">Take the 5-question quiz</Link> <Link href="/#setups" className="btn btn-quiet">All setups</Link></p>
        <p>More setups are locked behind the waitlist. Membership opens soon.</p><Waitlist source={`setup-${s.slug}`} /></section>
    </div>
  );
}
