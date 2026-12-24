import { describe, expect, it } from "vitest";
import { createRoom, Game, POINTS, type Deps, type Prompt } from "./game";

const prompts: Prompt[] = [1, 2, 3, 4].map((i) => ({ id: "p" + i, mode: "friends", pack: "t", prompt: "Q" + i, answer: "Real" + i }));
let n = 0;
const mk = (now = 0): Deps => ({ now, rand: () => 0.3, id: () => "id" + n++ });
function room(count = 3) {
  const g = new Game(createRoom("ABCD", "friends", mk()), prompts);
  const ids = Array.from({ length: count }, (_, i) => {
    const r = g.join("P" + i, undefined, mk());
    if (!r.ok) throw new Error(r.error);
    return r.playerId!;
  });
  return { g, ids, all: new Set(ids) };
}
const optOf = (g: Game, text: string) => g.s.options.find((o) => o.text === text)!;

describe("lobby", () => {
  it("rejects dup names, blank names, and enforces min/max", () => {
    const { g } = room(2);
    expect(g.join("p0", undefined, mk())).toMatchObject({ ok: false });
    expect(g.join("  ", undefined, mk())).toMatchObject({ ok: false });
    expect(g.start(mk())).toMatchObject({ ok: false });
    const big = room(12).g;
    expect(big.join("x", undefined, mk())).toMatchObject({ ok: false, error: "Room is full" });
  });
  it("rejoins by token keeping score, even mid-game", () => {
    const { g, ids } = room();
    const tok = g.s.players[0].token;
    g.start(mk());
    g.s.players[0].score = 700;
    const r = g.join("", tok, mk());
    expect(r).toMatchObject({ ok: true, playerId: ids[0] });
    expect(g.s.players[0].score).toBe(700);
    expect(g.join("New", undefined, mk())).toMatchObject({ ok: false });
  });
});

describe("bluff and vote", () => {
  it("hides the truth, blocks own vote, scores fool and truth", () => {
    const { g, ids, all } = room();
    g.start(mk(0));
    expect(g.s.phase).toBe("bluff");
    const real = g.s.prompt!.answer;
    expect(g.submitFake(ids[0], real.toUpperCase())).toMatchObject({ ok: false });
    expect(g.submitFake(ids[0], "Apple")).toMatchObject({ ok: true });
    expect(g.submitFake(ids[1], "apple!")).toMatchObject({ ok: false }); // dup
    g.submitFake(ids[1], "Banana");
    expect(JSON.stringify(g.view("player", ids[0], all))).not.toContain(real);
    g.settle(all, mk(1)); // p2 hasn't answered
    expect(g.s.phase).toBe("bluff");
    g.submitFake(ids[2], "Cherry");
    g.settle(all, mk(1));
    expect(g.s.phase).toBe("vote");
    expect(g.s.options).toHaveLength(4);
    const apple = optOf(g, "Apple"), banana = optOf(g, "Banana"), truth = optOf(g, real);
    expect(g.vote(ids[0], apple.id)).toMatchObject({ ok: false });
    expect(g.view("player", ids[0], all).options.find((o) => o.id === apple.id)).toMatchObject({ mine: true });
    g.vote(ids[0], banana.id); g.vote(ids[1], truth.id); g.vote(ids[2], banana.id);
    g.settle(all, mk(2));
    expect(g.s.phase).toBe("reveal");
    const sc = Object.fromEntries(g.s.players.map((p) => [p.name, p.score]));
    expect(sc).toEqual({ P0: 0, P1: POINTS.truth + 2 * POINTS.fool, P2: 0 });
    expect(g.s.result!.options.find((o) => o.text === "Banana")).toMatchObject({ authors: ["P1"], voters: ["P0", "P2"] });
  });
  it("advances on deadlines and tolerates silence", () => {
    const { g, ids } = room();
    g.start(mk(0));
    g.tick(mk(1000)); expect(g.s.phase).toBe("bluff");
    g.tick(mk(g.s.mode.bluffMs)); expect(g.s.phase).toBe("vote");
    expect(g.s.options).toHaveLength(1);
    g.tick(mk(g.s.deadline!));
    expect(g.s.phase).toBe("reveal");
    expect(g.s.players.every((p) => p.score === 0)).toBe(true);
    expect(ids).toHaveLength(3);
  });
  it("disconnected players do not hold up settle", () => {
    const { g, ids } = room();
    g.start(mk(0));
    const live = new Set([ids[0], ids[1]]);
    g.submitFake(ids[0], "A"); g.submitFake(ids[1], "B");
    g.settle(live, mk(1));
    expect(g.s.phase).toBe("vote");
  });
});

describe("full game", () => {
  it("rounds -> buzzer -> final -> play again, with events", () => {
    const { g, ids, all } = room();
    g.start(mk(0));
    for (let r = 1; r <= 3; r++) {
      expect(g.s.round).toBe(r);
      g.tick(mk(1e9)); g.tick(mk(2e9));
      expect(g.s.phase).toBe("reveal");
      g.next(mk(0));
    }
    expect(g.s.phase).toBe("buzzer");
    expect(g.view("host", null, all).answer).toBeNull();
    expect(g.buzz(ids[1], mk(5))).toMatchObject({ ok: true });
    expect(g.buzz(ids[2], mk(6))).toMatchObject({ ok: false });
    expect(g.s.players[1].score).toBe(POINTS.buzz);
    expect(g.view("host", null, all).answer).not.toBeNull();
    g.next(mk(0));
    expect(g.s.phase).toBe("final");
    g.again();
    expect(g.s.phase).toBe("lobby");
    expect(g.s.players).toHaveLength(3);
    expect(g.drainEvents().map((e) => e.name)).toEqual(["game_started", "round_done", "round_done", "round_done", "game_finished", "play_again"]);
    g.start(mk(0));
    expect(g.s.players.every((p) => p.score === 0)).toBe(true);
  });
});
