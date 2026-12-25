// Invite artwork (TVC-194). Every motif is original, hand-written SVG drawn for Shagun Lifafa: no stock art, no fonts
// as images. Bands repeat with <pattern> so they fit any card width; frames scale with the card, so long names
// and Hindi text only make the card taller. One invite per page, so pattern ids are static.
import type { Design, DesignId } from "@/lib/invite";

type M = { d: Design };
const abs = "pointer-events-none absolute";

/** Mandap: a double ogee arch in gold hairline, with a small four-petal flower at the apex. */
const Vivah = ({ d }: M) => (
  <div aria-hidden className={`${abs} inset-3 sm:inset-4`} style={{ color: d.line }}>
    {[0, 7].map((i) => (
      <div key={i} className="absolute" style={{ inset: i }}>
        <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[88px] w-full overflow-visible">
          <path d="M0.5 24 C0.5 12 26 13 38 7 C44 4 48 2.4 50 0.5 C52 2.4 56 4 62 7 C74 13 99.5 12 99.5 24"
            fill="none" stroke="currentColor" strokeWidth={i ? 0.75 : 1.5} vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="absolute inset-x-0 top-[88px] bottom-0 rounded-b-[18px] border-x border-b"
          style={{ borderWidth: i ? 0.75 : 1.5, borderTopWidth: 0, borderColor: "currentColor" }} />
      </div>
    ))}
    <svg viewBox="-12 -12 24 24" className="absolute top-[-6px] left-1/2 size-6 -translate-x-1/2" fill="currentColor">
      {[0, 90, 180, 270].map((r) => <ellipse key={r} rx="3.2" ry="7" cy="-5" transform={`rotate(${r})`} />)}
      <circle r="2.6" fill={d.bg} />
    </svg>
  </div>
);

/** Haldi: a toran of mango leaves and marigolds strung across the top, a plain thread at the foot. */
const Haldi = ({ d }: M) => (
  <>
    <svg aria-hidden className={`${abs} inset-x-0 top-0 h-[54px] w-full`}>
      <defs>
        <pattern id="iv-toran" width="56" height="54" patternUnits="userSpaceOnUse" x="-6">
          <path d="M14 6 C22 16 22 34 14 48 C6 34 6 16 14 6Z" fill={d.line} />
          <path d="M14 10 V44" stroke={d.bg} strokeWidth="1" opacity=".55" />
          <path d="M42 6 C49 14 49 28 42 40 C35 28 35 14 42 6Z" fill={d.line} opacity=".82" />
          <circle cx="28" cy="13" r="6.5" fill="#E5650F" />
          <circle cx="28" cy="13" r="2.4" fill="#B23F06" />
        </pattern>
      </defs>
      <rect width="100%" height="54" fill="url(#iv-toran)" />
      <rect y="4" width="100%" height="2" fill={d.ink} opacity=".7" />
    </svg>
    <span aria-hidden className={`${abs} inset-x-8 bottom-5 h-px`} style={{ background: d.ink, opacity: 0.35 }} />
  </>
);

/** One mehndi corner: a vine with keri (paisley) buds, leaves and dots. Drawn for the top-left, mirrored for the foot. */
const Vine = ({ c, flip }: { c: string; flip?: boolean }) => (
  <svg aria-hidden viewBox="0 0 150 150" className={`${abs} size-[132px] sm:size-[150px] ${flip ? "right-0 bottom-0 rotate-180" : "top-0 left-0"}`}
    fill="none" stroke={c} strokeWidth="1.4" strokeLinecap="round">
    <path d="M0 118 C26 112 34 86 40 62 C46 38 66 22 98 14 C112 10 126 4 136 0" />
    <path d="M40 62 C52 64 62 74 64 88" />
    <path d="M64 30 C66 20 74 14 82 14" />
    {/* keri: teardrop with a curled tip and a dotted inner line */}
    <path d="M70 92 C84 88 96 98 94 112 C92 126 76 132 66 124 C58 118 58 106 66 104 C72 102 76 108 72 112" />
    <path d="M71 99 C81 98 88 105 87 113" strokeDasharray="0.1 4" strokeWidth="2" />
    <path d="M14 82 C10 70 16 58 28 56 C30 68 24 78 14 82Z" />
    <path d="M18 76 L26 62" />
    <path d="M96 40 C104 30 118 30 124 38 C114 46 104 46 96 40Z" />
    <path d="M100 39 L118 37" />
    <g fill={c} stroke="none">
      <circle cx="40" cy="62" r="3.2" /><circle cx="64" cy="30" r="2.4" /><circle cx="110" cy="58" r="2" />
      <circle cx="120" cy="66" r="1.4" /><circle cx="30" cy="104" r="2" /><circle cx="22" cy="112" r="1.4" />
      <circle cx="140" cy="18" r="1.6" /><circle cx="8" cy="134" r="1.6" />
    </g>
  </svg>
);
const Mehndi = ({ d }: M) => (<><Vine c={d.line} /><Vine c={d.line} flip /></>);

/** Dholak: the drum's rope lacing, a zigzag between two rails with a brass ring at every turn. Top and foot. */
const Lacing = ({ d, at }: M & { at: "top" | "bottom" }) => (
  <svg aria-hidden className={`${abs} inset-x-0 h-9 w-full ${at === "top" ? "top-0" : "bottom-0 rotate-180"}`}>
    <defs>
      <pattern id={`iv-lace-${at}`} width="26" height="36" patternUnits="userSpaceOnUse">
        <path d="M0 8 L13 26 L26 8" fill="none" stroke={d.line} strokeWidth="1.5" />
        <circle cx="13" cy="26" r="3" fill="none" stroke="#E86A92" strokeWidth="1.5" />
      </pattern>
    </defs>
    <rect width="100%" height="36" fill={`url(#iv-lace-${at})`} />
    <rect y="6" width="100%" height="2" fill={d.line} />
    <rect y="32" width="100%" height="1" fill={d.line} opacity=".5" />
  </svg>
);
const Sangeet = ({ d }: M) => (<><Lacing d={d} at="top" /><Lacing d={d} at="bottom" /></>);

/** Chandni: a marble jaali of overlapping circles that fades out under the names, and a crescent of light. */
const Chandni = ({ d }: M) => (
  <svg aria-hidden className={`${abs} inset-x-0 top-0 h-56 w-full`}>
    <defs>
      <pattern id="iv-jaali" width="28" height="28" patternUnits="userSpaceOnUse">
        {[[0, 0], [28, 0], [0, 28], [28, 28], [14, 14]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="14" fill="none" stroke={d.line} strokeWidth="1" />
        ))}
      </pattern>
      <linearGradient id="iv-fade" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <mask id="iv-mask"><rect width="100%" height="100%" fill="url(#iv-fade)" /></mask>
      <radialGradient id="iv-moon" cx="50%" cy="0%" r="60%"><stop offset="0" stopColor={d.accent} stopOpacity=".22" /><stop offset="1" stopColor={d.accent} stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#iv-jaali)" mask="url(#iv-mask)" />
    <rect width="100%" height="100%" fill="url(#iv-moon)" />
  </svg>
);

/** Jhandi: paper bunting in pomegranate, peacock teal and marigold, cut slightly uneven like the real thing. */
const Janamdin = ({ d }: M) => (
  <svg aria-hidden className={`${abs} inset-x-0 top-0 h-[52px] w-full`}>
    <defs>
      <pattern id="iv-flags" width="78" height="52" patternUnits="userSpaceOnUse" x="-4">
        <path d="M2 8 L24 8 L14 38Z" fill={d.line} />
        <path d="M28 8 L50 8 L38 36Z" fill="#138483" />
        <path d="M54 8 L76 8 L66 40Z" fill="#F0A020" />
      </pattern>
    </defs>
    <rect width="100%" height="52" fill="url(#iv-flags)" />
    <rect y="6" width="100%" height="2" fill={d.ink} opacity=".75" />
  </svg>
);

/** Kolam: a rice-flour pulli kolam threshold, loops drawn around a dot grid, top and foot. */
const KolamBand = ({ d, at }: M & { at: "top" | "bottom" }) => (
  <svg aria-hidden className={`${abs} inset-x-0 h-12 w-full ${at === "top" ? "top-0" : "bottom-0"}`}>
    <defs>
      <pattern id={`iv-kolam-${at}`} width="24" height="24" patternUnits="userSpaceOnUse" y="0">
        <circle cx="12" cy="12" r="1.8" fill={d.line} />
        <path d="M12 2 Q22 2 22 12 Q22 22 12 22 Q2 22 2 12 Q2 2 12 2Z" fill="none" stroke={d.line} strokeWidth="1.3" />
        <path d="M0 0 L5 5 M24 0 L19 5 M0 24 L5 19 M24 24 L19 19" stroke={d.line} strokeWidth="1.3" strokeLinecap="round" />
      </pattern>
    </defs>
    <rect y={at === "top" ? 0 : 0} width="100%" height="48" fill={`url(#iv-kolam-${at})`} opacity=".72" />
  </svg>
);
const Griha = ({ d }: M) => (<><KolamBand d={d} at="top" /><KolamBand d={d} at="bottom" /></>);

/** Choodi: a stack of glass bangles in green, red and gold, spilling in from the top right corner. */
const Bangles = ({ d }: M) => {
  const rings: [number, string][] = [[0, d.line], [9, d.accent], [18, "#C9A24A"], [27, d.line], [36, d.accent]];
  return (
    <svg aria-hidden viewBox="0 0 150 150" className={`${abs} -top-8 -right-8 size-40 sm:size-44`} fill="none">
      {rings.map(([dx, c], i) => (
        <g key={i} transform={`translate(${78 - dx * 0.6} ${70 + dx}) rotate(-18)`}>
          <ellipse rx="48" ry="17" stroke={c} strokeWidth="5" />
          <ellipse rx="48" ry="17" stroke="#fff" strokeOpacity=".45" strokeWidth="1" transform="translate(0 -2.4)" />
        </g>
      ))}
    </svg>
  );
};
const Godh = ({ d }: M) => <Bangles d={d} />;

/** TVC-133 originals, kept for snapshots that already use them. */
const Marigold = ({ d }: M) => (
  <svg viewBox="0 0 240 28" aria-hidden className="relative mx-auto mb-2 h-7 w-full max-w-sm" style={{ color: d.line }}>
    <path d="M4 4 Q120 40 236 4" fill="none" stroke="currentColor" />
    <g fill="currentColor"><circle cx="25" cy="11" r="5" /><circle cx="67" cy="19" r="4" /><circle cx="109" cy="22" r="5" /><circle cx="151" cy="21" r="4" /><circle cx="193" cy="16" r="5" /><circle cx="226" cy="7" r="4" /></g>
  </svg>
);
const Ivory = ({ d }: M) => <span aria-hidden className={`${abs} inset-3 rounded-[20px] border-y-[3px] border-double`} style={{ borderColor: d.line }} />;

export const MOTIFS: Partial<Record<DesignId, (p: M) => React.ReactNode>> = {
  vivah: Vivah, haldi: Haldi, mehndi: Mehndi, sangeet: Sangeet, chandni: Chandni, janamdin: Janamdin, griha: Griha, godh: Godh,
  marigold: Marigold, ivory: Ivory,
};

/** Room each motif needs around the text (Tailwind padding), so no line of text sits on the art. */
export const PAD: Partial<Record<DesignId, string>> = {
  vivah: "px-9 pt-24 pb-12 sm:px-14 sm:pt-28",
  haldi: "px-6 pt-20 pb-12 sm:px-10",
  mehndi: "px-8 pt-28 pb-36 sm:px-16 sm:pt-32 sm:pb-40",
  sangeet: "px-6 pt-16 pb-16 sm:px-10 sm:pt-20 sm:pb-20",
  janamdin: "px-6 pt-20 pb-12 sm:px-10",
  griha: "px-6 pt-20 pb-20 sm:px-10",
  godh: "px-6 pt-28 pb-12 sm:px-10 sm:pt-32",
};
