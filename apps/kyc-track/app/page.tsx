import { Header, Footer, EARLY } from "@/components/Chrome";
import Register, { Chip } from "@/components/Register";

const STATUSES = [
  { s: "pending", t: "Uploaded, not checked yet", d: "The client sent it and you have not looked at it yet. It stays under Needs action." },
  { s: "rejected", t: "Sent back", d: "Unreadable, cropped or the wrong document, with your reason written next to it." },
  { s: "expiring", t: "Renew soon", d: "A checked document whose expiry date is inside the next 30 days." },
  { s: "expired", t: "Past its date", d: "The expiry date has gone by. Ask the client for a fresh copy." },
  { s: "verified", t: "Checked by you", d: "Your own record that you checked it. KYC Track does not verify identity with any agency." },
] as const;

export default function Home() {
  return (
    <>
      <Header onHero />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <p className="status"><span className="dot" aria-hidden="true" />Android app in development. Not on Google Play yet.</p>
              <h1>Every client&apos;s KYC, and what is due next.</h1>
              <p className="lede">
                PAN, Aadhaar, passport and address proof for every client, in one list. KYC Track sorts it into what needs
                action and what is done, and flags a document 30 days before it expires.
              </p>
              <div className="cta-row">
                <a className="btn" href={EARLY}>Get early access</a>
                <a className="link" href="#statuses">See the statuses</a>
              </div>
              <p className="hint">Drag the date on the register to see renewals come due.</p>
            </div>
            <div className="arch"><Register /></div>
          </div>
        </section>

        <section id="statuses" className="band tint">
          <div className="wrap split">
            <div>
              <h2>Five words, never just a colour.</h2>
              <p className="muted">Each status pairs an icon with a word, so the list reads the same in bright sun, in dark mode and for colour-blind eyes.</p>
            </div>
            <dl className="ledger">
              {STATUSES.map((x) => (
                <div key={x.s}>
                  <dt><Chip s={x.s} /></dt>
                  <dd><b>{x.t}.</b> {x.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="how" className="band">
          <div className="wrap split">
            <div>
              <h2>Three steps a day, not a spreadsheet.</h2>
              <p className="muted">Built for people who collect KYC for clients: tax and accounts practices, insurance and mutual fund distributors, loan agents and small brokers.</p>
            </div>
            <ol className="steps">
              <li><span className="num">01</span><div><h3>Add a client</h3><p>Name and PAN. Search finds them later by either.</p></div></li>
              <li><span className="num">02</span><div><h3>Attach their documents</h3><p>Photograph or upload each one and note its expiry date, if it has one.</p></div></li>
              <li><span className="num">03</span><div><h3>Work the Needs action list</h3><p>Pending, rejected and expiring documents sit on top. Swipe a row to remind the client.</p></div></li>
            </ol>
          </div>
        </section>

        <section id="data" className="band data">
          <div className="wrap split">
            <div>
              <h2>A tracker, not a verifier.</h2>
              <p className="muted">KYC Track keeps your records in order. The checking is still yours to do, and the files stay in your account.</p>
            </div>
            <div className="facts">
              <h3>What the app will store</h3>
              <ul className="plain">
                <li>Your name and email, from Google sign-in, to sign you in.</li>
                <li>The documents you upload and the client records you create, in your account on Google Firebase.</li>
              </ul>
              <h3>What it will never do</h3>
              <ul className="never">
                <li>Verify identity with UIDAI, CKYC or any other agency</li>
                <li>Share a client&apos;s documents with anyone else</li>
                <li>Show ads or sell data</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="end">
          <div className="end-in">
            <h2>Want it before it reaches Google Play?</h2>
            <p>Write to us and we will send you the test build when it is ready.</p>
            <a className="btn" href={EARLY}>Get early access</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
