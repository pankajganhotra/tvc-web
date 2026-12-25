import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#F6F7F4", color: "#14181a" }}>
      <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>Pankaj Ganhotra</div>
      <div style={{ fontSize: 38, color: "#4a5258", marginTop: 24 }}>Full stack engineer. Founder of TheVibeCoder.</div>
    </div>), { width: 1200, height: 630 });
}
