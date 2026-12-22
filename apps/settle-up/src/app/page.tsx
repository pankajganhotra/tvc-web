import Image from 'next/image';
import { Header, Footer, APP_URL } from '@/components/Chrome';
import { AppLink } from '@/components/Tracking';
import { Untangle } from '@/components/Untangle';
import * as I from '@/components/Icons';

const screens = [
  { src: '/screens/friends.webp', h: 1688, alt: 'Friends screen: each friend with whether they owe you or you owe them, and how much', cap: 'Each friend, and where you stand with them' },
  { src: '/screens/add2.webp', h: 1688, alt: 'Split step of a new expense: paid by you, split equally between selected friends', cap: 'Split equally, by exact amounts or by percent' },
  { src: '/screens/groups.webp', h: 1688, alt: 'Groups screen: Goa Trip and Flat 402 with what you are owed and how much is settled', cap: 'A group for the trip, one for the flat' },
  { src: '/screens/activity.webp', h: 1688, alt: 'Activity screen: dated list of expenses and payments with the group each belongs to', cap: 'Every expense and payment, dated' },
];

const facts: [string, string][] = [
  ['Split any way', 'Equally, by exact amounts or by percentage. Rounding is done to the paisa, so the shares always add up to the bill.'],
  ['More than one payer', 'Two people covered the hotel? Enter what each paid on the same expense.'],
  ['Fewest payments', 'Inside a group, Settle Up nets everything out and shows the shortest list of payments that squares everyone.'],
  ['Friends who are not on it yet', 'Add someone as a placeholder and split with them straight away. Their share is waiting when they join.'],
  ['Any currency', 'Pick a default currency and log a purchase in another one when you travel.'],
  ['Record a payback', 'When someone pays you back, record it and the balance moves for both of you.'],
  ['A full history', 'Every expense and settlement stays in the activity list, with who paid and which group it was for.'],
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <h1>Everyone paid for something. Here is who owes whom.</h1>
              <p className="lead">
                Settle Up keeps the running tab for a trip, a flat or a regular dinner. Add what each person paid and it
                works out the fewest payments that square everyone.
              </p>
              <div className="ctas">
                <AppLink className="btn" href={APP_URL}>Open the web app <I.Arrow size={18} /></AppLink>
                <a className="btn btn-quiet" href="#untangle">Try the maths first</a>
              </div>
              <p className="fine">Free, no ads. Sign in with Google or email.</p>
            </div>
            <figure className="hero-shot">
              <Image src="/screens/home.webp" width={780} height={1538} priority sizes="(max-width: 820px) 78vw, 360px" alt="Settle Up home screen: overall you are owed ₹32,950, ₹33,660 owed to you and ₹710 you owe, with Priya, Aarav and Maximilian listed to settle up" />
            </figure>
          </div>
        </section>

        <section className="sec untangle" id="untangle" aria-labelledby="ut-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="ut-h">Four friends, four bills, six IOUs. Or three payments.</h2>
              <p className="body">
                Splitting each bill on its own leaves everyone owing everyone. Settle Up adds it all up and settles the
                group in as few payments as the numbers allow. Change the bills below and watch it work.
              </p>
            </div>
            <Untangle />
            <p className="note">Example trip. The same method runs on your real groups in the app.</p>
          </div>
        </section>

        <section className="sec" id="screens" aria-labelledby="sc-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="sc-h">What it looks like</h2>
              <p className="body">Screens from the app, light theme, with example names and amounts.</p>
            </div>
          </div>
          <ul className="screens" tabIndex={0} aria-label="App screens, scrolls sideways on small screens">
            {screens.map((s) => (
              <li key={s.src}>
                <div className="shot">
                  <Image src={s.src} width={780} height={s.h} sizes="(max-width: 820px) 72vw, 260px" alt={s.alt} />
                </div>
                <p>{s.cap}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec" id="features" aria-labelledby="ft-h">
          <div className="wrap facts-wrap">
            <h2 id="ft-h">What it does</h2>
            <dl className="facts">
              {facts.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="sec" aria-labelledby="pv-h">
          <div className="wrap private">
            <h2 id="pv-h">Your money, your group, nobody else</h2>
            <ul>
              <li>Only the people in an expense or group can see it.</li>
              <li>No ads, and nothing sold to anyone.</li>
              <li>Delete your account and its data from Settings whenever you like.</li>
            </ul>
            <a className="link" href="/privacy-policy">Read the privacy policy</a>
          </div>
        </section>

        <section className="close">
          <div className="wrap close-in">
            <div>
              <h2>Start the tab for your next trip.</h2>
              <p>Free on the web today. The Android app is in testing on Google Play.</p>
            </div>
            <AppLink className="btn btn-invert" href={APP_URL}>Open the web app <I.Arrow size={18} /></AppLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
