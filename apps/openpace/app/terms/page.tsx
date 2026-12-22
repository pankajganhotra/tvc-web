import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms - OpenPace" };

export default function Page() {
  return (
    <>
      <header>
        <div className="wrap">
          <Link className="logo disp" href="/">Open<b>Pace</b></Link>
        </div>
      </header>
      <main className="wrap" style={{ padding: "64px 24px", maxWidth: 760 }}>
        <h1 className="disp" style={{ fontSize: 64 }}>Terms</h1>
        <p style={{ marginTop: 24 }}>OpenPace is not yet released. This page is a placeholder and the full Terms will be published here before the app is listed on Google Play. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
      </main>
    </>
  );
}
