import Image from "next/image";
import { calendarHref, mapsHref, whenLabel, type EventFunction } from "@/lib/invite";
import { functionArt, pairOf, type LoadedTheme } from "@/lib/themes";
import { nameSize } from "./invite";
import { Countdown } from "./scene";

const cut = (src: string, cls: string, w = 900, h = 900) => <Image src={`/art/kit/${src}.webp`} alt="" width={w} height={h} className={cls} sizes="60vw" />;

/** The two names, one above the other. A screen reader hears "Akash weds Diya". */
function Names({ names, wedding }: { names: string; wedding: boolean }) {
  const p = pairOf(names);
  if (!p) return <span className="iv-n">{names}</span>;
  return <><span className="iv-n">{p[0]} </span><span className="iv-weds">{wedding ? "weds" : "&"} </span><span className="iv-n">{p[1]}</span></>;
}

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
        <p className="iv-hi">{t.hi}</p>
        <h1 className={`${nameSize(names)} [overflow-wrap:anywhere]`}><Names names={names} wedding={occasion === "Wedding"} /></h1>
        <p className="mt-2 text-lg font-medium">invite you to their {occasion.toLowerCase()}</p>
        {dateLabel && <p className="text-xl font-semibold">{dateLabel}</p>}
      </div>
      {cut(`couple-${t.couple}`, "iv-couple")}
      {cut("toran", "iv-toran", 1200, 500)}
    </header>
  );
}

/** The blessing and the families' words, inside a temple arch. */
export function Blessing({ t, families, message }: { t: LoadedTheme; families?: string; message?: string }) {
  if (!families && !message) return null;
  return (
    <section className="iv-bless">
      {cut(`floral-${t.floral}`, "iv-flower iv-flower-l")}
      {cut(`floral-${t.floral}`, "iv-flower iv-flower-r")}
      <div className="iv-arch">
        {cut("ganesh", "iv-ganesh")}
        {families && <p className="iv-title text-[28px] leading-snug text-accent">{families}</p>}
        {message && <p className="mt-4 text-lg leading-8">{message}</p>}
      </div>
    </section>
  );
}

/** A carved door for each function; it opens as the guest reaches it. Where the browser cannot tie it to the scroll, it stands open. */
export function PaintedFunctions({ functions, names }: { functions: EventFunction[]; names: string }) {
  if (functions.length === 0) return null;
  const link = "press inline-flex min-h-12 items-center rounded-full border border-accent px-5 text-base font-semibold";
  return (
    <section aria-labelledby="functions" className="iv-fns">
      {cut("lamp", "iv-lamp iv-lamp-l", 263, 807)}
      {cut("lamp", "iv-lamp iv-lamp-r", 263, 807)}
      <h2 id="functions" className="iv-title text-center text-[44px] leading-tight text-accent">The celebrations</h2>
      <ul>
        {functions.map((f) => {
          const maps = mapsHref(f), cal = calendarHref(f, names), when = whenLabel(f.date, f.time);
          return (
            <li key={f.id}>
              <div className="iv-door">
                <div className="iv-room">
                  <Image src={functionArt(f.name)} alt="" fill sizes="300px" className="object-cover" />
                  <div>
                    <h3 className="iv-title text-[32px] leading-[1.05] [overflow-wrap:anywhere]">{f.name}</h3>
                    {when && <p className="mt-2 text-[17px] font-semibold leading-snug">{when}</p>}
                    {f.venue && <p className="mt-1 text-base leading-snug [overflow-wrap:anywhere]">{f.venue}</p>}
                  </div>
                </div>
                {cut("door-left", "iv-leaf iv-leaf-l", 229, 714)}
                {cut("door-right", "iv-leaf iv-leaf-r", 229, 714)}
                {cut("door-frame", "iv-frame", 641, 822)}
              </div>
              {(maps || cal) && (
                <p className="mt-4 flex flex-wrap justify-center gap-3">
                  {maps && <a href={maps} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${f.name}`} className={link}>Directions</a>}
                  {cal && <a href={cal} target="_blank" rel="noopener noreferrer" aria-label={`Add ${f.name} to your calendar`} className={link}>Save date</a>}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The last picture: the procession arrives, and the days left are counted. */
export function Closing({ t, names, start }: { t: LoadedTheme; names: string; start?: string }) {
  return (
    <section className="iv-end">
      <div className="iv-end-words">
        <p className="iv-title text-[36px] leading-tight text-accent">We cannot wait to see you</p>
        {start && <Countdown to={start} />}
        <p className="iv-n iv-sign">{names}</p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/art/${t.id}/wide.webp`} alt="" loading="lazy" className="iv-end-scene" />
      {cut("elephant", "iv-elephant", 689, 735)}
      {cut("peacock", "iv-peacock", 640, 536)}
    </section>
  );
}

/** The mandap that the reply form stands in front of. */
export const Mandap = ({ t }: { t: LoadedTheme }) => (
  <div className="iv-mandap"><Image src={`/art/${t.id}/mandap.webp`} alt="" width={768} height={1344} sizes="(min-width: 900px) 700px, 100vw" /></div>
);
