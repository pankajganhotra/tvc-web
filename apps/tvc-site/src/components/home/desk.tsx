"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { STATUS_UI } from "@/lib/project-status";
import type { Project } from "@/lib/projects";

export type DeskItem = Pick<Project, "slug" | "name" | "category" | "status" | "cover" | "screenshots" | "detailHref">;

/**
 * "On the desk": real products, their real status, and one preview frame.
 * Pointing at (or focusing) a row shows its screens; otherwise the frame steps through them every 4 s.
 * Reduced motion: no auto-step, no slide.
 */
export function Desk({ items }: { items: DeskItem[] }) {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setOn((i) => (i + 1) % items.length);
    }, 4000);
    return () => window.clearInterval(t);
  }, [held, items.length]);

  return (
    <div onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-[var(--glass-line)] bg-surface-2">
        {items.map((p, i) => (
          <div key={p.slug} aria-hidden={i !== on} data-on={i === on} className="desk-shot absolute inset-0">
            {p.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.cover} alt={`${p.name}, home screen`} width={1200} height={750} loading={i === 0 ? "eager" : "lazy"} className="absolute inset-x-[5%] top-[7%] bottom-0 h-[93%] w-[90%] rounded-t-lg border border-b-0 border-[var(--glass-line)] bg-surface object-cover object-left-top shadow-[var(--shadow-shot)]" />
            ) : (
              <div className="absolute inset-x-0 top-[9%] bottom-0 flex justify-center gap-[5%]">
                {p.screenshots.slice(0, 2).map((src, k) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt={k === 0 ? `${p.name} on a phone` : ""} width={360} height={780} loading={i === 0 ? "eager" : "lazy"} className="h-[118%] w-auto rounded-t-[20px] border border-[var(--glass-line)] bg-surface object-cover object-top shadow-[var(--shadow-shot)]" />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <ol aria-label="Products on our desk" className="mt-5 border-t border-[var(--glass-line)]">
        {items.map((p, i) => {
          const ui = STATUS_UI[p.status];
          return (
            <li key={p.slug} className="border-b border-[var(--glass-line)]">
              <Link
                href={p.detailHref}
                aria-current={i === on}
                onPointerEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                className="desk-row group relative grid min-h-12 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="min-w-0 truncate">
                  <span className="font-display font-medium tracking-[-0.01em]">{p.name}</span>
                  {p.category && <span className="ml-3 text-muted">{p.category}</span>}
                </span>
                <span className="flex items-center gap-2 text-small text-muted">
                  <span aria-hidden className={`size-2 rounded-full ${ui.dot}`} />
                  {ui.label}
                </span>
                <span aria-hidden className="desk-bar absolute -bottom-px left-0 h-0.5 w-full bg-accent" />
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
