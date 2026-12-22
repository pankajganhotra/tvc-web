import { ImageResponse } from "next/og";
// OG image renders outside the page CSS, so it carries its own copy of the tokens
const token = { bg: "#dfe8ef", ink: "#10151b", mut: "#46525e", pill: "#050608", on: "#ffffff", acc: "#ff5a3c" };
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: token.bg, color: token.ink }}>
      <div style={{ display: "flex", alignItems: "center", gap: 28, alignSelf: "flex-start", background: token.pill, color: token.on, borderRadius: 999, padding: "22px 40px", fontSize: 40, fontWeight: 700, marginBottom: 48 }}><span style={{ color: token.acc }}>IND 142/3</span><span>17.2 ov</span></div>
      <div style={{ fontSize: 72, fontWeight: 700 }}>Live pill for Android</div>
      <div style={{ fontSize: 40, color: token.mut, marginTop: 20 }}>Notch widgets. Free, 4 themes. Pro ₹199 lifetime.</div>
    </div>), { width: 1200, height: 630 });
}
