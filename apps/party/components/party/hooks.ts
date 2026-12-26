"use client";
import { useEffect, useState } from "react";

export function useNow(ms = 250) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), ms); return () => clearInterval(i); }, [ms]);
  return now;
}
export const secsLeft = (endAt: number | null | undefined, now: number) => (endAt ? Math.max(0, Math.ceil((endAt - now) / 1000)) : 0);
export const themeStyle = (tokens: Record<string, string>) => tokens as React.CSSProperties;
