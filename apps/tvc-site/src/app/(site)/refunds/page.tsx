import type { Metadata } from "next";
import Link from "next/link";
import { getShared } from "@/lib/registry";

export const metadata: Metadata = { title: "Refunds and cancellation" };

export default function Refunds() {
  const { developer } = getShared();
  return (
    <article className="grid gap-10 md:grid-cols-12">
      <p className="text-small text-muted md:col-span-3">{developer.displayName}. Last updated 25 December 2026.</p>
      <div className="md:col-span-8 md:col-start-5">
        <h1 className="font-display text-head leading-[1.02] font-light tracking-[-0.04em]">Refunds and cancellation</h1>
        <div className="policy mt-10 max-w-[68ch]">
          <p>This page covers what you pay {developer.displayName} for design and development work. It is part of our <Link href="/terms">terms</Link>.</p>
          <h2>Cancelling</h2>
          <p>You can cancel at any time by writing to <a href={`mailto:${developer.supportEmail}`}>{developer.supportEmail}</a>. We stop work the same day.</p>
          <h2>If you cancel before we start</h2>
          <p>If we have not started, you get the whole payment back.</p>
          <h2>If you cancel after we start</h2>
          <p>You pay for the work done up to the day you cancel, and we send you what we made. If you paid more than that, we refund the difference. If we agreed stages in the quote, a stage that is finished is paid for.</p>
          <h2>If we do not deliver</h2>
          <p>If we miss what the quote promised and cannot fix it within a reasonable time after you tell us, you get back what you paid for the part we did not deliver.</p>
          <h2>What we do not refund</h2>
          <p>Work that is delivered and matches the quote. Costs we paid to others for you, such as domain names, that cannot be returned.</p>
          <h2>How refunds are paid</h2>
          <p>We refund to the same way you paid, within 7 working days of agreeing the refund. Your bank may take a few more days to show it.</p>
          <h2>Ask or complain</h2>
          <p><a href={`mailto:${developer.supportEmail}`}>{developer.supportEmail}</a>. Say what you paid, when, and what went wrong.</p>
        </div>
      </div>
    </article>
  );
}
