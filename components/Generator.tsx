"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Invoice, Item, buildPdf, lineTotal, money, total } from "@/lib/pdf";
import { captureUtm, trackDownload } from "@/lib/track";
import Waitlist from "./Waitlist";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";

const today = () => new Date().toISOString().slice(0, 10);
const blank = (): Invoice => ({
  fromName: "", fromAddr: "", fromEmail: "", toName: "", toAddr: "", toEmail: "",
  number: "INV-001", issue: today(), due: "", currency: "USD",
  items: [{ id: 1, desc: "", qty: 1, price: 0 }], notes: "",
});
const CUR = ["USD", "EUR", "GBP", "INR", "AUD", "CAD"];
const KEY = "inv_form_v1";
const TABS = ["Parties", "Items", "Details"] as const;

export default function Generator() {
  const [inv, setInv] = useState<Invoice>(blank);
  const [custom, setCustom] = useState(false);
  const [logo, setLogo] = useState<string | null>(null); // memory only
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Parties");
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
    <label className="field"><span>{label}</span><input type={type} value={inv[k] as string} onChange={(e) => set(k, e.target.value as never)} {...extra} /></label>
  );
  const sub = money(total(inv.items));
  const cur = inv.currency || "—";

  return (
    <MotionConfig reducedMotion="user">
      <div className="work" id="generator">
        <div className="panel">
          <Tabs value={tab} onValueChange={(v) => setTab(v as (typeof TABS)[number])}>
            <TabsList className="tabs" aria-label="Invoice sections">
              {TABS.map((t) => (
                <TabsTrigger key={t} value={t} className="tab">
                  {tab === t && <motion.span layoutId="tabpill" className="pill" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                  <span>{t}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <motion.div key={tab} id={`pane-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
            {tab === "Parties" && (<>
              <div className="sect"><h3>From</h3>
                {F("Name", "fromName", "text", { autoComplete: "organization" })}
                <label className="field"><span>Address</span><textarea rows={2} value={inv.fromAddr} onChange={(e) => set("fromAddr", e.target.value)} /></label>
                {F("Email", "fromEmail", "email")}
                <label className="field"><span>Logo (optional, stays in your browser)</span>
                  <input id="logo-file" type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(e) => onLogo(e.target.files?.[0])} />
                  <Button asChild variant="outline" className="filebtn"><label htmlFor="logo-file">{logo ? "Change logo" : "Choose logo"}</label></Button></label>
              </div>
              <div className="sect"><h3>Bill to</h3>
                {F("Name", "toName")}
                <label className="field"><span>Address</span><textarea rows={2} value={inv.toAddr} onChange={(e) => set("toAddr", e.target.value)} /></label>
                {F("Email", "toEmail", "email")}
              </div>
            </>)}
            {tab === "Items" && (
              <div className="items" role="table" aria-label="Line items">
                <div className="line head" role="row"><span>Description</span><span>Qty</span><span>Unit price</span><span style={{ textAlign: "right" }}>Total</span><span /></div>
                <AnimatePresence initial={false}>
                  {inv.items.map((i) => (
                    <motion.div className="line" role="row" key={i.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.18 }} style={{ overflow: "hidden" }}>
                      <input aria-label="Description" value={i.desc} onChange={(e) => setItem(i.id, { desc: e.target.value })} />
                      <input aria-label="Quantity" type="number" min="0" step="any" inputMode="decimal" value={i.qty} onChange={(e) => setItem(i.id, { qty: Number(e.target.value) })} />
                      <input aria-label="Unit price" type="number" min="0" step="any" inputMode="decimal" value={i.price} onChange={(e) => setItem(i.id, { price: Number(e.target.value) })} />
                      <output>{money(lineTotal(i))}</output>
                      <button type="button" className="iconbtn" aria-label="Remove row" onClick={() => rmItem(i.id)}>×</button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div style={{ marginTop: 14 }}><motion.button whileTap={{ scale: 0.97 }} type="button" className="btn ghost" onClick={addItem}>+ Add line</motion.button></div>
              </div>
            )}
            {tab === "Details" && (<>
              <div className="grid3">
                {F("Invoice number", "number")}
                {F("Issue date", "issue", "date")}
                {F("Due date", "due", "date")}
              </div>
              <div className="field"><span id="cur-label">Currency</span>
                <Select value={custom ? "other" : inv.currency} onValueChange={(v) => {
                  if (v === "other") { setCustom(true); set("currency", ""); } else { setCustom(false); set("currency", v); }
                }}>
                  <SelectTrigger aria-labelledby="cur-label"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CUR.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    <SelectSeparator />
                    <SelectItem value="other">Other…</SelectItem>
                  </SelectContent>
                </Select>
                {custom && <input aria-label="Custom currency code" style={{ marginTop: 8 }} placeholder="e.g. JPY" maxLength={8} value={inv.currency} onChange={(e) => set("currency", e.target.value.toUpperCase())} />}
              </div>
              <label className="field"><span>Notes</span><textarea rows={4} value={inv.notes} onChange={(e) => set("notes", e.target.value)} /></label>
            </>)}
          </motion.div>
          <div className="actions">
            <motion.button whileTap={{ scale: 0.98 }} className="btn big" onClick={download} disabled={busy}>
              {busy ? "Building PDF…" : done ? "Downloaded — download again" : "Download PDF"}
            </motion.button>
            <p className="muted small">Your invoice is built in this browser. Nothing is uploaded.</p>
          </div>
        </div>

        <aside className="preview" aria-label="Invoice preview">
          <p className="preview-label">Live preview</p>
          <div className="paper">
            <header>
              <div>{logo && /* eslint-disable-next-line @next/next/no-img-element */ <img className="logo" src={logo} alt="Your logo" />}</div>
              <div><h4>INVOICE</h4>
                <div className="meta">No. {inv.number || "—"}<br />Issued {inv.issue || "—"}{inv.due && <><br />Due {inv.due}</>}</div></div>
            </header>
            <div className="parties">
              <div><div className="lbl">FROM</div><div className={inv.fromName ? "nm" : "ph"}>{inv.fromName || "Your name"}</div><div className="ad">{inv.fromAddr}</div><div className="ad">{inv.fromEmail}</div></div>
              <div><div className="lbl">BILL TO</div><div className={inv.toName ? "nm" : "ph"}>{inv.toName || "Client name"}</div><div className="ad">{inv.toAddr}</div><div className="ad">{inv.toEmail}</div></div>
            </div>
            <table>
              <thead><tr><th>Description</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
              <tbody>
                {inv.items.map((i) => (
                  <tr key={i.id}><td className={i.desc ? "" : "ph"}>{i.desc || "Item"}</td><td>{i.qty}</td><td>{money(i.price)}</td><td>{money(lineTotal(i))}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="tot"><span>Total</span><motion.span key={sub} initial={{ opacity: 0.4, y: -3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>{cur} {sub}</motion.span></div>
            {inv.notes && <div className="nt">{inv.notes}</div>}
          </div>
        </aside>
      </div>
      <AnimatePresence>{done && (
        <motion.div key="wl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><Waitlist id="wl-after" /></motion.div>
      )}</AnimatePresence>
    </MotionConfig>
  );
}
