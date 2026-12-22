import { NextResponse } from "next/server";

// Saves one Hisaab waitlist signup to Firestore (tvc-lifafa project, shared `siteSignups` collection with
// create-only rules: nobody can read signups back from the web). Works with JS (fetch, JSON reply) and
// without (form post, redirect).
const PRODUCT = "hisaab";
const DOCS = "https://firestore.googleapis.com/v1/projects/tvc-lifafa/databases/(default)/documents";
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function POST(req: Request) {
  const isJson = (req.headers.get("content-type") ?? "").includes("application/json");
  const body: Record<string, unknown> = isJson
    ? await req.json().catch(() => ({}))
    : Object.fromEntries((await req.formData().catch(() => new FormData())).entries());
  const email = String(body.email ?? "").trim().toLowerCase();
  const source = String(body.source ?? "site").slice(0, 40);
  const reply = (ok: boolean, status: number) =>
    isJson
      ? NextResponse.json({ ok }, { status })
      : NextResponse.redirect(new URL(ok ? "/?joined=1#join" : "/?joined=0#join", req.url), 303);

  // Honeypot: bots fill every field; pretend it worked.
  if (String(body.website ?? "")) return reply(true, 200);
  if (email.length < 6 || email.length > 254 || !EMAIL.test(email)) return reply(false, 400);

  const res = await fetch(`${DOCS}:commit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      writes: [{
        update: {
          name: `projects/tvc-lifafa/databases/(default)/documents/siteSignups/${crypto.randomUUID()}`,
          fields: { email: { stringValue: email }, product: { stringValue: PRODUCT }, source: { stringValue: source } },
        },
        updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
        currentDocument: { exists: false },
      }],
    }),
  });
  if (!res.ok) console.error("signup write failed", res.status, await res.text());
  return reply(res.ok, res.ok ? 200 : 502);
}
