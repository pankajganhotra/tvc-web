// Loads themes/*.json at request time. Adding a theme = adding a file. No theme is named in code.
import fs from "node:fs";
import path from "node:path";
import type { Theme } from "./theme";

const DIR = path.join(process.cwd(), "themes");
export function loadThemes(): Theme[] {
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Theme);
}
export function getTheme(id?: string | null): Theme {
  const all = loadThemes();
  return all.find((t) => t.id === id) ?? all.find((t) => t.default) ?? all[0];
}
