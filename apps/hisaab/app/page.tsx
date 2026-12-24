import Image from "next/image";
import Link from "next/link";
import Signup from "./signup";
import { ThemeToggle } from "../components/theme/theme";

const FEATURES = [
  {
    id: "import",
    img: "/screens/cas-password.webp",
    alt: "Hisaab asking for the CAS statement password, with a note that it is used once and not saved",
    title: "Every fund, from one statement",
    body: [
      "Ask CAMS, KFintech, NSDL or CDSL to email your CAS. It's free and lists every mutual fund and demat holding under your PAN.",
      "Pick the PDF in Hisaab and type its password. The file is read on your phone. The password is used once and never saved. Importing a newer statement adds only what is new.",
    ],
  },
  {
    id: "check",
    img: "/screens/check-returns.webp",
    alt: "Portfolio check showing XIRR and a line comparing the funds with the same money in a Nifty 50 index fund",
    title: "How it's doing, as plain facts",
    body: [
      "Your XIRR, overall and by fund. A second line shows the same money, on the same dates, in a Nifty 50 index fund. The mix by asset class, market cap and sector. Where two funds hold the same stocks. What you pay in fund expenses, in rupees a year.",
      "Every screen says where its data comes from and how old it is. Hisaab shows facts from your data. It doesn't tell you what to buy or sell.",
    ],
  },
  {
    id: "plan",
    img: "/screens/plan.webp",
    alt: "Plan screen showing ₹733 safe to spend today, with salary, commitments and yearly costs laid out",
    title: "What you can spend today",
    body: [
      "Your salary, minus your SIPs, EMIs, premiums, rent and a share of yearly costs like insurance, gives what is left for the month. Hisaab divides it by the days to pay day.",
      "The SIPs and loans you already added count automatically. Log a spend and the number updates.",
    ],
  },
  {
    id: "goals",
    img: "/screens/goal.webp",
    alt: "A goal for college fees showing the amount linked so far, progress and the monthly amount needed at the rate the user set",
    title: "Goals that use your own numbers",
    body: [
      "Set a target and a date, link the holdings meant for it, and type the yearly return you want to assume. Hisaab does the arithmetic: how far along you are, and the monthly amount that closes the gap at your rate.",
      "Add your spouse, parents or kids and import each person's CAS. See each net worth, or the family's together.",
    ],
  },
];

const NEVER = [
  ["Ask you to sign up", "There is no account. An app lock (fingerprint, face or PIN) keeps it yours."],
  ["Send your data to a server", "Holdings, loans and spends are stored encrypted on your phone. TVC has no copy."],
  ["Save your statement password", "It opens the PDF once, in memory, and is cleared."],
  ["Read your SMS", "Hisaab doesn't ask for SMS or call-log access. You import a statement or type it in."],
  ["Show ads or sell you funds", "No ads, no distributor commission, no \"advisor\" calls. You pay for the app, so it has nothing else to sell."],
];

const FAQ = [
  ["Is this investment advice?", "No. Hisaab shows facts and arithmetic on your own data: values, XIRR, costs, overlap. It never names a fund to buy, never says switch or exit, and never ranks funds. Goal math uses a return rate you type in."],
  ["Which statements can it read?", "The CAS that CAMS, KFintech, NSDL or CDSL email to you. Reprinted statements and MF Central statements aren't supported yet, and Hisaab says so instead of importing part of one."],
  ["How are fund values kept up to date?", "Once a day your phone fetches the NAVs AMFI publishes. Offline, the last NAV stays in place with its date. Stocks are valued from your CDSL or NSDL statement, or a price you type in, because Hisaab has no live stock price feed."],
  ["What if I lose my phone?", "Your data is only on your phone, so keep a backup. Hisaab exports an encrypted backup file you can save anywhere you like, such as your own Google Drive, and restore it on a new phone."],
  ["When can I use it?", "Hisaab v2 is being built now, for Android first. Join the list and we'll email you once, when it is on Google Play."],
];

function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Hisaab home">
      Hisaab<span className="dbl" aria-hidden="true" />
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap top-in">
          <Wordmark />
          <nav aria-label="Sections">
            <a href="#import">How it works</a>
            <a href="#private">Privacy</a>
            <a href="#price">Price</a>
            <a className="btn small" href="#join">Join the list</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap">
          <div className="hero-copy">
            <h1 className="ledger">
              <span className="l">What you own,</span>
              <span className="l minus"><span className="sign" aria-hidden="true">−</span><span className="sr">minus </span>what you owe,</span>
              <span className="rule" aria-hidden="true" />
              <span className="l sum">is what you&rsquo;re worth.</span>
              <span className="dbl big" aria-hidden="true" />
            </h1>
            <p className="lead">
              Hisaab puts your family&rsquo;s mutual funds, stocks, FDs, EPF, gold, property and loans in one net worth, next to the
              amount you can safely spend today. It all stays on your phone.
            </p>
            <Signup source="hero" />
            <p className="meta">Android first. Hisaab v2 is in development.</p>
          </div>
          <figure className="phone hero-phone">
            <Image className="on-light" src="/screens/home.webp" alt="Hisaab home screen: you own, you owe, the net worth total, safe to spend today, and a one-year trend" width={390} height={844} priority sizes="(max-width: 860px) 300px, 390px" />
            <Image className="on-dark" src="/screens/home-dark.webp" alt="Hisaab home screen in dark mode: you own, you owe, the net worth total, safe to spend today, and a one-year trend" width={390} height={844} sizes="(max-width: 860px) 300px, 390px" />
            <figcaption>From the v2 design. The figures are examples.</figcaption>
          </figure>
        </section>

        <section className="answers" aria-labelledby="answers-h">
          <div className="wrap">
            <h2 id="answers-h" className="sec-title">Four questions, answered on one phone</h2>
            <ol className="q4">
              <li><b>What do I own?</b> Funds, stocks, deposits, retirement accounts, gold, property and cash.</li>
              <li><b>What do I owe?</b> Home, car and personal loans, with EMIs and dates.</li>
              <li><b>How is it doing?</b> XIRR, mix, overlap and costs, from your own statements.</li>
              <li><b>What can I spend today?</b> One number, after every commitment is counted.</li>
            </ol>
          </div>
        </section>

        {FEATURES.map((f, i) => (
          <section key={f.id} id={f.id} className={`feature wrap ${i % 2 ? "flip" : ""}`} aria-labelledby={`${f.id}-h`}>
            <div className="feature-copy">
              <h2 id={`${f.id}-h`} className="sec-title">{f.title}</h2>
              {f.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <figure className="phone">
              <Image src={f.img} alt={f.alt} width={390} height={844} sizes="(max-width: 860px) 280px, 340px" />
            </figure>
          </section>
        ))}

        <section id="private" className="private" aria-labelledby="private-h">
          <div className="wrap">
            <h2 id="private-h" className="sec-title">What Hisaab will never do</h2>
            <p className="sub">Most money apps are free because they earn from what they sell you. Hisaab is paid for by its users, so the list below is the whole business model.</p>
            <dl className="never">
              {NEVER.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="price" className="wrap price" aria-labelledby="price-h">
          <h2 id="price-h" className="sec-title">Price</h2>
          <p className="sub">The planned launch price. Pro starts with a 14-day free trial.</p>
          <div className="plans">
            <div className="plan">
              <h3>Free</h3>
              <p className="amt">₹0</p>
              <ul>
                <li>Net worth home, every asset and loan by hand</li>
                <li>Unlimited CAS imports and daily NAVs</li>
                <li>XIRR overall and by fund, asset-class mix</li>
                <li>Safe to spend today and manual spends</li>
                <li>2 goals, 12 months of trend</li>
                <li>Reminders, app lock, encrypted backup</li>
              </ul>
            </div>
            <div className="plan pro">
              <h3>Pro</h3>
              <p className="amt">₹599 <span>a year, or ₹99 a month</span></p>
              <ul>
                <li>Everything in Free</li>
                <li>Market cap, sector, overlap and cost check</li>
                <li>Comparison with a Nifty 50 index fund</li>
                <li>Family: up to 6 people</li>
                <li>Unlimited goals and full trend history</li>
                <li>Voice logging and a home-screen widget</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="join" className="join" aria-labelledby="join-h">
          <div className="wrap join-in">
            <h2 id="join-h" className="sec-title">Get it when it&rsquo;s on Google Play</h2>
            <p>Leave your email and we&rsquo;ll send one note on launch day.</p>
            <Signup source="footer" />
          </div>
        </section>

        <section className="wrap faq" aria-labelledby="faq-h">
          <h2 id="faq-h" className="sec-title">Questions</h2>
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <Wordmark />
          <p>Hisaab shows facts from your own data. It is not investment advice, and TVC is not a SEBI-registered investment adviser.</p>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
            <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>
            <a href="https://www.thevibecoder.co.in">Made by TheVibeCoder</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
