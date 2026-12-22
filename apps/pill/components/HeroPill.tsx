"use client";
import { useEffect, useState } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import PillPreview from "@/components/PillPreview";
import { THEMES, WIDGETS, type Theme } from "@/lib/themes";

// Black Obsidian pill on a pale daylight wallpaper: the pill is the only dark object on the page.
const hero: Theme = { ...THEMES[0], wallTop: "#f6f9fb", wallBottom: "#cbdae5", wallInk: "#10151b" };

export default function HeroPill() {
  const still = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (still) return;
    const t = setInterval(() => setN((v) => (v + 1) % WIDGETS.length), 3200);
    return () => clearInterval(t);
  }, [still]);
  const w = WIDGETS[n];
  return (
    <MotionConfig reducedMotion="user">
      <div className="hero-phone">
        <PillPreview theme={hero} widget={w.id} label={`Live pill around the camera notch, showing the ${w.label} widget`} />
      </div>
    </MotionConfig>
  );
}
