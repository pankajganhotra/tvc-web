import Image from "next/image";
import { Guide } from "@/components/guide";
import { apps, experience, person, stack, stops, web } from "@/content/resume";

const onPlay = apps.filter((a) => a.play).length;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Stop({ i, children, className = "" }: { i: number; children: React.ReactNode; className?: string }) {
  const s = stops[i];
  return (
    <section id={s.id} data-stop={i} aria-labelledby={`${s.id}-h`} className={`stop ${className}`}>
      <p className="stop-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className="sheet">
      <aside className="rail" aria-label="Guide">
        <Guide />
      </aside>

      <main id="main">
        <Stop i={0} className="hello">
          <h1 id="hello-h">{person.name}</h1>
          <p className="lede">
            {person.role}. {person.years} years shipping web platforms, realtime systems and Android apps. I run{" "}
            <a href={person.studio.url}>{person.studio.name}</a>, an independent studio, and work remotely from India.
          </p>
          <dl className="facts">
            <div><dt>Own apps</dt><dd>{apps.length}</dd></div>
            <div><dt>On Google Play tracks</dt><dd>{onPlay}</dd></div>
            <div><dt>Years shipping</dt><dd>{person.years}+</dd></div>
          </dl>
          <p className="actions">
            <a className="btn" href="#apps">Start the walk</a>
            <a className="link" href={`mailto:${person.email}?subject=Hello%20Pankaj`}>{person.email}</a>
          </p>
        </Stop>

        <Stop i={1}>
          <h2 id="apps-h">Apps I&apos;m building</h2>
          <p className="intro">Ten Android apps under TVC. Five are already on Google Play test tracks; the rest are in development.</p>
          <ul className="ledger">
            {apps.map((a) => (
              <li key={a.slug}>
                <Image src={`/icons/${a.slug}.png`} alt="" width={48} height={48} className="icon" />
                <div className="row-main">
                  <h3><a href={a.page} {...ext}>{a.name}</a></h3>
                  <p>{a.tagline}</p>
                </div>
                <p className={`status ${a.play ? "on" : "off"}`}>
                  {a.play ? <a href={a.play} {...ext}>{a.stage}</a> : a.stage}
                </p>
              </li>
            ))}
          </ul>
        </Stop>

        <Stop i={2}>
          <h2 id="web-h">Web work</h2>
          <p className="intro">Live sites and tools. Some for clients, some for TVC itself.</p>
          <ul className="shots">
            {web.map((w, n) => (
              <li key={w.name}>
                <a href={w.url} {...ext}>
                  <span className="frame">
                    <Image src={`/covers/${w.cover}`} alt={`${w.name}, home screen`} width={1200} height={750} sizes="(max-width: 900px) 92vw, 340px" priority={n < 2} />
                  </span>
                  <span className="cap"><strong>{w.name}</strong><span className="kind">{w.kind}</span></span>
                  <span className="note">{w.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </Stop>

        <Stop i={3}>
          <h2 id="experience-h">Experience</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.title}>
                <p className="yrs">{e.years}</p>
                <div>
                  <h3>{e.title} <span className="sector">{e.sector}</span></h3>
                  <p>{e.outcome}</p>
                  <p className="tags">{e.stack.join(", ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </Stop>

        <Stop i={4}>
          <h2 id="stack-h">Stack</h2>
          <dl className="stack">
            {stack.map((g) => (
              <div key={g.where}>
                <dt>{g.where}</dt>
                <dd>{g.tools.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Stop>

        <Stop i={5} className="contact">
          <h2 id="contact-h">Have something to build?</h2>
          <p className="intro">Tell me what it is and when you need it. I reply within two working days.</p>
          <p className="actions">
            <a className="btn" href={`mailto:${person.email}?subject=Project%20for%20Pankaj`}>Email {person.email}</a>
            <a className="link" href={person.studio.url}>Visit {person.studio.name}</a>
          </p>
        </Stop>

        <footer className="foot">
          <p>
            The guide is RobotExpressive by Tomás Laulhé (Quaternius), CC0. A custom avatar is coming.
          </p>
        </footer>
      </main>
    </div>
  );
}
