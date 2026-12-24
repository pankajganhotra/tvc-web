import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Waitlist from "@/components/Waitlist";
import Themes from "@/components/Themes";
import HeroPill from "@/components/HeroPill";
import { ThemeToggle } from "@/components/theme/theme";
import fs from "node:fs";
import path from "node:path";

const faq = [
  ["Is it free?", "Yes. The free version has 4 themes. Pro is ₹199 once, for life, and unlocks everything."],
  ["Is there a subscription or ads?", "No subscription and no ads."],
  ["What does it read?", "Notifications, on your device only. They are never uploaded."],
  ["When can I get it?", "It opens on Google Play next. Leave your email and we will write to you."],
];

export default function Page() {
  const hasVideo = fs.existsSync(path.join(process.cwd(), "public", "spike.mp4"));
  return (
    <main>
      <header className="hero">
        <nav className="top" aria-label="Site"><span className="brand"><i aria-hidden="true" />Live pill</span><div className="topr"><a className="link" href="#join">Early access</a><ThemeToggle /></div></nav>
        <div className="hero-copy">
          <h1>Your notch, doing something useful.</h1>
          <p>Live pill wraps the camera cut-out on your Android phone and shows what is happening right now: the cricket score, a UPI payment, how late your train is.</p>
          <a className="btn" href="#join">Get early access</a>
          <ul className="facts"><li>Free with 4 themes</li><li>Pro ₹199 once, for life</li><li>No subscription, no ads</li></ul>
        </div>
        <div className="hero-art"><HeroPill /></div>
      </header>
      {hasVideo && (
        <section className="proof" aria-labelledby="proof-h">
          <div className="proof-copy">
            <h2 id="proof-h">See it on a phone</h2>
            <p>A real 20 second recording on a Pixel. The cricket score comes from a sample notification, and the pill sits on the camera cut-out.</p>
            <p className="muted">For Android phones with a camera notch or punch hole.</p>
          </div>
          <div className="video"><video src="/spike.mp4" poster="/spike-poster.jpg" controls muted playsInline preload="metadata" aria-label="20 second recording of the live pill running on an Android device" /></div>
        </section>
      )}
      <section className="looks" aria-labelledby="th-h">
        <h2 id="th-h">Six looks. Four are free.</h2>
        <p className="muted">Pick a theme and a widget. These are design previews, not final screenshots.</p>
        <Themes />
      </section>
      <div className="lower">
        <Waitlist />
        <section className="faq" aria-labelledby="faq-h">
          <h2 id="faq-h">Questions</h2>
          <Accordion type="single" collapsible>{faq.map(([q, a]) => (<AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>))}</Accordion>
        </section>
      </div>
      <footer>Notifications are read on-device only and never uploaded. <a href="/privacy">Privacy</a></footer>
    </main>
  );
}
