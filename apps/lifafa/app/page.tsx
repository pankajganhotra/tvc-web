import Effects from "./effects";
import SampleInvite from "./sample-invite";
import Waitlist from "./waitlist";

export default function Home() {
  return (
    <>

<div className="w"><nav><b>Lifafa Invites</b><a href="#join">Join the waitlist</a></nav>
<header className="hero"><span className="eyebrow rise" style={{["--i" as string]:0}}>Wedding invites on WhatsApp</span><h1 className="rise" style={{["--i" as string]:1}}>Your wedding invite, RSVP and shagun in <em>one</em> WhatsApp link.</h1>
<p className="lead rise" style={{["--i" as string]:2}}>Send one link on WhatsApp. Guests see your invite, tell you if they are coming, and can send shagun by UPI straight to you.</p>
<div className="btns rise" style={{["--i" as string]:3}}><a className="btn p" data-petals href="#join">Join the waitlist</a><a className="btn s" href="#pricing">See the price</a></div>
<div className="rise" style={{["--i" as string]:4}}><SampleInvite /></div></header></div>
<hr className="rule" />
<section><div className="w"><h2>How it works</h2><div className="steps">
<div className="card fu"><div className="num">1</div><h3>Make your invite</h3><p>Pick a design, add your names, dates and venues for every function: haldi, mehendi, sangeet, wedding.</p></div>
<div className="card fu"><div className="num">2</div><h3>Share one link</h3><p>Send it on WhatsApp to every family group. No app for guests, no login. It opens in the browser.</p></div>
<div className="card fu"><div className="num">3</div><h3>See who is coming</h3><p>Guests RSVP per function with a head count. Shagun lands in your UPI and goes into one register.</p></div></div></div></section>
<hr className="rule" />
<section id="pricing"><div className="w"><h2>Simple price, paid once</h2><div className="plans">
<div className="card plan fu"><h3>Free</h3><p className="price">&#8377;0</p><ul><li>Up to 30 guests</li><li>Invite, RSVP and UPI shagun</li><li>One event</li></ul></div>
<div className="card plan best fu"><h3>Wedding</h3><p className="price">&#8377;499 <small>once</small></p><ul><li>Unlimited guests</li><li>Unlimited events and functions</li><li>RSVP head counts and shagun register</li></ul></div></div>
<p className="note">No subscription. Pay once for your wedding.</p></div></section>
<div className="w"><div className="trust fu"><h2>Your shagun never touches us</h2><p>Guests pay from their own UPI app straight to your UPI ID. Lifafa never holds, moves or pools money. It only keeps the invite, the RSVPs and the register.</p></div></div>
<section><div className="w"><h2>Questions</h2><div className="faq">
<details><summary>Is it ready to use today?</summary><p>Not yet. We are opening to couples on the waitlist first. Join and tell us your wedding month so we open in time for it.</p></details>
<details><summary>Do guests need an app or an account?</summary><p>No. They open your WhatsApp link in the browser, RSVP and pay in their own UPI app.</p></details>
<details><summary>Who holds the shagun money?</summary><p>Nobody but you. It goes straight to your UPI ID.</p></details>
<details><summary>What does it cost?</summary><p>Free for up to 30 guests. &#8377;499 once for unlimited guests and events. No subscription.</p></details>
<details><summary>What do you store?</summary><p>For the couple: names, events and your UPI ID. For a guest: their name, RSVP and, if they send shagun, the amount. No UPI PINs, no bank details.</p></details></div></div></section>
<hr className="rule" />
<section className="cta" id="join"><div className="w"><h2>Get <em>Lifafa Invites</em> first</h2><p>Tell us about your wedding. We open to the waitlist first, in order of wedding date.</p><Waitlist /></div></section>
<footer><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a><p>Lifafa Invites is made by The Vibe Coder.</p></footer>

      <Effects />
    </>
  );
}
