import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DIFFICULTIES, type Theme } from "./theme";

const ROOT = path.join(__dirname, "..");
const themes: Theme[] = fs.readdirSync(path.join(ROOT, "themes")).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, "themes", f), "utf8")));
const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (["node_modules", ".next", ".wrangler", "e2e", "worker", "test-results", "themes", "content"].includes(e.name) ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);
const source = walk(ROOT).filter((f) => /\.(tsx?|css|mjs)$/.test(f) && !/\.test\.ts$/.test(f));

// Terms an office-safe pack must never contain: age, health, religion, relationships.
const DENY = /\b(age|aged|years old|birthday|health|sick|illness|disease|cancer|diabet|pregnan|religion|church|temple|mosque|god|prayer|dating|girlfriend|boyfriend|married|marriage|divorce|wife|husband|single|crush)\b/i;
const MONEY = /\b(stake|stakes|bet|betting|wager|entry fee|fee|cash|prize money|rupee|rupees|money|jackpot|gamble|gambling)\b|₹/i;

describe("themes are data", () => {
  it("there is at least one theme and exactly one default", () => {
    expect(themes.length).toBeGreaterThan(0);
    expect(themes.filter((t) => t.default)).toHaveLength(1);
  });
  it.each(themes.map((t) => [t.id, t] as const))("%s has every token, art slot and word list the code needs", (_id, t) => {
    expect(t.id).toMatch(/^[a-z]+$/);
    for (const k of ["--p-bg", "--p-surface", "--p-ink", "--p-muted", "--p-accent", "--p-accent-ink", "--p-good", "--p-bad", "--p-display", "--p-sans"]) expect(t.tokens[k], k).toBeTruthy();
    for (let i = 0; i < 10; i++) expect(t.tokens[`--p-draw${i}`], `draw${i}`).toMatch(/^#[0-9a-f]{6}$/i);
    for (const d of DIFFICULTIES) {
      const w = t.draw.words[d];
      expect(w.length, d).toBeGreaterThanOrEqual(30);
      expect(new Set(w).size).toBe(w.length);
      w.forEach((x) => expect(x).toMatch(/^[a-z ]{2,40}$/));
    }
    const all = DIFFICULTIES.flatMap((d) => t.draw.words[d]);
    expect(new Set(all).size).toBe(all.length);
  });
  it("word lists pass the office-safe deny list and carry no money talk", () => {
    for (const t of themes) {
      const text = JSON.stringify([t.name, t.tagline, t.draw]);
      expect(text).not.toMatch(DENY);
      expect(text).not.toMatch(MONEY);
    }
  });
  it("no theme id or name appears in code", () => {
    for (const f of source) {
      const text = fs.readFileSync(f, "utf8").toLowerCase();
      for (const t of themes) {
        expect(text.includes(t.id.toLowerCase()), `${path.relative(ROOT, f)} names theme ${t.id}`).toBe(false);
        expect(text.includes(t.name.toLowerCase()), `${path.relative(ROOT, f)} names theme ${t.name}`).toBe(false);
      }
    }
  });
});

describe("tambola copy", () => {
  it("never mentions stakes, fees or cash in what players read (the privacy page states the opposite on purpose)", () => {
    const files = source.filter((f) => /components[\\/]party|app[\\/](p|evening|play)[\\/]|games[\\/]tambola\.ts$/.test(f));
    expect(files.length).toBeGreaterThan(3);
    for (const f of files) {
      const text = fs.readFileSync(f, "utf8").split("\n").filter((l) => !/^\s*(\/\/|\/\*|\*)/.test(l)).join("\n");
      expect(text, path.relative(ROOT, f)).not.toMatch(MONEY);
    }
  });
});
