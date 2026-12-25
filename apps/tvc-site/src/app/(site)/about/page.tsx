import type { Metadata } from "next";
import Link from "next/link";
import { button, textLink } from "@/components/site-chrome";
import { processStages, serviceFields } from "@/content/studio";

export const metadata: Metadata = {
  title: "About",
  description: "TVC (TheVibeCoder) is an independent software studio in India that builds websites, web apps and Android apps for founders and local businesses.",
};

export default function AboutPage() {
  return (
    <>
      <h1 className="max-w-[16ch] text-[clamp(3rem,3rem+5vw,6rem)] leading-[0.95] font-semibold tracking-[-0.04em]">A small studio that ships its own work</h1>
      <div className="mt-8 max-w-[60ch] space-y-5 text-lead leading-[1.5] text-muted">
        <p>
          TVC, short for TheVibeCoder, is an independent software studio in India. We design and build websites, web apps and Android apps for founders and local businesses.
        </p>
        <p>
          We also make and run our own products. The way we build yours is the way we build ours, and you can <Link href="/work" className={textLink}>open them and try them</Link> before you write to us.
        </p>
      </div>

      <section className="mt-[var(--section-gap)] grid gap-10 md:grid-cols-12">
        <h2 className="text-title font-semibold tracking-[-0.03em] md:col-span-4">What we do</h2>
        <dl className="space-y-8 md:col-span-7 md:col-start-6">
          {serviceFields.map((s) => (
            <div key={s.id}>
              <dt className="text-lead font-semibold">{s.phrase}</dt>
              <dd className="mt-2 max-w-[60ch] text-muted">{s.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-[var(--section-gap)] grid gap-10 md:grid-cols-12">
        <h2 className="text-title font-semibold tracking-[-0.03em] md:col-span-4">How a project runs</h2>
        <ol className="space-y-8 md:col-span-7 md:col-start-6">
          {processStages.map((s) => (
            <li key={s.title}>
              <p className="text-lead font-semibold">{s.title}</p>
              <p className="mt-1 text-small text-accent-text">{s.duration}</p>
              <p className="mt-2 max-w-[60ch] text-muted">{s.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-[var(--section-gap)] flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link href="/contact" className={`${button} btn-glow rounded-full font-medium`}>Start a project</Link>
        <Link href="/work#packages" className={textLink}>See prices</Link>
      </div>
    </>
  );
}
