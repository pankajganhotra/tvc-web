import Image from "next/image";
import Link from "next/link";
import HeroCanvas from "../components/HeroCanvas";
import s from "./page.module.css";

const PLAY =
  "https://play.google.com/apps/test/RQ9O55epIbI/ahAO29uNTwnTWNLpYxxgIxZ6GewoKjKV_5E9Fpi54sJP_qhKf4IUF4Tf7SgRu9h_RusLJyzDLCTbgoKHm-_5H7TzZ1";

const steps = [
  { n: "01", t: "Drag", d: "Slide a finger anywhere on the screen to move the paddle. Your thumb never covers the action." },
  { n: "02", t: "Launch", d: "Tap to launch the ball. Where it hits the paddle sets its angle, so aim your shots." },
  { n: "03", t: "Smash", d: "Break every brick to clear the wall. Each level is a little faster than the last." },
];

const gallery = [
  { t: "Glossy bricks", d: "Colourful bricks that go down in one hit, with sparks.", c: ["#22E6F2", "#FF3DA8", "#FFD23F"] },
  { t: "Armoured bricks", d: "Grey bricks take two hits. Plan your angles.", c: ["#6b6894", "#6b6894", "#6b6894"] },
  { t: "Six layouts", d: "Hand-made walls that get harder each time round.", c: ["#FF3DA8", "#22E6F2", "#FF3DA8"] },
  { t: "Retro sound", d: "Crunchy effects and 8-bit jingles.", c: ["#FFD23F", "#FFD23F", "#22E6F2"] },
  { t: "Three lives", d: "Three lives per run. Your best score is saved on your phone.", c: ["#FF3DA8", "#FF3DA8", "#FF3DA8"] },
];

export default function Home() {
  return (
    <>
      <header className={s.nav}>
        <a href="#top" className={s.brand}>
          <Image src="/icon.png" alt="" width={36} height={36} />
          BRICK BLOCKER
        </a>
        <nav aria-label="Main">
          <ul className={s.navLinks}>
            <li><a href="#how">How to play</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#play">Get it</a></li>
          </ul>
        </nav>
      </header>
      <main id="top">
        <section className={s.hero}>
          <HeroCanvas />
          <div className={s.heroInner}>
            <h1>Drag. Launch. <span>Smash.</span></h1>
            <p className={s.lead}>A classic brick breaker made for one thumb. No ads, no accounts, no in-app purchases, and it works fully offline.</p>
            <div className={s.ctas}>
              <a className={s.btn} href={PLAY} target="_blank" rel="noopener noreferrer">Join Google Play test</a>
            </div>
            <p className={s.note}>Brick Blocker is in closed testing on Google Play for Android. Open the link on your phone to join.</p>
          </div>
        </section>

        <section id="how" className={s.section} aria-labelledby="how-h">
          <h2 id="how-h">HOW TO PLAY</h2>
          <p className={s.sub}>Three moves. That is the whole game.</p>
          <ol className={s.grid}>
            {steps.map((x) => (
              <li key={x.n} className={s.tile}>
                <span className={s.num} aria-hidden="true">{x.n}</span>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="features" className={s.section} aria-labelledby="f-h" style={{ paddingTop: 0 }}>
          <h2 id="f-h">WHY YOU&apos;LL KEEP PLAYING</h2>
          <p className={s.sub}>Small, fast and polished.</p>
          <ul className={s.gallery}>
            {gallery.map((g) => (
              <li key={g.t} className={s.card}>
                <div className={s.swatch} aria-hidden="true">{g.c.map((c, i) => <i key={i} style={{ background: c }} />)}</div>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="play" className={s.band} aria-labelledby="p-h">
          <h2 id="p-h">BEAT YOUR HIGH SCORE</h2>
          <ul className={s.facts}>
            <li>No ads</li><li>No accounts</li><li>No purchases</li><li>Offline</li>
          </ul>
          <p>Brick Blocker is available to testers on Android through Google Play closed testing.</p>
          <a className={s.btn} href={PLAY} target="_blank" rel="noopener noreferrer">Join Google Play test</a>
        </section>
      </main>
      <footer className={s.footer}>
        <nav aria-label="Legal">
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <p>Made by TVC - TheVibeCoder. Art and sound effects by <a href="https://kenney.nl">Kenney</a> (CC0).</p>
      </footer>
    </>
  );
}
