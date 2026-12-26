// The Evening: the host-side authority. A playlist of games, one running score, players, and the message rules.
// Pure apart from the Transport it is given. Time and randomness are injected.
import { type Ctx, type GameModule, HOST } from "./game";
import { GAMES } from "./games";
import { ch, cleanName, fail, isToken, Limiter, OK, parseUp, type Down, type Res, type Up } from "./protocol";
import type { Theme } from "./theme";
import type { Transport } from "./transport";

export type EPlayer = { id: string; token: string; name: string; online: boolean };
export type Phase = "lobby" | "playing" | "between" | "final";
export type Deps = { now: () => number; rand: () => number };
export const MAX_PLAYERS = 12;

export type HostView = {
  code: string; phase: Phase; theme: string; index: number; playlist: { id: string; title: string }[];
  players: { id: string; name: string; online: boolean; total: number; live: number }[];
  game: unknown; finished: { id: string; title: string } | null; minPlayers: number; canStart: boolean;
};

export type Snapshot = {
  code: string; playlist: string[]; phase: Phase; index: number; players: EPlayer[]; totals: Record<string, number>;
  gamePlayers: string[]; state: unknown; seq: number;
};

export class Evening {
  players: EPlayer[] = [];
  phase: Phase = "lobby";
  index = 0;
  totals: Record<string, number> = {};
  gamePlayers: string[] = [];
  state: unknown = null;
  private seq = 0;
  private limiter = new Limiter();
  private last = new Map<string, string>();
  private unsubs: (() => void)[] = [];
  private downs = new Map<string, Promise<void>>();
  private listeners = new Set<() => void>();
  /** Counts of rejected messages by reason (logs carry no message text). */
  rejected: Record<string, number> = {};

  constructor(readonly code: string, readonly playlist: string[], private theme: Theme, private deps: Deps, private t: Transport) {
    if (!playlist.length || playlist.some((g) => !GAMES[g])) throw new Error("unknown game");
  }

  async open() {
    this.unsubs.push(await this.t.join(ch.host(this.code), (m) => this.onHostChannel(m)));
    this.t.onPresence(ch.host(this.code), (states) => {
      const online = new Set(states.map((s) => s.pid));
      this.players.forEach((p) => (p.online = online.has(p.id)));
      this.changed();
    });
    for (const p of this.players) await this.listenTo(p);
  }
  close() { this.unsubs.forEach((u) => u()); this.unsubs = []; this.t.close(); }
  subscribe(f: () => void) { this.listeners.add(f); return () => void this.listeners.delete(f); }
  private changed() { this.listeners.forEach((f) => f()); }

  private mod(): GameModule { return GAMES[this.playlist[this.index]]; }
  private ctx(): Ctx {
    const ids = new Set(this.gamePlayers);
    const players = this.players.filter((p) => ids.has(p.id)).map((p) => ({ id: p.id, name: p.name }));
    return { now: this.deps.now(), rand: this.deps.rand, theme: this.theme, players };
  }
  private reject(reason: string) { this.rejected[reason] = (this.rejected[reason] ?? 0) + 1; }

  // ---- network side: everything here comes from a phone and is untrusted
  private onHostChannel(raw: unknown) {
    const p = parseUp(raw, this.code);
    if (!p.ok) return this.reject(p.error);
    if (p.msg.t !== "join") return this.reject("not a join");
    void this.join(p.msg);
  }

  private async join(m: Extract<Up, { t: "join" }>) {
    const now = this.deps.now();
    if (!this.limiter.allow("join:" + m.token, now)) return this.reject("rate");
    let p = this.players.find((x) => x.token === m.token);
    if (!p) {
      if (this.players.length >= MAX_PLAYERS) return this.say(m.token, "Room is full");
      if (this.players.some((x) => x.name.toLowerCase() === m.name.toLowerCase())) return this.say(m.token, "Name taken");
      p = { id: "p" + (this.players.length + 1), token: m.token, name: m.name, online: true };
      this.players.push(p); this.totals[p.id] = 0;
      await this.listenTo(p);
    }
    p.online = true;
    await this.sendDown(p.token, { v: 1, room: this.code, t: "joined", pid: p.id });
    this.last.delete(p.id);
    this.changed();
    this.publish();
  }

  private async listenTo(p: EPlayer) {
    this.unsubs.push(await this.t.join(ch.up(this.code, p.token), (m) => this.onUp(p.token, m)));
    await this.ensureDown(p.token);
  }

  /** An intent from the phone that owns `token`. Never HOST: a player cannot reach host-only intents. */
  private onUp(token: string, raw: unknown) {
    const p = this.players.find((x) => x.token === token);
    if (!p) return this.reject("unknown sender");
    if (!this.limiter.allow(token, this.deps.now())) return this.reject("rate");
    const parsed = parseUp(raw, this.code);
    if (!parsed.ok) return this.reject(parsed.error);
    if (parsed.msg.t !== "i") return this.reject("not an intent");
    const r = this.playerIntent(p.id, parsed.msg.i);
    if (!r.ok) this.say(token, r.error);
    this.publish();
  }

  playerIntent(pid: string, intent: Record<string, unknown>): Res {
    if (this.phase !== "playing" || !this.gamePlayers.includes(pid)) { this.reject("not playing"); return fail("Not now"); }
    const r = this.mod().onIntent(this.state, pid, intent, this.ctx());
    if (!r.ok) this.reject("game: " + r.error);
    return r;
  }

  /** A channel must be joined before the host can send on it. */
  private ensureDown(token: string): Promise<void> {
    let j = this.downs.get(token);
    if (!j) {
      j = this.t.join(ch.down(this.code, token), () => {}).then((u) => { this.unsubs.push(u); });
      this.downs.set(token, j);
    }
    return j;
  }
  private async sendDown(token: string, msg: Down) {
    if (!isToken(token)) return;
    await this.ensureDown(token);
    this.t.send(ch.down(this.code, token), msg);
  }
  private say(token: string, error: string) { void this.sendDown(token, { v: 1, room: this.code, t: "err", error }); }

  // ---- host side: trusted, local calls only
  hostIntent(i: Record<string, unknown>): Res {
    switch (i.k) {
      case "start": return this.start();
      case "next": return this.next();
      case "game": {
        if (this.phase !== "playing") return fail("Not now");
        const r = this.mod().onIntent(this.state, HOST, (i.i ?? {}) as Record<string, unknown>, this.ctx());
        this.publish();
        return r;
      }
    }
    return fail("bad message");
  }

  private start(): Res {
    if (this.phase !== "lobby") return fail("Already started");
    return this.begin();
  }
  private begin(): Res {
    const mod = GAMES[this.playlist[this.index]];
    if (this.players.length < mod.minPlayers) return fail(`Need at least ${mod.minPlayers} player${mod.minPlayers > 1 ? "s" : ""}`);
    this.gamePlayers = this.players.map((p) => p.id);
    this.state = mod.setup(this.ctx());
    this.phase = "playing";
    this.last.clear();
    this.publish();
    return OK;
  }
  private next(): Res {
    if (this.phase !== "between") return fail("Not now");
    if (this.index + 1 >= this.playlist.length) { this.phase = "final"; this.publish(); return OK; }
    this.index++;
    return this.begin();
  }

  tick() {
    if (this.phase !== "playing") return;
    const m = this.mod();
    m.tick(this.state, this.ctx());
    if (m.done(this.state)) {
      for (const [id, pts] of Object.entries(m.score(this.state))) this.totals[id] = (this.totals[id] ?? 0) + pts;
      this.phase = "between";
    }
    this.publish();
  }

  // ---- views
  hostView(): HostView {
    const m = this.mod();
    const live = this.phase === "playing" ? m.score(this.state) : {};
    return {
      code: this.code, phase: this.phase, theme: this.theme.id, index: this.index,
      playlist: this.playlist.map((g) => ({ id: g, title: GAMES[g].title })),
      players: this.players.map((p) => ({ id: p.id, name: p.name, online: p.online, total: this.totals[p.id] ?? 0, live: live[p.id] ?? 0 })),
      game: this.phase === "playing" || this.phase === "between" ? m.view(this.state, HOST, this.ctx()) : null,
      finished: this.phase === "between" ? { id: m.id, title: m.title } : null,
      minPlayers: m.minPlayers, canStart: this.players.length >= m.minPlayers,
    };
  }

  playerView(pid: string): unknown {
    const me = this.players.find((p) => p.id === pid);
    const board = this.players.map((p) => ({ name: p.name, score: (this.totals[p.id] ?? 0) + (this.phase === "playing" && this.gamePlayers.includes(p.id) ? this.mod().score(this.state)[p.id] ?? 0 : 0) }))
      .sort((a, b) => b.score - a.score);
    const game = (this.phase === "playing" || this.phase === "between") && this.gamePlayers.includes(pid) ? this.mod().view(this.state, pid, this.ctx()) : null;
    return { phase: this.phase, name: me?.name, game, board, gameTitle: this.mod().title, waiting: this.phase === "playing" && !game };
  }

  /** Sends a phone its view if it changed since last time. */
  publish() {
    this.changed();
    for (const p of this.players) {
      const json = JSON.stringify(this.playerView(p.id));
      if (this.last.get(p.id) === json) continue;
      this.last.set(p.id, json);
      void this.sendDown(p.token, { v: 1, room: this.code, t: "view", view: JSON.parse(json) });
    }
    this.seq++;
  }

  // ---- reload resume (host tab refresh keeps the room)
  snapshot(): Snapshot {
    return JSON.parse(JSON.stringify({ code: this.code, playlist: this.playlist, phase: this.phase, index: this.index, players: this.players, totals: this.totals, gamePlayers: this.gamePlayers, state: this.state, seq: this.seq }));
  }
  restore(s: Snapshot) {
    if (s.code !== this.code) return;
    this.players = s.players.map((p) => ({ ...p, name: cleanName(p.name) || "Player", online: false }));
    this.phase = s.phase; this.index = Math.min(s.index, this.playlist.length - 1); this.totals = s.totals;
    this.gamePlayers = s.gamePlayers; this.state = s.state;
  }
}
