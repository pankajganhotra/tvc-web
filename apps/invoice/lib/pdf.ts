export type Item = { id: number; desc: string; qty: number; price: number };
export type Invoice = {
  fromName: string; fromAddr: string; fromEmail: string;
  toName: string; toAddr: string; toEmail: string;
  number: string; issue: string; due: string; currency: string;
  items: Item[]; notes: string;
};
export const money = (n: number) =>
  (Math.round((n + Number.EPSILON) * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const lineTotal = (i: Item) => i.qty * i.price;
export const total = (items: Item[]) => items.reduce((s, i) => s + lineTotal(i), 0);

// Standard PDF fonts lack many currency glyphs, so amounts are shown with the currency code.
export async function buildPdf(inv: Invoice, logo: string | null) {
  const { jsPDF } = await import("jspdf");
  const d = new jsPDF({ unit: "pt", format: "a4" });
  const W = 595, M = 48, R = W - M;
  let y = 56;
  d.setFillColor(30, 91, 58); d.rect(0, 0, W, 6, "F"); // ledger-green top rule, as on the page
  d.setFont("helvetica", "bold"); d.setFontSize(26); d.text("INVOICE", R, y, { align: "right" });
  if (logo) { try { d.addImage(logo, M, 40, 90, 50, undefined, "FAST"); } catch {} }
  d.setFontSize(10); d.setFont("helvetica", "normal"); d.setTextColor(90);
  d.text(`No. ${inv.number}`, R, y + 18, { align: "right" });
  d.text(`Issued: ${inv.issue}`, R, y + 32, { align: "right" });
  if (inv.due) d.text(`Due: ${inv.due}`, R, y + 46, { align: "right" });
  y = 120;
  const block = (label: string, name: string, addr: string, email: string, x: number) => {
    d.setTextColor(120); d.setFontSize(8); d.setFont("helvetica", "bold"); d.text(label, x, y);
    d.setTextColor(20); d.setFontSize(11); d.text(name || "-", x, y + 15);
    d.setFont("helvetica", "normal"); d.setFontSize(10);
    const lines = [...d.splitTextToSize(addr || "", 220), ...(email ? [email] : [])];
    d.text(lines, x, y + 30);
  };
  block("FROM", inv.fromName, inv.fromAddr, inv.fromEmail, M);
  block("BILL TO", inv.toName, inv.toAddr, inv.toEmail, 320);
  y = 230;
  const head = () => {
    d.setFillColor(240, 240, 240); d.rect(M, y - 12, R - M, 20, "F");
    d.setFont("helvetica", "bold"); d.setFontSize(9); d.setTextColor(60);
    d.text("DESCRIPTION", M + 6, y + 2);
    d.text("QTY", 340, y + 2, { align: "right" });
    d.text(`UNIT PRICE (${inv.currency})`, 440, y + 2, { align: "right" });
    d.text(`TOTAL (${inv.currency})`, R - 6, y + 2, { align: "right" });
    y += 24;
  };
  head();
  d.setFont("helvetica", "normal"); d.setFontSize(10); d.setTextColor(20);
  for (const it of inv.items) {
    const lines = d.splitTextToSize(it.desc || "-", 250) as string[];
    const h = lines.length * 13 + 8;
    if (y + h > 740) { d.addPage(); y = 60; head(); d.setFont("helvetica", "normal"); d.setFontSize(10); d.setTextColor(20); }
    d.text(lines, M + 6, y);
    d.text(String(it.qty), 340, y, { align: "right" });
    d.text(money(it.price), 440, y, { align: "right" });
    d.text(money(lineTotal(it)), R - 6, y, { align: "right" });
    y += h;
    d.setDrawColor(225); d.line(M, y - 9, R, y - 9);
  }
  y += 10;
  if (y > 720) { d.addPage(); y = 60; }
  d.setDrawColor(30, 91, 58); d.setLineWidth(1.5); d.line(320, y - 14, R, y - 14); d.setLineWidth(0.2);
  d.setFont("helvetica", "bold"); d.setFontSize(12); d.setTextColor(30, 91, 58);
  d.text("Total due", 380, y, { align: "right" });
  d.text(`${inv.currency} ${money(total(inv.items))}`, R - 6, y, { align: "right" });
  if (inv.notes.trim()) {
    y += 40; if (y > 740) { d.addPage(); y = 60; }
    d.setFontSize(8); d.setTextColor(120); d.text("NOTES", M, y);
    d.setFont("helvetica", "normal"); d.setFontSize(10); d.setTextColor(40);
    d.text(d.splitTextToSize(inv.notes, R - M), M, y + 14);
  }
  d.save(`invoice-${inv.number.replace(/[^\w-]+/g, "_") || "draft"}.pdf`);
}
