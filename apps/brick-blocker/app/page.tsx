import Link from "next/link";
import Game from "../components/Game";

const PLAY =
  "https://play.google.com/apps/test/RQ9O55epIbI/ahAO29uNTwnTWNLpYxxgIxZ6GewoKjKV_5E9Fpi54sJP_qhKf4IUF4Tf7SgRu9h_RusLJyzDLCTbgoKHm-_5H7TzZ1";

export default function Home() {
  return (
    <>
      <header className="cabinet">
        <nav className="nav wrap" aria-label="Main">
          <a className="brand" href="#top"><img src="/icon.png" alt="" width="40" height="40" />Brick Blocker</a>
          <div>
            <a href="#how">How to play</a>
            <a href="#get">Get it</a>
          </div>
        </nav>
        <div className="wrap heroin" id="top">
          <div className="pitch">
            <p className="kicker">Android game, in closed testing on Google Play</p>
            <h1>Break every brick with one thumb.</h1>
            <p className="lead">A classic brick breaker made for one thumb. Slide the paddle, aim off its edges and clear the wall. The round on this page plays by the same rules as the app.</p>
            <div className="ctas">
              <a className="btn go" href={PLAY} target="_blank" rel="noopener noreferrer">Join the Google Play test</a>
              <a className="btn ghost" href="#play">Play a round here</a>
            </div>
            <p className="small">Open the test link on your Android phone, accept, then install from Google Play.</p>
          </div>
          <div className="play" id="play">
            <Game />
            <p className="cap">Browser version. The app adds sound, sparks, haptics and six hand-made walls.</p>
          </div>
        </div>
      </header>

      <main>
        <section className="manual" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <h2 id="how-h">How to play</h2>
            <ol className="steps">
              <li>
                <span className="n" aria-hidden="true">1</span>
                <h3>Drag anywhere</h3>
                <p>Slide a finger anywhere on the screen and the paddle follows. Your thumb never covers the ball.</p>
              </li>
              <li className="wide">
                <span className="n" aria-hidden="true">2</span>
                <h3>Tap to launch, then aim</h3>
                <p>Where the ball meets the paddle sets its angle. Catch it near an edge to send it sideways into the gaps.</p>
                <svg viewBox="0 0 320 120" aria-hidden="true" className="angles">
                  <path className="ray" d="M160 96 L60 12" /><path className="ray" d="M160 96 L160 8" /><path className="ray" d="M160 96 L260 12" />
                  <rect className="pad" x="100" y="100" width="120" height="12" rx="6" />
                  <circle className="dot" cx="112" cy="94" r="6" /><circle className="dot" cx="160" cy="94" r="6" /><circle className="dot" cx="208" cy="94" r="6" />
                </svg>
              </li>
              <li>
                <span className="n" aria-hidden="true">3</span>
                <h3>Clear the wall</h3>
                <p>Break every brick to reach the next level. Each one is a little faster than the last.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="bricks" aria-labelledby="bricks-h">
          <div className="wrap">
            <h2 id="bricks-h">Know your bricks</h2>
            <div className="legend">
              <div className="row">
                <span className="b r" /><span className="b y" /><span className="b g" /><span className="b u" />
                <p><b>Glossy bricks</b> go down in one hit.</p>
              </div>
              <div className="row">
                <span className="b a" /><span className="b a cracked" />
                <p><b>Armoured bricks</b> take two. Plan your angles.</p>
              </div>
            </div>
            <ul className="facts">
              <li><b>Six layouts</b> Hand-made walls that get harder each time round.</li>
              <li><b>Three lives</b> A run lasts three lives, and your best score is saved on your phone.</li>
              <li><b>Retro sound</b> Crunchy effects and 8-bit jingles by Kenney.</li>
            </ul>
          </div>
        </section>

        <section className="get" id="get" aria-labelledby="get-h">
          <div className="wrap">
            <h2 id="get-h">Beat your best on your phone</h2>
            <p className="plain">No ads. No accounts. No purchases. Works offline and collects no personal data.</p>
            <a className="btn go" href={PLAY} target="_blank" rel="noopener noreferrer">Join the Google Play test</a>
            <p className="small">Android only, through Google Play closed testing.</p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>Made by TVC - TheVibeCoder. Art and sound effects by <a href="https://kenney.nl">Kenney</a> (CC0).</p>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
