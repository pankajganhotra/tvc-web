import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of use - Kafila Run" };

export default function Page() {
  return (
    <main className="legal">
      <Link href="/" className="back">&larr; Kafila Run</Link>
      <h1>Terms of use</h1>
      <p>Kafila Run is a free game provided as is, without warranties. Play it at your own pace and take breaks.</p>
      <p>The game is original cartoon satire. Characters are fictional and do not depict any real person, party or event.</p>
      <p>The game has no ads, no accounts and does not collect personal data; see the <Link href="/privacy-policy">privacy policy</Link>. We may update the game or these terms at any time. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
    </main>
  );
}
