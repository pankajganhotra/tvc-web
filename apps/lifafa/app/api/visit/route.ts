import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

// Cookieless unique-visitor count for the demand test (TVC-12). One Firestore doc per visitor:
// id = salted hash of IP + user agent, so repeat visits fail the create and are not double counted.
// Stores only the first landing's UTM source and referrer host. Bots and non-JS clients never call this.
const DOCS = "https://firestore.googleapis.com/v1/projects/tvc-lifafa/databases/(default)/documents";
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse/i;

export async function POST(req: Request) {
  const ua = req.headers.get("user-agent") ?? "";
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const salt = process.env.VISIT_SALT;
  if (!salt || !ip || BOT.test(ua)) return new NextResponse(null, { status: 204 });
  const body = await req.json().catch(() => ({}));
  const utm = String(body.utm_source ?? "").slice(0, 60);
  let ref = "";
  try { ref = new URL(String(body.ref ?? "")).hostname.slice(0, 100); } catch {}
  const id = createHash("sha256").update(`${salt}|${ip}|${ua}`).digest("hex").slice(0, 32);
  await fetch(`${DOCS}:commit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      writes: [{
        update: { name: `projects/tvc-lifafa/databases/(default)/documents/inviteVisits/${id}`, fields: { utmSource: { stringValue: utm }, ref: { stringValue: ref } } },
        updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
        currentDocument: { exists: false },
      }],
    }),
  }).catch(() => null);
  return new NextResponse(null, { status: 204 });
}
