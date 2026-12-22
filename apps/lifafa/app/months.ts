// Wedding months offered on the waitlist (fixed so server and client render the same list).
export const MONTHS = Array.from({ length: 15 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 11 + i, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
});

export const monthLabel = (m: string) =>
  new Date(`${m}-01T00:00:00Z`).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
