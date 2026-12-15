"use client";
import { useEffect, useRef, useState } from "react";
import { Invoice, Item, buildPdf, lineTotal, money, total } from "@/lib/pdf";
import { captureUtm, trackDownload } from "@/lib/track";
import Waitlist from "./Waitlist";

const today = () => new Date().toISOString().slice(0, 10);
const blank = (): Invoice => ({
  fromName: "", fromAddr: "", fromEmail: "", toName: "", toAddr: "", toEmail: "",
  number: "INV-001", issue: today(), due: "", currency: "USD",
  items: [{ id: 1, desc: "", qty: 1, price: 0 }], notes: "",
});
const CUR = ["USD", "EUR", "GBP", "INR", "AUD", "CAD"];
const KEY = "inv_form_v1";

export default function Generator() {
  const [inv, setInv] = useState<Invoice>(blank);
  const [custom, setCustom] = useState(false);
  const [logo, setLogo] = useState<string | null>(null); // memory only
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    captureUtm();
    try {
      const s = localStorage.getItem(KEY);
      if (s) { const v = JSON.parse(s) as Invoice; setInv(v); setCustom(!CUR.includes(v.currency)); }
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (loaded.current) try { localStorage.setItem(KEY, JSON.stringify(inv)); } catch {}
  }, [inv]);

  const set = <K extends keyof Invoice>(k: K, v: Invoice[K]) => setInv((p) => ({ ...p, [k]: v }));
  const setItem = (id: number, patch: Partial<Item>) =>
    setInv((p) => ({ ...p, items: p.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) }));
  const addItem = () => setInv((p) => ({ ...p, items: [...p.items, { id: Math.max(0, ...p.items.map((i) => i.id)) + 1, desc: "", qty: 1, price: 0 }] }));
  const rmItem = (id: number) => setInv((p) => ({ ...p, items: p.items.length > 1 ? p.items.filter((i) => i.id !== id) : p.items }));

  function onLogo(f?: File) {
    if (!f) return setLogo(null);
    const r = new FileReader();
    r.onload = () => setLogo(String(r.result));
    r.readAsDataURL(f);
  }
  async function download() {
    setBusy(true);
    try {
      await buildPdf(inv, logo);
      setDone(true);
      void trackDownload();
    } finally { setBusy(false); }
  }
  const F = (label: string, k: keyof Invoice, type = "text", extra: object = {}) => (
    <label>{label}<input type={type} value={inv[k] as string} onChange={(e) => set(k, e.target.value as never)} {...extra} /></label>
  );

  return (
    <>
      <div className="card" id="generator">
        <div className="grid2">
          <fieldset><legend>From</legend>
            {F("Name", "fromName", "text", { autoComplete: "organization" })}
            <label>Address<textarea rows={2} value={inv.fromAddr} onChange={(e) => set("fromAddr", e.target.value)} /></label>
            {F("Email", "fromEmail", "email")}
          </fieldset>
          <fieldset><legend>Bill to</legend>
            {F("Name", "toName")}
            <label>Address<textarea rows={2} value={inv.toAddr} onChange={(e) => set("toAddr", e.target.value)} /></label>
            {F("Email", "toEmail", "email")}
          </fieldset>
        </div>
        <div className="grid4">
          {F("Invoice number", "number")}
          {F("Issue date", "issue", "date")}
          {F("Due date", "due", "date")}
          <label>Currency
            <select value={custom ? "other" : inv.currency} onChange={(e) => {
              if (e.target.value === "other") { setCustom(true); set("currency", ""); } else { setCustom(false); set("currency", e.target.value); }
            }}>
              {CUR.map((c) => <option key={c}>{c}</option>)}<option value="other">Other…</option>
            </select>
            {custom && <input aria-label="Custom currency code" placeholder="e.g. JPY" maxLength={8} value={inv.currency} onChange={(e) => set("currency", e.target.value.toUpperCase())} />}
          </label>
        </div>
        <label className="logo">Logo (optional, stays in your browser)
          <input type="file" accept="image/png,image/jpeg" onChange={(e) => onLogo(e.target.files?.[0])} />
        </label>

        <div className="items" role="table" aria-label="Line items">
          <div className="row head" role="row"><span>Description</span><span>Qty</span><span>Unit price</span><span>Total</span><span /></div>
          {inv.items.map((i) => (
            <div className="row" role="row" key={i.id}>
              <input aria-label="Description" value={i.desc} onChange={(e) => setItem(i.id, { desc: e.target.value })} />
              <input aria-label="Quantity" type="number" min="0" step="any" inputMode="decimal" value={i.qty} onChange={(e) => setItem(i.id, { qty: Number(e.target.value) })} />
              <input aria-label="Unit price" type="number" min="0" step="any" inputMode="decimal" value={i.price} onChange={(e) => setItem(i.id, { price: Number(e.target.value) })} />
              <output>{money(lineTotal(i))}</output>
              <button type="button" className="x" aria-label="Remove row" onClick={() => rmItem(i.id)}>×</button>
            </div>
          ))}
          <button type="button" className="btn ghost" onClick={addItem}>+ Add line</button>
        </div>
        <p className="total">Subtotal {inv.currency} {money(total(inv.items))} · <strong>Total {inv.currency} {money(total(inv.items))}</strong></p>
        <label>Notes<textarea rows={3} value={inv.notes} onChange={(e) => set("notes", e.target.value)} /></label>
        <button className="btn big" onClick={download} disabled={busy}>{busy ? "Building PDF…" : "Download PDF"}</button>
        <p className="muted small">Your invoice is built in this browser. Nothing is uploaded.</p>
      </div>
      {done && <Waitlist id="wl-after" />}
    </>
  );
}
