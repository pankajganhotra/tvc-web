import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Waitlist from "@/components/Waitlist";
import Themes from "@/components/Themes";
import PillPreview from "@/components/PillPreview";
import { THEMES } from "@/lib/themes";
import fs from "node:fs";
import path from "node:path";

const faq = [
  ["Is it free?", "Yes. The free version has 4 themes. Pro is ₹199 once, for life, and unlocks everything."],
  ["Is there a subscription or ads?", "No subscription and no ads."],
  ["What does it read?", "Notifications, on your device only. They are never uploaded."],
  ["Is it ready?", "Not yet. We are testing demand first. Join the waitlist and we will email you."],
];

export default function Page() {
  const hasVideo = fs.existsSync(path.join(process.cwd(), "public", "spike.mp4"));
  return (
    <main>
      <div className="top"><span className="brand"><i aria-hidden="true" />Live pill</span><a className="link" href="#join">Waitlist</a></div>
      <header className="hero">
        <div>
          <h1>A live pill for your Android notch</h1>
          <p>Cricket scores, UPI, train status and festival themes, right at the top of your screen.</p>
          <a className="btn" href="#join">Join the waitlist</a>
          <div className="facts"><span>Free with 4 themes</span><span>Pro ₹199 lifetime</span><span>No subscription, no ads</span></div>
        </div>
        <div className="hero-phone"><PillPreview theme={THEMES[0]} widget="cricket" label="Live pill wrapped around the camera notch, showing a cricket score in the Obsidian theme" /></div>
      </header>
      {hasVideo && (
        <section className="block" aria-label="Real recording">
          <div className="video"><video src="/spike.mp4" controls muted playsInline preload="metadata" aria-label="20 second recording of the live pill running on an Android device" /></div>
          <p className="muted small">Real 20 s recording of the early prototype in Firebase Test Lab. The cricket score is a test notification.</p>
        </section>
      )}
      <section className="block" aria-labelledby="th-h">
        <h2 id="th-h">Themes <span className="badge">preview</span></h2>
        <p className="muted">Design previews, not final screenshots.</p>
        <Themes />
      </section>
      <Waitlist />
      <section className="faq" aria-labelledby="faq-h">
        <h2 id="faq-h">FAQ</h2>
        <Accordion type="single" collapsible>{faq.map(([q, a]) => (<AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>))}</Accordion>
      </section>
      <footer className="small">Notifications are read on-device only and never uploaded. <a href="/privacy">Privacy</a></footer>
    </main>
  );
}
