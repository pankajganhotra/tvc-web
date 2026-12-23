"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { stops } from "@/content/resume";
import { Walker2D } from "./walker-2d";

export type Motion = { lastScroll: number; speed: number; dir: 1 | -1; stop: number };

const RobotScene = dynamic(() => import("./robot-scene"), { ssr: false });

function canRun3D() {
  const forced = new URLSearchParams(location.search).get("guide");
  if (forced) return forced === "3d";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 4) <= 2 || (nav.deviceMemory ?? 4) < 2) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return false;
    // Software renderers (SwiftShader, llvmpipe) cannot hold the frame rate: use the 2D walker.
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

export function Guide() {
  const root = useRef<HTMLDivElement>(null);
  const motion = useRef<Motion>({ lastScroll: 0, speed: 0, dir: 1, stop: 0 });
  const [mode, setMode] = useState<"2d" | "3d">("2d");
  const [stop, setStop] = useState(0);
  const [voice, setVoice] = useState(false);

  useEffect(() => {
    if (canRun3D()) setMode("3d");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"));
    let lastY = scrollY;
    let idle: number | undefined;
    const onScroll = () => {
      const y = scrollY;
      const dy = y - lastY;
      lastY = y;
      const m = motion.current;
      m.lastScroll = performance.now();
      m.speed = Math.min(60, Math.abs(dy));
      if (dy) m.dir = dy > 0 ? 1 : -1;
      const el = root.current;
      if (el) {
        el.dataset.walking = "1";
        el.dataset.dir = m.dir > 0 ? "down" : "up";
        clearTimeout(idle);
        idle = window.setTimeout(() => delete el.dataset.walking, 160);
      }
      const line = innerHeight * 0.5;
      let s = 0;
      for (const sec of sections) if (sec.getBoundingClientRect().top < line) s = Number(sec.dataset.stop);
      if (innerHeight + y >= document.documentElement.scrollHeight - 4) s = sections.length - 1;
      if (s !== m.stop) {
        m.stop = s;
        setStop(s);
      }
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    if (!voice || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(stops[stop].line);
    u.lang = "en-IN";
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    return () => speechSynthesis.cancel();
  }, [voice, stop]);

  return (
    <div className="guide" ref={root} data-mode={mode}>
      <div className="bubble" aria-live="polite">
        <p className="bubble-label">{String(stop + 1).padStart(2, "0")} {stops[stop].label}</p>
        <p>{stops[stop].line}</p>
      </div>
      <div className="stage" aria-hidden="true">
        {mode === "3d" ? <RobotScene motion={motion} onSlow={() => new URLSearchParams(location.search).get("guide") !== "3d" && setMode("2d")} /> : <Walker2D />}
        <span className="shadow" />
      </div>
      <button type="button" className="voice" aria-pressed={voice} onClick={() => setVoice((v) => !v)}>
        {voice ? "Voice on" : "Read aloud"}
      </button>
    </div>
  );
}
