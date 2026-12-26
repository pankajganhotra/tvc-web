// Game module interface. A game is pure state + rules; the Evening owns transport, players and the score table.
import type { Res } from "./protocol";
import type { Theme } from "./theme";

export type PlayerRef = { id: string; name: string };
export type Ctx = { now: number; rand: () => number; theme: Theme; players: PlayerRef[] };
export const HOST = "host";

export interface GameModule<S = unknown> {
  id: string;
  title: string;
  blurb: string;
  minPlayers: number;
  maxPlayers: number;
  setup(ctx: Ctx): S;
  /** `from` is a player id, or HOST for the host screen. Network messages never carry HOST. */
  onIntent(s: S, from: string, intent: Record<string, unknown>, ctx: Ctx): Res;
  tick(s: S, ctx: Ctx): void;
  /** What `who` (HOST or a player id) may see. Private data goes only in that player's view. */
  view(s: S, who: string, ctx: Ctx): unknown;
  /** Points earned in this game so far, by player id. */
  score(s: S): Record<string, number>;
  done(s: S): boolean;
}

export function shuffle<T>(a: T[], rand: () => number): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
