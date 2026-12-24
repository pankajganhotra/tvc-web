import { createRoom, Game, type Deps, type State } from "../engine/game";
import { PROMPTS } from "../engine/prompts";

export interface Env {
  ROOMS: DurableObjectNamespace;
  STATS: DurableObjectNamespace;
  STATS_TOKEN: string;
}
const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type", "access-control-allow-methods": "GET,POST,OPTIONS" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json", ...CORS } });
const EVENTS = new Set(["game_started", "round_done", "game_finished", "play_again", "pack_interest"]);
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";

const statsStub = (env: Env) => env.STATS.get(env.STATS.idFromName("global"));
async function count(env: Env, name: string, pack?: string) {
  await statsStub(env).fetch("https://stats/inc", { method: "POST", body: JSON.stringify({ name, pack }) });
}

/** Anonymous counters. One singleton DO = atomic increments, no KV needed. */
export class Stats implements DurableObject {
  constructor(private ctx: DurableObjectState) {}
  async fetch(req: Request): Promise<Response> {
    const s = this.ctx.storage;
    if (new URL(req.url).pathname === "/inc") {
      const { name, pack } = (await req.json()) as { name: string; pack?: string };
      const day = new Date().toISOString().slice(0, 10);
      for (const k of [`c:${name}`, `d:${day}:${name}`, ...(pack ? [`p:${name}:${pack.slice(0, 40)}`] : [])]) {
        await s.put(k, ((await s.get<number>(k)) ?? 0) + 1);
      }
      return new Response("ok");
    }
    return Response.json(Object.fromEntries(await s.list<number>()));
  }
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (url.pathname === "/rooms" && req.method === "POST") {
      for (let i = 0; i < 20; i++) {
        const code = Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join("");
        const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
        const r = await stub.fetch("https://room/init", { method: "POST", body: code });
        if (r.ok) return json(await r.json());
      }
      return json({ error: "no free code" }, 503);
    }
    if (url.pathname === "/event" && req.method === "POST") {
      const b = (await req.json().catch(() => ({}))) as { name?: string; pack?: string };
      if (!b.name || !EVENTS.has(b.name)) return json({ error: "bad event" }, 400);
      await count(env, b.name, typeof b.pack === "string" ? b.pack : undefined);
      return json({ ok: true });
    }
    if (url.pathname === "/stats") {
      if (!env.STATS_TOKEN || url.searchParams.get("token") !== env.STATS_TOKEN) return json({ error: "forbidden" }, 403);
      return json(await (await statsStub(env).fetch("https://stats/all")).json());
    }
    const m = url.pathname.match(/^\/ws\/([A-Za-z]{4})$/);
    if (m && req.headers.get("upgrade") === "websocket") {
      return env.ROOMS.get(env.ROOMS.idFromName(m[1].toUpperCase())).fetch(req);
    }
    return json({ ok: true, service: "tamasha-party" });
  },
};

type Att = { role: "host" | "player"; pid: string | null };
type Msg = { t: string; [k: string]: unknown };

export class Room implements DurableObject {
  private g: Game | null = null;
  constructor(private ctx: DurableObjectState, private env: Env) {}

  private deps = (): Deps => ({ now: Date.now(), rand: Math.random, id: () => crypto.randomUUID().replace(/-/g, "").slice(0, 16) });
  private async load() {
    if (!this.g) {
      const s = await this.ctx.storage.get<State>("s");
      if (s) this.g = new Game(s, PROMPTS);
    }
    return this.g;
  }
  private connected() {
    const set = new Set<string>();
    for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment() as Att | null; if (a?.pid) set.add(a.pid); }
    return set;
  }
  private async save() {
    const g = this.g!;
    await this.ctx.storage.put("s", g.s);
    for (const e of g.drainEvents()) this.ctx.waitUntil(count(this.env, e.name));
    if (g.s.deadline) await this.ctx.storage.setAlarm(g.s.deadline); else await this.ctx.storage.deleteAlarm();
    this.broadcast();
  }
  private broadcast() {
    const g = this.g!, conn = this.connected();
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment() as Att | null;
      if (!a) continue;
      try { ws.send(JSON.stringify({ t: "state", view: g.view(a.role, a.pid, conn) })); } catch { /* closed */ }
    }
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/init") {
      if (await this.load()) return new Response("taken", { status: 409 });
      const d = this.deps();
      this.g = new Game(createRoom(await req.text(), "friends", d), PROMPTS);
      await this.ctx.storage.put("s", this.g.s);
      return Response.json({ code: this.g.s.code, hostToken: this.g.s.hostToken });
    }
    if (!(await this.load())) return new Response("no such room", { status: 404 });
    const pair = new WebSocketPair();
    this.ctx.acceptWebSocket(pair[1]);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer) {
    const g = await this.load();
    if (!g || typeof raw !== "string") return;
    let m: Msg;
    try { m = JSON.parse(raw); } catch { return; }
    const d = this.deps();
    const err = (error: string) => ws.send(JSON.stringify({ t: "error", error }));
    let a = ws.deserializeAttachment() as Att | null;

    if (m.t === "hello") {
      if (m.role === "host") {
        if (m.token !== g.s.hostToken) return err("Not the host");
        a = { role: "host", pid: null };
      } else {
        const r = g.join(String(m.name ?? ""), typeof m.token === "string" ? m.token : undefined, d);
        if (!r.ok) return err(r.error);
        a = { role: "player", pid: r.playerId! };
        ws.send(JSON.stringify({ t: "joined", playerId: r.playerId, token: r.token }));
      }
      ws.serializeAttachment(a);
      await this.save();
      return;
    }
    if (!a) return err("Say hello first");

    let r: { ok: boolean; error?: string } = { ok: true };
    if (a.role === "host") {
      if (m.t === "start") r = g.start(d);
      else if (m.t === "next") r = g.next(d);
      else if (m.t === "again") r = g.again();
    } else if (a.pid) {
      if (m.t === "fake") r = g.submitFake(a.pid, String(m.text ?? ""));
      else if (m.t === "vote") r = g.vote(a.pid, String(m.id ?? ""));
      else if (m.t === "buzz") r = g.buzz(a.pid, d);
    }
    if (!r.ok) return err((r as { error: string }).error);
    g.settle(this.connected(), d);
    await this.save();
  }

  async webSocketClose(ws: WebSocket) { ws.close(); if (this.g) this.broadcast(); }
  async webSocketError() { if (this.g) this.broadcast(); }
  async alarm() {
    const g = await this.load();
    if (!g) return;
    g.tick(this.deps());
    await this.save();
  }
}
