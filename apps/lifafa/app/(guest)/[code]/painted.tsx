import Image from "next/image";
import { calendarHref, mapsHref, whenLabel, type EventFunction } from "@/lib/invite";
import { functionArt, type LoadedTheme } from "@/lib/themes";
import { nameSize } from "./invite";
import { Countdown } from "./scene";

const cut = (src: string, cls: string, w = 900, h = 900) => <Image src={`/art/kit/${src}.webp`} alt="" width={w} height={h} className={cls} sizes="60vw" />;

/** The first screen: names in the sky, the couple walking towards the palace. The layers move apart on scroll. */
export function PaintedHero({ t, names, occasion, dateLabel }: { t: LoadedTheme; names: string; occasion: string; dateLabel: string }) {
  return (
    <header className="iv">
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={`/art/${t.id}/wide.webp`} />
        {/* eslint-disable-next-line @next/next/no-img-element -- art direction needs <picture> */}
        <img src={`/art/${t.id}/hero.webp`} alt="" className="iv-scene" fetchPriority="high" />
      </picture>
      <div className="iv-names">
        <p lang="hi" className="iv-hi">{t.hi}</p>
        <h1 className={`font-display ${nameSize(names)} leading-[1.06] [overflow-wrap:anywhere]`}>{names}</h1>
        <p className="mt-2 text-lg font-medium">invite you to their {occasion.toLowerCase()}</p>
        {dateLabel && <p className="text-xl font-semibold">{dateLabel}</p>}
      </div>
      {cut(`couple-${t.couple}`, "iv-couple")}
      {cut("toran", "iv-toran", 1200, 500)}
    </header>
  );
}

/** The blessing, the families' words and the countdown, inside a temple arch. */
export function Blessing({ t, families, message, start }: { t: LoadedTheme; families?: string; message?: string; start?: string }) {
  if (!families && !message && !start) return null;
  return (
    <section className="iv-bless">
      {cut(`floral-${t.floral}`, "iv-flower iv-flower-l")}
      {cut(`floral-${t.floral}`, "iv-flower iv-flower-r")}
      <div className="iv-arch">
        {cut("ganesh", "iv-ganesh")}
        {families && <p className="font-display text-2xl leading-snug text-accent">{families}</p>}
        {message && <p className="mt-4 text-lg leading-8">{message}</p>}
        {start && <Countdown to={start} />}
      </div>
    </section>
  );
}

/** One gold-rimmed card per function; they slide sideways on a phone. */
export function PaintedFunctions({ functions, names }: { functions: EventFunction[]; names: string }) {
  if (functions.length === 0) return null;
  const link = "press inline-flex min-h-12 items-center rounded-full border border-current px-4 text-base font-semibold";
  return (
    <section aria-labelledby="functions" className="iv-fns">
      <h2 id="functions" className="text-center font-display text-4xl text-accent">The functions</h2>
      <ul tabIndex={0} aria-label="Functions">
        {functions.map((f) => {
          const maps = mapsHref(f), cal = calendarHref(f, names), when = whenLabel(f.date, f.time);
          return (
            <li key={f.id}>
              <Image src={functionArt(f.name)} alt="" fill sizes="320px" className="object-cover" />
              <div>
                <h3 className="font-display text-3xl leading-tight [overflow-wrap:anywhere]">{f.name}</h3>
                {when && <p className="mt-2 text-lg font-semibold">{when}</p>}
                {f.venue && <p className="text-base [overflow-wrap:anywhere]">{f.venue}</p>}
                {(maps || cal) && (
                  <p className="mt-4 flex flex-wrap justify-center gap-2">
                    {maps && <a href={maps} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${f.name}`} className={link}>Directions</a>}
                    {cal && <a href={cal} target="_blank" rel="noopener noreferrer" aria-label={`Add ${f.name} to your calendar`} className={link}>Save date</a>}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The mandap that the reply form stands in front of. */
export const Mandap = ({ t }: { t: LoadedTheme }) => (
  <div className="iv-mandap"><Image src={`/art/${t.id}/mandap.webp`} alt="" width={768} height={1344} sizes="(min-width: 900px) 700px, 100vw" /></div>
);
