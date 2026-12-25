import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

export const ICE: RTCConfiguration = { iceServers: [{ urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }] };
const CHUNK = 64 * 1024, SLICE = 1024 * 1024, HIGH = 4 * 1024 * 1024;
export const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => (b % 36).toString(36)).join("");

export type Meta = { id: string; name: string; size: number };
export type Ev =
  | { k: "status"; text: string; tone: "info" | "ok" | "bad" }
  | { k: "route"; text: string }
  | { k: "incoming"; meta: Meta }
  | { k: "progress"; id: string; dir: "send" | "recv"; done: number; size: number }
  | { k: "finished"; id: string; dir: "send" | "recv"; name: string; sha: string; verified?: boolean; url?: string };

type Sig = { id: number; from_id: string; payload: any };

export class Peer {
  me = rid();
  pc?: RTCPeerConnection;
  dc?: RTCDataChannel;
  partner?: string;
  after = 0;
  alive = true;
  pending = new Map<string, File>();
  accepted = new Map<string, () => void>();
  incoming?: { meta: Meta; got: number; hash: ReturnType<typeof sha256.create>; write: (b: ArrayBuffer) => Promise<void>; close: () => Promise<string | undefined>; chain: Promise<void> };
  wantSave = new Map<string, Meta>();
  constructor(public code: string, public host: boolean, public emit: (e: Ev) => void) {}

  async post(payload: any, to?: string) {
    const r = await fetch("/api/signal", { method: "POST", body: JSON.stringify({ code: this.code, from: this.me, to, payload }) });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error ?? "signal failed");
  }

  async start() {
    this.emit({ k: "status", tone: "info", text: this.host ? "Waiting for the other device…" : "Connecting…" });
    if (!this.host) await this.post({ t: "hello" });
    let helloAt = Date.now();
    while (this.alive && !this.dcOpen()) {
      try {
        const r = await fetch(`/api/signal?code=${this.code}&me=${this.me}&after=${this.after}`, { cache: "no-store" });
        if (r.status === 404) { this.emit({ k: "status", tone: "bad", text: "This code has expired or doesn’t exist. Make a new one." }); return; }
        for (const s of ((await r.json()).signals ?? []) as Sig[]) { this.after = s.id; await this.onSignal(s); }
        if (!this.host && !this.pc && Date.now() - helloAt > 4000) { helloAt = Date.now(); await this.post({ t: "hello" }); }
      } catch {}
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  dcOpen() { return this.dc?.readyState === "open"; }

  mkPc(partner: string) {
    this.partner = partner;
    const pc = (this.pc = new RTCPeerConnection(ICE));
    pc.onicecandidate = (e) => e.candidate && this.post({ t: "ice", c: e.candidate.toJSON() }, partner).catch(() => {});
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "failed") this.emit({ k: "status", tone: "bad", text: "No direct connection possible. One of the networks blocks peer-to-peer (common on strict office Wi‑Fi or some mobile carriers). Nothing was sent through our servers, so we can’t relay it. Try another network or hotspot." });
      if (pc.connectionState === "disconnected" || pc.connectionState === "closed") this.emit({ k: "status", tone: "bad", text: "Connection lost." });
    };
    pc.ondatachannel = (e) => this.bind(e.channel);
    return pc;
  }
  bind(dc: RTCDataChannel) {
    this.dc = dc; dc.binaryType = "arraybuffer"; dc.bufferedAmountLowThreshold = 1024 * 1024;
    dc.onopen = async () => { this.emit({ k: "status", tone: "ok", text: "Connected directly. Drop a file." }); this.emit({ k: "route", text: await this.route() }); };
    dc.onmessage = (e) => this.onData(e.data);
  }
  async route() {
    try {
      const st = await this.pc!.getStats();
      let pair: any; st.forEach((v: any) => { if (v.type === "transport") pair = st.get(v.selectedCandidatePairId); });
      if (!pair) st.forEach((v: any) => { if (v.type === "candidate-pair" && v.nominated && v.state === "succeeded") pair = v; });
      const l: any = pair && st.get((pair as any).localCandidateId), r: any = pair && st.get((pair as any).remoteCandidateId);
      if (l?.candidateType === "host" && r?.candidateType === "host") return "Direct · same network";
      return "Direct · across the internet";
    } catch { return "Direct"; }
  }

  async onSignal(s: Sig) {
    const p = s.payload;
    if (p.t === "hello" && this.host) {
      if (this.partner && this.partner !== s.from_id) return;
      if (this.pc) return;
      const pc = this.mkPc(s.from_id);
      this.bind(pc.createDataChannel("file", { ordered: true }));
      await pc.setLocalDescription(await pc.createOffer());
      await this.post({ t: "offer", sdp: pc.localDescription }, s.from_id);
    } else if (p.t === "offer" && !this.host && !this.pc) {
      const pc = this.mkPc(s.from_id);
      await pc.setRemoteDescription(p.sdp);
      await pc.setLocalDescription(await pc.createAnswer());
      await this.post({ t: "answer", sdp: pc.localDescription }, s.from_id);
    } else if (p.t === "answer" && this.host && this.pc?.signalingState === "have-local-offer") await this.pc.setRemoteDescription(p.sdp);
    else if (p.t === "ice" && this.pc && s.from_id === this.partner) await this.pc.addIceCandidate(p.c).catch(() => {});
  }

  // ---- send ----
  offer(file: File) {
    const id = rid(); this.pending.set(id, file);
    this.dc!.send(JSON.stringify({ t: "meta", id, name: file.name, size: file.size }));
    this.emit({ k: "progress", id, dir: "send", done: 0, size: file.size });
    return id;
  }
  async sendFile(id: string) {
    const file = this.pending.get(id)!, dc = this.dc!, h = sha256.create();
    let sent = 0;
    for (let o = 0; o < file.size; o += SLICE) {
      const buf = new Uint8Array(await file.slice(o, o + SLICE).arrayBuffer());
      h.update(buf);
      for (let i = 0; i < buf.length; i += CHUNK) {
        if (dc.bufferedAmount > HIGH) await new Promise<void>((r) => { dc.onbufferedamountlow = () => { dc.onbufferedamountlow = null; r(); }; });
        dc.send(buf.subarray(i, i + CHUNK));
      }
      sent += buf.length;
      this.emit({ k: "progress", id, dir: "send", done: sent, size: file.size });
    }
    const sha = bytesToHex(h.digest());
    dc.send(JSON.stringify({ t: "done", id, sha }));
    this.emit({ k: "finished", id, dir: "send", name: file.name, sha });
  }

  // ---- receive ----
  onData(d: any) {
    if (typeof d !== "string") return this.chunk(d as ArrayBuffer);
    const m = JSON.parse(d);
    if (m.t === "meta") { this.wantSave.set(m.id, m); this.emit({ k: "incoming", meta: m }); }
    else if (m.t === "accept") { const f = this.pending.get(m.id); if (f) void this.sendFile(m.id); }
    else if (m.t === "decline") this.emit({ k: "status", tone: "info", text: "The other device declined the file." });
    else if (m.t === "done") void this.finish(m.sha);
  }
  async accept(id: string) {
    const meta = this.wantSave.get(id)!;
    let write: (b: ArrayBuffer) => Promise<void>, close: () => Promise<string | undefined>;
    const w = (window as any).showSaveFilePicker;
    if (w) {
      const fh = await w({ suggestedName: meta.name });
      const ws = await fh.createWritable();
      write = (b) => ws.write(b); close = async () => { await ws.close(); return undefined; };
    } else {
      const parts: ArrayBuffer[] = [];
      write = async (b) => { parts.push(b); }; close = async () => URL.createObjectURL(new Blob(parts));
    }
    this.incoming = { meta, got: 0, hash: sha256.create(), write, close, chain: Promise.resolve() };
    this.dc!.send(JSON.stringify({ t: "accept", id }));
  }
  decline(id: string) { this.wantSave.delete(id); this.dc!.send(JSON.stringify({ t: "decline", id })); }
  chunk(b: ArrayBuffer) {
    const i = this.incoming; if (!i) return;
    i.hash.update(new Uint8Array(b)); i.got += b.byteLength;
    i.chain = i.chain.then(() => i.write(b));
    this.emit({ k: "progress", id: i.meta.id, dir: "recv", done: i.got, size: i.meta.size });
  }
  async finish(sha: string) {
    const i = this.incoming; if (!i) return;
    await i.chain; const url = await i.close(); this.incoming = undefined;
    const mine = bytesToHex(i.hash.digest());
    this.emit({ k: "finished", id: i.meta.id, dir: "recv", name: i.meta.name, sha: mine, verified: mine === sha && i.got === i.meta.size, url });
  }
  close() { this.alive = false; this.dc?.close(); this.pc?.close(); }
}
