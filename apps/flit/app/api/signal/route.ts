import { TTL_MS, rest } from "@/lib/db";

const CODE = /^[A-Z2-9]{6}$/;
const ID = /^[a-z0-9]{6,24}$/;

async function liveRoom(code: string) {
  const [room] = await rest(`flit_rooms?code=eq.${code}&select=created_at`);
  return room && Date.now() - new Date(room.created_at).getTime() < TTL_MS;
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || !CODE.test(b.code) || !ID.test(b.from) || (b.to && !ID.test(b.to))) return Response.json({ error: "bad request" }, { status: 400 });
  if (JSON.stringify(b.payload ?? "").length > 8000) return Response.json({ error: "too large" }, { status: 413 });
  if (!(await liveRoom(b.code))) return Response.json({ error: "Code expired or unknown" }, { status: 404 });
  const n = await rest(`flit_signals?code=eq.${b.code}&select=id`);
  if (n.length >= 300) return Response.json({ error: "rate limited" }, { status: 429 });
  await rest("flit_signals", { method: "POST", body: JSON.stringify({ code: b.code, from_id: b.from, to_id: b.to ?? null, payload: b.payload }) });
  return Response.json({ ok: true });
}

export async function GET(req: Request) {
  const u = new URL(req.url);
  const code = u.searchParams.get("code") ?? "", me = u.searchParams.get("me") ?? "", after = Number(u.searchParams.get("after") ?? 0) || 0;
  if (!CODE.test(code) || !ID.test(me)) return Response.json({ error: "bad request" }, { status: 400 });
  if (!(await liveRoom(code))) return Response.json({ error: "Code expired or unknown" }, { status: 404 });
  const rows = await rest(`flit_signals?code=eq.${code}&id=gt.${after}&from_id=neq.${me}&or=(to_id.is.null,to_id.eq.${me})&order=id&select=id,from_id,payload`);
  return Response.json({ signals: rows });
}
