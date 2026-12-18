"use client";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Theme, Widget } from "@/lib/themes";

const balls = ["1", "4", "0", "W", "6", "1"];

function Body({ w }: { w: Widget }) {
  if (w === "cricket")
    return (
      <>
        <div className="pp-row"><span className="pp-kicker">Live · IND vs AUS</span><span className="pp-mut">17.2 ov</span></div>
        <div className="pp-row pp-main"><strong className="pp-big">142/3</strong><span className="pp-side">Kohli 61*<br />Pant 34*</span></div>
        <div className="pp-bar" aria-hidden="true"><i style={{ width: "72%" }} /></div>
        <div className="pp-row"><span className="pp-mut">Need 41 off 16</span>
          <span className="pp-balls" aria-label="Last six balls: 1, 4, 0, wicket, 6, 1">{balls.map((b, n) => <b key={n} data-k={b === "W" ? "w" : b === "4" || b === "6" ? "b" : undefined}>{b}</b>)}</span></div>
      </>
    );
  if (w === "upi")
    return (
      <>
        <div className="pp-row"><span className="pp-kicker">UPI · Payment received</span><span className="pp-mut">just now</span></div>
        <div className="pp-row pp-main"><strong className="pp-big pp-good">+ ₹2,500</strong><span className="pp-chip">Received</span></div>
        <div className="pp-mut">from Aarav Sharma · aarav@okhdfc</div>
      </>
    );
  return (
    <>
      <div className="pp-row"><span className="pp-kicker">Train 12951 · Mumbai Rajdhani</span></div>
      <div className="pp-row pp-main"><strong className="pp-mid">Running 12 min late</strong><span className="pp-acc">Plat 4</span></div>
      <div className="pp-track" aria-hidden="true"><i style={{ width: "50%" }} /><b style={{ left: 0 }} /><b style={{ left: "50%" }} /><b className="o" style={{ left: "100%" }} /></div>
      <div className="pp-row pp-mut"><span>Vadodara 14:05</span><span className="pp-now">Kota 18:42</span><span>Delhi 22:10</span></div>
    </>
  );
}

export default function PillPreview({ theme: t, widget, label }: { theme: Theme; widget: Widget; label: string }) {
  const vars = {
    "--pp-pill": t.pill, "--pp-text": t.text, "--pp-acc": t.accent, "--pp-good": t.good,
    "--pp-mut": t.muted, "--pp-wt": t.wallTop, "--pp-wb": t.wallBottom, "--pp-wink": t.wallInk,
  } as CSSProperties;
  return (
    <figure className="pp" style={vars} aria-label={label}>
      <div className="pp-status" aria-hidden="true"><span>9:41</span><span className="pp-batt" /></div>
      <motion.div className="pp-pill" layout transition={{ type: "spring", stiffness: 420, damping: 36 }}>
        <span className="pp-cam" aria-hidden="true" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={widget} className="pp-body" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.16 }}>
            <Body w={widget} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="pp-lock" aria-hidden="true"><span className="pp-clock">9:41</span><span>Friday, 18 December</span></div>
      <span className="pp-home" aria-hidden="true" />
    </figure>
  );
}
