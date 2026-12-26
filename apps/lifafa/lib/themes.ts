// Full-scene invite worlds. Each has its own set of pictures in public/art/<id>/ (cover, hero, wide, mandap).
export type Fx = "genda" | "gulab" | "sparks" | "stars";
export interface Theme {
  name: string; note: string; hi: string;
  /** Page ground, card, text, gold. `sky` is the text colour on the hero, over the `mist`. */
  bg: string; card: string; ink: string; accent: string; sky: string; mist: string; dark: boolean;
  couple: "red" | "south" | "pastel"; floral: "rose" | "genda"; fx: Fx; music: "aarti" | "mangal";
  /** The lettering of the names: flowing script, or carved capitals. */
  face: "script" | "temple";
}
export const THEMES = {
  mahal: { name: "Sun Palace", note: "A sandstone palace at sunrise", hi: "With Blessings", bg: "#F7E6CF", card: "#FFF8EC", ink: "#3A1D10", accent: "#8F3A12", sky: "#6A2A10", mist: "#F9EBDA", dark: false, couple: "red", floral: "rose", fx: "gulab", music: "mangal", face: "script" },
  jheel: { name: "Lake Palace", note: "A lake palace lit by lamps at dusk", hi: "Happily Ever After", bg: "#1E2947", card: "#2A3658", ink: "#F6EFE2", accent: "#F2CB86", sky: "#FFF3DC", mist: "#2C3B70", dark: true, couple: "pastel", floral: "rose", fx: "stars", music: "mangal", face: "script" },
  mandir: { name: "Gold Shrine", note: "A golden temple with saffron flags", hi: "With Blessings", bg: "#FBE3B4", card: "#FFF6E0", ink: "#421A08", accent: "#97310B", sky: "#7A2A08", mist: "#FBE6BD", dark: false, couple: "red", floral: "genda", fx: "genda", music: "aarti", face: "temple" },
  gopuram: { name: "Temple Gate", note: "A South Indian temple gate among palms", hi: "Happily Ever After", bg: "#12392C", card: "#1B4A3A", ink: "#FBF3DF", accent: "#F1CD74", sky: "#4A2A0A", mist: "#EDF1E0", dark: true, couple: "south", floral: "genda", fx: "genda", music: "aarti", face: "temple" },
  bagh: { name: "Rose Garden", note: "A garden pavilion with roses and peacocks", hi: "With Love", bg: "#EEF0E2", card: "#FCFBF3", ink: "#27331F", accent: "#8E2F4B", sky: "#4B2636", mist: "#EFF2E8", dark: false, couple: "pastel", floral: "rose", fx: "gulab", music: "mangal", face: "script" },
  raat: { name: "Royal Night", note: "A haveli courtyard under lanterns", hi: "Happily Ever After", bg: "#3A0D1C", card: "#4D172A", ink: "#FCEDDD", accent: "#F5C76B", sky: "#FFE9BE", mist: "#22101F", dark: true, couple: "red", floral: "genda", fx: "sparks", music: "mangal", face: "script" },
} satisfies Record<string, Theme>;
export type ThemeId = keyof typeof THEMES;
export type LoadedTheme = Theme & { id: ThemeId };
export const themeOf = (id: string | undefined): LoadedTheme | null =>
  id && Object.hasOwn(THEMES, id) ? { id: id as ThemeId, ...THEMES[id as ThemeId] } : null;

/** Sample page for each theme (demo mode only): DEM0THM01, DEM0THM02… in the order above. The app links to these. */
export const themeDemoCode = (id: ThemeId) => `DEM0THM${String(Object.keys(THEMES).indexOf(id) + 1).padStart(2, "0")}`;

/** The picture on a function's card, from its name. */
export function functionArt(name: string): string {
  const n = name.toLowerCase();
  const hit = ([["haldi", /haldi|pithi|turmeric|mayra|हल्दी/], ["mehndi", /me?hn?e?n?di|henna|मेहंदी/], ["sangeet", /sangeet|garba|dandiya|music|dj|cocktail|संगीत/],
    ["ring", /ring|engage|sagai|roka|सगाई/], ["baraat", /bar+aa?t|jaimala|varmala|बारात/], ["reception", /recep|dinner|lunch|party/], ["puja", /puja|pooja|pravesh|tilak|ganesh|godh|katha|पूजा/]] as const)
    .find(([, re]) => re.test(n));
  return `/art/fn/${hit?.[0] ?? "wedding"}.webp`;
}

/** The page's own colour variables, so every form takes on the theme. */
export const themeVars = (t: Theme) => ({
  "--names": t.face === "script" ? "var(--font-script), var(--font-rozha)" : "var(--font-temple), var(--font-rozha)", "--names-size": t.face === "script" ? 1.62 : 1.08, "--names-stroke": t.face === "script" ? ".5px" : "0",
  "--paper": t.bg, "--card": t.card, "--ink": t.ink, "--accent": t.accent, "--sky": t.sky, "--mist": t.mist,
  "--paper-2": `color-mix(in oklab, ${t.card} 84%, ${t.ink})`,
  "--ink-soft": `color-mix(in oklab, ${t.ink} 86%, ${t.card})`,
  "--rule": `color-mix(in oklab, ${t.ink} 24%, ${t.card})`,
  "--accent-ink": t.dark ? t.bg : "#FFF9EF",
  "--done": t.dark ? "#BFE6B4" : "#23552A",
  colorScheme: t.dark ? "dark" : "light",
}) as React.CSSProperties;

/** "Akash & Diya" as the two people, or null for one name ("Kabir turns 1", "The Raghavan family"). */
export function pairOf(names: string): [string, string] | null {
  const p = names.split(/\s+(?:&|and|weds)\s+/i).map((s) => s.trim());
  return p.length === 2 && p[0] && p[1] ? [p[0], p[1]] : null;
}
/** What the wax seal carries: "A&D", or one letter. */
export const initials = (names: string) => (pairOf(names) ?? [names]).map((n) => [...n.replace(/^the\s+/i, "").trim()][0]?.toUpperCase() ?? "").join("&");
