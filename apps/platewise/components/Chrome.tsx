import Link from "next/link";
import Image from "next/image";
import { AppLink } from "./Tracking";

export const APP_URL = "https://app.platewise.thevibecoder.co.in";

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand">
          <Image src="/icon-512.png" alt="" width={32} height={32} />
          PlateWise
        </Link>
        <AppLink className="btn btn-sm" href={APP_URL}>Open web app</AppLink>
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
          <AppLink href={APP_URL}>Web app</AppLink>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
          <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>
        </nav>
      </div>
    </footer>
  );
}
