"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Invoice, Item, buildPdf, lineTotal, money, total } from "@/lib/pdf";
import { captureUtm, trackDownload } from "@/lib/track";
import Waitlist from "./Waitlist";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Plus, X } from "lucide-react";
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
  const [printing, setPrinting] = useState(false);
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
    setBusy(true); setPrinting(true);
    try {
      await buildPdf(inv, logo);
      setDone(true);
      void trackDownload();
    } finally { setBusy(false); setTimeout(() => setPrinting(false), 260); }
  }
  const F = (label: string, k: keyof Invoice, type = "text", extra: object = {}) => (
    <label className="field"><span>{label}</span><input type={type} value={inv[k] as string} onChange={(e) => set(k, e.target.value as never)} {...extra} /></label>
  );
  const sub = money(total(inv.items));
  const cur = inv.currency || "-";

  return (
    <MotionConfig reducedMotion="user">
      <div className="desk" id="generator">
        <div className="form">
          <Tabs value={tab} onValueChange={(v) => setTab(v as (typeof TABS)[number])}>
            <TabsList className="tabs" aria-label="Invoice sections">
              {TABS.map((t, n) => (
                <TabsTrigger key={t} value={t} className="tab" aria-controls="invoice-pane">
                  {tab === t && <motion.span layoutId="tabmark" className="mark" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                  <span><small>{n + 1}</small>{t}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <motion.div key={tab} id="invoice-pane" role="tabpanel" aria-label={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
            {tab === "Parties" && (<>
              <fieldset className="sect"><legend>From</legend>
                {F("Your name or business", "fromName", "text", { autoComplete: "organization" })}
                <label className="field"><span>Address</span><textarea rows={2} value={inv.fromAddr} onChange={(e) => set("fromAddr", e.target.value)} /></label>
                {F("Email", "fromEmail", "email")}
                <div className="field"><span>Logo (optional, stays in your browser)</span>
                  <input id="logo-file" type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(e) => onLogo(e.target.files?.[0])} />
                  <Button asChild variant="outline" className="filebtn"><label htmlFor="logo-file">{logo ? "Change logo" : "Choose logo"}</label></Button></div>
              </fieldset>
              <fieldset className="sect"><legend>Bill to</legend>
                {F("Client name", "toName")}
                <label className="field"><span>Address</span><textarea rows={2} value={inv.toAddr} onChange={(e) => set("toAddr", e.target.value)} /></label>
                {F("Email", "toEmail", "email")}
              </fieldset>
            </>)}
            {tab === "Items" && (
              <div className="items" role="table" aria-label="Line items">
                <div className="line head" role="row"><span role="columnheader">Description</span><span role="columnheader">Qty</span><span role="columnheader">Unit price</span><span role="columnheader">Total</span><span /></div>
                <AnimatePresence initial={false}>
                  {inv.items.map((i) => (
                    <motion.div className="line" role="row" key={i.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.18 }}>
                      <input className="desc" aria-label="Description" placeholder="What you did or sold" value={i.desc} onChange={(e) => setItem(i.id, { desc: e.target.value })} />
                      <label className="qty"><span>Qty</span><input type="number" min="0" step="any" inputMode="decimal" value={i.qty} onChange={(e) => setItem(i.id, { qty: Number(e.target.value) })} /></label>
                      <label className="price"><span>Unit price</span><input type="number" min="0" step="any" inputMode="decimal" value={i.price} onChange={(e) => setItem(i.id, { price: Number(e.target.value) })} /></label>
                      <output className="sum">{money(lineTotal(i))}</output>
                      <button type="button" className="iconbtn" aria-label="Remove line" onClick={() => rmItem(i.id)} disabled={inv.items.length < 2}><X aria-hidden="true" /></button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <button type="button" className="btn ghost" onClick={addItem}><Plus aria-hidden="true" />Add a line</button>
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
                  <SelectTrigger aria-labelledby="cur-label" className="selbtn"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CUR.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    <SelectSeparator />
                    <SelectItem value="other">Other…</SelectItem>
                  </SelectContent>
                </Select>
                {custom && <input aria-label="Custom currency code" className="mt" placeholder="e.g. JPY" maxLength={8} value={inv.currency} onChange={(e) => set("currency", e.target.value.toUpperCase())} />}
              </div>
              <label className="field"><span>Notes (payment terms, bank details)</span><textarea rows={4} value={inv.notes} onChange={(e) => set("notes", e.target.value)} /></label>
            </>)}
          </motion.div>
          {tab !== "Details" && (
            <button type="button" className="next" onClick={() => setTab(TABS[TABS.indexOf(tab) + 1])}>Next: {TABS[TABS.indexOf(tab) + 1]}<ArrowRight aria-hidden="true" /></button>
          )}
        </div>

        <aside className="preview" aria-label="Invoice preview">
          <motion.div className="paper" animate={printing ? { y: -8 } : { y: 0 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
            <header>
              <div className="logo-slot">{logo && /* eslint-disable-next-line @next/next/no-img-element */ <img className="logo" src={logo} alt="Your logo" />}</div>
              <div><h2 className="doc-title">Invoice</h2>
                <dl className="meta"><dt>No.</dt><dd>{inv.number || "-"}</dd><dt>Issued</dt><dd>{inv.issue || "-"}</dd>{inv.due && <><dt>Due</dt><dd>{inv.due}</dd></>}</dl></div>
            </header>
            <div className="parties">
              <div><div className="lbl">From</div><div className={inv.fromName ? "nm" : "ph"}>{inv.fromName || "Your name"}</div><div className="ad">{inv.fromAddr}</div><div className="ad">{inv.fromEmail}</div></div>
              <div><div className="lbl">Bill to</div><div className={inv.toName ? "nm" : "ph"}>{inv.toName || "Client name"}</div><div className="ad">{inv.toAddr}</div><div className="ad">{inv.toEmail}</div></div>
            </div>
            <table>
              <thead><tr><th>Description</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
              <tbody>
                {inv.items.map((i) => (
                  <tr key={i.id}><td className={i.desc ? "" : "ph"}>{i.desc || "Item"}</td><td>{i.qty}</td><td>{money(i.price)}</td><td>{money(lineTotal(i))}</td></tr>
                ))}
                {Array.from({ length: Math.max(0, 4 - inv.items.length) }, (_, n) => <tr key={`r${n}`} className="rule" aria-hidden="true"><td colSpan={4} /></tr>)}
              </tbody>
            </table>
            <div className="tot"><span>Total due</span><motion.strong key={sub} initial={{ opacity: 0.4, y: -3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>{cur} {sub}</motion.strong></div>
            {inv.notes && <div className="nt"><div className="lbl">Notes</div>{inv.notes}</div>}
          </motion.div>
        </aside>

        <div className="actions">
          <motion.button whileTap={{ scale: 0.98 }} className="btn big" onClick={download} disabled={busy}>
            <Download aria-hidden="true" />{busy ? "Building PDF…" : done ? "Downloaded. Download again" : "Download PDF"}
          </motion.button>
          <p className="small">Built in this browser. Nothing is uploaded.</p>
        </div>
      </div>
      <AnimatePresence>{done && (
        <motion.div key="wl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><Waitlist id="wl-after" /></motion.div>
      )}</AnimatePresence>
    </MotionConfig>
  );
}
