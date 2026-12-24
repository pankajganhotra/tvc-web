import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** 1200x630 share card: the site name and its one line, in the site's own colours. */
export function ogImage(o: { name: string; line: string; bg: string; fg: string; accent: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: o.bg, color: o.fg, padding: 80 }}>
        <div style={{ width: 96, height: 12, background: o.accent }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{o.name}</div>
          <div style={{ fontSize: 42, marginTop: 28, opacity: 0.85, maxWidth: 940, lineHeight: 1.25 }}>{o.line}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
