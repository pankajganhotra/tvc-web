"use client";
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Peer, type Ev, type Meta } from "@/lib/p2p";

type Item = { id: string; dir: "send" | "recv"; name: string; size: number; done: number; sha?: string; verified?: boolean; url?: string; offered?: boolean };
const fmt = (n: number) => (n > 1e9 ? (n / 1e9).toFixed(2) + " GB" : n > 1e6 ? (n / 1e6).toFixed(1) + " MB" : Math.ceil(n / 1e3) + " KB");

export default function Page() {
  const [code, setCode] = useState(""), [qr, setQr] = useState(""), [typed, setTyped] = useState("");
  const [status, setStatus] = useState<{ text: string; tone: string } | null>(null), [route, setRoute] = useState(""), [linked, setLinked] = useState(false);
  const [items, setItems] = useState<Item[]>([]), [over, setOver] = useState(false), [err, setErr] = useState(""), [shared, setShared] = useState(false);
  const peer = useRef<Peer | null>(null), file = useRef<HTMLInputElement>(null);

  const upd = (id: string, p: Partial<Item>) => setItems((a) => a.map((i) => (i.id === id ? { ...i, ...p } : i)));
  function onEv(e: Ev) {
    if (e.k === "status") { setStatus({ text: e.text, tone: e.tone }); if (e.tone === "ok") setLinked(true); if (e.tone === "bad") setLinked(false); }
    else if (e.k === "route") setRoute(e.text);
    else if (e.k === "incoming") setItems((a) => [...a, { id: e.meta.id, dir: "recv", name: e.meta.name, size: e.meta.size, done: 0, offered: true }]);
    else if (e.k === "progress") setItems((a) => a.some((i) => i.id === e.id) ? a.map((i) => (i.id === e.id ? { ...i, done: e.done, offered: false } : i)) : [...a, { id: e.id, dir: e.dir, name: "", size: e.size, done: e.done }]);
    else if (e.k === "finished") upd(e.id, { done: -1, sha: e.sha, verified: e.verified, url: e.url, name: e.name });
  }
  function begin(c: string, host: boolean) {
    peer.current?.close();
    setCode(c);
    const p = (peer.current = new Peer(c, host, onEv));
    void p.start();
    if (host) QRCode.toDataURL(`${location.origin}/?c=${c}`, { margin: 0, width: 352 }).then(setQr);
  }
  async function create() {
    setErr("");
    const r = await fetch("/api/room", { method: "POST" }), j = await r.json();
    if (!r.ok) return setErr(j.error);
    begin(j.code, true);
  }
  async function share() {
    const url = `${location.origin}/?c=${code}`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ title: "Flit", text: "Open this to get my file:", url });
      else { await navigator.clipboard.writeText(url); setShared(true); setTimeout(() => setShared(false), 2500); }
    } catch (e) { if ((e as Error).name !== "AbortError") setErr(`Copy this link: ${url}`); }
  }
  function join(c: string) { setErr(""); if (!/^[A-Z2-9]{6}$/.test(c)) return setErr("Codes are 6 letters and numbers."); begin(c, false); }
  useEffect(() => { const c = new URLSearchParams(location.search).get("c")?.toUpperCase(); if (c) { history.replaceState(null, "", "/"); join(c); } return () => peer.current?.close(); }, []); // eslint-disable-line

  function add(files: FileList | null) {
    const p = peer.current; if (!p?.dcOpen() || !files) return;
    for (const f of Array.from(files)) { const id = p.offer(f); setItems((a) => a.map((i) => (i.id === id ? { ...i, name: f.name, dir: "send" } : i))); }
  }
  async function accept(m: Item) { try { await peer.current!.accept(m.id); } catch { upd(m.id, { offered: false }); } }

  return (
    <main>
      <div className="brand"><span className="dot" aria-hidden />Flit</div>
      <h1>Send files straight to anyone.</h1>
      <p className="lede">Share a link and drop a file. It goes from your browser to theirs, across the room or across the world, and never touches our server. No sign-up.</p>

      {!code && (
        <div className="panel">
          <div className="row"><button className="primary" onClick={create}>Start sending</button><span className="mute">then share the link with anyone, or scan it with your own phone</span></div>
          <form className="row" style={{ marginTop: 24 }} onSubmit={(e) => { e.preventDefault(); join(typed.toUpperCase()); }}>
            <label htmlFor="c" className="mute">Have a code?</label>
            <input id="c" value={typed} onChange={(e) => setTyped(e.target.value)} maxLength={6} autoComplete="off" inputMode="text" placeholder="ABC234" />
            <button>Join</button>
          </form>
          {err && <p className="status bad" role="alert">{err}</p>}
        </div>
      )}

      {code && (
        <div className="panel">
          {!linked && peer.current?.host && (<>
            <div className="mute">Send this link to the other person. They can also type the code or scan it:</div>
            <div className="code" aria-label={`Code ${code.split("").join(" ")}`}>{code}</div>
            <div className="row" style={{ marginBottom: 20 }}><button className="primary" onClick={share}>{shared ? "Link copied" : "Share link"}</button></div>
            {qr && <div className="qr"><img src={qr} alt={`QR code that opens Flit and joins ${code}`} /></div>}
            {err && <p className="status bad" role="alert">{err}</p>}
            <p className="mute">Keep this page open. The link works for 10 minutes.</p>
          </>)}
          {status && <p className={`status ${status.tone}`} role="status">{status.text}</p>}
          {route && linked && <span className="pill">{route}</span>}
          {linked && (
            <div className={over ? "drop over" : "drop"} tabIndex={0} role="button" aria-label="Choose files to send"
              onClick={() => file.current?.click()} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && file.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>
              <div><strong>Drop a file here</strong><div className="mute">or tap to choose. Either side can send.</div></div>
              <input ref={file} type="file" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
            </div>
          )}
          {items.map((i) => (
            <div className="xfer" key={i.id}>
              <strong>{i.dir === "send" ? "Sending" : "Receiving"} · {i.name}</strong> <span className="mute">{fmt(i.size)}</span>
              {i.offered ? (
                <div className="row" style={{ marginTop: 8 }}><button className="primary" onClick={() => accept(i)}>Accept and save</button><button onClick={() => { peer.current!.decline(i.id); setItems((a) => a.filter((x) => x.id !== i.id)); }}>Decline</button></div>
              ) : i.done >= 0 ? (<div className="bar" role="progressbar" aria-valuenow={Math.round((i.done / (i.size || 1)) * 100)} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${(i.done / (i.size || 1)) * 100}%` }} /></div>) : (
                <div>
                  <p className={`status ${i.dir === "recv" ? (i.verified ? "ok" : "bad") : "ok"}`}>{i.dir === "send" ? "Sent." : i.verified ? "Received. Checksum matches." : "Checksum does NOT match. Don’t trust this file."}</p>
                  <div className="hash">SHA-256 {i.sha}</div>
                  {i.url && <a className="btn" style={{ display: "inline-block", marginTop: 8 }} href={i.url} download={i.name}>Save file</a>}
                </div>
              )}
            </div>
          ))}
          <p className="mute" style={{ marginTop: 24 }}>Files go browser to browser over an encrypted WebRTC link. Our server only sees the 6-character code and connection details, and forgets them after 10 minutes.</p>
        </div>
      )}
    </main>
  );
}
