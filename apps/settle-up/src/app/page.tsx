import type { ReactNode } from 'react';
import { Header, Footer, APP_URL } from '@/components/Chrome';
import { AppLink } from '@/components/Tracking';
import { Reveal, Amount } from '@/components/Motion';
import * as I from '@/components/Icons';

const tints = ['#2A3320', '#1F2E27', '#33211F', '#262626'];
function Av({ n, t = 0 }: { n: string; t?: number }) {
  return <span className="av" style={{ background: tints[t] }} aria-hidden="true">{n}</span>;
}

function Person({ n, icon, name, sub, t, children }: { n?: string; icon?: ReactNode; name: string; sub?: string; t?: number; children: ReactNode }) {
  return (
    <div className="mrow">
      {icon ? <span className="av gi" aria-hidden="true">{icon}</span> : <Av n={n ?? ''} t={t} />}
      <div className="grow"><div className="mname">{name}</div>{sub && <div className="msub">{sub}</div>}</div>
      {children}
    </div>
  );
}

function Feature({ id, icon, label, title, text, flip, children }: { id?: string; icon: ReactNode; label: string; title: string; text: string; flip?: boolean; children: ReactNode }) {
  return (
    <section className="sec" id={id}>
      <div className={`wrap row ${flip ? 'flip' : ''}`}>
        <Reveal className="row-text">
          <span className="ico">{icon}</span>
          <p className="label">{label}</p>
          <h2>{title}</h2>
          <p className="body">{text}</p>
        </Reveal>
        <Reveal className="row-mock" delay={80}>{children}</Reveal>
      </div>
    </section>
  );
}

const checks = ['Add groups and friends', 'Equal, exact or percentage splits', 'Multi-payer expenses', 'Real-time balance updates', 'Partial settlements', 'Debt simplification', 'Placeholder (ghost) members', 'Group and friend views', 'Full activity history', 'Expense detail breakdown', 'Secure cloud backend', 'Google Sign-In'];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="hero">
          <div className="wrap">
            <p className="pill"><span className="dot" />Free on web, Android in closed test</p>
            <h1>Less stress when sharing expenses with <em>anyone.</em></h1>
            <p className="lead">Keep track of shared expenses and balances with housemates, trips, groups, friends and family. Settle up in seconds.</p>
            <div className="ctas">
              <AppLink className="btn" href={APP_URL}>Open web app <I.Arrow size={18} /></AppLink>
              <span className="btn btn-ghost" role="note"><I.Android size={18} />Google Play (closed test)</span>
            </div>
            <p className="fine">Free to use. No credit card required.</p>

            <div className="stage" role="img" aria-label="Settle Up app preview: the Lisbon trip group showing you are owed $128.50, a new dinner expense and a payment received.">
              <div className="float f-left" aria-hidden="true">
                <p className="label">New expense</p>
                <div className="fl-title">Dinner at Cervejaria</div>
                <div className="fl-amt num">$96.00</div>
                <div className="chips"><span>Paid by Maria</span><span>Split equally</span></div>
              </div>
              <div className="phone" aria-hidden="true">
                <div className="ph-top"><span className="ph-back"><I.Arrow size={16} /></span><div><div className="mname">Lisbon trip</div><div className="msub">5 people, 14 expenses</div></div></div>
                <div className="ph-hero">
                  <p className="label">You are owed</p>
                  <Amount value={128.5} className="ph-big pos" />
                </div>
                <Person n="MR" name="Maria R." sub="owes you" t={0}><Amount value={84} sign="+" className="pos amt" /></Person>
                <Person n="JT" name="James T." sub="owes you" t={1}><Amount value={62.5} sign="+" className="pos amt" /></Person>
                <Person n="PS" name="Priya S." sub="you owe" t={2}><Amount value={18} sign="-" className="neg amt" /></Person>
                <div className="ph-btn">Settle up</div>
              </div>
              <div className="float f-right" aria-hidden="true">
                <span className="tick"><I.Check size={16} /></span>
                <div><div className="mname">Maria paid you back</div><div className="msub">Bank transfer, just now</div></div>
                <Amount value={40} sign="+" className="pos amt" />
              </div>
            </div>
          </div>
        </section>

        <div id="features" />
        <Feature icon={<I.Chart />} label="Balances" title="Track balances" text="See exactly who owes whom at a glance. Settle Up keeps a running net balance across all your shared expenses and payments, updated the moment anything changes.">
          <div className="card">
            <div className="net"><p className="label">Net balance</p><Amount value={51.5} sign="+" className="pos big" /></div>
            <Person n="AK" name="Arjun K." sub="owes you" t={0}><Amount value={84} sign="+" className="pos amt" /></Person>
            <Person n="SP" name="Shreya P." sub="you owe" t={2}><Amount value={32.5} sign="-" className="neg amt" /></Person>
            <Person n="RV" name="Rahul V." sub="all square" t={3}><span className="badge b-ok">Settled</span></Person>
          </div>
        </Feature>

        <Feature flip icon={<I.Split />} label="Split" title="Organize and split expenses" text="Add an expense and split it equally, by exact amount or by percentage. Multi-payer expenses are supported too, which is ideal for trips where different people pay different bills.">
          <div className="card">
            <div className="seg" aria-hidden="true"><span className="on">Equally</span><span>Exact</span><span>Percent</span></div>
            <div className="split-head"><div><div className="mname">Groceries</div><div className="msub">Paid by you</div></div><Amount value={100} className="amt" /></div>
            <Person n="ME" name="You" t={0}><Amount value={33.34} className="amt mut" /></Person>
            <Person n="KM" name="Kiran M." t={1}><Amount value={33.33} className="amt mut" /></Person>
            <Person n="PA" name="Priya A." t={2}><Amount value={33.33} className="amt mut" /></Person>
            <div className="total"><I.CheckCircle size={16} />Total $100.00, fully allocated</div>
          </div>
        </Feature>

        <Feature icon={<I.Send />} label="Payback" title="Pay friends back" text="Settle up with a friend and record any cash, bank transfer or card payment. Partial payments are supported, so settle what you can, whenever you can. The balance updates instantly.">
          <div className="card">
            <p className="msub pay-to">Recording payment to <strong>Arjun K.</strong></p>
            <div className="mrow sel"><span className="ic"><I.Bank size={18} /></span><span className="grow mname">Bank transfer</span><span className="radio on"><I.Check size={12} /></span></div>
            <div className="mrow"><span className="ic"><I.Card size={18} /></span><span className="grow mname dim">Debit / credit card</span><span className="radio" /></div>
            <div className="mrow"><span className="ic"><I.Cash size={18} /></span><span className="grow mname dim">Cash</span><span className="radio" /></div>
            <div className="prog">
              <div className="prog-t"><span>Partial payment</span><span className="num"><Amount value={40} className="" /> of $84.00</span></div>
              <div className="bar"><i style={{ width: '48%' }} /></div>
            </div>
            <div className="toast"><I.CheckCircle size={16} />Payment recorded. $44.00 still owed.</div>
          </div>
        </Feature>

        <Feature flip icon={<I.Users />} label="Groups" title="Groups for every occasion" text="Create groups for your apartment, your next trip or a shared project. Settle Up simplifies debts within the group so the fewest possible payments clear everyone's slate.">
          <div className="card">
            <Person icon={<I.Home size={18} />} name="Flat 4B" sub="4 members, 12 expenses"><span className="badge b-lime">+$210</span></Person>
            <Person icon={<I.Plane size={18} />} name="Lisbon trip" sub="5 members, 14 expenses"><span className="badge b-lime">+$128.50</span></Person>
            <Person icon={<I.Utensils size={18} />} name="Friday dinners" sub="3 members, 8 expenses"><span className="badge b-red">&minus;$46</span></Person>
            <Person icon={<I.Users size={18} />} name="Ski weekend" sub="6 members, 31 expenses"><span className="badge b-ok">Settled</span></Person>
          </div>
        </Feature>

        {/* Checklist */}
        <section className="sec center">
          <div className="wrap">
            <Reveal>
              <p className="label">Everything included</p>
              <h2>The whole nine yards</h2>
              <p className="body sub">Every feature you need to manage shared money, without the complexity.</p>
            </Reveal>
            <ul className="checks">
              {checks.map((c, i) => (
                <Reveal as="li" key={c} delay={(i % 4) * 40}><span className="ck"><I.Check size={14} /></span>{c}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Steps */}
        <section className="sec" id="how">
          <div className="wrap">
            <Reveal><p className="label">How it works</p><h2>Simple, in three steps</h2></Reveal>
            <div className="steps">
              {[
                [<I.Plus key="a" />, 'Add an expense', 'Enter an amount, choose who paid and pick how to split it. Done in under 10 seconds.'],
                [<I.Calc key="b" />, 'Settle Up does the math', 'Balances update instantly. Multi-payer expenses, uneven splits and penny rounding are all handled correctly.'],
                [<I.CheckCircle key="c" />, 'Settle up anytime', 'Record a payment by bank transfer, card or cash and watch the balance drop. Partial payments welcome.'],
              ].map(([ic, t, d], i) => (
                <Reveal key={i} className="step" delay={i * 80}>
                  <div className="step-top"><span className="ico">{ic}</span><span className="label">Step {i + 1}</span></div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <Reveal className="wrap center">
            <h2>Ready to stop stressing about shared expenses?</h2>
            <p className="body sub">Free for everyone. No subscription, no hidden fees.</p>
            <div className="ctas"><AppLink className="btn" href={APP_URL}>Open web app <I.Arrow size={18} /></AppLink></div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
