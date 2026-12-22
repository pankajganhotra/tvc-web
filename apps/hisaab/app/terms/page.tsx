import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of use: Hisaab",
  description: "The terms for using the Hisaab app and website.",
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
        <h1>Terms of use</h1>
        <p className="meta">Effective 22 December 2026. These terms cover the Hisaab Android app and hisaab.thevibecoder.co.in, run by TheVibeCoder (TVC), India. By using them you agree to these terms.</p>

        <h2>What Hisaab is</h2>
        <p>Hisaab is a personal record-keeping tool. It shows the values, returns, costs and arithmetic that follow from the data you import or type in. It does not buy, sell or hold investments, and it does not move money.</p>

        <h2>Not investment advice</h2>
        <p>Nothing in Hisaab or on this website is investment advice, a recommendation or an offer. TVC is not registered with SEBI as an investment adviser or research analyst and is not a mutual fund distributor. Goal figures use a return rate you choose and are arithmetic, not forecasts. Past returns do not indicate future returns. Decide with your own judgement or a registered adviser.</p>

        <h2>Accuracy of data</h2>
        <ul>
          <li>Values depend on your statements, the NAVs AMFI publishes, public fund disclosures and the figures you enter. Any of these can be late, incomplete or wrong.</li>
          <li>Each screen shows the date of the data it uses. Check important figures against your official statements before acting on them.</li>
          <li>If a statement can&rsquo;t be read completely, Hisaab imports nothing from it rather than partial figures.</li>
        </ul>

        <h2>Your data and backups</h2>
        <p>Your data is stored only on your phone (see the <Link href="/privacy-policy">privacy policy</Link>). You are responsible for keeping your phone, app lock and backup files safe. TVC cannot restore data it never had.</p>

        <h2>Hisaab Pro</h2>
        <p>Pro is a subscription sold through Google Play, at the price shown in the app before you buy. A free trial, where offered, turns into a paid subscription unless you cancel before it ends. Billing, renewals, cancellations and refunds follow Google Play&rsquo;s policies; manage them in Google Play, Subscriptions. Free features stay free if Pro ends.</p>

        <h2>Fair use</h2>
        <p>Use Hisaab for your own and your family&rsquo;s records. Don&rsquo;t reverse engineer it to harm other users, resell it, or use it to break any law.</p>

        <h2>Liability</h2>
        <p>Hisaab is provided as is. To the extent the law allows, TVC is not liable for losses from decisions made using the app, from data errors, or from lost data. Where liability can&rsquo;t be excluded, it is limited to what you paid for Hisaab in the 12 months before the claim.</p>

        <h2>Changes, law and contact</h2>
        <p>We may update these terms; the date above will change and material changes will be noted in the app. These terms are governed by the laws of India. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
      </main>
    </>
  );
}
