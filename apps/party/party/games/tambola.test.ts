import { describe, expect, it } from "vitest";
import { HOST, type Ctx } from "../game";
import { seeded } from "../testkit";
import { CLAIM_POINTS, WRONG_CLAIM, checkClaim, makeTicket, tambola, type Ticket } from "./tambola";

const theme = { id: "t", name: "t", tagline: "", tokens: {}, art: {}, audio: {}, draw: { words: { easy: [], medium: [], hard: [] } } };
const ctx = (now = 0, n = 3): Ctx => ({ now, rand: seeded(7), theme, players: Array.from({ length: n }, (_, i) => ({ id: "p" + (i + 1), name: "P" + (i + 1) })) });

describe("ticket generator", () => {
  it("keeps every invariant over 1000 seeds", () => {
    for (let seed = 1; seed <= 1000; seed++) {
      const t = makeTicket(seeded(seed));
      expect(t).toHaveLength(3);
      const all: number[] = [];
      for (const row of t) {
        expect(row).toHaveLength(9);
        expect(row.filter((n) => n > 0)).toHaveLength(5);
        all.push(...row.filter((n) => n > 0));
      }
      expect(all).toHaveLength(15);
      expect(new Set(all).size).toBe(15);
      for (let c = 0; c < 9; c++) {
        const lo = c === 0 ? 1 : c * 10, hi = c === 8 ? 90 : c * 10 + 9;
        const col = t.map((r) => r[c]).filter((n) => n > 0);
        expect(col.length).toBeGreaterThanOrEqual(1);
        expect(col.length).toBeLessThanOrEqual(3);
        col.forEach((n) => { expect(n).toBeGreaterThanOrEqual(lo); expect(n).toBeLessThanOrEqual(hi); });
        expect([...col].sort((a, b) => a - b)).toEqual(col); // ascending down the column
      }
    }
  });
  it("gives different tickets", () => {
    expect(JSON.stringify(makeTicket(seeded(1)))).not.toBe(JSON.stringify(makeTicket(seeded(2))));
  });
});

describe("claim check", () => {
  const t: Ticket = [[1, 0, 20, 0, 40, 0, 60, 0, 80], [0, 11, 0, 31, 0, 51, 0, 71, 0].map((n, i) => (i === 8 ? 85 : n)), [5, 15, 0, 0, 45, 0, 65, 0, 90]];
  const row = (i: number) => t[i].filter((n) => n > 0);
  it("early five needs five ticket numbers called", () => {
    expect(checkClaim(t, new Set([1, 20, 40, 60]), "early5")).toBe(false);
    expect(checkClaim(t, new Set([1, 20, 40, 60, 80, 99]), "early5")).toBe(true);
  });
  it("lines need every number of that row only", () => {
    const called = new Set(row(0));
    expect(checkClaim(t, called, "top")).toBe(true);
    expect(checkClaim(t, called, "middle")).toBe(false);
    expect(checkClaim(t, new Set(row(0).slice(1)), "top")).toBe(false);
  });
  it("full house needs all fifteen", () => {
    const all = new Set(t.flat().filter((n) => n > 0));
    expect(checkClaim(t, all, "full")).toBe(true);
    all.delete(90);
    expect(checkClaim(t, all, "full")).toBe(false);
  });
});

describe("tambola game", () => {
  function start() {
    const c = ctx(0);
    const s = tambola.setup(c);
    return { s, c };
  }
  function callAll(s: ReturnType<typeof start>["s"], upto: number) {
    for (let i = 0; i < upto; i++) tambola.onIntent(s, HOST, { k: "call" }, ctx(0));
  }
  it("calls 90 distinct numbers at the set pace", () => {
    const { s } = start();
    for (let t = 0; t <= 90 * 6000 + 20_000; t += 1000) tambola.tick(s, ctx(t));
    expect(s.called).toHaveLength(90);
    expect(new Set(s.called).size).toBe(90);
    expect(tambola.done(s)).toBe(true);
  });
  it("pauses and clamps pace", () => {
    const { s } = start();
    tambola.onIntent(s, HOST, { k: "pause" }, ctx(0));
    tambola.tick(s, ctx(100_000));
    expect(s.called).toHaveLength(0);
    tambola.onIntent(s, HOST, { k: "pace", ms: 1 }, ctx(0));
    expect(s.paceMs).toBe(2000);
  });
  it("a true claim scores once; the same claim again names the winner", () => {
    const { s } = start();
    const row = s.tickets.p1[0].filter((n) => n > 0);
    s.called = [...row];
    expect(tambola.onIntent(s, "p1", { k: "claim", claim: "top" }, ctx()).ok).toBe(true);
    expect(s.winners.top).toBe("p1");
    expect(s.points.p1).toBe(CLAIM_POINTS.top);
    s.called = [...row, ...s.tickets.p2[0]];
    tambola.onIntent(s, "p2", { k: "claim", claim: "top" }, ctx());
    expect(s.winners.top).toBe("p1");
    expect(s.points.p2).toBe(0);
    expect(s.notice.p2).toMatch(/already went to P1/);
  });
  it("a false claim costs a small fun penalty, floored at zero, and the claim stays open", () => {
    const { s } = start();
    s.points.p1 = 100;
    tambola.onIntent(s, "p1", { k: "claim", claim: "full" }, ctx());
    expect(s.points.p1).toBe(100 + WRONG_CLAIM);
    expect(s.winners.full).toBeUndefined();
    s.points.p1 = 10;
    tambola.onIntent(s, "p1", { k: "claim", claim: "full" }, ctx());
    expect(s.points.p1).toBe(0);
    expect(s.ended).toBe(false);
  });
  it("full house ends the game", () => {
    const { s } = start();
    s.called = s.tickets.p3.flat().filter((n) => n > 0);
    tambola.onIntent(s, "p3", { k: "claim", claim: "full" }, ctx());
    expect(tambola.done(s)).toBe(true);
  });
  it("rejects host-only intents from a player, unknown claims, and strangers", () => {
    const { s } = start();
    for (const k of ["pause", "resume", "call", "end", "pace"]) expect(tambola.onIntent(s, "p1", { k }, ctx()).ok).toBe(false);
    expect(s.called).toHaveLength(0);
    expect(tambola.onIntent(s, "p1", { k: "claim", claim: "jackpot" }, ctx()).ok).toBe(false);
    expect(tambola.onIntent(s, "ghost", { k: "claim", claim: "top" }, ctx()).ok).toBe(false);
  });
  it("a phone view holds only that player's ticket", () => {
    const { s, c } = start();
    const v1 = JSON.stringify(tambola.view(s, "p1", c));
    expect(v1).toContain(JSON.stringify(s.tickets.p1));
    expect(v1).not.toContain(JSON.stringify(s.tickets.p2));
    expect(JSON.stringify(tambola.view(s, HOST, c))).not.toContain("ticket");
  });
  it("after the 90th number there is a short window to claim, then the game closes", () => {
    const { s } = start();
    callAll(s, 95);
    expect(s.called).toHaveLength(90);
    expect(s.ended).toBe(false);
    s.called = s.tickets.p1.flat().filter((n) => n > 0);
    expect(tambola.onIntent(s, "p1", { k: "claim", claim: "full" }, ctx()).ok).toBe(true);
    expect(s.winners.full).toBe("p1");
    const t = start();
    callAll(t.s, 90);
    tambola.tick(t.s, ctx(1_000_000));
    expect(tambola.done(t.s)).toBe(true);
  });
});
