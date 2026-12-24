import Link from "next/link";
import { ThemeToggle } from "./ui/theme";

export const EARLY = "mailto:support@thevibecoder.co.in?subject=KYC%20Track%20early%20access";

function Brand() {
  return (
    <Link href="/" className="brand">
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
        <rect x="1" y="1" width="26" height="26" rx="7" fill="var(--teal-btn)" />
        <path d="M8 8.5h12M8 14h7M8 19.5h5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="m16.5 19 2 2 4-4.5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      KYC Track
    </Link>
  );
}

export function Header({ onHero = false }: { onHero?: boolean }) {
  return (
    <header className={onHero ? "nav on-hero" : "nav"}>
      <div className="wrap nav-in">
        <Brand />
        <nav aria-label="Primary" className="nav-links">
          <Link href="/#statuses">Statuses</Link>
          <Link href="/#how">How it works</Link>
          <Link href="/#data">Your data</Link>
        </nav>
        <a className="btn btn-sm" href={EARLY}>Get early access</a>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Brand />
          <p className="muted">A tracker for your own KYC records. It does not verify identity.</p>
        </div>
        <nav aria-label="Footer" className="foot-nav">
          <Link href="/privacy-policy/">Privacy policy</Link>
          <Link href="/terms/">Terms</Link>
          <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>
        </nav>
      </div>
      <p className="wrap foot-bot">&copy; 2026 The Vibe Coder</p>
    </footer>
  );
}
