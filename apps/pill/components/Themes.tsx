"use client";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MotionConfig, motion } from "motion/react";
import PillPreview from "@/components/PillPreview";
import { THEMES, WIDGETS, type Widget } from "@/lib/themes";

export default function Themes() {
  const [i, setI] = useState(1);
  const [w, setW] = useState<Widget>("upi");
  const t = THEMES[i];
  return (
    <MotionConfig reducedMotion="user">
      <div className="picker">
        <Tabs value={String(i)} onValueChange={(v) => setI(Number(v))} orientation="vertical">
          <TabsList className="chips" aria-label="Themes">
            {THEMES.map((x, n) => (
              <TabsTrigger key={x.id} value={String(n)} className="chip" aria-controls="theme-stage">
                {i === n && <motion.span layoutId="chipsel" className="sel" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                <span className="sw" aria-hidden="true" style={{ background: `linear-gradient(135deg, ${x.pill} 50%, ${x.accent} 50%)` }} />
                <span className="nm">{x.name}</span><small>{x.tier}</small>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="stage" id="theme-stage">
          <PillPreview theme={t} widget={w} label={`${t.name} theme, ${w} widget preview`} />
          <Tabs value={w} onValueChange={(v) => setW(v as Widget)}>
            <TabsList className="seg" aria-label="Widget">
              {WIDGETS.map((x) => (
                <TabsTrigger key={x.id} value={x.id} className="segbtn" aria-controls="theme-stage">
                  {w === x.id && <motion.span layoutId="segsel" className="sel" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                  <span>{x.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>
    </MotionConfig>
  );
}
