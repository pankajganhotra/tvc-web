import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy - Caravan Dash" };

// Game sections follow the app's own policy (kafila-run repo, docs/privacy-policy.html), which covers AdMob.
export default function Page() {
  return (
    <main className="legal">
      <Link href="/" className="back">&larr; Caravan Dash</Link>
      <h1>Privacy Policy</h1>
      <p>Effective 22 December 2026. Covers Caravan Dash, a 3-lane endless runner for Android, published on Google Play as <code>com.kafilarun.game</code>. &quot;We&quot; means the developer of Caravan Dash.</p>
      <h2>In short</h2>
      <ul>
        <li>No personal data is collected, sold or shared by us.</li>
        <li>The app shows ads served by Google AdMob, which may use your Advertising ID. In the EU/UK you are asked for consent first.</li>
        <li>No analytics or crash reporting, and no game account. Google Play Games sign-in for the leaderboard is optional.</li>
        <li>Your best score is saved on your device. If you sign in to Play Games, your run distances go to Google&apos;s leaderboard.</li>
      </ul>
      <h2>Information we collect</h2>
      <p>We do not ourselves collect any personal information. Caravan Dash does not ask for your name, email address, contacts or photos. Its advertising partner, Google AdMob, collects and processes data to show ads: your device&apos;s Advertising ID, IP address (approximate location), and ad and app-interaction and diagnostic data. See below.</p>
      <h2>Stored on your device</h2>
      <p>The game saves one number, your highest score, in the app&apos;s private storage. We never receive it. Clear the app&apos;s storage in Android Settings or uninstall the game to delete it.</p>
      <h2>Network, ads and third parties</h2>
      <p>The game itself works offline, but it shows ads (a banner on the main menu, an occasional full-screen ad after a run, and an optional rewarded video to continue a run), so it uses the internet to load them. Ads are provided by Google AdMob (Google LLC), which may use the Advertising ID and similar data to serve and measure ads, under <a href="https://policies.google.com/technologies/ads" rel="noopener">Google&apos;s advertising policies</a>. In the EU/UK, a consent form (Google UMP) asks for your choice, which you can change from the same form. You can reset or delete your Advertising ID in Android Settings &rsaquo; Privacy &rsaquo; Ads. The game contains no analytics or crash-reporting software, and we do not sell your data.</p>
      <p>Google Play handles downloads, updates and any reviews you post, under <a href="https://policies.google.com/privacy" rel="noopener">Google&apos;s Privacy Policy</a>. We do not receive personal information about you from that process.</p>
      <h2>Google Play Games</h2>
      <p>When you open the game it tries to sign you in to Google Play Games quietly, using the Play Games profile already on your phone. Signing in is optional and the game works without it. If you are signed in, the distance of each run, the achievements you unlock and your Play Games player ID are sent to Google to show the leaderboard and achievements. This data goes to Google, not to us, and is handled under <a href="https://policies.google.com/privacy" rel="noopener">Google&apos;s Privacy Policy</a>. You can manage or delete your Play Games profile in the Google Play Games app or your Google Account settings.</p>
      <h2>This website</h2>
      <p>This website counts anonymous page views and measures page speed with Vercel, without cookies. The browser demo saves your best demo score in your browser only. If you join the Android test here, we keep the email you enter, the date and which button you used, only to send you the Google Play test invite and launch news for Caravan Dash. It is stored in Google Firebase, never sold or shared, and is not linked to the game. To have it deleted, email us from that address.</p>
      <h2>Children</h2>
      <p>Caravan Dash is not directed at children under 13, and ads are not treated as child-directed. We do not knowingly collect personal information from children.</p>
      <h2>Changes</h2>
      <p>If a future version changes how the game handles data, for example by adding online features, we will update this page and its effective date before that version is released.</p>
      <h2>Contact</h2>
      <p><a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a></p>
    </main>
  );
}
