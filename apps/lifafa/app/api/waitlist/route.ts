import { NextResponse } from "next/server";
import { MONTHS } from "../../(site)/months";

// Saves one Lifafa Invites waitlist entry to Firestore (tvc-lifafa project, `inviteWaitlist`, create-only rules:
// nobody can read entries back from the web). Works with JS (fetch, JSON reply) and without (form post, redirect).
const DOCS = "https://firestore.googleapis.com/v1/projects/tvc-lifafa/databases/(default)/documents";
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PAY = ["yes", "maybe", "no"];
const MONTH_OK = [...MONTHS, "later", "unknown"];

// Email, or an Indian mobile number normalised to +91XXXXXXXXXX.
function parseContact(raw: string): { contact: string; type: "email" | "whatsapp" } | null {
  const s = raw.trim();
  if (s.includes("@")) {
    const e = s.toLowerCase();
    return e.length >= 6 && e.length <= 254 && EMAIL.test(e) ? { contact: e, type: "email" } : null;
  }
  const d = s.replace(/[\s\-()]/g, "").replace(/^\+?91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? { contact: `+91${d}`, type: "whatsapp" } : null;
}

const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  const isJson = (req.headers.get("content-type") ?? "").includes("application/json");
  const body: Record<string, unknown> = isJson
    ? await req.json().catch(() => ({}))
    : Object.fromEntries((await req.formData().catch(() => new FormData())).entries());
  const reply = (ok: boolean, status: number) =>
    isJson
      ? NextResponse.json({ ok }, { status })
      : NextResponse.redirect(new URL(ok ? "/?joined=1#join" : "/?joined=0#join", req.url), 303);

  // Honeypot: bots fill every field; pretend it worked.
  if (str(body.website, 10)) return reply(true, 200);

  const name = str(body.name, 80);
  const c = parseContact(str(body.contact, 300));
  const month = str(body.month, 10);
  const guests = Number.parseInt(str(body.guests, 6), 10);
  const pay = str(body.pay, 5);
  if (!name || !c || !MONTH_OK.includes(month) || !(guests >= 1 && guests <= 10000) || !PAY.includes(pay)) return reply(false, 400);

  const s = (v: string) => ({ stringValue: v });
  const res = await fetch(`${DOCS}:commit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      writes: [{
        update: {
          name: `projects/tvc-lifafa/databases/(default)/documents/inviteWaitlist/${crypto.randomUUID()}`,
          fields: {
            name: s(name), contact: s(c.contact), contactType: s(c.type), month: s(month),
            guests: { integerValue: String(guests) }, pay: s(pay),
            utmSource: s(str(body.utm_source, 60)), utmMedium: s(str(body.utm_medium, 60)), utmCampaign: s(str(body.utm_campaign, 60)),
          },
        },
        updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
        currentDocument: { exists: false },
      }],
    }),
  });
  if (!res.ok) console.error("waitlist write failed", res.status, await res.text());
  return reply(res.ok, res.ok ? 200 : 502);
}
