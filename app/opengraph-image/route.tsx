import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0b0b0f", color: "#fff" }}>
      <div style={{ fontSize: 72, fontWeight: 700 }}>Live pill for Android</div>
      <div style={{ fontSize: 40, color: "#9ca3af", marginTop: 20 }}>Notch widgets. Free, 4 themes. Pro ₹199 lifetime.</div>
    </div>), { width: 1200, height: 630 });
}
