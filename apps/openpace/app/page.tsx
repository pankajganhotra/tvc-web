import Signup from "./signup";
import Sketcher from "./sketcher";
import { ThemeToggle } from "./ui/theme";

const PLAN = [
  { f: "GPS tracking for runs and rides", d: "Live pace, distance, time and elevation." },
  { f: "Heart rate", d: "From a Bluetooth chest strap." },
  { f: "Routes", d: "Plan a line on the map and follow it." },
  { f: "Stats and history", d: "Every run and ride, kilometre by kilometre." },
  { f: "Privacy zones", d: "Hide where you start and finish." },
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="bar">
          <a className="logo disp" href="/">OpenPace</a>
          <nav aria-label="Main"><a href="#plan">What&apos;s planned</a><a href="#join">Join the list</a><ThemeToggle /></nav>
        </div>
          <div className="wrap herein">
            <div className="pitch">
              <p className="status"><span className="chip">In development</span> Android. Not on Google Play yet.</p>
              <h1 className="disp">Track every run and ride. Pay nothing.</h1>
              <p className="lead">OpenPace is a run and ride tracker we&apos;re building for Android. The features other apps keep behind a subscription are planned free. Join the list and we&apos;ll email you when the test opens.</p>
              <div className="ctas">
                <a className="btn go" href="#join">Join the waitlist</a>
                <a className="btn line" href="#sketch">Sketch a route</a>
              </div>
            </div>
            <figure className="mapcard" id="sketch">
              <Sketcher />
              <figcaption>Tap the map to plot a route. The map is made up; the maths is real.</figcaption>
            </figure>
          </div>
      </header>
      <main>

        <section id="plan" aria-labelledby="plan-h">
          <div className="wrap split">
            <div>
              <h2 id="plan-h" className="disp">What&apos;s planned for the first test</h2>
              <p className="note">Nothing below is finished yet. Each line changes to &ldquo;Ready&rdquo; only when it ships to testers.</p>
            </div>
            <table>
              <caption className="sr">Planned OpenPace features and their status</caption>
              <thead><tr><th scope="col">Feature</th><th scope="col">Status</th></tr></thead>
              <tbody>
                {PLAN.map((p) => (
                  <tr key={p.f}><td><b>{p.f}</b><span>{p.d}</span></td><td><span className="chip">Planned</span></td></tr>
                ))}
                <tr className="price"><td><b>Subscription</b><span>The plan: no subscription and no paywalled features.</span></td><td><span className="chip solid">None</span></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="zone-s" aria-labelledby="zone-h">
          <div className="wrap split">
            <div className="lens day"><svg viewBox="0 0 320 200" aria-hidden="true" className="zonefig">
              <defs><pattern id="h2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v6" className="zhatch" /></pattern></defs>
              <path className="course" d="M60 150 C110 120 120 60 180 70 S260 140 280 60" />
              <circle cx="60" cy="150" r="40" className="zone" fill="url(#h2)" />
              <circle cx="60" cy="150" r="6" className="home" />
            </svg></div>
            <div>
              <h2 id="zone-h" className="disp">Home stays home</h2>
              <p>A privacy zone trims the first and last stretch of every shared route, so nobody can trace a run back to your door. Try it on the map above: the hatched circles cover 200 m.</p>
            </div>
          </div>
        </section>

        <section className="join night" id="join" aria-labelledby="join-h">
          <div className="wrap">
            <h2 id="join-h" className="disp">Be first on the start line</h2>
            <p>Leave your email. We&apos;ll send the Google Play test invite when testing opens, and launch news. Nothing else.</p>
            <Signup source="join" button="Join the waitlist" done="You're on the list. Watch your inbox for the Google Play test invite." hint="Use the Google account on your Android phone." btnClass="btn go" />
          </div>
        </section>
      </main>
      <footer><div className="wrap"><span>OpenPace, made by TVC - TheVibeCoder.</span><span><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a></span></div></footer>
    </>
  );
}
