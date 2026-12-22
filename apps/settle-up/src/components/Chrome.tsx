import Link from 'next/link';
import { Mark, Arrow } from './Icons';
import { AppLink } from './Tracking';

export const APP_URL = 'https://app.settle-up.thevibecoder.co.in';

export function Logo() {
  return <Link href="/" className="logo" aria-label="Settle Up home"><Mark /><span>Settle Up</span></Link>;
}

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Logo />
        <nav aria-label="Primary" className="nav-links">
          <Link href="/#untangle">How it splits</Link>
          <Link href="/#screens">Screens</Link>
          <Link href="/#features">What it does</Link>
        </nav>
        <AppLink className="btn btn-sm" href={APP_URL}>Open the web app</AppLink>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Logo />
          <p className="foot-tag">Shared expenses, worked out. Free on the web.</p>
        </div>
        <nav aria-label="Footer" className="foot-cols">
          <div>
            <h2 className="label">Product</h2>
            <Link href="/#untangle">How it splits</Link>
            <Link href="/#features">What it does</Link>
            <AppLink href={APP_URL}>Open web app <Arrow size={14} /></AppLink>
          </div>
          <div>
            <h2 className="label">Legal</h2>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
          <div>
            <h2 className="label">Support</h2>
            <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>
          </div>
        </nav>
      </div>
      <div className="wrap foot-bot">&copy; 2026 Settle Up. All rights reserved.</div>
    </footer>
  );
}
