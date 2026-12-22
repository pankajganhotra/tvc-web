// Palettes sampled from the design sheets (pill bg, text, accent, positive, muted)
// plus the wallpaper each sheet was drawn on.
export type Theme = {
  id: string;
  name: string;
  tier: "Free" | "Paid pack";
  pill: string;
  text: string;
  accent: string;
  good: string;
  muted: string;
  wallTop: string;
  wallBottom: string;
  wallInk: string;
};

export const THEMES: Theme[] = [
  { id: "obsidian", name: "Obsidian", tier: "Free", pill: "#000000", text: "#ffffff", accent: "#ff5a3c", good: "#2bd576", muted: "#9aa0aa", wallTop: "#1d2026", wallBottom: "#0d0e11", wallInk: "#f3f1ec" },
  { id: "chai", name: "Chai", tier: "Free", pill: "#2a1b12", text: "#fff4e2", accent: "#f2a33a", good: "#7bc47f", muted: "#c9a98a", wallTop: "#f3e8d6", wallBottom: "#e2cdab", wallInk: "#2a1b12" },
  { id: "monsoon", name: "Monsoon", tier: "Free", pill: "#0f2a3a", text: "#eaf6fc", accent: "#4cc3e8", good: "#9be15d", muted: "#8fb3c7", wallTop: "#b7d1df", wallBottom: "#7ea5bb", wallInk: "#0f2a3a" },
  { id: "mint", name: "Mint Glass", tier: "Free", pill: "#f7fffb", text: "#10241b", accent: "#1fa971", good: "#1fa971", muted: "#5e7c6e", wallTop: "#dcefe6", wallBottom: "#b9d9ca", wallInk: "#10241b" },
  { id: "gulal", name: "Gulal", tier: "Paid pack", pill: "#2b0a28", text: "#fff2fa", accent: "#ff3d9a", good: "#ffc53d", muted: "#e3a6d4", wallTop: "#3a0e33", wallBottom: "#130410", wallInk: "#fff2fa" },
  { id: "arcade", name: "Neon Arcade", tier: "Paid pack", pill: "#05060f", text: "#e8f0ff", accent: "#00f0ff", good: "#b6ff3b", muted: "#7f8bc0", wallTop: "#141836", wallBottom: "#06081b", wallInk: "#e8f0ff" },
];

export type Widget = "cricket" | "upi" | "train";
export const WIDGETS: { id: Widget; label: string }[] = [
  { id: "cricket", label: "Cricket" },
  { id: "upi", label: "UPI" },
  { id: "train", label: "Train" },
];
