import { beforeEach, describe, expect, it } from "vitest";
import { Evening } from "./evening";
import { ch, parseUp, randomRoom } from "./protocol";
import { Phone } from "./phone";
import { seeded } from "./testkit";
import { MemoryHub } from "./transport";
import type { Theme } from "./theme";

const W = (p: string) => Array.from({ length: 12 }, (_, i) => `${p}${"abcdefghijkl"[i]}${p}`);
const theme: Theme = { id: "t", name: "T", tagline: "", tokens: {}, art: {}, audio: {}, draw: { words: { easy: W("e"), medium: W("m"), hard: W("h") } } };
const flush = () => new Promise((r) => setTimeout(r, 0));
const CODE = "ABCD";
let clock = 0;
let hub: MemoryHub;

async function room(playlist: string[]) {
  hub = new MemoryHub();
  clock = 0;
  const ev = new Evening(CODE, playlist, theme, { now: () => clock, rand: seeded(11) }, hub.transport());
  await ev.open();
  return ev;
}
async function phone(name: string, code = CODE) {
  const token = `${name}-token-0123456789abcdef`;
  const p = new Phone(code, name, token, hub.transport());
  const views: Record<string, unknown>[] = [];
  const errs: string[] = [];
  p.onView((v) => views.push(v as Record<string, unknown>));
  p.onError((e) => errs.push(e));
  await p.connect();
  await flush(); await flush();
  return { p, views, errs, token };
}

describe("message validation", () => {
  const ok = { v: 1, room: CODE, t: "join", token: "a".repeat(20), name: "Asha" };
  it("accepts a good join and cleans the name", () => {
    const r = parseUp({ ...ok, name: "  <b>Asha</b>  \n" }, CODE);
    expect(r.ok && r.msg.t === "join" && r.msg.name).toBe("bAshab");
  });
  it.each([
    ["not an object", "hello"], ["null", null], ["array", [1]], ["wrong version", { ...ok, v: 2 }], ["wrong room", { ...ok, room: "ZZZZ" }],
    ["short token", { ...ok, token: "abc" }], ["token with slashes", { ...ok, token: "../../".padEnd(20, "a") }], ["empty name", { ...ok, name: " <> " }],
    ["unknown type", { ...ok, t: "admin" }], ["intent without kind", { v: 1, room: CODE, t: "i", i: {} }], ["intent kind too long", { v: 1, room: CODE, t: "i", i: { k: "x".repeat(40) } }],
    ["intent not an object", { v: 1, room: CODE, t: "i", i: "x" }], ["oversize", { v: 1, room: CODE, t: "i", i: { k: "guess", text: "x".repeat(9000) } }],
  ])("rejects %s", (_n, raw) => expect(parseUp(raw, CODE).ok).toBe(false));
  it("room codes are four capitals", () => expect(randomRoom(seeded(1))).toMatch(/^[A-Z]{4}$/));
  it("every channel carries the party: prefix", () => {
    expect([ch.host("ABCD"), ch.up("ABCD", "t"), ch.down("ABCD", "t")].every((c) => c.startsWith("party:"))).toBe(true);
  });
});

describe("room and roles", () => {
  let ev: Evening;
  beforeEach(async () => { ev = await room(["tambola", "draw"]); });

  it("a phone joins, is told its id, and sees a lobby view", async () => {
    const a = await phone("Asha");
    expect(a.p.joined).toBe(true);
    expect(ev.players.map((p) => p.name)).toEqual(["Asha"]);
    expect((a.views.at(-1) as { phase: string }).phase).toBe("lobby");
  });
  it("rejects a duplicate name with a friendly error", async () => {
    await phone("Asha");
    const dup = new Phone(CODE, "asha", "other-token-0123456789abcdef", hub.transport());
    const errs: string[] = []; dup.onError((e) => errs.push(e));
    await dup.connect(); await flush(); await flush();
    expect(errs).toContain("Name taken");
    expect(ev.players).toHaveLength(1);
  });
  it("wrong room code: nothing reaches the room", async () => {
    const t = hub.transport();
    await t.join(ch.host("WXYZ"), () => {});
    t.send(ch.host("WXYZ"), { v: 1, room: "WXYZ", t: "join", token: "x".repeat(20), name: "Eve" });
    const t2 = hub.transport();
    await t2.join(ch.host(CODE), () => {});
    t2.send(ch.host(CODE), { v: 1, room: "WXYZ", t: "join", token: "y".repeat(20), name: "Eve" }); // right channel, wrong room field
    await flush();
    expect(ev.players).toHaveLength(0);
    expect(ev.rejected["wrong room"]).toBe(1);
  });
  it("host-only intents sent by a player over the wire do nothing", async () => {
    const a = await phone("Asha");
    ev.hostIntent({ k: "start" });
    await flush();
    const sent = (i: Record<string, unknown>) => { a.p.send(i); return flush(); };
    const before = JSON.stringify(ev.snapshot().state);
    await sent({ k: "next" });
    await sent({ k: "start" });
    await sent({ k: "game", i: { k: "end" } });
    await sent({ k: "pause" });
    await sent({ k: "call" });
    await sent({ k: "end" });
    expect(ev.phase).toBe("playing");
    expect(JSON.stringify(ev.snapshot().state)).toBe(before);
    expect(ev.hostView().game).toMatchObject({ called: [], ended: false, paused: false });
  });
  it("a player cannot talk on the join channel as someone else, and unknown tokens are ignored", async () => {
    await phone("Asha");
    const t = hub.transport();
    await t.join(ch.up(CODE, "nobody-token-0123456789abcdef"), () => {});
    t.send(ch.up(CODE, "nobody-token-0123456789abcdef"), { v: 1, room: CODE, t: "i", i: { k: "claim", claim: "full" } });
    await t.join(ch.host(CODE), () => {});
    t.send(ch.host(CODE), { v: 1, room: CODE, t: "i", i: { k: "next" } }); // intents are not accepted on the join channel
    await flush();
    expect(ev.rejected["not an intent"]).toBe(1);
    expect(ev.phase).toBe("lobby");
  });
  it("bad messages are counted and change nothing", async () => {
    const a = await phone("Asha");
    const t = hub.transport();
    await t.join(ch.up(CODE, a.token), () => {});
    for (const bad of ["x", null, { v: 1 }, { v: 1, room: CODE, t: "i" }, { v: 1, room: CODE, t: "i", i: { k: "x".repeat(99) } }]) t.send(ch.up(CODE, a.token), bad);
    await flush();
    expect(Object.values(ev.rejected).reduce((x, y) => x + y, 0)).toBe(5);
    expect(ev.phase).toBe("lobby");
  });
  it("rate limits a flooding sender", async () => {
    const a = await phone("Asha");
    ev.hostIntent({ k: "start" });
    for (let i = 0; i < 200; i++) a.p.send({ k: "claim", claim: "full" });
    await flush();
    expect(ev.rejected.rate).toBeGreaterThan(100);
  });
  it("player A never receives player B's private state", async () => {
    const a = await phone("Asha"), b = await phone("Bo");
    ev.hostIntent({ k: "start" });
    await flush();
    const ticketOf = (v: unknown) => JSON.stringify((v as { game: { ticket: number[][] } }).game.ticket);
    const ta = ticketOf(a.views.at(-1)), tb = ticketOf(b.views.at(-1));
    expect(ta).not.toBe(tb);
    const everythingA = JSON.stringify(a.views), everythingB = JSON.stringify(b.views);
    expect(everythingA).not.toContain(tb);
    expect(everythingB).not.toContain(ta);
    for (const m of hub.sent) { // no message on A's private channel carries B's ticket
      if (m.channel === ch.down(CODE, a.token)) expect(JSON.stringify(m.msg)).not.toContain(tb);
    }
    expect(a.errs).toEqual([]);
  });
  it("a late joiner waits for the next game instead of breaking this one", async () => {
    await phone("Asha");
    ev.hostIntent({ k: "start" });
    const late = await phone("Late");
    expect((late.views.at(-1) as { waiting: boolean }).waiting).toBe(true);
    expect(ev.playerIntent("p2", { k: "claim", claim: "full" }).ok).toBe(false);
  });
});

describe("an evening", () => {
  it("runs two games with one running score and reaches the final table", async () => {
    const ev = await room(["tambola", "draw"]);
    const a = await phone("Asha"), b = await phone("Bo");
    expect(ev.hostIntent({ k: "start" }).ok).toBe(true);
    await flush();
    // tambola: Asha holds a true full house after every number is called
    ev.hostIntent({ k: "game", i: { k: "pace", ms: 2000 } });
    for (let i = 0; i < 90; i++) ev.hostIntent({ k: "game", i: { k: "call" } });
    a.p.send({ k: "claim", claim: "full" });
    await flush();
    ev.tick();
    expect(ev.phase).toBe("between");
    const asha = ev.hostView().players.find((p) => p.name === "Asha")!;
    expect(asha.total).toBe(300);
    // draw
    expect(ev.hostIntent({ k: "next" }).ok).toBe(true);
    expect(ev.phase).toBe("playing");
    const g = ev.hostView().game as { drawer: string };
    const mine = ev.players.find((p) => p.id === g.drawer)!;
    const other = ev.players.find((p) => p.id !== g.drawer)!;
    const word = (ev.snapshot().state as { word: string }).word;
    (other.name === "Asha" ? a : b).p.send({ k: "guess", text: word });
    await flush();
    expect(ev.hostView().players.find((p) => p.id === mine.id)!.live).toBeGreaterThan(0);
    for (let i = 0; i < 200 && ev.phase === "playing"; i++) { clock += 1000; ev.tick(); }
    expect(ev.phase).toBe("between");
    expect(ev.hostIntent({ k: "next" }).ok).toBe(true);
    expect(ev.phase).toBe("final");
    const final = ev.hostView().players;
    expect(final.find((p) => p.name === "Asha")!.total).toBeGreaterThanOrEqual(300);
  });
  it("needs the minimum players before starting", async () => {
    const ev = await room(["draw"]);
    await phone("Asha");
    expect(ev.hostIntent({ k: "start" }).ok).toBe(false);
    expect(ev.phase).toBe("lobby");
  });
  it("rejects an unknown game and survives a snapshot round trip", async () => {
    expect(() => new Evening(CODE, ["poker"], theme, { now: () => 0, rand: Math.random }, new MemoryHub().transport())).toThrow();
    const ev = await room(["tambola"]);
    await phone("Asha");
    ev.hostIntent({ k: "start" });
    const snap = ev.snapshot();
    const ev2 = new Evening(CODE, ["tambola"], theme, { now: () => 0, rand: Math.random }, new MemoryHub().transport());
    ev2.restore(snap);
    expect(ev2.phase).toBe("playing");
    expect(ev2.players[0].name).toBe("Asha");
    expect(JSON.stringify(ev2.playerView("p1"))).toBe(JSON.stringify(ev.playerView("p1")));
  });
});
