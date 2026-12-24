import Link from 'next/link';
import { Mark, Arrow } from './Icons';
import { ThemeToggle } from './Theme';

/* The web app is retired; the Android app is in closed test until the Play release. */
export const ACCESS_URL = 'mailto:support@thevibecoder.co.in?subject=Settle%20Up%20early%20access';

export function Logo() {
  return <Link href="/" className="logo" aria-label="Settle Up home"><Mark /><span>Settle Up</span></Link>;
}

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Logo />
        <nav aria-label="Primary" className="nav-links">
          <Link href="/#features">Features</Link>
          <Link href="/#how">How it works</Link>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <div className="nav-end">
          <ThemeToggle />
          <a className="btn btn-sm" href={ACCESS_URL}>Get early access</a>
        </div>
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
          <p className="foot-tag">Less stress when sharing expenses with anyone.</p>
        </div>
        <nav aria-label="Footer" className="foot-cols">
          <div>
            <h2 className="label">Product</h2>
            <Link href="/#features">Features</Link>
            <Link href="/#how">How it works</Link>
            <a href={ACCESS_URL}>Get early access <Arrow size={14} /></a>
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
