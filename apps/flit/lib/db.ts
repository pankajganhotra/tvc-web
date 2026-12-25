import { createHash } from "node:crypto";

const url = () => process.env.FLIT_SUPABASE_URL!;
const key = () => process.env.FLIT_SUPABASE_KEY!;

export async function rest(path: string, init: RequestInit = {}) {
  const r = await fetch(`${url()}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    headers: { apikey: key(), Authorization: `Bearer ${key()}`, "Content-Type": "application/json", Prefer: "return=representation", ...init.headers },
  });
  if (!r.ok) throw new Error(`db ${r.status}`);
  return r.status === 204 ? null : r.json();
}

export const sweep = () => fetch(`${url()}/rest/v1/rpc/flit_sweep`, { method: "POST", headers: { apikey: key(), Authorization: `Bearer ${key()}`, "Content-Type": "application/json" }, body: "{}" }).catch(() => {});

export function ipHash(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "?";
  return createHash("sha256").update(ip + (process.env.FLIT_SALT ?? "flit")).digest("hex").slice(0, 24);
}
export const TTL_MS = 10 * 60 * 1000;
