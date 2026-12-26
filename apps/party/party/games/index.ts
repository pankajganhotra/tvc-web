import type { GameModule } from "../game";
import { draw } from "./draw";
import { tambola } from "./tambola";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const GAMES: Record<string, GameModule<any>> = { [draw.id]: draw, [tambola.id]: tambola };
export const GAME_LIST = Object.values(GAMES);
