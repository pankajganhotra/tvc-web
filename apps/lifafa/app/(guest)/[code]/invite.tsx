import { DESIGNS, designOf, mapsHref, whenLabel, type EventFunction } from "@/lib/invite";
import { MOTIFS, PAD } from "./motifs";

// Long names step down a size instead of breaking mid-word (the longest word decides as much as the total
// length); Devanagari is set in the same display face.
const SIZES = ["text-[clamp(2.5rem,11vw,4.25rem)]", "text-[clamp(2rem,8vw,3.25rem)]", "text-[clamp(1.75rem,6.5vw,2.625rem)]", "text-[clamp(1.5rem,5.6vw,2.25rem)]"];
export const nameSize = (n: string) => {
  const word = Math.max(...n.split(/\s+/).map((w) => w.length));
  const byLen = n.length <= 18 ? 0 : n.length <= 34 ? 1 : 2;
  const byWord = word <= 10 ? 0 : word <= 14 ? 1 : word <= 16 ? 2 : 3;
  return SIZES[Math.max(byLen, byWord)];
};

export function InviteCard({ design, coupleNames, families, inviteMessage, occasion, dateLabel }: {
  design: string; coupleNames: string; families?: string; inviteMessage?: string; occasion: string; dateLabel: string;
}) {
  const d = designOf(design) ?? { id: "minimal" as const, ...DESIGNS.minimal };
  const left = d.id === "minimal";
  const Motif = MOTIFS[d.id];
  return (
    <header
      data-design={d.id}
      className={`rise relative overflow-hidden rounded-[28px] border border-black/10 shadow-[0_8px_30px_rgba(42,28,18,0.12)] ${PAD[d.id] ?? "px-5 py-9 sm:px-10 sm:py-12"} ${left ? "text-left" : "text-center"}`}
      style={{
        background: d.id === "peacock" ? `radial-gradient(120% 60% at 50% 0%, rgba(231,192,106,0.22), transparent 60%), ${d.bg}` : d.bg,
        color: d.ink,
      }}
    >
      {Motif && <Motif d={d} />}
      <div className="relative grid gap-2 [text-wrap:balance]">
        {d.hi && <p lang="hi" className="font-display text-xl leading-normal" style={{ color: d.accent }}>{d.hi}</p>}
        {families && <p className="text-base leading-7">{families}</p>}
        <h1 className={`font-display ${nameSize(coupleNames)} leading-[1.1] [overflow-wrap:anywhere]`} style={{ color: d.accent }}>{coupleNames}</h1>
        <p className="text-lg">invite you to their {occasion.toLowerCase()}</p>
        {dateLabel && <p className="mt-2 text-lg font-semibold">{dateLabel}</p>}
        {inviteMessage && <p className={`mt-4 max-w-[34rem] text-base leading-7 [text-wrap:pretty] ${left ? "" : "mx-auto"}`}>{inviteMessage}</p>}
      </div>
    </header>
  );
}

export function FunctionsList({ functions }: { functions: EventFunction[] }) {
  if (functions.length === 0) return null;
  return (
    <section aria-labelledby="functions" className="mt-8 rounded-[28px] border border-rule bg-card p-6 sm:p-8">
      <h2 id="functions" className="font-display text-3xl">Functions</h2>
      <ul className="mt-4 grid gap-1">
        {functions.map((f) => {
          const href = mapsHref(f);
          const when = whenLabel(f.date, f.time);
          return (
            <li key={f.id} className="flex items-center justify-between gap-4 border-b border-rule py-4 last:border-0">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold [overflow-wrap:anywhere]">{f.name}</h3>
                {when && <p className="text-ink-soft">{when}</p>}
                {f.venue && <p className="text-ink-soft [overflow-wrap:anywhere]">{f.venue}</p>}
              </div>
              {href && (
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${f.name} venue in Maps`}
                  className="press inline-flex min-h-12 shrink-0 items-center rounded-full border border-ink px-4 text-base font-medium hover:bg-paper-2">
                  Open in Maps
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
