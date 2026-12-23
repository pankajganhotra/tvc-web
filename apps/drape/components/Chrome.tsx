import Link from "next/link";
import { ThemeToggle } from "./ui/theme";

export const EARLY = "mailto:support@thevibecoder.co.in?subject=Drape%20early%20access";

const Brand = () => <Link href="/" className="brand">Drape</Link>;

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Brand />
        <nav aria-label="Primary" className="nav-links">
          <Link href="/#how">How it works</Link>
          <Link href="/#photos">Your photos</Link>
        </nav>
        <ThemeToggle />
        <a className="btn btn-sm" href={EARLY}>Get early access</a>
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
          <p className="muted">Outfits from the clothes you already own.</p>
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
