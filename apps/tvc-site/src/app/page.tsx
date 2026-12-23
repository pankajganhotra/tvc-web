import Link from "next/link";
import { LeadForm, EngagementButton } from "@/components/home/lead-form";
import { OurWorkStrip } from "@/components/our-work-strip";
import { HeroStage } from "@/components/home/hero-stage";
import { Reveal } from "@/components/home/reveal";
import { SectionHead, SiteHeader, button, frame } from "@/components/site-chrome";
import { engagements, processStages, serviceFields, work } from "@/content/studio";
import { getShared } from "@/lib/registry";

const BRIGHTWATER = [
  { key: "leo", name: "Leo Hart" },
  { key: "chloe", name: "Chloe Sterling" },
  { key: "richard", name: "Richard Vance" },
  { key: "maya", name: "Maya Brooks" },
  { key: "tyler", name: "Tyler Blake" },
  { key: "rose", name: "Grandma Rose" },
];

export default function Home() {
  const { developer, social } = getShared();
  const mail = (subject: string) => `mailto:${developer.supportEmail}?subject=${encodeURIComponent(subject)}`;
  const price = (starts: string) => starts.replace(/^from \$/, "from ").replace(/k\b/, ",000").replace("4.5,000", "4,500");

  return (
    <div className="live min-h-full">
      <Reveal />
      <SiteHeader
        links={[
          { label: "Services", href: "#services" },
          { label: "Case studies", href: "#case-studies", wide: true },
          { label: "Our work", href: "#our-work", wide: true },
          { label: "Pricing", href: "#pricing", wide: true },
          { label: "Contact", href: "#contact" },
        ]}
      />

      <main>
        {/* Hero: the pitch and See work, beside one real thing we made, shot as an object */}
        <section><div className={`${frame} pt-10 md:pt-20`}>
          <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10 [&>*]:min-w-0">
            <div className="md:col-span-7">
              <h1 className="rise max-w-[14ch] text-[clamp(2.875rem,1.3rem+4.6vw,5.5rem)] leading-[0.92] font-semibold tracking-[-0.05em]">
                We design and build your product, and ship every week.
              </h1>
              <p className="rise mt-8 max-w-[44ch] text-lead leading-[1.5] text-muted" data-step={1}>
                TVC is an independent software studio. We take founders from first sketch to a live product in the stores and on the web.
              </p>
              <div className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" data-step={2}>
                <a href="#case-studies" className={`${button} rounded-full btn-glow font-medium`}>
                  See work <span aria-hidden className="ml-2">↓</span>
                </a>
                <a href="#contact" className="min-h-12 inline-flex items-center font-medium underline decoration-[var(--glass-line)] decoration-1 underline-offset-[8px] hover:decoration-accent-text">
                  Start a project
                </a>
              </div>
            </div>
            <div className="md:col-span-5">
              <HeroStage />
            </div>
          </div>
        </div></section>

        {/* Services: four statements as joined cells */}
        <section id="services" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <SectionHead n="01" label="Services" title="What we build for you" />
          <ul className="cells rise mt-12 md:grid-cols-2">
            {serviceFields.map((f, i) => (
              <li key={f.id} className="p-6 md:p-10">
                <p className="mono text-faint">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.08] font-semibold tracking-[-0.03em]">{f.phrase}</h3>
                <p className="mt-4 max-w-[48ch] text-muted">{f.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Client work */}
        <section id="case-studies" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <SectionHead n="02" label="Case studies" title="Results for founders" lede="Client names are withheld under NDA. References on request." />
          <ul className="mt-12 border-b border-[var(--glass-line)]">
            {work.map((w) => (
              <li key={w.id} className="rise grid gap-4 border-t border-[var(--glass-line)] py-8 md:grid-cols-12 md:gap-10 md:py-10">
                <div className="md:col-span-5">
                  <h3 className="text-title leading-[1.1] font-semibold tracking-[-0.03em]">{w.title}</h3>
                  <p className="mt-3 text-small text-faint">{w.sector}, {w.years}</p>
                </div>
                <div className="md:col-span-7">
                  <p className="max-w-[56ch]">{w.outcome}</p>
                  <p className="mt-3 text-small text-muted">{w.stack.slice(0, 4).join(", ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* In-house product: Reelfarm, with Brightwater as what it makes */}
        <section id="reelfarm" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <div className="glass grid gap-10 rounded-[var(--radius-card)] p-8 md:grid-cols-12 md:p-14 [&>*]:min-w-0">
            <div className="md:col-span-5">
              <p className="eyebrow mono"><b>03</b> — AI video, in-house</p>
              <h2 className="mt-5 text-head leading-[1] font-semibold tracking-[-0.04em]">Video that makes itself</h2>
              <p className="mt-6 max-w-[44ch] text-ink/80">
                Our in-house AI studio, Reelfarm, produces scenes and channels on a schedule: it writes the series, keeps the cast consistent, voices every
                line, renders the videos and publishes them. Brightwater is what it makes. We can build one for you.
              </p>
              <a href={mail("An AI pipeline like Reelfarm")} className={`${button} btn-glow mt-10 rounded-full font-medium`}>
                Build one with us
              </a>
            </div>
            <ul aria-label="The Brightwater cast" className="grid grid-cols-3 gap-3 md:col-span-7">
              {BRIGHTWATER.map((c) => (
                <li key={c.key}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/studio/bw-${c.key}.jpg`} alt={`${c.name}, a Brightwater character made with Reelfarm`} width={256} height={256} loading="lazy" className="aspect-square w-full rounded-2xl bg-surface object-cover" />
                  <p className="mt-2 text-small font-medium">{c.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Our work strip: pinned projects, full list at /work */}
        <OurWorkStrip />

        {/* Process: the weekly loop */}
        <section id="process" className={`${frame} pt-[var(--section-gap)]`}>
          <SectionHead n="05" label="Process" title="Shipped in weekly loops" />
          <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
            {processStages.map((s, i) => (
              <li key={s.title} className="rise relative border-l border-[var(--glass-line)] pb-0 pl-8 md:border-t md:border-l-0 md:pt-8 md:pl-0" data-step={i}>
                <span aria-hidden className="absolute top-1 -left-[5px] size-[9px] rounded-full bg-accent md:-top-[5px] md:left-0" />
                <p className="mono text-accent-text">{s.duration}</p>
                <h3 className="mt-3 text-lead leading-[1.15] font-semibold">{s.title}</h3>
                <p className="mt-3 max-w-[36ch] text-muted">{s.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Pricing */}
        <section id="pricing" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <SectionHead n="06" label="Pricing" title="Ways to work" lede="Fixed scope or monthly. Pick one and tell us about your project." />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {engagements.map((e) => (
              <li key={e.id} className="glass flex flex-col rounded-[var(--radius-card)] p-6 md:p-8">
                <p className="text-small text-muted">{e.id === "sprint" ? "One-off, in US dollars" : "Monthly, in US dollars"}</p>
                <p className="mt-3 text-title leading-[1.05] font-semibold tracking-[-0.03em] tabular-nums">{price(e.starts)}</p>
                <h3 className="mt-6 text-lead font-semibold">{e.name}</h3>
                <p className="mt-2 text-muted">
                  {e.cadence}. {e.bestFor} {e.includes.join(", ")}.
                </p>
                <EngagementButton name={e.name} className={`${button} mt-6 rounded-full glass font-medium hover:bg-surface`} />
              </li>
            ))}
          </ul>
        </section>

        {/* Contact: lead form */}
        <section id="contact" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <div className="grid gap-10 rounded-[var(--radius-card)] glass px-6 py-12 md:grid-cols-12 md:px-14 md:py-20 [&>*]:min-w-0">
            <div className="md:col-span-5">
              <p className="eyebrow mono"><b>07</b> — Contact</p>
              <h2 className="mt-5 text-head leading-[1] font-semibold tracking-[-0.04em]">Tell us what you want to build.</h2>
              <p className="mt-6 max-w-[36ch] text-lead leading-[1.45] text-ink/80">A few lines is enough. We reply within 2 working days.</p>
            </div>
            <div className="md:col-span-7">
              <LeadForm email={developer.supportEmail} />
            </div>
          </div>
        </section>
      </main>

      <footer className={`${frame} mt-16 flex flex-wrap items-center justify-between gap-6 py-10 text-small text-muted`}>
        <span>
          © {new Date().getFullYear()} {developer.displayName}
        </span>
        <ul className="flex flex-wrap gap-6">
          <li>
            <a href={`mailto:${developer.supportEmail}`} className="hover:text-ink">
              {developer.supportEmail}
            </a>
          </li>
          {social.instagram && (
            <li>
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                Instagram
              </a>
            </li>
          )}
          <li>
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
          </li>
        </ul>
      </footer>
    </div>
  );
}
