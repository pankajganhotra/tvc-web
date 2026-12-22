import Effects from "./effects";
import Signup from "./signup";

export default function Home() {
  return (
    <>

<header><div className="wrap"><a className="logo disp" href="/">Open<b>Pace</b></a><nav><a href="#free">Free features</a><a href="#routes">Routes</a><a href="#privacy">Privacy</a><a href="#join">Join the test</a></nav></div></header>
<main>
<div className="hero"><div className="wrap">
<div><h1 className="disp">Every feature.<br /><span>Zero subscription.</span></h1>
<p className="sub">Track, analyse and share your runs and rides. Free.</p>
<a className="soon" href="#join">Join the Android test</a>
<p className="small">Not yet listed on Google Play. Testers get it first.</p></div>
<div className="phone"><span className="tag disp num">No. 001</span><div className="screen">
<svg viewBox="0 0 260 200" aria-label="Sample route map"><path d="M0 150 L260 120 M0 60 L260 90 M70 0 L90 200 M180 0 L160 200" stroke="#33373f" strokeWidth="8" fill="none"/>
<path className="route" pathLength="1" d="M30 160 C50 110 70 130 90 90 S140 40 170 80 S210 130 230 50"/></svg>
<div className="live num"><div><small>Pace</small><b>5:12</b></div><div><small>Distance</small><b data-n="8.4" data-d="1">8.4</b></div><div><small>Elevation</small><b>112 m</b></div><div><small>Heart rate</small><b>151</b></div></div>
</div></div></div></div>
<div className="strip" aria-hidden="true"><div className="track">
<span>Pace</span><span>Distance</span><span>Elevation</span><span>Heart rate</span><span>Routes</span><span>Stats</span><span>Pace</span><span>Distance</span><span>Elevation</span><span>Heart rate</span><span>Routes</span><span>Stats</span>
<span>Pace</span><span>Distance</span><span>Elevation</span><span>Heart rate</span><span>Routes</span><span>Stats</span><span>Pace</span><span>Distance</span><span>Elevation</span><span>Heart rate</span><span>Routes</span><span>Stats</span></div></div>
<div className="wrap bibs num">
<div className="bib"><small>Pace</small><b className="disp">min/km</b></div>
<div className="bib"><small>Distance</small><b className="disp">km</b></div>
<div className="bib"><small>Elevation</small><b className="disp">m</b></div>
<div className="bib"><small>Heart rate</small><b className="disp">bpm</b></div></div>
<section id="free"><div className="wrap"><h2 className="disp">What others charge for, free</h2>
<table><thead><tr><th>Feature</th><th>OpenPace</th></tr></thead><tbody>
<tr><td>Run and ride tracking</td><td className="yes">&#10003; Free</td></tr>
<tr><td>Routes</td><td className="yes">&#10003; Free</td></tr>
<tr><td>Stats and analysis</td><td className="yes">&#10003; Free</td></tr>
<tr><td>Subscription</td><td className="yes">&#10003; None</td></tr>
</tbody></table>
<p className="small">The list grows only as features ship; anything unfinished will be marked "soon".</p></div></section>
<section id="routes" className="dark"><div className="wrap">
<div><h2 className="disp">Your route, <span className="pr">your line</span></h2><p>Plan and follow routes, then look back at every kilometre of the run or ride you tracked.</p></div>
<svg viewBox="0 0 600 340" aria-label="Sample GPS line"><path className="route" pathLength="1" style={{"stroke": "#2F6BFF"}} d="M40 280 C100 200 140 260 200 170 S300 60 380 150 S500 250 560 60"/></svg></div></section>
<section id="privacy"><div className="wrap"><div className="callout"><h2 className="disp">Privacy zones</h2><p>Hide where you start and finish, so home stays home.</p></div></div></section>
<section className="cta" id="join"><div className="wrap"><h2 className="disp">Run free.<br />Ride free.</h2><p className="cta-sub">Join the Android test. We email you the Google Play invite when testing opens.</p><Signup source="cta" button="Join the test" done="You're in. Watch your inbox for the Google Play test invite." hint="Use the Google account on your Android phone. Invite and launch news only." btnClass="soon" /></div></section>
</main>
<footer><div className="wrap"><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a>&copy; OpenPace</div></footer>


      <Effects />
    </>
  );
}
