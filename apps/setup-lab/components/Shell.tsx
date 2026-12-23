import Link from "next/link";
import { DISCLAIMER } from "../lib/data";

export function Disclaimer({ top = false }: { top?: boolean }) {
  return <p className={top ? "disc disc-top" : "disc"} role="note"><b>Read first.</b> {DISCLAIMER}</p>;
}
export function Header() {
  return (
    <header className="hdr">
      <div className="disc-bar"><span>{DISCLAIMER}</span></div>
      <nav className="nav" aria-label="Main">
        <Link href="/" className="logo"><span className="logo-mark" aria-hidden="true">SL</span>Setup Lab</Link>
        <div className="nav-links">
          <Link href="/#setups">Setups</Link><Link href="/quiz">Quiz</Link><Link href="/#waitlist" className="nav-cta">Waitlist</Link>
        </div>
      </nav>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <p className="ftr-disc">{DISCLAIMER}</p>
        <p>Setup Lab teaches how chart patterns can form, using price history frozen on 21 Sep 2026. Nothing here is a live level, a plan for tomorrow or a call to act. Backtests use past data and past results do not predict anything.</p>
        <ul className="ftr-links">
          <li><Link href="/disclaimer">Disclaimer</Link></li><li><Link href="/terms">Terms</Link></li><li><Link href="/refund">Refund policy</Link></li><li><Link href="/privacy">Privacy</Link></li>
        </ul>
        <p className="ftr-small">Pattern logic credits: je-suis-tm/quant-trading (Apache-2.0), joshyattridge/smart-money-concepts (MIT). Backtests run offline with backtesting.py (AGPL-3.0); only its output numbers are published. Fonts: Inter and Bricolage Grotesque (SIL OFL). A TVC product.</p>
      </div>
    </footer>
  );
}
