import { ImageResponse } from "next/og";
// OG image renders outside the page CSS, so it carries its own copy of the tokens
const token = { desk: "#ebe7dd", paper: "#fffdf8", ink: "#1c1b17", mut: "#57534a", acc: "#1e5b3a", rule: "#d8d2c4" };
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: 80, background: token.desk, color: token.ink }}>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05 }}>Write the invoice. Download the PDF.</div>
        <div style={{ fontSize: 34, color: token.mut, marginTop: 24 }}>Free. No signup. Nothing uploaded.</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: 360, height: 470, background: token.paper, padding: 36, boxShadow: "0 24px 48px -24px rgba(28,27,23,.45)" }}>
        <div style={{ fontSize: 30, fontWeight: 700, alignSelf: "flex-end" }}>Invoice</div>
        <div style={{ height: 2, background: token.ink, marginTop: 120 }} />
        {[0, 1, 2].map((i) => <div key={i} style={{ height: 1, background: token.rule, marginTop: 34 }} />)}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "auto", fontSize: 26, fontWeight: 700, color: token.acc }}><span>Total</span><span>INR 48,500.00</span></div>
      </div>
    </div>), { width: 1200, height: 630 });
}
