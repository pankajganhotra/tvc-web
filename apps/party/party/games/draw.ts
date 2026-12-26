import { type Ctx, type GameModule, HOST, shuffle } from "../game";
import { fail, OK, type Res } from "../protocol";
import { DIFFICULTIES } from "../theme";

export const DRAW_MS = 75_000;
export const REVEAL_MS = 6_000;
export const COLORS = 10; // palette size; the theme maps index -> colour on screen
export const MAX_POINTS = 8_000;
export const MAX_STROKES = 400;
export const GUESS_BASE = 100, GUESS_SPEED = 400, DRAWER_PER_GUESS = 100;

export type Stroke = { c: number; w: number; p: [number, number][] };
export type DrawState = {
  order: string[]; turn: number; phase: "draw" | "reveal" | "done";
  word: string; difficulty: string; used: string[];
  startAt: number; endAt: number; hintAt: number; hintIdx: number;
  strokes: Stroke[]; pointCount: number;
  guessed: Record<string, number>; // pid -> points
  feed: { who: string; text: string }[]; // recent wrong guesses, shown on screen
  total: Record<string, number>; rev: number;
};

const letters = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function lev(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** Case and spaces ignored; one wrong, missing or extra letter is fine for words of 4+ letters. */
export function matchGuess(guess: string, word: string): boolean {
  const g = letters(guess), w = letters(word);
  if (!g || !w) return false;
  if (g === w) return true;
  return w.length >= 4 && lev(g, w) <= 1;
}

export function guessPoints(now: number, startAt: number, endAt: number): number {
  const left = Math.max(0, Math.min(1, (endAt - now) / (endAt - startAt)));
  return GUESS_BASE + Math.round(GUESS_SPEED * left);
}

export function mask(word: string, revealIdx: number | null): string {
  let n = -1;
  return [...word].map((ch) => {
    if (!/[a-z0-9]/i.test(ch)) return ch;
    n++;
    return n === revealIdx ? ch.toUpperCase() : "_";
  }).join(" ");
}

function pickWord(s: DrawState, ctx: Ctx) {
  const d = DIFFICULTIES[s.turn % DIFFICULTIES.length];
  const all = ctx.theme.draw.words;
  let pool = all[d].filter((w) => !s.used.includes(w));
  if (!pool.length) pool = DIFFICULTIES.flatMap((k) => all[k]).filter((w) => !s.used.includes(w));
  if (!pool.length) pool = all[d];
  s.word = pool[Math.floor(ctx.rand() * pool.length)];
  s.difficulty = d;
  s.used.push(s.word);
  const idxs = [...letters(s.word)].map((_, i) => i);
  s.hintIdx = idxs[Math.floor(ctx.rand() * idxs.length)];
}

function beginTurn(s: DrawState, ctx: Ctx) {
  pickWord(s, ctx);
  s.phase = "draw"; s.startAt = ctx.now; s.endAt = ctx.now + DRAW_MS; s.hintAt = ctx.now + DRAW_MS / 2;
  s.strokes = []; s.pointCount = 0; s.guessed = {}; s.feed = []; s.rev++;
}

function endTurn(s: DrawState, ctx: Ctx) {
  const drawer = s.order[s.turn];
  for (const [pid, pts] of Object.entries(s.guessed)) {
    s.total[pid] = (s.total[pid] ?? 0) + pts;
    s.total[drawer] = (s.total[drawer] ?? 0) + DRAWER_PER_GUESS;
  }
  s.phase = "reveal"; s.endAt = ctx.now + REVEAL_MS; s.rev++;
}

const int = (n: unknown, lo: number, hi: number) => typeof n === "number" && Number.isInteger(n) && n >= lo && n <= hi;

function parseStroke(i: Record<string, unknown>): Stroke | null {
  if (!int(i.c, 0, COLORS - 1) || !int(i.w, 1, 4) || !Array.isArray(i.p) || i.p.length < 1 || i.p.length > 40) return null;
  const p: [number, number][] = [];
  for (const pt of i.p) {
    if (!Array.isArray(pt) || pt.length !== 2 || !int(pt[0], 0, 1000) || !int(pt[1], 0, 1000)) return null;
    p.push([pt[0], pt[1]]);
  }
  return { c: i.c as number, w: i.w as number, p };
}

export const draw: GameModule<DrawState> = {
  id: "draw", title: "Draw and guess", minPlayers: 2, maxPlayers: 12,
  blurb: "One draws on their phone, the rest guess on theirs. Faster guess, more points.",
  setup(ctx) {
    const s: DrawState = {
      order: shuffle(ctx.players.map((p) => p.id), ctx.rand), turn: 0, phase: "draw", word: "", difficulty: "", used: [],
      startAt: 0, endAt: 0, hintAt: 0, hintIdx: 0, strokes: [], pointCount: 0, guessed: {}, feed: [], total: {}, rev: 0,
    };
    ctx.players.forEach((p) => (s.total[p.id] = 0));
    beginTurn(s, ctx);
    return s;
  },
  onIntent(s, from, i, ctx): Res {
    const drawer = s.order[s.turn];
    if (from === HOST) {
      if (i.k === "skip" && s.phase === "draw") { endTurn(s, ctx); return OK; }
      return fail("bad message");
    }
    if (s.phase !== "draw") return fail("Not now");
    if (i.k === "stroke") {
      if (from !== drawer) return fail("Not your turn to draw");
      const st = parseStroke(i);
      if (!st) return fail("bad message");
      if (s.strokes.length >= MAX_STROKES || s.pointCount + st.p.length > MAX_POINTS) return fail("Canvas is full");
      s.strokes.push(st); s.pointCount += st.p.length; s.rev++;
      return OK;
    }
    if (i.k === "clear") {
      if (from !== drawer) return fail("Not your turn to draw");
      s.strokes = []; s.pointCount = 0; s.rev++;
      return OK;
    }
    if (i.k === "guess") {
      if (from === drawer) return fail("You are drawing");
      if (!s.order.includes(from)) return fail("Not in this game");
      if (s.guessed[from] !== undefined) return fail("You already got it");
      const text = typeof i.text === "string" ? i.text.replace(/\s+/g, " ").trim().slice(0, 40) : "";
      if (!text) return fail("Type a guess");
      if (matchGuess(text, s.word)) {
        s.guessed[from] = guessPoints(ctx.now, s.startAt, s.endAt);
        s.rev++;
        if (s.order.length - 1 === Object.keys(s.guessed).length) endTurn(s, ctx);
        return OK;
      }
      const who = ctx.players.find((p) => p.id === from)?.name ?? "?";
      s.feed = [...s.feed.slice(-7), { who, text }]; s.rev++;
      return OK;
    }
    return fail("bad message");
  },
  tick(s, ctx) {
    if (s.phase === "draw" && ctx.now >= s.endAt) endTurn(s, ctx);
    else if (s.phase === "reveal" && ctx.now >= s.endAt) {
      if (s.turn + 1 >= s.order.length) { s.phase = "done"; s.rev++; }
      else { s.turn++; beginTurn(s, ctx); }
    }
  },
  view(s, who, ctx) {
    const name = (id: string) => ctx.players.find((p) => p.id === id)?.name ?? "?";
    const drawer = s.order[s.turn];
    const hinted = s.phase === "draw" && ctx.now >= s.hintAt;
    const base = {
      game: "draw", phase: s.phase, turn: s.turn + 1, turns: s.order.length, drawer: drawer, drawerName: name(drawer),
      endAt: s.endAt, startAt: s.startAt, rev: s.rev,
      mask: s.phase === "reveal" ? s.word : mask(s.word, hinted ? s.hintIdx : null),
      guessedNames: Object.keys(s.guessed).map(name),
    };
    if (who === HOST) return { ...base, strokes: s.strokes, feed: s.feed, word: s.phase === "reveal" ? s.word : undefined, gained: s.phase === "reveal" ? gained(s, name) : undefined };
    if (who === drawer) return { ...base, role: "drawer", word: s.word, colors: COLORS };
    return { ...base, role: "guesser", got: s.guessed[who] ?? null, word: s.phase === "reveal" ? s.word : undefined };
  },
  score(s) {
    const live = { ...s.total };
    if (s.phase === "draw") {
      const drawer = s.order[s.turn];
      for (const [pid, pts] of Object.entries(s.guessed)) { live[pid] = (live[pid] ?? 0) + pts; live[drawer] = (live[drawer] ?? 0) + DRAWER_PER_GUESS; }
    }
    return live;
  },
  done: (s) => s.phase === "done",
};

function gained(s: DrawState, name: (id: string) => string) {
  return Object.entries(s.guessed).map(([pid, pts]) => ({ name: name(pid), pts }));
}
