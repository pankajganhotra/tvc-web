import Waitlist from "@/components/Waitlist";
import fs from "node:fs";
import path from "node:path";

const themes: [string, string, string][] = [
  ["theme-1-obsidian.png", "Obsidian", "Free"],
  ["theme-2-chai.png", "Chai", "Free"],
  ["theme-3-monsoon.png", "Monsoon", "Free"],
  ["theme-4-mint.png", "Mint Glass", "Free"],
  ["theme-5-gulal.png", "Gulal", "Paid pack"],
  ["theme-6-arcade.png", "Neon Arcade", "Paid pack"],
];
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
      <header className="hero">
        <h1>A live pill for your Android notch</h1>
        <p>Cricket scores, UPI, train status and festival themes, right at the top of your screen. Free with 4 themes. Pro ₹199 lifetime. No subscription. No ads.</p>
        <p><a className="btn" href="#join">Join the waitlist</a></p>
      </header>
      {hasVideo && (
        <section className="card" aria-label="Real recording">
          <video src="/spike.mp4" controls muted playsInline preload="metadata" aria-label="20 second recording of the live pill running on an Android device" />
          <p className="muted small">Real 20 s recording of the early prototype.</p>
        </section>
      )}
      <section className="card" aria-labelledby="th-h">
        <h2 id="th-h">Themes <span className="badge">preview</span></h2>
        <p className="muted">Design previews, not final screenshots.</p>
        <div className="themes">
          {themes.map(([f, n, t]) => (
            <figure key={f}><img src={`/${f}`} alt={`${n} live pill theme preview`} loading="lazy" /><figcaption>{n} · {t} · preview</figcaption></figure>
          ))}
        </div>
      </section>
      <Waitlist />
      <section className="faq" aria-labelledby="faq-h">
        <h2 id="faq-h">FAQ</h2>
        {faq.map(([q, a]) => (<details key={q}><summary>{q}</summary><p>{a}</p></details>))}
      </section>
      <p className="muted small">Notifications are read on-device only and never uploaded. <a href="/privacy">Privacy</a></p>
    </main>
  );
}
