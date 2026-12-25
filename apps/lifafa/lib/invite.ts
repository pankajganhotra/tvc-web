// Invite templates (tvc-web apps/lifafa/DESIGN.md "Invite designs"; Flutter copies the same hex values).
// The first four shipped with TVC-133 and stay for snapshots that already use them. The eight occasion designs
// (TVC-194) each carry their own motif, drawn in app/(guest)/[code]/motifs.tsx, and an English kicker.
export type DesignId =
  | "marigold" | "ivory" | "peacock" | "minimal"
  | "vivah" | "haldi" | "mehndi" | "sangeet" | "chandni" | "janamdin" | "griha" | "godh";
export interface Design { name: string; bg: string; ink: string; accent: string; line: string; hi?: string; motif: DesignId | "none" }
export const DESIGNS: Record<DesignId, Design> = {
  marigold: { name: "Marigold", bg: "#FFF1CF", ink: "#3B2206", accent: "#9E450A", line: "#E8900C", motif: "marigold" },
  ivory: { name: "Ivory", bg: "#FBF7EE", ink: "#2B241B", accent: "#74551F", line: "#B8964F", motif: "ivory" },
  peacock: { name: "Peacock", bg: "#0E3A3B", ink: "#F3EEDF", accent: "#E7C06A", line: "#E7C06A", motif: "peacock" },
  minimal: { name: "Plain", bg: "#FFFFFF", ink: "#1B1B1B", accent: "#B0155A", line: "#B0155A", motif: "none" },
  vivah: { name: "Canopy", bg: "#5B1020", ink: "#FBEEDB", accent: "#F0C35E", line: "#D9A441", hi: "Happily Ever After", motif: "vivah" },
  haldi: { name: "Turmeric", bg: "#F7C325", ink: "#3A2200", accent: "#7A2E00", line: "#2E6B2F", hi: "Turmeric Ceremony", motif: "haldi" },
  mehndi: { name: "Henna", bg: "#23402E", ink: "#F2EAD6", accent: "#E9A964", line: "#C98A4B", hi: "Henna Night", motif: "mehndi" },
  sangeet: { name: "Drum", bg: "#1D1748", ink: "#F1ECFF", accent: "#FFB547", line: "#FFB547", hi: "Music Night", motif: "sangeet" },
  chandni: { name: "Moonlight", bg: "#102536", ink: "#E8EEF2", accent: "#E4D2A8", line: "#8FA9BC", hi: "Welcome Reception", motif: "chandni" },
  janamdin: { name: "Bunting", bg: "#FFF6EC", ink: "#2A1616", accent: "#B3203A", line: "#B3203A", hi: "Birthday", motif: "janamdin" },
  griha: { name: "Floor Art", bg: "#8A3421", ink: "#FFF3E3", accent: "#FFD48A", line: "#FFF3E3", hi: "Housewarming", motif: "griha" },
  godh: { name: "Bangles", bg: "#E6EEE4", ink: "#1F2E27", accent: "#9C2F48", line: "#3F8F5B", hi: "Baby Shower", motif: "godh" },
};
export const designOf = (id: string | undefined): (Design & { id: DesignId }) | null =>
  id && id in DESIGNS ? { id: id as DesignId, ...DESIGNS[id as DesignId] } : null;

export interface EventFunction { id: string; name: string; date?: string; time?: string; venue?: string; mapsUrl?: string }

const IST = (iso: string) => new Date(`${iso}T00:00:00+05:30`);

/** "Fri 12 Feb, 8 pm" from YYYY-MM-DD + HH:mm (either may be missing). */
export function whenLabel(date?: string, time?: string): string {
  const parts: string[] = [];
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    parts.push(new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(IST(date)).replace(/^(\w+),? /, "$1 "));
  }
  const m = time?.match(/^(\d{1,2}):(\d{2})$/);
  if (m) {
    const h = Number(m[1]);
    const t = `${h % 12 || 12}${m[2] === "00" ? "" : `:${m[2]}`} ${h < 12 ? "am" : "pm"}`;
    parts.push(t);
  }
  return parts.join(", ");
}

/** The host's own Maps link if it is http(s); otherwise a Maps search for the venue; otherwise none. */
export function mapsHref(f: Pick<EventFunction, "mapsUrl" | "venue">): string | null {
  const u = f.mapsUrl?.trim();
  if (u && /^https?:\/\//i.test(u)) return u;
  const v = f.venue?.trim();
  return v ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v)}` : null;
}

/** Google Calendar link for a function: three hours from its start, or the whole day when no time is set. */
export function calendarHref(f: EventFunction, names: string): string | null {
  if (!f.date || !/^\d{4}-\d{2}-\d{2}$/.test(f.date)) return null;
  const at = f.time && /^\d{1,2}:\d{2}$/.test(f.time) ? new Date(`${f.date}T${f.time.padStart(5, "0")}:00+05:30`) : null;
  const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const next = new Date(new Date(`${f.date}T00:00:00Z`).getTime() + 864e5).toISOString().slice(0, 10);
  const dates = at ? `${stamp(at)}/${stamp(new Date(at.getTime() + 3 * 36e5))}` : `${f.date}/${next}`.replaceAll("-", "");
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: `${f.name}: ${names}`, dates, location: f.venue ?? "" })}`;
}

export const isInvite = (s: { design?: string; functions?: unknown[] }) => Boolean(s.design) || (s.functions?.length ?? 0) > 0;
