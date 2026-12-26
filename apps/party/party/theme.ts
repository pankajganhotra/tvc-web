// A theme is data (themes/*.json). Code never names a theme.
export type Theme = {
  id: string;
  name: string;
  default?: boolean;
  tagline: string;
  /** CSS custom properties, set on the app root. */
  tokens: Record<string, string>;
  /** Art slots the designer fills: key -> asset path. */
  art: Record<string, string>;
  /** Audio slots: key -> asset path. */
  audio: Record<string, string>;
  draw: { words: { easy: string[]; medium: string[]; hard: string[] } };
};
export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
