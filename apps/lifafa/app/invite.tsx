// Invite designs and the merged guest page, drawn as live HTML. Fictional couple, labelled as a design preview.
export type Design = "marigold" | "ivory" | "peacock" | "minimal";

export const DESIGNS: { id: Design; name: string; note: string }[] = [
  { id: "marigold", name: "Genda", note: "Marigold garland, warm and loud, for a haldi-to-baraat week." },
  { id: "ivory", name: "Haathi daant", note: "Ivory card, double gold rule, for a formal family invite." },
  { id: "peacock", name: "Mor", note: "Deep peacock teal with gold, for an evening wedding." },
  { id: "minimal", name: "Saada", note: "Plain white and big type, for couples who want quiet." },
];

const FUNCTIONS = [
  { name: "Haldi", when: "Fri 12 Feb, 10 am", where: "Home, Malviya Nagar" },
  { name: "Sangeet", when: "Fri 12 Feb, 8 pm", where: "Rose Garden Lawns" },
  { name: "Wedding", when: "Sat 13 Feb, 7 pm", where: "Rose Garden Lawns" },
];

function Garland() {
  return (
    <svg className="garland" viewBox="0 0 240 28" aria-hidden="true">
      <path d="M4 4 Q120 40 236 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {Array.from({ length: 11 }, (_, i) => {
        const t = (i + 0.5) / 11, x = 4 + 232 * t, y = 4 + 36 * t * (1 - t) * 2;
        return <circle key={i} cx={x} cy={y} r={i % 2 ? 4.2 : 5.4} fill="currentColor" opacity={i % 2 ? 0.55 : 0.9} />;
      })}
    </svg>
  );
}

export function Invite({ design, compact = false }: { design: Design; compact?: boolean }) {
  return (
    <div className={`inv d-${design}${compact ? " compact" : ""}`}>
      {design === "marigold" && <Garland />}
      <p className="inv-k">With the blessings of our families</p>
      <p className="inv-n">Aisha <span>&amp;</span> Kabir</p>
      <p className="inv-k">invite you to their wedding</p>
      <p className="inv-d">Saturday 13 February 2027, Jaipur</p>
    </div>
  );
}

export function GuestMock() {
  return (
    <div className="gm">
      <Invite design="marigold" />
      <div className="gm-sec">
        <p className="gm-h">Functions</p>
        <ul className="gm-fn">
          {FUNCTIONS.map((f) => (
            <li key={f.name}><b>{f.name}</b><span>{f.when}</span><span>{f.where}</span></li>
          ))}
        </ul>
      </div>
      <div className="gm-sec">
        <p className="gm-h">Will you come?</p>
        <ul className="gm-rsvp">
          {FUNCTIONS.map((f, i) => (
            <li key={f.name}><span>{f.name}</span><span className="step"><i>−</i><b>{[2, 3, 3][i]}</b><i>+</i></span></li>
          ))}
        </ul>
        <span className="gm-btn ink">Send RSVP</span>
      </div>
      <div className="gm-sec">
        <p className="gm-h">Shagun</p>
        <p className="gm-p">Goes from your UPI app straight to Kabir.</p>
        <span className="gm-btn">Give ₹1,100 with UPI</span>
      </div>
    </div>
  );
}
