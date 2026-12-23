import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms | Shagun Lifafa" };

export default function Page() {
  return (
    <main className="doc">
      <Link href="/">&larr; Shagun Lifafa</Link>
      <h1>Terms</h1>
      <p>Shagun Lifafa is a wedding invite, RSVP and shagun register. Shagun payments are made directly by guests to the couple&apos;s UPI ID; the app never holds or moves money and is not a party to any gift. Use it lawfully and respectfully. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
    </main>
  );
}
