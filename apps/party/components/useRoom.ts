"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { wsUrl } from "./api";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type View = any;
type Hello = Record<string, unknown>;

/** Keeps a socket to the room, re-sending `hello` after every reconnect so reloads keep identity. */
export function useRoom(code: string | null, hello: Hello | null, onJoined?: (j: { playerId: string; token: string }) => void) {
  const [view, setView] = useState<View | null>(null);
  const [error, setError] = useState("");
  const [online, setOnline] = useState(false);
  const ws = useRef<WebSocket | null>(null);
  const joined = useRef(onJoined);
  joined.current = onJoined;
  const helloKey = JSON.stringify(hello);

  useEffect(() => {
    if (!code || !hello) return;
    let stop = false, tries = 0, timer: ReturnType<typeof setTimeout>;
    const open = () => {
      const s = new WebSocket(wsUrl(code));
      ws.current = s;
      s.onopen = () => { tries = 0; setOnline(true); s.send(JSON.stringify({ t: "hello", ...hello })); };
      s.onmessage = (e) => {
        const m = JSON.parse(e.data);
        if (m.t === "state") { setView(m.view); setError(""); }
        else if (m.t === "error") setError(m.error);
        else if (m.t === "joined") joined.current?.(m);
      };
      s.onclose = () => { setOnline(false); if (!stop) timer = setTimeout(open, Math.min(500 * 2 ** tries++, 5000)); };
    };
    open();
    return () => { stop = true; clearTimeout(timer); ws.current?.close(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, helloKey]);

  const send = useCallback((m: Record<string, unknown>) => { ws.current?.readyState === 1 && ws.current.send(JSON.stringify(m)); }, []);
  return { view, error, online, send };
}

export function useCountdown(deadline: number | null) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { if (!deadline) return; const i = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(i); }, [deadline]);
  return deadline ? Math.max(0, Math.ceil((deadline - now) / 1000)) : null;
}
