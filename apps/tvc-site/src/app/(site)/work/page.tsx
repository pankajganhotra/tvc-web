import type { Metadata } from "next";
import Link from "next/link";
import { button } from "@/components/site-chrome";
import { WorkGrid } from "@/components/work-grid";
import { aiChat, packages } from "@/content/studio";
import { GROUPS, getProjects, type Group } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our work",
  description: "Products, apps and templates we build and run, and sites we make for clients.",
};

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const initial = GROUPS.some((g) => g.id === type) ? (type as Group) : "all";

  return (
    <>
      <h1 className="text-[clamp(3rem,3rem+5vw,6rem)] leading-[0.95] font-semibold tracking-[-0.04em]">Our work</h1>
      <p className="mt-6 max-w-[48ch] text-lead leading-[1.45] text-muted">Products, apps and templates we build and run, and sites we make for clients. Open any of them to see it working.</p>

      <WorkGrid projects={getProjects()} tabs={GROUPS.map((g) => ({ id: g.id, label: g.label }))} initial={initial} />

      <section id="packages" className="mt-16 scroll-mt-6">
        <h2 className="text-title font-semibold tracking-[-0.03em]">Want something like this built?</h2>
        <p className="mt-3 max-w-[48ch] text-lead leading-[1.45] text-muted">Fixed price. Fixed timeline. You see working software every week.</p>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {packages.map((p) => (
            <li key={p.id} className="glass flex min-w-0 flex-col rounded-[var(--radius-card)] p-8">
              <h3 className="text-lead font-semibold">{p.name}</h3>
              <p className="mt-1 text-small text-muted md:min-h-[2lh]">{p.for}</p>
              <p className="mt-6 text-[clamp(2.5rem,2.5rem+1vw,3.25rem)] leading-none font-semibold tracking-[-0.04em]">{p.price}</p>
              <p className="mt-2 text-small text-accent-text">{p.timeline}</p>
              <ul className="mt-6 flex-1 space-y-2 text-small text-muted">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="mt-6 text-small text-faint">{p.pay}</p>
              <Link href={`/?package=${p.id}#contact`} className={`${button} btn-glow mt-6 rounded-full font-medium`}>
                Start a project
              </Link>
            </li>
          ))}
        </ul>
        <div id="ai-chat" className="glass mt-6 flex scroll-mt-6 flex-col gap-6 rounded-[var(--radius-card)] p-8 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 max-w-[65ch]">
            <p className="text-small text-accent-text">Optional extra, with any package</p>
            <h3 className="mt-1 text-lead font-semibold">AI chat that answers your customers 24/7 and captures leads</h3>
            <p className="mt-3 text-small text-muted">
              A chat bubble on every page answers your common questions (prices, timings, location, booking) at any hour. When it can&apos;t answer, it takes the
              visitor&apos;s name and phone or email and sends the lead to you. Fixed answers we write with you: no monthly fee, no AI bill. Want it to answer from
              your whole site using AI? We quote that per project, from {aiChat.quotedFrom}.
            </p>
          </div>
          <div className="shrink-0 md:text-right">
            <p className="text-[clamp(2rem,2rem+1vw,2.5rem)] leading-none font-semibold tracking-[-0.04em]">+{aiChat.price}</p>
            <p className="mt-2 text-small text-faint">one-time, 2 working days</p>
            <Link href="/?package=ai-chat#contact" className={`${button} mt-4 rounded-full border border-[var(--glass-line)] font-medium`}>
              Ask about the chat
            </Link>
          </div>
        </div>
        <p className="mt-6 text-small text-faint">Prices in Indian rupees. Final quote after a 20-minute call.</p>
      </section>
    </>
  );
}
