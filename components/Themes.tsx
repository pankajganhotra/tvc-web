"use client";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

export type Theme = { file: string; name: string; tier: string };

export default function Themes({ themes }: { themes: Theme[] }) {
  const [i, setI] = useState(0);
  const t = themes[i];
  return (
    <MotionConfig reducedMotion="user">
      <div className="picker">
        <Tabs value={String(i)} onValueChange={(v) => setI(Number(v))} orientation="vertical">
          <TabsList className="chips" aria-label="Themes">
            {themes.map((x, n) => (
              <TabsTrigger key={x.file} value={String(n)} className="chip">
                {i === n && <motion.span layoutId="chipsel" className="sel" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                <span>{x.name}</span><small>{x.tier}</small>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="stage">
          <div className="phone">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img key={t.file} src={`/${t.file}`} alt={`${t.name} live pill theme preview`} width={1400} height={1540}
                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
