import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy: Hisaab",
  description: "What the Hisaab app and this website collect, where it is kept, and how to delete it.",
};

export default function Page() {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <Link href="/" className="wordmark" aria-label="Hisaab home">Hisaab<span className="dbl" aria-hidden="true" /></Link>
        </div>
      </header>
      <main className="wrap legal">
        <h1>Privacy policy</h1>
        <p className="meta">Effective 22 December 2026. Applies to the Hisaab Android app (in.co.thevibecoder.hisaab) and hisaab.thevibecoder.co.in, both run by TheVibeCoder (TVC), India.</p>

        <h2>The short version</h2>
        <p>Your financial data stays on your phone. TVC does not run a server that receives your holdings, loans, spends, statements or passwords, and has no copy of them. Hisaab has no account and no login, shows no ads, and does not ask for SMS or call-log access.</p>

        <h2>What the app stores, and where</h2>
        <ul>
          <li><b>What you enter or import:</b> family members&rsquo; names, holdings, transactions, loans, deposits, recurring payments, spends, goals and reminders. A PAN is stored only in masked form (last 4 characters).</li>
          <li><b>Where:</b> in an encrypted database on your phone. The key is kept in the Android Keystore. An app lock (fingerprint, face or PIN) protects access.</li>
          <li><b>Statement files:</b> when you import a CAS, the app opens the PDF you pick, reads it on the phone and keeps no copy. It records only the file&rsquo;s fingerprint (a hash) and the import date, so the same file is not imported twice.</li>
          <li><b>Statement passwords:</b> used once, in memory, to open the file, then cleared. They are never written to storage or logs.</li>
        </ul>

        <h2>What the app downloads</h2>
        <ul>
          <li><b>Fund prices:</b> once a day your phone downloads the public NAV file from AMFI (amfiindia.com). The request contains nothing about you or your holdings.</li>
          <li><b>Fund reference data</b> (expense ratios, market-cap lists, fund portfolios): a public file your phone downloads from TVC&rsquo;s file storage. Nothing is uploaded.</li>
          <li>Like any download, these requests reveal your IP address to the server that answers them. TVC does not log or use it to identify you.</li>
        </ul>

        <h2>Payments</h2>
        <p>Hisaab Pro is sold through Google Play. Google handles the payment and shares with TVC only what Play shares with every developer (an order ID and the subscription status). TVC never sees your card or UPI details. See Google&rsquo;s privacy policy for what Google keeps.</p>

        <h2>Backups</h2>
        <p>Hisaab can export an encrypted backup file. You choose where to save it, for example your own Google Drive. TVC never receives it. If you lose your phone and have no backup, TVC cannot recover your data, because it never had it.</p>

        <h2>This website</h2>
        <ul>
          <li><b>Waitlist:</b> if you join the list, we keep your email and the date, only to email you when Hisaab is on Google Play. It is stored in Google Firebase, never sold or shared.</li>
          <li><b>Analytics:</b> page views are counted with Vercel Web Analytics, without cookies and without identifying you.</li>
        </ul>

        <h2>Children</h2>
        <p>Hisaab is meant for adults managing their own or their family&rsquo;s money. A parent may record a child&rsquo;s holdings; that data stays on the parent&rsquo;s phone like everything else.</p>

        <h2>Your choices</h2>
        <ul>
          <li>Delete any item in the app, or use <b>Settings, Delete all data</b> to erase everything on the phone. Uninstalling the app also removes it.</li>
          <li>To have your waitlist email deleted, write to us from that address.</li>
        </ul>

        <h2>Changes and contact</h2>
        <p>If what the app collects ever changes, we will update this page and the Google Play data safety form before that version is released. Questions or requests: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
        <p><Link href="/terms">Terms of use</Link></p>
      </main>
    </>
  );
}
