// Transport = how messages move. Games never import this. Supabase today; swap the class to change.
import { RealtimeClient, type RealtimeChannel } from "@supabase/realtime-js";

export type Unsub = () => void;
export interface Transport {
  /** Join a channel and listen. Resolves once messages can flow. */
  join(channel: string, onMessage: (msg: unknown) => void): Promise<Unsub>;
  /** Send to a channel this transport has joined. */
  send(channel: string, msg: unknown): void;
  /** Presence: announce `state` on a joined channel (phones). */
  track(channel: string, state: Record<string, unknown>): void;
  /** Presence: call back with every announced state on a joined channel (host). */
  onPresence(channel: string, cb: (states: Record<string, unknown>[]) => void): void;
  onStatus(cb: (online: boolean) => void): void;
  close(): void;
}

/** In-process hub: tests, and the single-page demo. Messages are JSON-cloned and delivered async. */
export class MemoryHub {
  subs = new Map<string, Set<(m: unknown) => void>>();
  sent: { channel: string; msg: unknown }[] = [];
  deliver(channel: string, msg: unknown, from?: (m: unknown) => void) {
    this.sent.push({ channel, msg });
    const copy = JSON.parse(JSON.stringify(msg));
    for (const f of [...(this.subs.get(channel) ?? [])]) if (f !== from) queueMicrotask(() => f(JSON.parse(JSON.stringify(copy))));
  }
  transport(): Transport { return new MemoryTransport(this); }
}
class MemoryTransport implements Transport {
  private mine = new Map<string, (m: unknown) => void>();
  constructor(private hub: MemoryHub) {}
  async join(channel: string, onMessage: (m: unknown) => void) {
    const set = this.hub.subs.get(channel) ?? new Set();
    this.hub.subs.set(channel, set);
    set.add(onMessage); this.mine.set(channel, onMessage);
    return () => { set.delete(onMessage); this.mine.delete(channel); };
  }
  send(channel: string, msg: unknown) { this.hub.deliver(channel, msg, this.mine.get(channel)); }
  track() {}
  onPresence() {}
  onStatus(cb: (o: boolean) => void) { cb(true); }
  close() { for (const [c, f] of this.mine) this.hub.subs.get(c)?.delete(f); this.mine.clear(); }
}

/** Same-browser transport (BroadcastChannel). Used by the e2e test so it needs no network or secrets. */
export class LocalTransport implements Transport {
  private bc = new Map<string, BroadcastChannel>();
  async join(channel: string, onMessage: (m: unknown) => void) {
    const b = new BroadcastChannel(channel);
    b.onmessage = (e) => onMessage(e.data);
    this.bc.set(channel, b);
    return () => { b.close(); this.bc.delete(channel); };
  }
  send(channel: string, msg: unknown) { this.bc.get(channel)?.postMessage(msg); }
  track() {}
  onPresence() {}
  onStatus(cb: (o: boolean) => void) { cb(true); }
  close() { this.bc.forEach((b) => b.close()); this.bc.clear(); }
}

/** Supabase Realtime Broadcast + Presence. No tables, nothing stored. */
export class SupabaseTransport implements Transport {
  private client: RealtimeClient;
  private chans = new Map<string, RealtimeChannel>();
  private statusCb: ((o: boolean) => void)[] = [];
  private presenceCb = new Map<string, (s: Record<string, unknown>[]) => void>();
  constructor(url: string, anonKey: string) {
    this.client = new RealtimeClient(url.replace(/^http/, "ws").replace(/\/$/, "") + "/realtime/v1", {
      params: { apikey: anonKey, eventsPerSecond: 40 },
    });
    this.client.connect();
  }
  onStatus(cb: (o: boolean) => void) { this.statusCb.push(cb); }
  join(channel: string, onMessage: (m: unknown) => void): Promise<Unsub> {
    const ch = this.client.channel(channel, { config: { broadcast: { self: false, ack: false }, presence: { key: channel } } });
    ch.on("broadcast", { event: "m" }, (e: { payload: unknown }) => onMessage(e.payload));
    ch.on("presence", { event: "sync" }, () => this.presenceCb.get(channel)?.(Object.values(ch.presenceState()).flat() as Record<string, unknown>[]));
    this.chans.set(channel, ch);
    return new Promise((resolve, reject) => {
      ch.subscribe((status: string) => {
        if (status === "SUBSCRIBED") { this.statusCb.forEach((f) => f(true)); resolve(() => { this.chans.delete(channel); ch.unsubscribe(); }); }
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") { this.statusCb.forEach((f) => f(false)); reject(new Error(status)); }
        else if (status === "CLOSED") this.statusCb.forEach((f) => f(false));
      });
    });
  }
  send(channel: string, msg: unknown) { void this.chans.get(channel)?.send({ type: "broadcast", event: "m", payload: msg }); }
  track(channel: string, state: Record<string, unknown>) { void this.chans.get(channel)?.track(state); }
  onPresence(channel: string, cb: (s: Record<string, unknown>[]) => void) { this.presenceCb.set(channel, cb); }
  close() { this.chans.forEach((c) => c.unsubscribe()); this.chans.clear(); this.client.disconnect(); }
}

export function makeTransport(kind: string | null): Transport {
  if (kind === "local") return new LocalTransport();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Realtime is not configured");
  return new SupabaseTransport(url, key);
}
