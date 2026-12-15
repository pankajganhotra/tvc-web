// Anonymous demand-test counters. Never sends invoice content.
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export function isInternal(): boolean {
  try { return localStorage.getItem("inv_internal") === "1"; } catch { return false; }
}
export function captureUtm() {
  try {
    const p = new URLSearchParams(location.search);
    if (p.get("internal") === "1") localStorage.setItem("inv_internal", "1");
    const utm: Record<string, string> = JSON.parse(sessionStorage.getItem("inv_utm") || "{}");
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = p.get(k);
      if (v) utm[k] = v.slice(0, 100);
    }
    sessionStorage.setItem("inv_utm", JSON.stringify(utm));
  } catch {}
}
function utm(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem("inv_utm") || "{}"); } catch { return {}; }
}
function visitorId(): string {
  try {
    let v = localStorage.getItem("inv_vid");
    if (!v) { v = crypto.randomUUID(); localStorage.setItem("inv_vid", v); }
    return v;
  } catch { return "unknown"; }
}
async function insert(table: string, row: object): Promise<boolean> {
  try {
    const r = await fetch(`${URL_}/rest/v1/${table}`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
      keepalive: true,
    });
    return r.ok;
  } catch { return false; }
}
export const trackDownload = () =>
  insert("invoice_downloads", { ...utm(), visitor_id: visitorId(), internal: isInternal() });
export const joinWaitlist = (email: string, would_pay: string) =>
  insert("invoice_waitlist", { email, would_pay, ...utm(), internal: isInternal() });
