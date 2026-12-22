import Game from "./game";
import Signup from "./signup";

const HINT = "Use the Google account on your Android phone. We email you the Play test link and launch news, nothing else.";
const DONE = "You're on the list. Watch your inbox for the Google Play test invite.";

const shots = [
  { src: "/img/shot-1.webp", alt: "Start screen: the Kafila Run title, your best score and the three rules above a Start button" },
  { src: "/img/shot-2.webp", alt: "A run in progress: the march heads up the left lane past an officer and a barricade" },
  { src: "/img/shot-3.webp", alt: "Hopping a barricade while an officer waits further up the road" },
  { src: "/img/shot-4.webp", alt: "Game over screen: march stopped at 33 metres, with a Run again button" },
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <nav className="nav wrap" aria-label="Main">
          <a className="brand" href="/"><img src="/img/icon.png" alt="" width="36" height="36" />Kafila Run</a>
          <div>
            <a href="#rules">Rules</a>
            <a href="#join">Join the test</a>
          </div>
        </nav>
        <div className="wrap heroin">
          <div className="pitch">
            <p className="kicker">Android game, in closed testing on Google Play</p>
            <h1>Lead the <em>march</em>. Dodge the line.</h1>
            <p className="lead">A one-thumb endless runner. Three lanes, a flag, and a crowd that grows behind you the longer you last. The demo on this page plays by the same rules as the Android game.</p>
            <div className="ctas">
              <a className="btn go" href="#join">Get the test invite</a>
              <a className="btn ghost" href="#play">Play a run here</a>
            </div>
          </div>
          <div className="play" id="play">
            <Game />
            <p className="cap">Browser demo. The Android game adds sound, haptics and a Play Games leaderboard.</p>
          </div>
        </div>
      </header>

      <main>
        <section className="rules" id="rules" aria-labelledby="rules-h">
          <div className="wrap">
            <h2 id="rules-h">Three rules of the road</h2>
            <ol className="placards">
              <li className="placard">
                <svg viewBox="0 0 64 40" aria-hidden="true"><path d="M22 8 8 20l14 12M42 8l14 12-14 12" /></svg>
                <h3>Swipe to switch lanes</h3>
                <p>Swipe, or tap the left or right side. The kafila follows your line.</p>
              </li>
              <li className="placard">
                <svg viewBox="0 0 64 40" aria-hidden="true"><path d="M32 4v24M20 14l12-10 12 10" /><rect x="8" y="30" width="48" height="8" rx="2" /></svg>
                <h3>Swipe up to hop</h3>
                <p>Barricades are low. Swipe up or tap the middle, sail over and land running.</p>
              </li>
              <li className="placard">
                <svg viewBox="0 0 64 40" aria-hidden="true"><circle cx="32" cy="9" r="6" /><rect x="20" y="18" width="24" height="20" rx="3" /><path d="M10 6l44 30" /></svg>
                <h3>Officers can&apos;t be hopped</h3>
                <p>Too tall to jump. Change lanes in time, or the march stops.</p>
              </li>
            </ol>
            <p className="note">The road speeds up the longer you last, and rows of two arrive once you&apos;re warmed up. At least one lane is always open.</p>
          </div>
        </section>

        <section className="shots" aria-labelledby="shots-h">
          <div className="wrap">
            <h2 id="shots-h">From the Android build</h2>
            <p className="sub">Screenshots from the Google Play listing.</p>
          </div>
          <ul className="reel wrap">
            {shots.map((s) => (
              <li key={s.src}><img src={s.src} alt={s.alt} width="540" height="960" loading="lazy" /></li>
            ))}
          </ul>
        </section>

        <section className="print" aria-labelledby="print-h">
          <div className="wrap">
            <h2 id="print-h">The small print, printed large</h2>
            <dl>
              <div><dt>Offline</dt><dd>Runs need no signal. Ads load only when you&apos;re online.</dd></div>
              <div><dt>Ads</dt><dd>A banner on the main menu, an occasional ad after a run, and an optional video if you want to continue a run.</dd></div>
              <div><dt>No account</dt><dd>Open it and run. No sign-up and no in-app purchases. Google Play Games sign-in for the leaderboard is optional.</dd></div>
              <div><dt>Your data</dt><dd>Your best score stays on your phone; if you sign in to Play Games, run distances go to Google&apos;s leaderboard. Ads are served by Google AdMob; the <a href="/privacy-policy">privacy policy</a> has the details.</dd></div>
            </dl>
          </div>
        </section>

        <section className="join" id="join" aria-labelledby="join-h">
          <div className="wrap">
            <h2 id="join-h">Get the Play test invite</h2>
            <p>Kafila Run is in closed testing on Google Play. Leave your email and play it on your phone before launch.</p>
            <Signup source="join" button="Join the test" done={DONE} hint={HINT} btnClass="btn go" />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>Original cartoon satire. No real person, party or event is depicted.</p>
          <p><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a><a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a></p>
        </div>
      </footer>
    </>
  );
}
