import Game from "./game";
import Signup from "./signup";
import { ThemeToggle } from "./ui/theme";

const HINT = "Use the Google account on your Android phone. We email you the Play test link and launch news, nothing else.";
const DONE = "You're on the list. Watch your inbox for the Google Play test invite.";

const shots = [
  { src: "/img/shot-1.webp", alt: "Start screen: the Caravan Dash title, your best score and the three rules above a Start button" },
  { src: "/img/shot-2.webp", alt: "A run in progress: the march heads up the left lane past an officer and a barricade" },
  { src: "/img/shot-3.webp", alt: "Hopping a barricade while an officer waits further up the road" },
  { src: "/img/shot-4.webp", alt: "Game over screen: march stopped at 33 metres, with a Run again button" },
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <nav className="nav" aria-label="Main">
          <a className="brand" href="/"><img src="/img/icon.png" alt="" width="36" height="36" />Caravan Dash</a>
          <div>
            <a href="#rules">Rules</a>
            <a href="#join">Join the test</a>
            <ThemeToggle />
          </div>
        </nav>
        <div className="heroin">
          <div className="pitch">
            <p className="kicker">Android game, in closed testing on Google Play</p>
            <h1>Lead the <em>march</em>. Dodge the line.</h1>
            <p className="lead">A one-thumb endless runner. Three lanes, a flag, and a crowd that grows behind you the longer you last. The demo here plays by the same rules as the Android game.</p>
            <div className="ctas">
              <a className="btn go" href="#join">Get the test invite</a>
              <a className="link" href="#play">Play a run here</a>
            </div>
          </div>
          <div className="play" id="play">
            <Game />
            <p className="cap">Browser demo. The Android game adds sound, haptics and a Play Games leaderboard.</p>
          </div>
        </div>
      </header>

      <ul className="facts wrap" aria-label="At a glance">
        <li><b>One thumb</b>swipe or tap</li>
        <li><b>Runs offline</b>no signal needed</li>
        <li><b>No account</b>open it and run</li>
        <li><b>Free on Android</b>with ads</li>
      </ul>

      <main>
        <section className="rules wrap" id="rules" aria-labelledby="rules-h">
          <figure className="archshot">
            <img src={shots[2].src} alt={shots[2].alt} width="540" height="960" loading="lazy" />
          </figure>
          <div>
            <h2 id="rules-h">Three rules of the road</h2>
            <ol className="steps">
              <li><h3>Swipe to switch lanes</h3><p>Swipe, or tap the left or right side. The caravan follows your line.</p></li>
              <li><h3>Swipe up to hop</h3><p>Barricades are low. Swipe up or tap the middle, sail over and land running.</p></li>
              <li><h3>Officers can&apos;t be hopped</h3><p>Too tall to jump. Change lanes in time, or the march stops.</p></li>
            </ol>
            <p className="note">The road speeds up the longer you last, and rows of two arrive once you&apos;re warmed up. At least one lane is always open.</p>
          </div>
        </section>

        <section className="shots" aria-labelledby="shots-h">
          <div className="wrap">
            <h2 id="shots-h">From the Android build</h2>
            <p className="sub">Screenshots from the Google Play listing.</p>
          </div>
          <ul className="fan">
            {shots.map((s) => (
              <li key={s.src}><img src={s.src} alt={s.alt} width="540" height="960" loading="lazy" /></li>
            ))}
          </ul>
        </section>

        <section className="print wrap" aria-labelledby="print-h">
          <h2 id="print-h">The small print, printed large</h2>
          <dl>
            <div><dt>Offline</dt><dd>Runs need no signal. Ads load only when you&apos;re online.</dd></div>
            <div><dt>Ads</dt><dd>A banner on the main menu, an occasional ad after a run, and an optional video if you want to continue a run.</dd></div>
            <div><dt>No account</dt><dd>Open it and run. No sign-up and no in-app purchases. Google Play Games sign-in for the leaderboard is optional.</dd></div>
            <div><dt>Your data</dt><dd>Your best score stays on your phone; if you sign in to Play Games, run distances go to Google&apos;s leaderboard. Ads are served by Google AdMob; the <a href="/privacy-policy">privacy policy</a> has the details.</dd></div>
          </dl>
        </section>

        <section className="join" id="join" aria-labelledby="join-h">
          <h2 id="join-h">Get the Play test invite</h2>
          <p>Caravan Dash is in closed testing on Google Play. Leave your email and play it on your phone before launch.</p>
          <Signup source="join" button="Join the test" done={DONE} hint={HINT} btnClass="btn go" />
        </section>
      </main>

      <footer className="foot wrap">
        <p>Original cartoon satire. No real person, party or event is depicted.</p>
        <p><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a><a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a></p>
      </footer>
    </>
  );
}
