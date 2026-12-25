import { randomInt } from "node:crypto";
import { ipHash, rest, sweep } from "@/lib/db";

const ALPHA = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // no 0/O/1/I/L
export async function POST(req: Request) {
  const ip = ipHash(req);
  void sweep();
  const since = new Date(Date.now() - 3600_000).toISOString();
  const recent = await rest(`flit_rooms?ip_hash=eq.${ip}&created_at=gte.${since}&select=code`);
  if (recent.length >= 20) return Response.json({ error: "Too many codes from this network. Try again in an hour." }, { status: 429 });
  for (let i = 0; i < 5; i++) {
    const code = Array.from({ length: 6 }, () => ALPHA[randomInt(ALPHA.length)]).join("");
    try {
      await rest("flit_rooms", { method: "POST", body: JSON.stringify({ code, ip_hash: ip }) });
      return Response.json({ code, ttl: 600 });
    } catch {}
  }
  return Response.json({ error: "Could not make a code" }, { status: 500 });
}
