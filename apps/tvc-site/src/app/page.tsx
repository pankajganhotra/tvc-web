import Link from "next/link";
import { LeadForm, EngagementButton } from "@/components/home/lead-form";
import { OurWorkStrip } from "@/components/our-work-strip";
import { Reveal } from "@/components/home/reveal";
import { SectionHead, SiteHeader, button, chip, frame } from "@/components/site-chrome";
import { Desk } from "@/components/home/desk";
import { engagements, founder, processStages, serviceFields, work } from "@/content/studio";
import { getProjects } from "@/lib/projects";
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
  const projects = getProjects();
  // Hero index: our own products with real screens, featured first. Client sites stay on /work.
  const desk = projects.filter((p) => p.group !== "client" && (p.cover || p.screenshots.length > 1)).sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 6);
  const own = projects.filter((p) => p.group !== "client").length;
  const facts = [
    { value: `${founder.years}+ years`, label: "shipping software to production" },
    { value: `${own}`, label: "products, apps and templates of our own, each with a page you can open" },
    { value: "Weekly", label: "you see working software every week, not at the end" },
  ];
  const price = (starts: string) => starts.replace(/^from \$/, "from ").replace(/k\b/, ",000").replace("4.5,000", "4,500");

  return (
    <div className="site min-h-full">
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
        {/* Hero: the pitch, See work, and the desk (real products, real status) */}
        <section><div className={`${frame} pt-8 md:pt-14`}>
          <div className="grid gap-12 md:grid-cols-12 md:gap-10 [&>*]:min-w-0">
            <div className="md:col-span-7 md:pt-2">
              <p className="rise flex items-center gap-3 text-muted">
                <span aria-hidden className="size-2.5 rounded-full bg-accent" />
                Independent software studio, {founder.location.split(",")[0]}
              </p>
              <h1 className="rise mt-6 max-w-[15ch] text-display leading-[0.98] font-semibold tracking-[-0.045em]" data-step={1}>
                We design and build your product, and ship every week.
              </h1>
              <p className="rise mt-8 max-w-[46ch] text-lead leading-[1.45] text-muted" data-step={2}>
                TVC takes founders from first sketch to a live product in the stores and on the web. We run our own apps the same way, so you can open them and check.
              </p>
              <div className="rise mt-10 flex flex-wrap gap-3" data-step={3}>
                <Link href="/work" className={`${button} btn-glow rounded-full font-medium`}>
                  See our work
                </Link>
                <a href="#contact" className={`${button} rounded-full border border-[var(--line-hover)] font-medium hover:bg-surface`}>
                  Start a project
                </a>
              </div>
            </div>
            <div className="rise md:col-span-5" data-step={2}>
              <Desk items={desk} />
            </div>
          </div>
          <dl className="rise mt-16 grid gap-x-10 gap-y-8 border-t border-[var(--ink)] pt-8 md:mt-24 md:grid-cols-3">
            {facts.map((f) => (
              <div key={f.value} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-[30ch] text-muted">{f.label}</dt>
                <dd className="font-display text-title leading-none font-semibold tracking-[-0.03em]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div></section>

        {/* Services: four statements as joined cells */}
        <section id="services" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <SectionHead n="01" label="Services" title="What we build for you" />
          <ul className="rise mt-12 grid gap-x-10 md:grid-cols-2">
            {serviceFields.map((f, i) => (
              <li key={f.id} className="border-t border-[var(--glass-line)] py-8 md:py-10">
                <p className="mono text-faint">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.08] font-semibold tracking-[-0.03em]">{f.phrase}</h3>
                <p className="mt-4 max-w-[48ch] text-muted">{f.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Client work */}
        <section id="case-studies" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <SectionHead n="02" label="Case studies" title="Results for founders" />
          <p className="rise mt-5 max-w-[52ch] text-muted">Platform work for clients. Names are withheld under NDA; references on request.</p>
          <ul className="mt-12 border-b border-[var(--glass-line)]">
            {work.map((w) => (
              <li key={w.id} className="rise grid gap-x-10 gap-y-3 border-t border-[var(--glass-line)] py-8 md:grid-cols-12">
                <p className="text-muted tabular-nums md:col-span-2">{w.years.replace("–", " to ")}</p>
                <div className="md:col-span-7">
                  <h3 className="text-title leading-[1.1] font-semibold tracking-[-0.03em]">{w.title}</h3>
                  <p className="mt-3 max-w-[56ch] text-muted">{w.outcome}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="font-medium text-accent-text">{w.sector}</p>
                  <p className="mt-1 text-small text-muted">{w.stack.slice(0, 4).join(", ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* In-house product: Reelfarm, with Brightwater as what it makes */}
        <section id="reelfarm" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <div className="ink-block grid gap-10 rounded-[var(--radius-card)] p-6 md:grid-cols-12 md:p-14 [&>*]:min-w-0">
            <div className="md:col-span-5">
              <h2 className=" text-head leading-[1] font-semibold tracking-[-0.04em]">Video that makes itself</h2>
              <p className="mt-6 max-w-[44ch] text-muted">
                Our in-house AI studio, Reelfarm, produces scenes and channels on a schedule: it writes the series, keeps the cast consistent, voices every
                line, renders the videos and publishes them. Brightwater is what it makes. We can build one for you.
              </p>
              <ol aria-label="How Reelfarm works" className="mt-8 flex flex-wrap gap-2 text-ink">
                {["Script", "Storyboard", "Voice", "Render", "Publish"].map((step, i) => (
                  <li key={step} className={chip}>
                    <span className="text-faint tabular-nums">{i + 1}</span> {step}
                  </li>
                ))}
              </ol>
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
          <ul className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
            {engagements.map((e) => (
              <li key={e.id} className="flex flex-col border-t-2 border-[var(--ink)] pt-6">
                <p className="mono text-muted">{e.id === "sprint" ? "One-off, in US dollars" : "Monthly, in US dollars"}</p>
                <p className="mt-3 text-title leading-[1.05] font-semibold tracking-[-0.03em] tabular-nums">{price(e.starts)}</p>
                <h3 className="mt-6 text-lead font-semibold">{e.name}</h3>
                <p className="mt-2 mb-6 text-muted">
                  {e.cadence}. {e.bestFor} {e.includes.map((x, i) => (i ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(", ")}.
                </p>
                <EngagementButton name={e.name} className={`${button} mt-auto self-start rounded-full border border-[var(--line-hover)] font-medium hover:bg-surface`} />
              </li>
            ))}
          </ul>
        </section>

        {/* Contact: lead form */}
        <section id="contact" className={`${frame} scroll-mt-6 pt-[var(--section-gap)]`}>
          <div className="grid gap-10 rounded-[var(--radius-card)] border border-[var(--glass-line)] bg-surface px-5 py-10 md:grid-cols-12 md:px-14 md:py-20 [&>*]:min-w-0">
            <div className="md:col-span-5">
              <h2 className=" text-head leading-[1] font-semibold tracking-[-0.04em]">Tell us what you want to build.</h2>
              <p className="mt-6 max-w-[36ch] text-lead leading-[1.45] text-muted">A few lines is enough. We reply within 2 working days.</p>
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
