/**
 * The hero object: one thing we made, shot like a product photo on a cobalt stage under window light.
 * Three real outputs from our live products take turns (CSS only, 8s each, in globals.css under "Hero stage"); reduced motion shows the first.
 */
const OBJECTS = [
  {
    key: "invoice",
    src: "/hero/invoice.webp",
    w: 760,
    h: 1375,
    alt: "An invoice made with our Invoice Generator: Meera Iyer Studio bills Northwind Coffee Co. INR 36,000",
    name: "Invoice Generator",
    line: "Our free invoice tool. Fill it in, get the PDF.",
    href: "https://invoice.thevibecoder.co.in",
  },
  {
    key: "lifafa",
    src: "/hero/lifafa.webp",
    w: 760,
    h: 646,
    alt: "A Shagun Lifafa wedding invite for Aisha and Kabir, with gifts going straight to the couple",
    name: "Shagun Lifafa",
    line: "Wedding invites that take gifts over UPI.",
    href: "https://lifafa.thevibecoder.co.in",
  },
  {
    key: "collage",
    src: "/hero/collage.webp",
    w: 540,
    h: 540,
    alt: "A Throwback collage of nine photos with the year 2019 set in the middle",
    name: "Throwback",
    line: "Nine photos and a year, printed as one collage.",
    href: "https://share.thevibecoder.co.in",
  },
];

export function HeroStage() {
  return (
    <figure className="hero-figure">
      <div className="stage">
        <div className="stage-light" aria-hidden>
          <i /><i /><i /><i />
        </div>
        <ul className="stage-objects">
          {OBJECTS.map((o, i) => (
            <li key={o.key} className={`stage-obj stage-obj--${o.key}`} style={{ animationDelay: `${i * 8}s` }}>
              <span className="stage-piece">
                <span className="stage-shadow" aria-hidden />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.src} alt={o.alt} width={o.w} height={o.h} fetchPriority={i === 0 ? "high" : "low"} />
              </span>
            </li>
          ))}
        </ul>
        <div className="stage-light stage-light--over" aria-hidden>
          <i /><i /><i /><i />
        </div>
        <div className="stage-grain" aria-hidden />
      </div>
      <figcaption className="stage-captions">
        {OBJECTS.map((o, i) => (
          <p key={o.key} className="stage-caption" style={{ animationDelay: `${i * 8}s` }}>
            <a href={o.href} className="font-medium text-ink underline decoration-[var(--glass-line)] decoration-1 underline-offset-[6px] hover:decoration-accent-text">
              {o.name}
            </a>
            <span className="text-muted"> {o.line}</span>
          </p>
        ))}
      </figcaption>
    </figure>
  );
}
