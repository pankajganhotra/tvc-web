import { type Ctx, type GameModule, HOST, shuffle } from "../game";
import { fail, OK, type Res } from "../protocol";

// Fun points only. No stakes, no entry fee, no cash prizes anywhere.
export type Ticket = number[][]; // 3 rows x 9 columns, 0 = blank
export const CLAIMS = ["early5", "top", "middle", "bottom", "full"] as const;
export type Claim = (typeof CLAIMS)[number];
export const CLAIM_LABEL: Record<Claim, string> = { early5: "Early Five", top: "Top Line", middle: "Middle Line", bottom: "Bottom Line", full: "Full House" };
export const CLAIM_POINTS: Record<Claim, number> = { early5: 100, top: 150, middle: 150, bottom: 150, full: 300 };
export const WRONG_CLAIM = -25;
export const CLOSE_MS = 15_000;
export const PACE_MIN = 2_000, PACE_MAX = 20_000, PACE_DEFAULT = 6_000;

/** 3x9 ticket: 15 numbers, 5 per row, 1 to 3 per column, column c holds the c-th decade, ascending down the column. */
export function makeTicket(rand: () => number): Ticket {
  for (let attempt = 0; attempt < 500; attempt++) {
    const counts = Array(9).fill(1);
    for (let left = 6; left > 0; ) { const c = Math.floor(rand() * 9); if (counts[c] < 3) { counts[c]++; left--; } }
    const rowLeft = [5, 5, 5];
    const cells: boolean[][] = [[], [], []].map(() => Array(9).fill(false));
    let ok = true;
    // fullest columns first so the tight ones are placed while rows still have room
    for (const c of shuffle([...Array(9).keys()], rand).sort((a, b) => counts[b] - counts[a])) {
      const rows = shuffle([0, 1, 2], rand).sort((a, b) => rowLeft[b] - rowLeft[a]).slice(0, counts[c]);
      if (rows.some((r) => rowLeft[r] === 0)) { ok = false; break; }
      for (const r of rows) { cells[r][c] = true; rowLeft[r]--; }
    }
    if (!ok || rowLeft.some((n) => n !== 0)) continue;
    const t: Ticket = [Array(9).fill(0), Array(9).fill(0), Array(9).fill(0)];
    for (let c = 0; c < 9; c++) {
      const lo = c === 0 ? 1 : c * 10, hi = c === 8 ? 90 : c * 10 + 9;
      const pool = shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), rand).slice(0, counts[c]).sort((a, b) => a - b);
      let k = 0;
      for (let r = 0; r < 3; r++) if (cells[r][c]) t[r][c] = pool[k++];
    }
    return t;
  }
  throw new Error("ticket generation failed");
}

/** Does `ticket` earn `claim` given the numbers called so far? Marks the player made are never consulted. */
export function checkClaim(ticket: Ticket, called: ReadonlySet<number>, claim: Claim): boolean {
  const nums = (rows: number[][]) => rows.flat().filter((n) => n > 0);
  switch (claim) {
    case "early5": return nums(ticket).filter((n) => called.has(n)).length >= 5;
    case "top": return nums([ticket[0]]).every((n) => called.has(n));
    case "middle": return nums([ticket[1]]).every((n) => called.has(n));
    case "bottom": return nums([ticket[2]]).every((n) => called.has(n));
    case "full": return nums(ticket).every((n) => called.has(n));
  }
}

export type TambolaState = {
  tickets: Record<string, Ticket>; seq: number[]; called: number[];
  paceMs: number; nextAt: number; closeAt: number; paused: boolean; ended: boolean;
  winners: Partial<Record<Claim, string>>; points: Record<string, number>;
  notice: Record<string, string>; rev: number;
};

function callNext(s: TambolaState, now: number) {
  if (s.called.length >= 90) return;
  s.called.push(s.seq[s.called.length]);
  s.nextAt = now + s.paceMs; s.rev++;
  if (s.called.length >= 90) s.closeAt = now + CLOSE_MS; // last chance to claim
}

export const tambola: GameModule<TambolaState> = {
  id: "tambola", title: "Tambola", minPlayers: 1, maxPlayers: 12,
  blurb: "A ticket on every phone, numbers called on the big screen. Shout Full House for fun points.",
  setup(ctx) {
    const tickets: Record<string, Ticket> = {}, points: Record<string, number> = {};
    for (const p of ctx.players) { tickets[p.id] = makeTicket(ctx.rand); points[p.id] = 0; }
    return {
      tickets, seq: shuffle(Array.from({ length: 90 }, (_, i) => i + 1), ctx.rand), called: [],
      paceMs: PACE_DEFAULT, nextAt: ctx.now + 3_000, closeAt: 0, paused: false, ended: false,
      winners: {}, points, notice: {}, rev: 0,
    };
  },
  onIntent(s, from, i, ctx): Res {
    if (from === HOST) {
      switch (i.k) {
        case "pace": {
          if (typeof i.ms !== "number" || !Number.isFinite(i.ms)) return fail("bad message");
          s.paceMs = Math.min(PACE_MAX, Math.max(PACE_MIN, Math.round(i.ms))); s.rev++; return OK;
        }
        case "pause": s.paused = true; s.rev++; return OK;
        case "resume": s.paused = false; s.nextAt = ctx.now + s.paceMs; s.rev++; return OK;
        case "call": if (!s.ended) callNext(s, ctx.now); return OK;
        case "end": s.ended = true; s.rev++; return OK;
      }
      return fail("bad message");
    }
    if (i.k !== "claim") return fail("bad message");
    const ticket = s.tickets[from];
    if (!ticket) return fail("Not in this game");
    if (s.ended) return fail("The game is over");
    const claim = CLAIMS.find((c) => c === i.claim);
    if (!claim) return fail("bad message");
    const nameOf = (id: string) => ctx.players.find((p) => p.id === id)?.name ?? "someone";
    const taken = s.winners[claim];
    if (taken) { s.notice[from] = `${CLAIM_LABEL[claim]} already went to ${nameOf(taken)}.`; s.rev++; return OK; }
    if (checkClaim(ticket, new Set(s.called), claim)) {
      s.winners[claim] = from;
      s.points[from] += CLAIM_POINTS[claim];
      s.notice[from] = `Yes! ${CLAIM_LABEL[claim]} is yours. +${CLAIM_POINTS[claim]}`;
      if (claim === "full") s.ended = true;
    } else {
      s.points[from] = Math.max(0, s.points[from] + WRONG_CLAIM);
      s.notice[from] = `Not yet. ${CLAIM_LABEL[claim]} needs more numbers called. ${WRONG_CLAIM}`;
    }
    s.rev++;
    return OK;
  },
  tick(s, ctx) {
    if (s.ended) return;
    if (s.called.length >= 90) { if (ctx.now >= s.closeAt) { s.ended = true; s.rev++; } }
    else if (!s.paused && ctx.now >= s.nextAt) callNext(s, ctx.now);
  },
  view(s, who, ctx) {
    const name = (id: string) => ctx.players.find((p) => p.id === id)?.name ?? "?";
    const base = {
      game: "tambola", called: s.called, last: s.called[s.called.length - 1] ?? null, paceMs: s.paceMs,
      nextAt: s.paused || s.ended || s.called.length >= 90 ? null : s.nextAt, paused: s.paused, ended: s.ended, rev: s.rev,
      winners: Object.fromEntries(CLAIMS.map((c) => [c, s.winners[c] ? name(s.winners[c]!) : null])),
    };
    if (who === HOST) return base;
    return { ...base, ticket: s.tickets[who], notice: s.notice[who] ?? "", points: s.points[who] ?? 0 };
  },
  score: (s) => ({ ...s.points }),
  done: (s) => s.ended,
};
