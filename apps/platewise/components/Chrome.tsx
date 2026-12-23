import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./Theme";

export const ACCESS_URL = "mailto:support@thevibecoder.co.in?subject=PlateWise%20early%20access";

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand">
          <Image src="/icon-512.png" alt="" width={32} height={32} />
          PlateWise
        </Link>
        <div className="nav-act">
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
          <Link href="/" className="brand"><Image src="/icon-512.png" alt="" width={28} height={28} />PlateWise</Link>
          <p className="muted small">Estimates, not medical advice.</p>
        </div>
        <nav aria-label="Footer" className="foot-nav">
          <a href={ACCESS_URL}>Get early access</a>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
          <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>
        </nav>
      </div>
    </footer>
  );
}
