import Image from "next/image";
import Effects from "./effects";
import { DESIGNS, GuestMock, Invite } from "./invite";
import Waitlist from "./waitlist";

const APP = "https://app.lifafa.thevibecoder.co.in";
const DEMO = "https://www.thevibecoder.co.in/lifafa/DEM0WED01";

const Today = () => <span className="st on">Works today</span>;
const Soon = () => <span className="st">Coming</span>;

export default function Home() {
  return (
    <>
      <header className="top"><div className="w top-in">
        <a className="logo" href="/">Shagun Lifafa <span lang="hi">शगुन</span></a>
        <nav aria-label="Main"><a href="#today">Today</a><a href="#invites">Invites</a><a href="#price">Price</a><a className="btn sm" href={APP}>Open the app</a></nav>
      </div></header>

      <main>
        <section className="hero"><div className="w hero-in">
          <div className="hero-copy">
            <h1 className="rise" style={{ ["--i" as string]: 0 }}>Invite, RSVP and shagun. One WhatsApp link.</h1>
            <p className="lead rise" style={{ ["--i" as string]: 1 }}>Guests open your link in the browser, see the invite, tell you who is coming to each function, and send shagun from their UPI app straight to yours.</p>
            <ul className="status rise" style={{ ["--i" as string]: 2 }}>
              <li><Today /> Shagun page with UPI and a register of who gave</li>
              <li><Soon /> Invite designs and RSVP per function</li>
            </ul>
            <div className="btns rise" style={{ ["--i" as string]: 3 }}>
              <a className="btn p" href={APP}>Make a shagun page</a>
              <a className="btn s" href="#join">Get invites first</a>
            </div>
          </div>
          <figure className="stage" aria-label="Design preview of the guest page with invite, RSVP and shagun">
            <div className="env-back" aria-hidden="true" />
            <div className="phone"><GuestMock /></div>
            <div className="env-front" aria-hidden="true"><span className="coin">₹1</span></div>
            <figcaption>Design preview: invite and RSVP are coming. Names are made up.</figcaption>
          </figure>
        </div></section>

        <section id="today" className="today"><div className="w">
          <div className="sec-head"><Today /><h2>What works today: your shagun page</h2>
            <p>Make a page in the app, add what you are saving for, and share the link. Guests pick an amount and pay in their own UPI app. When they tap &ldquo;I&rsquo;ve paid&rdquo;, their name and amount go into your register so you can thank them.</p></div>
          <div className="shots">
            <figure className="shot"><Image src="/img/shagun-goals.png" alt="Live guest page: the couple's names and three savings goals with progress bars" width={780} height={1840} sizes="(max-width: 760px) 80vw, 340px" /><figcaption>The guest sees your goals.</figcaption></figure>
            <figure className="shot"><Image src="/img/shagun-give.png" alt="Live guest page: pick a goal and an amount, then pay with UPI" width={780} height={1840} sizes="(max-width: 760px) 80vw, 340px" /><figcaption>They pick an amount and pay by UPI.</figcaption></figure>
            <div className="shot-copy">
              <p>Screens from the live sample page, as it is today.</p>
              <a className="btn s" href={DEMO}>Open the live sample</a>
              <a className="btn p" href={APP}>Make your own</a>
            </div>
          </div>
        </div></section>

        <section id="invites"><div className="w">
          <div className="sec-head"><Soon /><h2>Coming next: the invite in the same link</h2>
            <p>Add every function with its date, time and venue. Guests reply per function with how many are coming, and you see the head count for each one. The shagun page stays below the invite, so it is still one link.</p></div>
          <ul className="designs">
            {DESIGNS.map((d) => (
              <li key={d.id}><Invite design={d.id} compact /><h3>{d.name}</h3><p>{d.note}</p></li>
            ))}
          </ul>
          <p className="fine">Four designs in progress. Samples use made-up names.</p>
        </div></section>

        <section className="ledger-sec"><div className="w">
          <h2>One link, three jobs</h2>
          <ol className="ledger">
            <li><span className="ln">1</span><div><h3>Invite</h3><p>Names, families, every function from haldi to reception, with a Maps link for each venue.</p></div><Soon /></li>
            <li><span className="ln">2</span><div><h3>RSVP</h3><p>One reply per family, a head count per function. No app and no login for guests.</p></div><Soon /></li>
            <li><span className="ln">3</span><div><h3>Shagun</h3><p>UPI straight to you, a register of who gave what, and a thank-you note for each guest.</p></div><Today /></li>
          </ol>
        </div></section>

        <section id="price" className="price"><div className="w">
          <h2>Pay once for the wedding, or not at all</h2>
          <div className="plans">
            <div className="plan"><h3>Free</h3><p className="amt">₹0</p><ul><li>Up to 30 guest families</li><li>Invite, RSVP and UPI shagun</li><li>Every design</li></ul></div>
            <div className="plan best"><h3>Unlimited</h3><p className="amt">₹499 <small>once</small></p><ul><li>Unlimited guests</li><li>Unlimited events and functions</li><li>Guest list you can export</li></ul></div>
          </div>
          <p className="fine">Shagun pages are free today. The ₹499 plan starts when invites launch. Guests never pay a fee.</p>
        </div></section>

        <section className="trust"><div className="w trust-in">
          <h2>Your shagun never touches us</h2>
          <p>Guests pay from their own UPI app straight to your UPI ID. Shagun Lifafa never holds, moves or pools money. We keep the invite, the replies and the register, nothing else.</p>
        </div></section>

        <section className="faq-sec"><div className="w">
          <h2>Questions</h2>
          <div className="faq">
            <details><summary>What can I use today?</summary><p>The shagun page: your goals, UPI straight to you, and a register of who gave. Open the app, sign in with Google and share your link.</p></details>
            <details><summary>When do invites and RSVP come?</summary><p>We are building them now. Join the list below with your wedding month and we will open them to you first.</p></details>
            <details><summary>Do guests need an app or an account?</summary><p>No. They open your WhatsApp link in the browser and pay in their own UPI app.</p></details>
            <details><summary>Who holds the shagun money?</summary><p>Nobody but you. It goes straight to your UPI ID.</p></details>
            <details><summary>What do you store?</summary><p>For the couple: names, events, goals and your UPI ID. For a guest: their name, their reply and, if they tell you they paid, the amount. No UPI PIN, bank or card details.</p></details>
          </div>
        </div></section>

        <section className="join" id="join"><div className="w join-in">
          <div><h2>Get invites first</h2><p>Tell us about your wedding. We open invites and RSVP in order of wedding date.</p></div>
          <Waitlist />
        </div></section>
      </main>

      <footer className="w foot"><p>Shagun Lifafa is made by The Vibe Coder.</p><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a></footer>
      <Effects />
    </>
  );
}
