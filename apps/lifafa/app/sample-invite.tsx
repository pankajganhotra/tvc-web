// Static sample of what a guest sees. Original art (inline SVG), fictional couple, clearly labelled as a sample.
function Motif({ className }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={className} viewBox="-50 -50 100 100" aria-hidden="true">
      {petals.map((r) => (
        <ellipse key={r} cx="0" cy="-30" rx="7" ry="16" transform={`rotate(${r})`} fill="none" stroke="currentColor" strokeWidth="1.6" />
      ))}
      <circle r="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle r="4" fill="currentColor" />
    </svg>
  );
}

export default function SampleInvite() {
  return (
    <figure className="invite" aria-label="Sample invite for a fictional couple">
      <span className="tag">Sample invite</span>
      <div className="inv-card">
        <Motif className="inv-motif" />
        <p className="inv-kicker">Together with their families</p>
        <p className="inv-names">Aisha <em>&amp;</em> Kabir</p>
        <p className="inv-kicker">invite you to celebrate their wedding</p>
        <ul className="inv-events">
          <li><b>Mehendi</b><span>Fri 12 Feb, 4 pm</span></li>
          <li><b>Sangeet</b><span>Fri 12 Feb, 8 pm</span></li>
          <li><b>Wedding</b><span>Sat 13 Feb, 7 pm</span></li>
        </ul>
        <p className="inv-venue">Rose Garden Lawns, Jaipur</p>
        <div className="inv-rsvp"><span className="inv-q">Will you join us?</span>
          <span className="inv-btns"><span className="chip on">Yes, 3 of us</span><span className="chip">Can&rsquo;t make it</span></span></div>
        <span className="inv-shagun">Send shagun by UPI</span>
      </div>
      <figcaption>Sample only. Names, dates and venue are made up.</figcaption>
    </figure>
  );
}
