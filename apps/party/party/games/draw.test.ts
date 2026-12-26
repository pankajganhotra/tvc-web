import { describe, expect, it } from "vitest";
import { HOST, type Ctx } from "../game";
import { seeded } from "../testkit";
import { DRAWER_PER_GUESS, DRAW_MS, GUESS_BASE, GUESS_SPEED, MAX_POINTS, REVEAL_MS, draw, guessPoints, mask, matchGuess } from "./draw";

const words = (p: string) => Array.from({ length: 10 }, (_, i) => `${p}word${i}`.replace(/\d/g, (d) => "abcdefghij"[+d]));
const theme = { id: "t", name: "t", tagline: "", tokens: {}, art: {}, audio: {}, draw: { words: { easy: words("e"), medium: words("m"), hard: words("h") } } };
const ctx = (now = 0, n = 4): Ctx => ({ now, rand: seeded(3), theme, players: Array.from({ length: n }, (_, i) => ({ id: "p" + (i + 1), name: "P" + (i + 1) })) });
const stroke = (over: Record<string, unknown> = {}) => ({ k: "stroke", c: 1, w: 2, p: [[10, 10], [20, 20]], ...over });

describe("guess matching", () => {
  it.each([
    ["Snowman", "snowman", true], ["  SNOW man ", "snowman", true], ["snowmn", "snowman", true], ["snowmann", "snowman", true],
    ["snowmen", "snowman", true], ["snowmxx", "snowman", false], ["sleigh", "snowman", false], ["", "snowman", false],
    ["elk", "elf", false], ["candy cane", "Candy Cane", true], ["candy kane", "candy cane", true],
  ])("%s vs %s = %s", (g, w, ok) => expect(matchGuess(g, w)).toBe(ok));
});

describe("scoring", () => {
  it("faster is worth more, between base and base+speed", () => {
    expect(guessPoints(0, 0, 1000)).toBe(GUESS_BASE + GUESS_SPEED);
    expect(guessPoints(500, 0, 1000)).toBe(GUESS_BASE + GUESS_SPEED / 2);
    expect(guessPoints(1000, 0, 1000)).toBe(GUESS_BASE);
    expect(guessPoints(5000, 0, 1000)).toBe(GUESS_BASE);
    expect(guessPoints(10_000, 0, 20_000)).toBeGreaterThan(guessPoints(15_000, 0, 20_000));
  });
  it("guessers get time-based points and the drawer gets a flat amount per correct guesser", () => {
    const c = ctx(0), s = draw.setup(c), d = s.order[0], [a, b] = s.order.filter((x) => x !== d);
    expect(draw.onIntent(s, a, { k: "guess", text: s.word }, ctx(DRAW_MS / 2)).ok).toBe(true);
    expect(draw.onIntent(s, b, { k: "guess", text: s.word }, ctx(DRAW_MS * 0.9)).ok).toBe(true);
    const sc = draw.score(s);
    expect(sc[a]).toBeGreaterThan(sc[b]);
    expect(sc[d]).toBe(2 * DRAWER_PER_GUESS);
  });
  it("a guess after getting it is refused and cannot score twice", () => {
    const s = draw.setup(ctx(0)), a = s.order.find((x) => x !== s.order[0])!;
    draw.onIntent(s, a, { k: "guess", text: s.word }, ctx(1000));
    const before = draw.score(s)[a];
    expect(draw.onIntent(s, a, { k: "guess", text: s.word }, ctx(2000)).ok).toBe(false);
    expect(draw.score(s)[a]).toBe(before);
  });
  it("the turn ends when everyone has it, scores are banked, and the drawer cannot guess", () => {
    const s = draw.setup(ctx(0));
    expect(draw.onIntent(s, s.order[0], { k: "guess", text: s.word }, ctx(1)).ok).toBe(false);
    for (const p of s.order.slice(1)) draw.onIntent(s, p, { k: "guess", text: s.word }, ctx(1000));
    expect(s.phase).toBe("reveal");
    const total = Object.values(draw.score(s)).reduce((x, y) => x + y, 0);
    draw.tick(s, ctx(1000 + REVEAL_MS)); // next turn starts
    expect(s.phase).toBe("draw");
    expect(Object.values(draw.score(s)).reduce((x, y) => x + y, 0)).toBe(total);
  });
});

describe("game flow", () => {
  it("rotates the drawer through every player once, then finishes", () => {
    const s = draw.setup(ctx(0));
    const drawers: string[] = [];
    let now = 0;
    while (!draw.done(s) && now < 20 * (DRAW_MS + REVEAL_MS)) {
      if (s.phase === "draw" && drawers[drawers.length - 1] !== s.order[s.turn]) drawers.push(s.order[s.turn]);
      now += 1000; draw.tick(s, ctx(now));
    }
    expect(draw.done(s)).toBe(true);
    expect(new Set(drawers).size).toBe(4);
    expect(drawers).toHaveLength(4);
  });
  it("shows a letter hint at half time and never earlier", () => {
    const s = draw.setup(ctx(0)), c0 = ctx(1000), c1 = ctx(DRAW_MS / 2 + 1);
    const g = s.order[1];
    const before = (draw.view(s, g, c0) as { mask: string }).mask;
    const after = (draw.view(s, g, c1) as { mask: string }).mask;
    expect(before).toBe(mask(s.word, null));
    expect(after).not.toBe(before);
    expect(after.replace(/[ _]/g, "")).toHaveLength(1);
  });
  it("only the drawer's own view carries the word before the reveal", () => {
    const c = ctx(0), s = draw.setup(c);
    expect(JSON.stringify(draw.view(s, s.order[0], c))).toContain(s.word);
    for (const p of s.order.slice(1)) expect(JSON.stringify(draw.view(s, p, c))).not.toContain(s.word);
    expect(JSON.stringify(draw.view(s, HOST, c))).not.toContain(`"word":"${s.word}"`);
  });
});

describe("draw intents are validated", () => {
  const setup = () => { const s = draw.setup(ctx(0)); return { s, d: s.order[0], g: s.order[1] }; };
  it("only the drawer may stroke or clear", () => {
    const { s, d, g } = setup();
    expect(draw.onIntent(s, g, stroke(), ctx()).ok).toBe(false);
    expect(draw.onIntent(s, g, { k: "clear" }, ctx()).ok).toBe(false);
    expect(draw.onIntent(s, d, stroke(), ctx()).ok).toBe(true);
    expect(s.strokes).toHaveLength(1);
  });
  it.each([
    ["colour out of range", { c: 99 }], ["width out of range", { w: 0 }], ["float point", { p: [[1.5, 2]] }], ["point out of canvas", { p: [[2000, 2]] }],
    ["empty points", { p: [] }], ["too many points", { p: Array.from({ length: 41 }, () => [1, 1]) }], ["not an array", { p: "x" }], ["triple point", { p: [[1, 2, 3]] }],
  ])("rejects a stroke with %s", (_n, over) => {
    const { s, d } = setup();
    expect(draw.onIntent(s, d, stroke(over), ctx()).ok).toBe(false);
    expect(s.strokes).toHaveLength(0);
  });
  it("caps the drawing", () => {
    const { s, d } = setup();
    let ok = 0;
    for (let i = 0; i < 1000; i++) if (draw.onIntent(s, d, stroke({ p: Array.from({ length: 40 }, () => [5, 5]) }), ctx()).ok) ok++;
    expect(s.pointCount).toBeLessThanOrEqual(MAX_POINTS);
    expect(ok).toBeLessThan(1000);
  });
  it("host skip is host-only", () => {
    const { s, d, g } = setup();
    expect(draw.onIntent(s, g, { k: "skip" }, ctx()).ok).toBe(false);
    expect(draw.onIntent(s, d, { k: "skip" }, ctx()).ok).toBe(false);
    expect(s.phase).toBe("draw");
    expect(draw.onIntent(s, HOST, { k: "skip" }, ctx()).ok).toBe(true);
    expect(s.phase).toBe("reveal");
  });
  it("wrong guesses go to the feed, trimmed", () => {
    const { s, g } = setup();
    draw.onIntent(s, g, { k: "guess", text: "  zzz   qqq " + "x".repeat(100) }, ctx());
    expect(s.feed).toHaveLength(1);
    expect(s.feed[0].text.length).toBeLessThanOrEqual(40);
  });
});
