"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_MESSAGE, MAX_NAME, SIZES, THEMES, drawGreeting, type Size, type ThemeId } from "@/lib/greeting";

export function Greeting() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [theme, setTheme] = useState<ThemeId>("lights");
  const [size, setSize] = useState<Size>("square");
  const [headline, setHeadline] = useState("Happy New Year");
  const [names, setNames] = useState("");
  const [message, setMessage] = useState("Wishing you a year full of joy, health and good news.");

  useEffect(() => {
    if (canvasRef.current) drawGreeting(canvasRef.current, { theme, size, headline: headline || " ", names, message });
  }, [theme, size, headline, names, message]);

  const toBlob = () =>
    new Promise<Blob | null>((res) => {
      const c = canvasRef.current;
      if (c) c.toBlob(res, "image/png");
      else res(null);
    });

  const download = async () => {
    const blob = await toBlob();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `greeting-${theme}-${size}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const share = async () => {
    const blob = await toBlob();
    if (!blob) return;
    const file = new File([blob], `greeting-${theme}.png`, { type: "image/png" });
    try {
      if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: headline });
      else await download();
    } catch {
      /* user cancelled the share sheet */
    }
  };

  return (
    <section className="tool" aria-label="Greeting image maker">
      <div className="controls">
        <label>
          Theme
          <select value={theme} onChange={(e) => setTheme(e.target.value as ThemeId)}>
            {Object.entries(THEMES).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>
        <label>
          Size
          <select value={size} onChange={(e) => setSize(e.target.value as Size)}>
            {Object.entries(SIZES).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="fields">
        <label>
          Headline
          <input value={headline} maxLength={MAX_NAME} onChange={(e) => setHeadline(e.target.value)} />
        </label>
        <label>
          Message
          <textarea value={message} maxLength={MAX_MESSAGE} rows={3} onChange={(e) => setMessage(e.target.value)} />
        </label>
        <label>
          From / names
          <input value={names} maxLength={MAX_NAME} placeholder="e.g. Asha & family" onChange={(e) => setNames(e.target.value)} />
        </label>
      </div>
      <div className={`stage ${size === "story" ? "story" : ""}`}>
        <canvas ref={canvasRef} aria-label="Greeting preview" />
      </div>
      <div className="controls">
        <button className="btn primary" onClick={download}>Download PNG</button>
        <button className="btn" onClick={share}>Share</button>
      </div>
    </section>
  );
}
