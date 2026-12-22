import type { Metadata } from "next";
import { Disclaimer } from "../../components/Shell";

export const metadata: Metadata = { title: "Refund policy" };
export default function Page() {
  return (
    <div className="wrap page prose">
      <Disclaimer top />
      <h1>Refund policy</h1>
      <div dangerouslySetInnerHTML={{ __html: `<p>Last updated: 22 Dec 2026.</p>
<p><b>Nothing is for sale yet.</b> Setup Lab is free during Phase 1 and takes no payments, so there is nothing to refund today.</p>
<h2>When membership opens</h2>
<p>Planned pricing is Rs 299 a month or Rs 2,499 a year, paid through Razorpay (UPI, cards, netbanking). The refund terms below will apply from the first paid day.</p>
<ul class="plain"><li><b>Monthly plan:</b> cancel any time. You keep access until the end of the paid month. A full refund is available within 7 days of the first payment.</li><li><b>Yearly plan:</b> full refund within 14 days of payment; after that, no refund for the unused part of the year.</li><li>Refunds go back to the original payment method within 7 working days of approval.</li></ul>
<p>To ask for a refund once payments exist, email hello@thevibecoder.co.in from the address you signed up with. These terms may be tightened or loosened before launch, and the final version will be shown before you pay.</p>` }} />
    </div>
  );
}
