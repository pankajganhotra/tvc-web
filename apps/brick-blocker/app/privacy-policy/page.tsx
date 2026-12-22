import type { Metadata } from "next";
import Link from "next/link";
import s from "../legal.module.css";

export const metadata: Metadata = { title: "Privacy Policy - Brick Blocker" };

export default function Page() {
  return (
    <main className={s.wrap}>
      <Link href="/" className={s.back}>&larr; Brick Blocker</Link>
      <h1>Privacy Policy</h1>
      <p>Last updated: December 2026.</p>
      <h2>The short version</h2>
      <p>Brick Blocker collects no personal data. It has no accounts, no ads, no analytics, no crash reporting and no in-app purchases, and it shares nothing with third parties.</p>
      <h2>What stays on your phone</h2>
      <p>Your best score is saved locally on your device. It is never sent anywhere. Uninstalling the app removes it.</p>
      <h2>Network and third parties</h2>
      <p>The game works fully offline and has no third-party services. This website (not the game) counts anonymous page views and measures page speed with Vercel, without cookies. Google Play handles installation and testing sign-up under Google&apos;s own privacy policy.</p>
      <h2>Children</h2>
      <p>Brick Blocker is not directed at children, but since it collects no data, there is nothing to collect from anyone.</p>
      <h2>Contact</h2>
      <p>Questions? Contact TVC - TheVibeCoder through the developer contact listed on the Google Play page.</p>
    </main>
  );
}
