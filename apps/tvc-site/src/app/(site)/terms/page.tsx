import type { Metadata } from "next";
import Link from "next/link";
import { getShared } from "@/lib/registry";

export const metadata: Metadata = { title: "Terms" };

export default function Terms() {
  const { developer } = getShared();
  return (
    <article className="grid gap-10 md:grid-cols-12">
      <p className="text-small text-muted md:col-span-3">{developer.displayName}. Last updated 25 December 2026.</p>
      <div className="md:col-span-8 md:col-start-5">
        <h1 className="font-display text-head leading-[1.02] font-light tracking-[-0.04em]">Terms</h1>
        <div className="policy mt-10 max-w-[68ch]">
          <p>These terms cover this website ({developer.domain}) and the work we do for you through it. {developer.displayName} is an independent software studio in India. If you hire us or pay us, you agree to them.</p>
          <h2>What we do</h2>
          <p>We design and build websites, web apps and mobile apps, and run them for clients. Before work starts we send a written quote or message that says what you get, what it costs and when. That message is the deal. These terms fill in the gaps.</p>
          <h2>Prices and payment</h2>
          <p>Prices on this website are in Indian rupees. Your quote says the amount and the currency you pay in, and GST is added where it applies. Payments are taken online by Cashfree Payments, or by bank transfer. We never see your card or bank details. A project starts when the first payment arrives.</p>
          <h2>Your content and your code</h2>
          <p>What you give us stays yours. When you have paid in full, the work we made for you is yours too, except tools and open-source parts that have their own licences. We may show finished work in our portfolio unless you ask us not to.</p>
          <h2>Changes and delays</h2>
          <p>Small fixes are part of the job. A new feature or a change of direction can change the price and the date, and we tell you before we do it. If we need something from you, such as text, images or a login, and it is late, the date moves too.</p>
          <h2>Using this website</h2>
          <p>Do not break, copy in bulk or attack this website. We may change or remove pages without notice.</p>
          <h2>Our limits</h2>
          <p>We do our work with care, but we cannot promise that a website will never go down or that it will bring you sales. Our responsibility to you is limited to the amount you paid us for the work in question.</p>
          <h2>Ending the work</h2>
          <p>You can stop at any time by writing to us. You pay for the work done up to then. We can stop if payment is late or if the work would break the law. Refunds are covered on the <Link href="/refunds">refunds page</Link>.</p>
          <h2>Disagreements</h2>
          <p>Write to us first; most things get sorted that way. These terms follow the laws of India, and the courts of India decide anything we cannot sort out ourselves.</p>
          <h2>Contact</h2>
          <p>
            <a href={`mailto:${developer.supportEmail}`}>{developer.supportEmail}</a>. We reply within two working days.
          </p>
          <p>
            Sitekeeper, our website tool, has its own terms at <a href="https://cms.thevibecoder.co.in/terms">cms.thevibecoder.co.in/terms</a>.
          </p>
        </div>
      </div>
    </article>
  );
}
