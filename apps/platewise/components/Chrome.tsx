import Link from "next/link";
import Image from "next/image";
import { AppLink } from "./Tracking";

export const APP_URL = "https://app.platewise.thevibecoder.co.in";

function Brand() {
  return (
    <Link href="/" className="brand">
      <Image src="/icon-512.png" alt="" width={30} height={30} />
      PlateWise
    </Link>
  );
}

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Brand />
        <nav aria-label="Primary" className="nav-links">
          <Link href="/#plate">Try a plate</Link>
          <Link href="/#how">How it works</Link>
          <Link href="/#plan">Your plan</Link>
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
          <Brand />
          <p className="foot-tag">Estimates, not medical advice.</p>
        </div>
        <nav aria-label="Footer" className="foot-nav">
          <AppLink href={APP_URL}>Web app</AppLink>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
          <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>
        </nav>
      </div>
      <div className="wrap foot-bot">&copy; 2026 The Vibe Coder</div>
    </footer>
  );
}
