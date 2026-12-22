import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy - Kafila Run" };

export default function Page() {
  return (
    <main className="legal">
      <Link href="/" className="back">&larr; Kafila Run</Link>
      <h1>Privacy Policy</h1>
      <p>Effective 20 October 2026. Covers Kafila Run, an endless runner for Android (package <code>com.kafilarun.game</code>).</p>
      <h2>In short</h2>
      <ul>
        <li>No personal data is collected, sold or shared.</li>
        <li>The app has no internet permission and never connects to a server.</li>
        <li>No ads, analytics, tracking, crash reporting or accounts.</li>
        <li>Your best score is saved on your own device only.</li>
      </ul>
      <h2>Information we collect</h2>
      <p>None. Kafila Run does not ask for your name, email, location, contacts, photos, device identifiers or any other data, and requests no Android permissions that could reach them.</p>
      <h2>Stored on your device</h2>
      <p>The game saves one number, your highest score, in the app&apos;s private storage. It is never sent anywhere. Clear the app&apos;s storage or uninstall the game to delete it.</p>
      <h2>Network, ads and third parties</h2>
      <p>The game works entirely offline and contains no advertising, analytics or crash-reporting code. Google Play handles downloads, updates and reviews under <a href="https://policies.google.com/privacy" rel="noopener">Google&apos;s Privacy Policy</a>. This website (not the game) counts anonymous page views and measures page speed with Vercel, without cookies; see below for the optional test signup.</p>
      <h2>Test signups on this website</h2>
      <p>If you join the Android test on this website, we keep the email you enter, the date and which button you used, only to send you the Google Play test invite and launch news for Kafila Run. It is stored in Google Firebase, never sold or shared, and is not linked to the game. To have it deleted, email us from that address.</p>
      <h2>Children</h2>
      <p>The game collects no information from anyone, including children under 13.</p>
      <h2>Changes</h2>
      <p>If a future version changes how data is handled, for example by adding online features, this page and its date will be updated before that version is released.</p>
      <h2>Contact</h2>
      <p><a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a></p>
    </main>
  );
}
