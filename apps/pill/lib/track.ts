// Anonymous demand-test counters. No notification data is ever collected.
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export function isInternal(): boolean {
  try { return localStorage.getItem("pill_internal") === "1"; } catch { return false; }
}
export function captureUtm() {
  try {
    const p = new URLSearchParams(location.search);
    if (p.get("internal") === "1") localStorage.setItem("pill_internal", "1");
    const utm: Record<string, string> = JSON.parse(sessionStorage.getItem("pill_utm") || "{}");
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = p.get(k);
      if (v) utm[k] = v.slice(0, 100);
    }
    sessionStorage.setItem("pill_utm", JSON.stringify(utm));
  } catch {}
}
function utm(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem("pill_utm") || "{}"); } catch { return {}; }
}
export async function joinWaitlist(email: string, pack_pick: string, tester_optin: boolean): Promise<boolean> {
  try {
    const r = await fetch(`${URL_}/rest/v1/pill_waitlist`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ email, pack_pick, tester_optin, ...utm(), internal: isInternal() }),
      keepalive: true,
    });
    return r.ok;
  } catch { return false; }
}
