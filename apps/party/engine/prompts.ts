import fixtures from "../content/dev-fixtures.json";
import type { Prompt } from "./game";
// Real packs: add their JSON files here as Product Lead delivers them.
export const PROMPTS: Prompt[] = [...(fixtures as Prompt[])];
