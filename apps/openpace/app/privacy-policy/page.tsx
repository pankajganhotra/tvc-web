import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy - OpenPace" };

export default function Page() {
  return (
    <>
      <header>
        <div className="wrap">
          <Link className="logo disp" href="/">Open<b>Pace</b></Link>
        </div>
      </header>
      <main className="wrap" style={{ padding: "64px 24px", maxWidth: 760 }}>
        <h1 className="disp" style={{ fontSize: 64 }}>Privacy Policy</h1>
        <p style={{ marginTop: 24 }}>OpenPace is not yet released. This page is a placeholder and the full Privacy Policy will be published here before the app is listed on Google Play. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
        <h2 className="disp" style={{ fontSize: 32, marginTop: 40 }}>Test signups on this website</h2>
        <p style={{ marginTop: 12 }}>If you join the Android test on this website, we keep the email you enter and the date, only to send you the Google Play test invite and launch news for OpenPace. It is stored in Google Firebase, never sold or shared. This site counts anonymous page views and measures page speed with Vercel, without cookies. To have your email deleted, write to us from that address.</p>
      </main>
    </>
  );
}
