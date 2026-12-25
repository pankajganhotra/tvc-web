import type { Metadata } from "next";
import { BRAND } from "../../../lib/brand";
import Link from "next/link";

export const metadata: Metadata = { title: `Terms | ${BRAND}` };

export default function Page() {
  return (
    <main className="doc">
      <Link href="/">&larr; {BRAND}</Link>
      <h1>Terms</h1>
      <p>{BRAND} is a wedding invite, RSVP and gifts register. Gift payments are made directly by guests to the couple&apos;s UPI ID; the app never holds or moves money and is not a party to any gift. Use it lawfully and respectfully. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
    </main>
  );
}
