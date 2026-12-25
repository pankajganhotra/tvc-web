import type { Metadata } from "next";
import { BRAND } from "../../../lib/brand";
import Link from "next/link";

export const metadata: Metadata = { title: `Privacy policy | ${BRAND}` };

export default function Page() {
  return (
    <main className="doc">
      <Link href="/">&larr; {BRAND}</Link>
      <h1>Privacy policy</h1>
      <p>{BRAND} is made by The Vibe Coder. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
      <h2>What is stored</h2>
      <p>Couples: name, event details and goals. Guests: name and amount, only when they claim a gift. No UPI PIN, bank or card details are ever collected.</p>
      <h2>Money</h2>
      <p>Payments go from the guest&apos;s UPI app straight to the couple. The app never holds money.</p>
      <h2>This website</h2>
      <p>This site sets no cookies. It counts visits without cookies: we store a one-way scrambled code made from your connection and browser, plus the link you came from, so each visitor is counted once. We cannot turn that code back into who you are. If you join the Shagun Lifafa waitlist, we keep your name, email or WhatsApp number, wedding month, guest count, your answer on paying ₹499, the link you came from, and the date. We use them only to plan the launch and to contact you about Shagun Lifafa. They are stored in Google Firebase, never sold or shared. To have them deleted, email us from that address or tell us the number you used.</p>
    </main>
  );
}
