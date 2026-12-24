"use client";
import { useState } from "react";
import { buzzHaptic, ringBell } from "../lib/bell";

/** Brass bell drawing, shared by the phone buzzer and the landing hero. */
export function BellArt({ className }: { className?: string }) {
  return (
      <svg className={className} viewBox="0 0 200 230" aria-hidden="true">
      <defs>
        <radialGradient id="brass" cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FFF1C2" /><stop offset=".28" stopColor="#F7C64B" />
          <stop offset=".62" stopColor="#D98C12" /><stop offset="1" stopColor="#7A4508" />
        </radialGradient>
        <linearGradient id="rim" x1="0" x2="1"><stop offset="0" stopColor="#8A520C" /><stop offset=".35" stopColor="#FFD970" /><stop offset="1" stopColor="#7A4508" /></linearGradient>
      </defs>
      <path d="M100 6c-11 0-19 8-19 18s8 18 19 18 19-8 19-18-8-18-19-18zm0 9a9 9 0 110 18 9 9 0 010-18z" fill="url(#rim)" />
      <circle cx="100" cy="203" r="15" fill="url(#brass)" />
      <path d="M100 38c-34 0-52 28-55 66-3 36-12 58-33 76 0 0 2 14 88 14s88-14 88-14c-21-18-30-40-33-76-3-38-21-66-55-66z" fill="url(#brass)" />
      <path d="M12 180c10 9 44 15 88 15s78-6 88-15c3 4 3 10 0 13-12 9-46 15-88 15s-76-6-88-15c-3-3-3-9 0-13z" fill="url(#rim)" />
      <path d="M70 64c-10 12-14 30-15 52" stroke="#FFF6D8" strokeOpacity=".7" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** The one bold element: a giant brass bell. Tap = sound + vibration + swing (swing off for reduced motion). */
export default function Bell({ onRing, colour }: { onRing: () => void; colour: string }) {
  const [rung, setRung] = useState(0);
  return (
    <button className="bell" data-testid="buzz" aria-label="Ring the bell" style={{ "--me": colour } as React.CSSProperties}
      onClick={() => { ringBell(); buzzHaptic(); setRung((n) => n + 1); onRing(); }}>
      <BellArt key={rung} className={rung ? "swing" : ""} />
      <span>Ring it</span>
    </button>
  );
}
