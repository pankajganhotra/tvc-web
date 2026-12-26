import Link from "next/link";
import { SectionHead } from "@/components/site-chrome";
import { SiteLink, Stage } from "@/components/project-card";
import { STATUS_UI } from "@/lib/project-status";
import { getProjects } from "@/lib/projects";

/** Short strip of pinned projects on the home page, each shown by its live page; the full list lives at /work. */
export function OurWorkStrip() {
  const tiles = getProjects().filter((p) => p.featured).slice(0, 4);
  if (tiles.length === 0) return null;
  return (
    <section id="our-work" className="mx-auto w-full max-w-[var(--frame-max)] scroll-mt-6 px-[var(--margin)] pt-[var(--section-gap)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHead n="04" label="Our work" title="Products we have built and shipped." />
        <Link href="/work" className="text-accent-text underline underline-offset-[6px] hover:text-ink">See all projects</Link>
      </div>
      <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
        {tiles.map((p) => (
          <li key={p.slug} className="min-w-0">
            <Link href={p.detailHref} className="group block rounded-[var(--radius-card)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text">
              <Stage project={p} />
              <h3 className="mt-5 text-lead leading-[1.1] font-semibold transition-colors group-hover:text-accent-text">{p.name}</h3>
              <p className="mt-1 text-muted">{p.tagline}</p>
              <p className="mt-1 text-small text-faint">{STATUS_UI[p.status].label}</p>
            </Link>
            <SiteLink project={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
