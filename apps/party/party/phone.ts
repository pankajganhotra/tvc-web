// Phone side: joins a room, sends intents, receives its private views.
import { ch, type Down } from "./protocol";
import type { Transport } from "./transport";

export class Phone {
  online = false;
  joined = false;
  pid = "";
  private viewCb: (v: unknown) => void = () => {};
  private errCb: (e: string) => void = () => {};
  private stateCb: () => void = () => {};
  private timer?: ReturnType<typeof setInterval>;

  constructor(private code: string, private name: string, readonly token: string, private t: Transport) {}
  onView(f: (v: unknown) => void) { this.viewCb = f; }
  onError(f: (e: string) => void) { this.errCb = f; }
  onState(f: () => void) { this.stateCb = f; }

  async connect() {
    // listen first so the reply to our join is never missed
    await this.t.join(ch.down(this.code, this.token), (m) => this.onDown(m));
    await this.t.join(ch.up(this.code, this.token), () => {});
    await this.t.join(ch.host(this.code), () => {});
    this.t.onStatus((o) => { this.online = o; if (o && this.joined) this.sendJoin(); this.stateCb(); });
    this.sendJoin();
    let tries = 0;
    this.timer = setInterval(() => { if (this.joined || ++tries > 8) return clearInterval(this.timer); this.sendJoin(); }, 2_000);
  }

  private sendJoin() { this.t.send(ch.host(this.code), { v: 1, room: this.code, t: "join", token: this.token, name: this.name }); }

  private onDown(raw: unknown) {
    const m = raw as Down;
    if (!m || typeof m !== "object" || m.room !== this.code || m.v !== 1) return;
    if (m.t === "joined") { this.joined = true; clearInterval(this.timer); this.pid = m.pid; this.t.track(ch.host(this.code), { pid: m.pid }); this.stateCb(); }
    else if (m.t === "view") this.viewCb(m.view);
    else if (m.t === "err" && typeof m.error === "string") this.errCb(m.error.slice(0, 120));
  }

  send(i: Record<string, unknown>) { this.t.send(ch.up(this.code, this.token), { v: 1, room: this.code, t: "i", i }); }
  close() { clearInterval(this.timer); this.t.close(); }
}
