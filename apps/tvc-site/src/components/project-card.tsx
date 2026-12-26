import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { STATUS_UI } from "@/lib/project-status";
import type { Project } from "@/lib/projects";

export function StatusBadge({ status }: { status: Project["status"] }) {
  const ui = STATUS_UI[status];
  return (
    <Badge className={ui.badge} aria-label={`Status: ${ui.label}`} title={ui.hint}>
      <span aria-hidden className={`size-2 rounded-full ${ui.dot}`} />
      {ui.label}
    </Badge>
  );
}

/** Projects without an icon get a one-letter monogram in the display face. */
function Initials({ name, size }: { name: string; size: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, fontSize: Math.round(size * 0.5) }}
      className="font-display flex shrink-0 items-center justify-center rounded-[22%] bg-[color-mix(in_oklab,var(--accent)_22%,var(--surface))] leading-none font-semibold text-ink"
    >
      {name.trim()[0]?.toUpperCase()}
    </span>
  );
}

export function ProjectIcon({ project, size = 40 }: { project: Pick<Project, "name" | "icon">; size?: number }) {
  if (!project.icon) return <Initials name={project.name} size={size} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={project.icon} alt="" width={size} height={size} className="shrink-0 rounded-[22%]" />;
}

/**
 * The preview every card and detail page opens with: one 16:10 frame, whatever the project.
 * Anything with a website shows its landing page; other phone apps rise out of the frame; apps without screens show their icon.
 */
export function Stage({ project, eager = false }: { project: Pick<Project, "name" | "icon" | "cover" | "screenshots">; eager?: boolean }) {
  const frame = "relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-[var(--glass-line)] bg-surface-2";
  const loading = eager ? "eager" : "lazy";
  if (project.cover) {
    // The live page set on a dark plate like a print on a desk: inset top-left, bleeding off the bottom right, with a real shadow.
    return (
      <div className={`${frame} bg-[var(--surface)]`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cover}
          alt=""
          width={1200}
          height={750}
          loading={loading}
          className="absolute top-[9%] left-[7%] w-full max-w-none rounded-tl-[10px] shadow-print transition-transform duration-[600ms] ease-[var(--ease-out)] group-hover:-translate-x-[1.5%] group-hover:-translate-y-[2%] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
        />
      </div>
    );
  }
  if (project.screenshots.length > 0) {
    return (
      <div className={`${frame} stage-phones`}>
        <div className="absolute inset-x-0 top-[14%] bottom-0 flex justify-center gap-[4%]">
          {project.screenshots.slice(0, 3).map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              width={180}
              height={320}
              loading={loading}
              className="h-[112%] w-auto rounded-t-[18px] border border-white/10 object-cover object-top shadow-phone transition-transform duration-[600ms] ease-[var(--ease-out)] group-hover:-translate-y-[3%] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className={`${frame} stage-phones flex items-center justify-center`}>
      <ProjectIcon project={project} size={96} />
    </div>
  );
}

/** Straight to the project's own website, named by its address. */
export function SiteLink({ project, className = "" }: { project: Pick<Project, "name" | "site">; className?: string }) {
  if (!project.site) return null;
  return (
    <a href={project.site} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${project.name} website`} className={`inline-flex min-h-11 max-w-full items-center gap-1.5 text-accent-text underline-offset-[6px] hover:underline ${className}`}>
      <span className="truncate">{new URL(project.site).host.replace(/^www\./, "")}</span>
      <svg aria-hidden viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M5 11 11 5M6 5h5v5" /></svg>
    </a>
  );
}

/** One structure for every project: preview, then icon, name and status, then one line on what it is. */
export function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  const external = project.detailHref.startsWith("http");
  const body = (
    <>
      <Stage project={project} eager={eager} />
      <div className="mt-4 flex items-start gap-3">
        <ProjectIcon project={project} size={40} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lead leading-tight font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent-text">{project.name}</h3>
          <p className="mt-1 line-clamp-2 text-muted">{project.tagline}</p>
          <p className="mt-1 text-small text-faint">
            {[project.category, STATUS_UI[project.status].label].filter(Boolean).join(", ")}
          </p>
        </div>
      </div>
    </>
  );
  const cls = "group block rounded-[var(--radius-card)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text";
  return (
    <>
      {external ? <a href={project.detailHref} className={cls}>{body}</a> : <Link href={project.detailHref} className={cls}>{body}</Link>}
      <SiteLink project={project} className="ml-[52px]" />
    </>
  );
}
