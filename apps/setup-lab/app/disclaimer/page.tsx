import type { Metadata } from "next";
import { Disclaimer } from "../../components/Shell";

export const metadata: Metadata = { title: "Disclaimer" };
export default function Page() {
  return (
    <div className="wrap page prose">
      <Disclaimer top />
      <h1>Disclaimer</h1>
      <div dangerouslySetInnerHTML={{ __html: `<p><b>Not SEBI registered. Education only, not investment advice. No buy/sell recommendations.</b></p>
<p>Setup Lab is an education site. It explains how chart patterns can form and shows how they behaved in the past. It is not a research report, an advisory service or a portfolio manager, and the operator is not registered with SEBI as an investment adviser or research analyst.</p>
<h2>What you will not find here</h2>
<ul class="plain"><li>No buy or sell calls, targets or stop-loss levels for any current instrument.</li><li>No live prices, daily levels or plans for tomorrow. All price data is frozen at 21 Sep 2026 and older.</li><li>No promises about returns, accuracy or win rates.</li><li>No Telegram or WhatsApp groups and no paid calls.</li></ul>
<h2>Backtests</h2>
<p>Backtests are run on past data, with assumed costs and simplified fills. Real results would differ. Past performance does not predict future results, and most published strategies show no edge after costs.</p>
<h2>Your decisions</h2>
<p>Trading in securities and derivatives carries a risk of loss, including loss of all capital you commit. Any decision you take is yours. Speak to a SEBI-registered adviser before acting on anything you learn here.</p>` }} />
    </div>
  );
}
