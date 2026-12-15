import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0f172a", color: "#fff" }}>
      <div style={{ fontSize: 72, fontWeight: 700 }}>Free Invoice Generator</div>
      <div style={{ fontSize: 40, color: "#94a3b8", marginTop: 20 }}>No signup. PDF download. Stays in your browser.</div>
    </div>), { width: 1200, height: 630 });
}
