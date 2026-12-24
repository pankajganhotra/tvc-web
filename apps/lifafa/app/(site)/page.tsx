import Image from "next/image";
import Effects from "./effects";
import Waitlist from "./waitlist";
import { ThemeToggle } from "@/components/theme/theme";
import { THEMES, themeDemoCode, type ThemeId } from "@/lib/themes";

const DEMO = "/DEM0WED01";

export default function Home() {
  return (
    <>
      <header className="top"><div className="w top-in">
        <a className="logo" href="/">Shagun Lifafa <span lang="hi">शगुन</span></a>
        <nav aria-label="Main"><a href="#invites">Invites</a><a href="#today">Shagun</a><a href="#price">Price</a><a className="btn sm" href="#join">Get your invite</a><ThemeToggle /></nav>
      </div></header>

      <main>
        <section className="hero">
          <picture>
            <source media="(min-width: 1021px)" srcSet="/art/mahal/wide.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element -- art direction needs <picture> */}
            <img src="/art/mahal/hero.webp" alt="" className="hero-bg" fetchPriority="high" />
          </picture>
          <Image src="/art/kit/couple-red.webp" alt="A bride and groom walking up to a palace, one of the invite designs" width={586} height={806} priority sizes="40vw" className="hero-couple" />
          <div className="w hero-in">
          <div className="hero-copy">
            <h1 className="rise" style={{ ["--i" as string]: 0 }}>Invite, RSVP and shagun. One WhatsApp link.</h1>
            <p className="lead rise" style={{ ["--i" as string]: 1 }}>Guests open your link in the browser, see the invite, tell you who is coming to each function, and send shagun from their UPI app straight to yours.</p>
            <ul className="status rise" style={{ ["--i" as string]: 2 }}>
              <li>Six animated invites with music, free</li>
              <li>A head count for every function</li>
              <li>UPI straight to you, and a register of who gave</li>
            </ul>
            <div className="btns rise" style={{ ["--i" as string]: 3 }}>
              <a className="btn p" href="#join">Get your invite</a>
              <a className="btn s" href="#invites">See the designs</a>
            </div>
          </div>
        </div></section>

        <section id="invites" className="worlds-sec"><div className="w">
          <div className="sec-head"><h2>Six worlds to invite them into</h2>
            <p>Tap one to open it the way a guest would: break the seal, hear the music, walk up to the palace. Every function gets its own card with directions.</p></div>
          </div>
          <ul className="worlds" tabIndex={0} aria-label="Invite designs">
            {(Object.keys(THEMES) as ThemeId[]).map((id) => { const t = THEMES[id]; return (
              <li key={id}><a href={`/${themeDemoCode(id)}`} style={{ color: t.sky, ["--mist" as string]: t.mist }}>
                <Image src={`/art/${id}/hero.webp`} alt="" fill sizes="300px" className="world-scene" />
                <Image src={`/art/kit/couple-${t.couple}.webp`} alt="" width={900} height={900} sizes="200px" className="world-couple" />
                <span className="world-name"><b>{t.name}</b><span>{t.note}</span></span>
              </a></li>); })}
          </ul>
          <p className="fine w">Samples use made-up names. All artwork and music are our own.</p>
        </section>

        <section id="today" className="today"><div className="w">
          <div className="sec-head"><h2>Then the shagun, in the same link</h2>
            <p>Make a page in the app, add what you are saving for, and share the link. Guests pick an amount and pay in their own UPI app. When they tap &ldquo;I&rsquo;ve paid&rdquo;, their name and amount go into your register so you can thank them.</p></div>
          <div className="shots">
            <figure className="shot"><Image src="/img/shagun-goals.png" alt="Live guest page: the couple's names and three savings goals with progress bars" width={780} height={1840} sizes="(max-width: 760px) 80vw, 340px" /><figcaption>The guest sees your goals.</figcaption></figure>
            <figure className="shot"><Image src="/img/shagun-give.png" alt="Live guest page: pick a goal and an amount, then pay with UPI" width={780} height={1840} sizes="(max-width: 760px) 80vw, 340px" /><figcaption>They pick an amount and pay by UPI.</figcaption></figure>
            <div className="shot-copy">
              <p>Screens from a sample page.</p>
              <a className="btn s" href={DEMO}>Open the live sample</a>
              <a className="btn p" href="#join">Make your own</a>
            </div>
          </div>
        </div></section>

        <section className="ledger-sec"><div className="w">
          <h2>One link, three jobs</h2>
          <ol className="ledger">
            <li><span className="ln">1</span><div><h3>Invite</h3><p>Names, families, every function from haldi to reception, with a Maps link for each venue.</p></div></li>
            <li><span className="ln">2</span><div><h3>RSVP</h3><p>One reply per family, a head count per function. No app and no login for guests.</p></div></li>
            <li><span className="ln">3</span><div><h3>Shagun</h3><p>UPI straight to you, a register of who gave what, and a thank-you note for each guest.</p></div></li>
          </ol>
        </div></section>

        <section id="price" className="price"><div className="w">
          <h2>Pay once for the wedding, or not at all</h2>
          <div className="plans">
            <div className="plan"><h3>Free</h3><p className="amt">₹0</p><ul><li>Up to 30 guest families</li><li>Invite, RSVP and UPI shagun</li><li>Every design</li></ul></div>
            <div className="plan best"><h3>Unlimited</h3><p className="amt">₹499 <small>once</small></p><ul><li>Unlimited guests</li><li>Unlimited events and functions</li><li>Guest list you can export</li></ul></div>
          </div>
          <p className="fine">The ₹499 plan is not on sale yet, so everything is free for now. Guests never pay a fee.</p>
        </div></section>

        <section className="trust"><div className="w trust-in">
          <h2>Your shagun never touches us</h2>
          <p>Guests pay from their own UPI app straight to your UPI ID. Shagun Lifafa never holds, moves or pools money. We keep the invite, the replies and the register, nothing else.</p>
        </div></section>

        <section className="join" id="join"><div className="w join-in">
          <div><h2>Get your invite</h2><p>Tell us about your wedding and we&rsquo;ll send you the link to make your invite, RSVP and shagun page.</p></div>
          <Waitlist />
        </div></section>

        <section className="faq-sec"><div className="w">
          <h2>Questions</h2>
          <div className="faq">
            <details><summary>How do I make one?</summary><p>Leave your details in the form above and we&rsquo;ll send you the link to set it up. You sign in with Google, add your functions and pick a design, and you get one link to send on WhatsApp.</p></details>
            <details><summary>Can I change it after sending?</summary><p>Yes. Change a time, a venue or the design whenever you like. The link stays the same.</p></details>
            <details><summary>Do guests need an app or an account?</summary><p>No. They open your WhatsApp link in the browser and pay in their own UPI app.</p></details>
            <details><summary>Who holds the shagun money?</summary><p>Nobody but you. It goes straight to your UPI ID.</p></details>
            <details><summary>What do you store?</summary><p>For the couple: names, events, goals and your UPI ID. For a guest: their name, their reply and, if they tell you they paid, the amount. No UPI PIN, bank or card details.</p></details>
          </div>
        </div></section>

      </main>

      <footer className="w foot"><p>Shagun Lifafa is made by The Vibe Coder.</p><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a></footer>
      <Effects />
    </>
  );
}
