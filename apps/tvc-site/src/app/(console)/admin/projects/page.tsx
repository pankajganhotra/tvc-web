import type { Metadata } from "next";
import { needsOwner, plain, progressOf, STAGES, summarize, type Issue } from "@/lib/tracker";
import { accountLabel, budgetPct, budgetTone, tokens, usd, type TokenSummary } from "@/lib/tokens";
import { pathState, plural, publishedLine, rupees, type Status } from "@/lib/status";
import { ProjectIcon, StatusBadge } from "@/components/project-card";
import { GROUPS as KINDS, getFileProjects, getProjects } from "@/lib/projects";
import { Card, Pill, day, stamp } from "../ui";

export const metadata: Metadata = { title: "Projects" };
export const dynamic = "force-dynamic"; // reads the live snapshot; /admin is behind basic auth in src/proxy.ts

async function load(): Promise<{ issues: Issue[]; tokens?: TokenSummary | null; status?: Status | null; syncedAt: string | null; stale?: boolean; error?: string }> {
  // Owner 2026-12-17: no database. The VM writes a snapshot every 15 min and serves it read-only behind a bearer token.
  const url = process.env.TRACKER_URL;
  const token = process.env.TRACKER_TOKEN;
  if (!url || !token) return { issues: [], syncedAt: null, error: "The tracker feed is not connected on this site yet." };
  try {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    const { issues, syncedAt, tokens, status } = (await res.json()) as { issues: Issue[]; syncedAt: string | null; tokens?: TokenSummary | null; status?: Status | null };
    return { issues, tokens, status, syncedAt, stale: !syncedAt || Date.now() - new Date(syncedAt).getTime() > 45 * 6e4 };
  } catch {
    return { issues: [], syncedAt: null, error: "Couldn't read the tracker right now." };
  }
}

const PRIORITY: Record<string, string> = { urgent: "Urgent", high: "High", medium: "Medium", low: "Low" };

function TaskCard({ i, all }: { i: Issue; all: Issue[] }) {
  const p = progressOf(i, all);
  const state = p.stuck ? (i.blocked_on === "OWNER" ? "Waiting on you" : "Stuck") : STAGES[p.stage];
  const note = p.stuck ? (i.blocked_action ?? i.last_comment) : i.last_comment;
  return (
    <li className="rounded-xl border border-surface-2 p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 font-medium">{plain(i.title)}</p>
        <Pill tone={p.stuck ? "neg" : undefined}>{state}</Pill>
      </div>
      <p className="mt-0.5 text-faint">
        {[i.identifier, i.assignee, i.priority ? PRIORITY[i.priority] ?? i.priority : null].filter(Boolean).join(" · ")}
      </p>
      <ol className="mt-3 grid grid-cols-4 gap-1" aria-label={`Stage: ${state}`}>
        {STAGES.map((s, n) => (
          <li key={s}>
            <div className={`h-1.5 rounded-full ${n < p.stage ? "bg-data" : n === p.stage ? (p.stuck ? "bg-bad" : "bg-accent") : "bg-surface-2"}`} />
            <span className={`mt-1 block text-[13px] ${n === p.stage ? "font-medium" : "text-faint"}`}>{s}</span>
          </li>
        ))}
      </ol>
      {p.subTotal > 0 && (
        <div className="mt-3">
          <div className="flex justify-between text-[13px] text-muted">
            <span>Sub-tasks</span>
            <span>{p.subDone} of {p.subTotal} done</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2" role="img" aria-label={`${p.subDone} of ${p.subTotal} sub-tasks done`}>
            <div className="h-full bg-data" style={{ width: `${(p.subDone / p.subTotal) * 100}%` }} />
          </div>
        </div>
      )}
      {note && <p className="mt-3 line-clamp-3 text-muted">{plain(note)}</p>}
      <p className="mt-2 text-[13px] text-faint">Updated {stamp(i.issue_updated_at)}</p>
    </li>
  );
}

export default async function ProjectsPage() {
  const { issues, tokens: usage, status, syncedAt, stale, error } = await load();
  const groups = summarize(issues);
  const owner = needsOwner(issues);
  return (
    <>
      <p className="text-faint">TVC · Owner only</p>
      <h1 className="mt-1 text-[32px] leading-10 font-semibold tracking-[-0.02em]">Projects</h1>
      <p className="mt-1 text-muted">
        {issues.length} tasks across {groups.length} projects, {issues.filter((i) => i.status === "done").length} done.{" "}
        {syncedAt ? `Updated ${stamp(syncedAt)}${stale ? " (the updater looks stuck)" : ""}.` : "Not updated yet."}
      </p>
      {error && <p role="alert" className="mt-4 text-bad">{error}</p>}

      <div className="mt-6"><StatusCard status={status} /></div>

      <Card title="Needs you" aside={owner.length ? `${owner.length} waiting on you` : "Nothing waiting"} className="mt-6">
        {owner.length === 0 ? (
          <p className="text-muted">Nothing is waiting on you right now.</p>
        ) : (
          <ol className="divide-y divide-surface-2">
            {owner.map((i) => (
              <li key={i.identifier} className="py-3">
                <p className="font-medium">{plain(i.title)}</p>
                <p className="mt-0.5">{i.blocked_action ? plain(i.blocked_action) : "Open the task for details."}</p>
              </li>
            ))}
          </ol>
        )}
      </Card>

      <AllWork />

      <TokenUsage usage={usage} />

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.key} title={g.name} aside={`${g.done} of ${g.total} done`}>
            <div className="h-2 overflow-hidden rounded-full bg-surface-2" role="img" aria-label={`${g.done} of ${g.total} done`}>
              <div className="h-full bg-data" style={{ width: `${g.total ? (g.done / g.total) * 100 : 0}%` }} />
            </div>
            {g.moving.length + g.inReview.length + g.blocked.length > 0 && (
              <>
                <h3 className="mt-4 font-semibold">Ongoing</h3>
                <ul className="mt-2 grid gap-3">
                  {[...g.blocked.filter((i) => i.blocked_on === "OWNER"), ...g.moving, ...g.inReview, ...g.blocked.filter((i) => i.blocked_on !== "OWNER")].map((i) => (
                    <TaskCard key={i.identifier} i={i} all={issues} />
                  ))}
                </ul>
              </>
            )}
            <p className="mt-4 text-faint">
              {g.updatedAt ? `Last change ${stamp(g.updatedAt)}` : ""}
              {g.links.map((l) => (
                <a key={l.href} href={l.href} className="ml-3 underline underline-offset-2" {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
              ))}
            </p>
          </Card>
        ))}
      </div>
    </>
  );
}

/** Everything built so far: the same list as /work, with the live address and the app's admin page. */
function AllWork() {
  const all = getProjects();
  const url = new Map(getFileProjects().map((p) => [p.slug, p.url]));
  return (
    <Card title="All work" aside={`${all.length} projects`} className="mt-6">
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
        {KINDS.map((k) => {
          const list = all.filter((p) => p.group === k.id);
          return list.length > 0 && (
            <section key={k.id}>
              <h3 className="font-semibold">{k.label} <span className="font-normal text-faint">{list.length}</span></h3>
              <ul className="mt-2 divide-y divide-surface-2">
                {list.map((p) => (
                  <li key={p.slug} className="flex items-start gap-3 py-3 sm:items-center">
                    <ProjectIcon project={p} size={40} />
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <div className="min-w-0 flex-1">
                      <a href={url.get(p.slug) ?? p.detailHref} className="font-medium underline-offset-4 hover:underline">{p.name}</a>
                      <p className="text-muted">{p.tagline}</p>
                    </div>
                    <StatusBadge status={p.status} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </Card>
  );
}

const barColor = { ok: "bg-data", warn: "bg-accent", bad: "bg-bad" } as const;

function Meter({ total, budget }: { total: number; budget: number }) {
  const pct = budgetPct({ total, budget });
  return (
    <div className="mt-1 flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2" role="img" aria-label={`${pct}% of the weekly budget used`}>
        <div className={`h-full ${barColor[budgetTone(pct)]}`} style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>
      <span className={`w-14 text-right font-medium ${pct >= 100 ? "text-bad" : ""}`}>{pct}%</span>
    </div>
  );
}

function Usage({ title, sub, total, usd: cost, budget }: { title: string; sub?: string; total: number; usd: number; budget: number }) {
  return (
    <li className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0 font-medium">{title}</p>
        <p className="flex-none text-muted">{tokens(total)} tokens · {usd(cost)}</p>
      </div>
      {sub && <p className="text-muted">{sub}</p>}
      <Meter total={total} budget={budget} />
    </li>
  );
}

function TokenUsage({ usage }: { usage?: TokenSummary | null }) {
  if (!usage) {
    return (
      <Card title="Token usage this week" className="mt-6">
        <p className="text-muted">Token usage is not available yet. It appears here after the next update.</p>
      </Card>
    );
  }
  const accounts = Object.entries(usage.accounts).sort((a, b) => b[1].total - a[1].total);
  return (
    <Card title="Token usage this week" aside={`Since ${day(usage.weekStart)}${usage.at ? `, as of ${stamp(usage.at)}` : ""}`} className="mt-6">
      <p className="text-muted">
        Dollars are what the same tokens would cost at Claude list prices (we pay a flat subscription). The bar shows the share of each weekly budget used; at 80% a warning goes on the task, at 100% non-urgent work pauses.
      </p>
      <h3 className="mt-4 font-semibold">By subscription</h3>
      <ul className="divide-y divide-surface-2">
        {accounts.map(([k, v]) => (
          <li key={k} className="flex items-baseline justify-between gap-4 py-2">
            <span>{accountLabel(k)}</span>
            <span className="text-muted">{tokens(v.total)} tokens · {usd(v.usd)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2 grid gap-x-8 md:grid-cols-2">
        <div>
          <h3 className="mt-4 font-semibold">Top agents</h3>
          <ol className="divide-y divide-surface-2">
            {usage.agents.map((a) => <Usage key={a.name} title={a.name} total={a.total} usd={a.usd} budget={a.budget} />)}
          </ol>
        </div>
        <div>
          <h3 className="mt-4 font-semibold">Top tasks</h3>
          <ol className="divide-y divide-surface-2">
            {usage.tickets.map((t) => (
              <Usage key={t.identifier} title={plain(t.title) || t.identifier} sub={t.open === false ? "Finished" : undefined} total={t.total} usd={t.usd} budget={t.budget} />
            ))}
          </ol>
        </div>
      </div>
    </Card>
  );
}

function StatusCard({ status }: { status?: Status | null }) {
  if (!status) {
    return (
      <Card title="Status" className="mt-6">
        <p className="text-muted">The status summary is not available yet. It appears here after the next update (every 15 minutes).</p>
      </Card>
    );
  }
  const { reelfarm: r, company: c, money: m } = status;
  const revenue = m?.revenueToDate;
  return (
    <Card title="Status" aside={`Updated ${stamp(status.at)}`}>
      <p className="text-[18px] leading-7">
        {revenue == null ? "Money earned so far is not readable right now." : revenue.amount > 0 ? `We have earned ${rupees(revenue.amount)} so far.` : "We have earned nothing yet (₹0). Everything below is the road to the first rupee."}
      </p>
      <div className="mt-4 grid gap-x-8 gap-y-6 md:grid-cols-2">
        <div>
          <h3 className="font-semibold">Reelfarm today</h3>
          {r ? (
            <ul className="mt-1 space-y-1">
              <li>Reels made: {r.reelsReady} ready, {r.reelsFailed} failed, {r.reelsInProgress} in progress</li>
              <li>Posts published: {publishedLine(r.publishedByPlatform)}</li>
              <li>Posts queued for the next 24 hours: {r.queuedNext24h}</li>
              <li>Reelfarm AI posts per day: {r.aiPostsPerDay || "paused"}</li>
            </ul>
          ) : <p className="mt-1 text-muted">Not readable right now.</p>}
        </div>
        <div>
          <h3 className="font-semibold">The company</h3>
          {c ? (
            <ul className="mt-1 space-y-1">
              <li>Agents: {c.agentsRunning} working, {c.agentsError} with errors</li>
              <li>Tasks: {c.ticketsInProgress} moving, {c.ticketsBlocked} stuck, {c.ticketsDoneToday} finished today</li>
              {c.claude && <li>Claude limits used: {c.claude.fiveHourPct}% of this 5-hour window, {c.claude.weekPct}% of the week</li>}
            </ul>
          ) : <p className="mt-1 text-muted">Not readable right now.</p>}
        </div>
      </div>
      {m && (
        <>
          <h3 className="mt-6 font-semibold">Paths to first revenue</h3>
          <ul className="divide-y divide-surface-2">
            {m.paths.map((p) => (
              <li key={p.name} className="py-2">
                <span className="font-medium">{p.name}</span> <Pill tone={p.blockedOn === "OWNER" ? "neg" : undefined}>{pathState(p)}</Pill>
                {p.note && <span className="block text-muted">{p.note}</span>}
              </li>
            ))}
          </ul>
          {m.gaps.length > 0 && (
            <>
              <h3 className="mt-6 font-semibold">How far channels are from earning</h3>
              <ul className="mt-1 space-y-1">
                {m.gaps.map((g) => (
                  <li key={g.platform + g.channel}>
                    <span className="font-medium">{g.channel}</span> ({g.platform}): {g.now}, {g.gap}
                  </li>
                ))}
              </ul>
            </>
          )}
          {m.ideas.length > 0 && (
            <>
              <h3 className="mt-6 font-semibold">Top {plural(m.ideas.length, "idea")} being considered</h3>
              <ol className="mt-1 list-decimal space-y-1 pl-6">
                {m.ideas.map((i) => <li key={i}>{i}</li>)}
              </ol>
            </>
          )}
        </>
      )}
    </Card>
  );
}
