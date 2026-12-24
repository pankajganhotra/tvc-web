// Mode-agnostic room state machine. Pure: no I/O, time and randomness are injected.
// A mode is just a ModeConfig; couples/streamer add configs, not engine code.

export type Phase = "lobby" | "bluff" | "vote" | "reveal" | "buzzer" | "final";
export type Prompt = { id: string; mode: string; pack: string; prompt: string; answer: string };
export type ModeConfig = {
  id: string; minPlayers: number; maxPlayers: number; rounds: number;
  bluffMs: number; voteMs: number; buzzerMs: number; buzzer: boolean;
};
export const MODES: Record<string, ModeConfig> = {
  friends: { id: "friends", minPlayers: 3, maxPlayers: 12, rounds: 3, bluffMs: 45_000, voteMs: 30_000, buzzerMs: 20_000, buzzer: true },
};
export const POINTS = { fool: 500, truth: 1000, buzz: 1000 };

export type Player = { id: string; token: string; name: string; score: number };
export type Option = { id: string; text: string; real: boolean; authors: string[] };
export type RoundResult = {
  options: { id: string; text: string; real: boolean; authors: string[]; voters: string[] }[];
  gained: Record<string, number>;
};
export type State = {
  code: string; mode: ModeConfig; hostToken: string; phase: Phase;
  players: Player[]; deck: Prompt[]; round: number; prompt: Prompt | null;
  fakes: Record<string, string>; options: Option[]; votes: Record<string, string>;
  result: RoundResult | null; buzz: { playerId: string; at: number } | null;
  deadline: number | null; games: number;
};
export type Deps = { now: number; rand: () => number; id: () => string };
export type Res = { ok: true; playerId?: string; token?: string } | { ok: false; error: string };
const fail = (error: string): Res => ({ ok: false, error });
const OK: Res = { ok: true };

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
export function shuffle<T>(a: T[], rand: () => number): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

export function createRoom(code: string, modeId: string, d: Deps): State {
  const mode = MODES[modeId];
  if (!mode) throw new Error("unknown mode " + modeId);
  return {
    code, mode, hostToken: d.id(), phase: "lobby", players: [], deck: [], round: 0, prompt: null,
    fakes: {}, options: [], votes: {}, result: null, buzz: null, deadline: null, games: 0,
  };
}

export class Game {
  events: { name: string; pack?: string }[] = [];
  constructor(public s: State, private prompts: Prompt[]) {}
  drainEvents() { const e = this.events; this.events = []; return e; }
  private byId = (id: string) => this.s.players.find((p) => p.id === id);

  join(name: string, token: string | undefined, d: Deps): Res {
    if (token) {
      const p = this.s.players.find((x) => x.token === token);
      if (p) return { ok: true, playerId: p.id, token: p.token };
    }
    const n = name.trim().replace(/\s+/g, " ").slice(0, 16);
    if (!n) return fail("Enter a name");
    if (this.s.phase !== "lobby") return fail("Game already started");
    if (this.s.players.length >= this.s.mode.maxPlayers) return fail("Room is full");
    if (this.s.players.some((p) => p.name.toLowerCase() === n.toLowerCase())) return fail("Name taken");
    const p: Player = { id: d.id(), token: d.id(), name: n, score: 0 };
    this.s.players.push(p);
    return { ok: true, playerId: p.id, token: p.token };
  }

  start(d: Deps): Res {
    const { s } = this;
    if (s.phase !== "lobby") return fail("Already started");
    if (s.players.length < s.mode.minPlayers) return fail(`Need at least ${s.mode.minPlayers} players`);
    const pool = this.prompts.filter((p) => p.mode === s.mode.id);
    if (!pool.length) return fail("No prompts for this mode");
    s.deck = shuffle(pool, d.rand);
    s.round = 0;
    s.players.forEach((p) => (p.score = 0));
    s.games++;
    this.events.push({ name: "game_started" });
    this.beginRound(d);
    return OK;
  }

  private totalRounds() { return Math.min(this.s.mode.rounds, this.s.deck.length); }

  private beginRound(d: Deps) {
    const { s } = this;
    s.round++;
    s.prompt = s.deck[s.round - 1];
    s.fakes = {}; s.options = []; s.votes = {}; s.result = null; s.buzz = null;
    s.phase = "bluff";
    s.deadline = d.now + s.mode.bluffMs;
  }

  submitFake(pid: string, text: string): Res {
    const { s } = this;
    if (s.phase !== "bluff" || !this.byId(pid)) return fail("Not now");
    const t = text.trim().replace(/\s+/g, " ").slice(0, 40);
    if (!t) return fail("Type something");
    if (norm(t) === norm(s.prompt!.answer)) return fail("Too close to the truth. Try another");
    if (Object.entries(s.fakes).some(([k, v]) => k !== pid && norm(v) === norm(t))) return fail("Someone wrote that already");
    s.fakes[pid] = t;
    return OK;
  }

  vote(pid: string, optionId: string): Res {
    const { s } = this;
    if (s.phase !== "vote" || !this.byId(pid)) return fail("Not now");
    const o = s.options.find((x) => x.id === optionId);
    if (!o) return fail("Unknown option");
    if (o.authors.includes(pid)) return fail("Can't vote for your own");
    s.votes[pid] = optionId;
    return OK;
  }

  buzz(pid: string, d: Deps): Res {
    const { s } = this;
    if (s.phase !== "buzzer" || !this.byId(pid)) return fail("Not now");
    if (s.buzz) return fail("Too late");
    s.buzz = { playerId: pid, at: d.now };
    this.byId(pid)!.score += POINTS.buzz;
    s.deadline = null;
    return OK;
  }

  /** Host advances the game (reveal -> next round / buzzer / final; buzzer -> final). */
  next(d: Deps): Res {
    const { s } = this;
    if (s.phase === "reveal") {
      if (s.round < this.totalRounds()) this.beginRound(d);
      else if (s.mode.buzzer && s.deck[s.round]) this.beginBuzzer(d);
      else this.finish();
      return OK;
    }
    if (s.phase === "buzzer") { this.finish(); return OK; }
    return fail("Not now");
  }

  again(): Res {
    const { s } = this;
    if (s.phase !== "final") return fail("Not now");
    this.events.push({ name: "play_again" });
    s.phase = "lobby"; s.round = 0; s.prompt = null; s.result = null; s.buzz = null; s.deadline = null;
    s.fakes = {}; s.options = []; s.votes = {};
    return OK;
  }

  /** Called by the host's timer / DO alarm. Advances any phase whose deadline passed. */
  tick(d: Deps) {
    const { s } = this;
    if (s.deadline === null || d.now < s.deadline) return;
    if (s.phase === "bluff") this.beginVote(d);
    else if (s.phase === "vote") this.reveal();
    else if (s.phase === "buzzer") { s.deadline = null; }
  }

  /** Early advance when everyone has answered. Call after submitFake / vote. */
  settle(connected: Set<string>, d: Deps) {
    const { s } = this;
    const live = s.players.filter((p) => connected.has(p.id));
    if (s.phase === "bluff" && live.length && live.every((p) => s.fakes[p.id] !== undefined)) this.beginVote(d);
    else if (s.phase === "vote" && live.length && live.every((p) => s.votes[p.id] !== undefined)) this.reveal();
  }

  private beginVote(d: Deps) {
    const { s } = this;
    const opts: Option[] = [{ id: "", text: s.prompt!.answer, real: true, authors: [] }];
    for (const [pid, text] of Object.entries(s.fakes)) {
      const ex = opts.find((o) => !o.real && norm(o.text) === norm(text));
      if (ex) ex.authors.push(pid); else opts.push({ id: "", text, real: false, authors: [pid] });
    }
    s.options = shuffle(opts, d.rand).map((o, i) => ({ ...o, id: "o" + i }));
    s.votes = {};
    s.phase = "vote";
    s.deadline = d.now + s.mode.voteMs;
  }

  private reveal() {
    const { s } = this;
    const gained: Record<string, number> = {};
    const add = (pid: string, n: number) => (gained[pid] = (gained[pid] ?? 0) + n);
    for (const [voter, oid] of Object.entries(s.votes)) {
      const o = s.options.find((x) => x.id === oid)!;
      if (o.real) add(voter, POINTS.truth);
      else o.authors.forEach((a) => add(a, POINTS.fool));
    }
    for (const [pid, n] of Object.entries(gained)) this.byId(pid)!.score += n;
    s.result = {
      gained,
      options: s.options.map((o) => ({
        id: o.id, text: o.text, real: o.real,
        authors: o.authors.map((a) => this.byId(a)?.name ?? "?"),
        voters: Object.entries(s.votes).filter(([, v]) => v === o.id).map(([p]) => this.byId(p)?.name ?? "?"),
      })),
    };
    s.phase = "reveal";
    s.deadline = null;
    this.events.push({ name: "round_done" });
  }

  private beginBuzzer(d: Deps) {
    const { s } = this;
    s.prompt = s.deck[s.round]; // an unused prompt
    s.buzz = null; s.phase = "buzzer"; s.deadline = d.now + s.mode.buzzerMs;
  }

  private finish() {
    this.s.phase = "final"; this.s.deadline = null;
    this.events.push({ name: "game_finished" });
  }

  /** What each client may see. Never leaks the real answer or authors before reveal. */
  view(role: "host" | "player", pid: string | null, connected: Set<string>) {
    const { s } = this;
    const players = s.players.map((p) => ({ id: p.id, name: p.name, score: p.score, connected: connected.has(p.id), answered: s.phase === "bluff" ? s.fakes[p.id] !== undefined : s.phase === "vote" ? s.votes[p.id] !== undefined : false }));
    const showAnswer = s.phase === "reveal" || s.phase === "final" || (s.phase === "buzzer" && !!s.buzz);
    const base = {
      code: s.code, mode: s.mode.id, phase: s.phase, players, round: s.round, rounds: this.totalRounds(),
      minPlayers: s.mode.minPlayers, deadline: s.deadline, prompt: s.prompt ? { text: s.prompt.prompt, pack: s.prompt.pack } : null,
      answer: showAnswer && s.prompt ? s.prompt.answer : null, result: s.result,
      buzzWinner: s.buzz ? this.byId(s.buzz.playerId)?.name ?? null : null,
    };
    if (role === "host") {
      return { ...base, role, options: s.phase === "vote" ? s.options.map((o) => ({ id: o.id, text: o.text })) : [] };
    }
    return {
      ...base, role, me: pid,
      myFake: pid ? s.fakes[pid] ?? null : null,
      myVote: pid ? s.votes[pid] ?? null : null,
      options: s.phase === "vote" ? s.options.map((o) => ({ id: o.id, text: o.text, mine: !!pid && o.authors.includes(pid) })) : [],
    };
  }
}
