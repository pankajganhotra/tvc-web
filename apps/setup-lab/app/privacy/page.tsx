import type { Metadata } from "next";
import { Disclaimer } from "../../components/Shell";

export const metadata: Metadata = { title: "Privacy policy" };
export default function Page() {
  return (
    <div className="wrap page prose">
      <Disclaimer top />
      <h1>Privacy policy</h1>
      <div dangerouslySetInnerHTML={{ __html: `<p>Last updated: 24 Dec 2026.</p>
<h2>What we collect</h2>
<ul class="plain"><li><b>Waitlist email.</b> If you join the waitlist, we store your email address and the page you joined from. We use it only to tell you when membership opens.</li><li><b>Quiz score.</b> Saved in your browser (localStorage). It never leaves your device.</li><li><b>Page-view counts.</b> We use Vercel Web Analytics to count visits. It sets no cookies and does not identify you.</li><li><b>Standard server logs</b> kept by our host (Vercel), such as IP address and page requested, for security and reliability.</li></ul>
<h2>What we do not do</h2>
<p>No accounts, no advertising trackers, no selling or sharing of your email, no WhatsApp or Telegram groups.</p>
<h2>Where it is stored</h2><p>Waitlist emails are held in a database at Supabase. Access is limited to the site operator.</p>
<h2>Your choices</h2><p>To see or delete your email, write to hello@thevibecoder.co.in from that address and we will remove it within 7 days. You can clear the quiz score by clearing site data in your browser.</p>
<h2>Contact</h2><p>hello@thevibecoder.co.in</p>` }} />
    </div>
  );
}
