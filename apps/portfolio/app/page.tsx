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
            {person.role} in {person.location}. {person.years} years with React, Next.js, Node.js, NestJS and TypeScript, shipping real-time and data-heavy products in healthcare and analytics. I also run{" "}
            <a href={person.studio.url}>{person.studio.name}</a>, my own studio.
          </p>
          <dl className="facts">
            <div><dt>Own apps</dt><dd>{apps.length}</dd></div>
            <div><dt>On Google Play tracks</dt><dd>{onPlay}</dd></div>
            <div><dt>Years shipping</dt><dd>{person.years}+</dd></div>
          </dl>
          <p className="actions">
            <a className="btn" href="#apps">Start the walk</a>
            <a className="link" href={person.linkedin} {...ext}>LinkedIn</a>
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
          <p className="intro">Live sites and tools from the studio. Some for clients, some for TVC itself.</p>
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
              <li key={e.years}>
                <p className="yrs">{e.years}</p>
                <div>
                  <h3>{e.title}</h3>
                  <p className="sector">{e.place}</p>
                  {e.points.length > 0 && <ul className="points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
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
          <p className="intro">Tell me what it is and when you need it.</p>
          <p className="actions">
            <a className="btn" href={`mailto:${person.email}`}>Email me</a>
            <a className="link" href={person.linkedin} {...ext}>LinkedIn</a>
            <a className="link" href={person.github} {...ext}>GitHub</a>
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
