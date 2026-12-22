import { NextResponse } from "next/server";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export async function POST(req: Request) {
  let b: { email?: unknown; website?: unknown; source?: unknown };
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot: pretend success
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
  if (email.length < 5 || email.length > 254 || !EMAIL.test(email)) return NextResponse.json({ ok: false, error: "That email does not look right." }, { status: 400 });
  const url = process.env.SETUP_LAB_SUPABASE_URL, key = process.env.SETUP_LAB_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, error: "Waitlist is not available right now." }, { status: 503 });
  const source = typeof b.source === "string" ? b.source.slice(0, 100) : null;
  const r = await fetch(`${url}/rest/v1/setup_lab_waitlist`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ email, source }),
  }).catch(() => null);
  if (r && r.status === 409) return NextResponse.json({ ok: true }); // already on the list (unique email): same answer
  if (!r || !r.ok) return NextResponse.json({ ok: false, error: "Could not save that. Please try again in a minute." }, { status: 502 });
  return NextResponse.json({ ok: true }); 
}
