// Wire protocol between host (authority) and phones. Pure, no I/O.
// Channels (all prefixed `party:`):
//   party:<ROOM>:h        phones -> host, join only (the one place a secret token is sent)
//   party:<ROOM>:u:<tok>  one phone -> host, intents
//   party:<ROOM>:d:<tok>  host -> one phone, private views
// Trust model: fun grade. Anyone subscribed to :h at the moment of a join sees that join's token.
// Nothing here may carry money or anything private beyond a game view.

export const PREFIX = "party:";
export const MAX_BYTES = 8_000;
export const ch = {
  host: (room: string) => `${PREFIX}${room}:h`,
  up: (room: string, token: string) => `${PREFIX}${room}:u:${token}`,
  down: (room: string, token: string) => `${PREFIX}${room}:d:${token}`,
};

export type Res = { ok: true } | { ok: false; error: string };
export const OK: Res = { ok: true };
export const fail = (error: string): { ok: false; error: string } => ({ ok: false, error });

export type Up =
  | { v: 1; room: string; t: "join"; token: string; name: string }
  | { v: 1; room: string; t: "i"; i: Record<string, unknown> };
export type Down =
  | { v: 1; room: string; t: "joined"; pid: string }
  | { v: 1; room: string; t: "view"; view: unknown }
  | { v: 1; room: string; t: "err"; error: string };

const ROOM = /^[A-Z]{4}$/;
const TOKEN = /^[A-Za-z0-9-]{16,64}$/;
export const isRoom = (s: unknown): s is string => typeof s === "string" && ROOM.test(s);
export const isToken = (s: unknown): s is string => typeof s === "string" && TOKEN.test(s);

export function cleanName(s: unknown): string {
  if (typeof s !== "string") return "";
  return s.replace(/[\u0000-\u001f\u007f<>&"'`]/g, "").replace(/\s+/g, " ").trim().slice(0, 16);
}

/** Validates one incoming message. Anything odd is rejected, never partially used. */
export function parseUp(raw: unknown, room: string): { ok: true; msg: Up } | { ok: false; error: string } {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return fail("bad message");
  let size = 0;
  try { size = JSON.stringify(raw).length; } catch { return fail("bad message"); }
  if (size > MAX_BYTES) return fail("too big");
  const m = raw as Record<string, unknown>;
  if (m.v !== 1) return fail("bad version");
  if (m.room !== room) return fail("wrong room");
  if (m.t === "join") {
    if (!isToken(m.token)) return fail("bad token");
    const name = cleanName(m.name);
    if (!name) return fail("Enter a name");
    return { ok: true, msg: { v: 1, room, t: "join", token: m.token, name } };
  }
  if (m.t === "i") {
    const i = m.i;
    if (typeof i !== "object" || i === null || Array.isArray(i)) return fail("bad message");
    if (typeof (i as Record<string, unknown>).k !== "string" || ((i as { k: string }).k.length > 16)) return fail("bad message");
    return { ok: true, msg: { v: 1, room, t: "i", i: i as Record<string, unknown> } };
  }
  return fail("bad message");
}

/** Token bucket per sender. */
export class Limiter {
  private b = new Map<string, { n: number; at: number }>();
  constructor(private cap = 40, private perSec = 30) {}
  allow(key: string, now: number): boolean {
    const x = this.b.get(key) ?? { n: this.cap, at: now };
    x.n = Math.min(this.cap, x.n + ((now - x.at) / 1000) * this.perSec);
    x.at = now;
    const ok = x.n >= 1;
    if (ok) x.n -= 1;
    this.b.set(key, x);
    return ok;
  }
}

export const randomToken = () => (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2).padEnd(20, "0"));
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
export function randomRoom(rand: () => number = Math.random): string {
  return Array.from({ length: 4 }, () => LETTERS[Math.floor(rand() * LETTERS.length)]).join("");
}
