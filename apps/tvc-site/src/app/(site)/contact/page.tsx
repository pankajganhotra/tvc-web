import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/home/lead-form";
import { textLink } from "@/components/site-chrome";
import { getShared } from "@/lib/registry";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell TVC about your website, web app or Android app. We reply within 2 working days.",
};

export default function ContactPage() {
  const { developer, social } = getShared();
  return (
    <div className="grid gap-12 md:grid-cols-12">
      <div className="md:col-span-5">
        <h1 className="text-[clamp(3rem,3rem+3vw,5rem)] leading-[0.95] font-semibold tracking-[-0.04em]">Tell us what you need built</h1>
        <p className="mt-6 max-w-[40ch] text-lead leading-[1.45] text-muted">A few lines are enough. We reply within 2 working days with questions or a price.</p>
        <ul className="mt-10 space-y-3">
          <li><a href={`mailto:${developer.supportEmail}`} className={`${textLink} break-all`}>{developer.supportEmail}</a></li>
          {social.instagram && <li><a href={social.instagram} target="_blank" rel="noopener" className={textLink}>Instagram</a></li>}
          <li><Link href="/work#packages" className={textLink}>Packages and prices</Link></li>
          <li><Link href="/work" className={textLink}>Help with one of our apps: open it here</Link></li>
        </ul>
      </div>
      <div className="md:col-span-7"><LeadForm email={developer.supportEmail} /></div>
    </div>
  );
}
