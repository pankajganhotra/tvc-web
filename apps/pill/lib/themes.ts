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
  { id: "obsidian", name: "Obsidian", tier: "Free", pill: "#000000", text: "#ffffff", accent: "#a1a1a6", good: "#2bd576", muted: "#9aa0aa", wallTop: "#1d2026", wallBottom: "#0d0e11", wallInk: "#f3f1ec" },
  { id: "chai", name: "Tea", tier: "Free", pill: "#4a2a17", text: "#f6e3c8", accent: "#e39a4c", good: "#7bc47f", muted: "#c9a98a", wallTop: "#f3e8d6", wallBottom: "#e2cdab", wallInk: "#2a1b12" },
  { id: "monsoon", name: "Monsoon", tier: "Free", pill: "#173a47", text: "#e3f3f7", accent: "#6cc6d9", good: "#9be15d", muted: "#8fb3c7", wallTop: "#b7d1df", wallBottom: "#7ea5bb", wallInk: "#0f2a3a" },
  { id: "mint", name: "Mint Glass", tier: "Free", pill: "#0f2a24", text: "#e6fff6", accent: "#5ee6b8", good: "#1fa971", muted: "#5e7c6e", wallTop: "#dcefe6", wallBottom: "#b9d9ca", wallInk: "#10241b" },
  { id: "gulal", name: "Festival Pink", tier: "Paid pack", pill: "#6a1b5e", text: "#fff5fa", accent: "#ffd54f", good: "#ffc53d", muted: "#e3a6d4", wallTop: "#3a0e33", wallBottom: "#130410", wallInk: "#fff2fa" },
  { id: "arcade", name: "Neon Arcade", tier: "Paid pack", pill: "#1b1035", text: "#fff8e1", accent: "#ff3d7f", good: "#b6ff3b", muted: "#7f8bc0", wallTop: "#141836", wallBottom: "#06081b", wallInk: "#e8f0ff" },
];

export type Widget = "cricket" | "upi" | "train";
export const WIDGETS: { id: Widget; label: string }[] = [
  { id: "cricket", label: "Cricket" },
  { id: "upi", label: "UPI" },
  { id: "train", label: "Train" },
];
