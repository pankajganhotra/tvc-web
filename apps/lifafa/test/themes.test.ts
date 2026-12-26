import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { calendarHref, DESIGNS } from "../lib/invite";
import { functionArt, initials, pairOf, THEMES, themeDemoCode, themeOf, type ThemeId } from "../lib/themes";

const lum = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

describe("painted themes", () => {
  it.each(Object.entries(THEMES))("%s is readable and has its files", (id, t) => {
    for (const on of [t.bg, t.card]) for (const fg of [t.ink, t.accent]) expect(ratio(fg, on), `${fg} on ${on}`).toBeGreaterThanOrEqual(4.5);
    for (const f of ["cover", "hero", "wide", "mandap"]) expect(existsSync(`public/art/${id}/${f}.webp`), f).toBe(true);
    for (const f of [`couple-${t.couple}`, `floral-${t.floral}`, "door-left", "door-right", "door-frame", "lamp", "elephant", "peacock"]) expect(existsSync(`public/art/kit/${f}.webp`), f).toBe(true);
    expect(existsSync(`public/music/${t.music}.m4a`)).toBe(true);
    expect(id in DESIGNS).toBe(false);
    expect(themeDemoCode(id as ThemeId)).toMatch(/^[0-9A-HJKMNP-TV-Z]{9}$/);
  });
  it("ignores unknown and inherited names", () => { expect(themeOf("nope")).toBeNull(); expect(themeOf("constructor")).toBeNull(); });
});

describe("names", () => {
  it.each([["Akash & Diya", ["Akash", "Diya"], "A&D"], ["Ravi and Anand Kumar", ["Ravi", "Anand Kumar"], "R&A"], ["Kabir turns 1", null, "K"], ["The Raghavan family", null, "R"], ["A & B & C", null, "A"]])("%s", (n, pair, seal) => {
    expect(pairOf(n)).toEqual(pair); expect(initials(n)).toBe(seal);
  });
});

describe("functionArt", () => {
  it.each([["Haldi", "haldi"], ["Mehendi", "mehndi"], ["Sangeet Night", "sangeet"], ["Baraat", "baraat"], ["Griha Pravesh", "puja"], ["Ring Ceremony", "ring"], ["Muhurtham", "wedding"]])("%s", (n, art) => {
    expect(functionArt(n)).toBe(`/art/fn/${art}.webp`); expect(existsSync("public" + functionArt(n))).toBe(true);
  });
});

describe("calendarHref", () => {
  it("converts IST to UTC", () => expect(calendarHref({ id: "1", name: "Haldi", date: "2027-02-12", time: "10:00" }, "A & B")).toContain("dates=20270212T043000Z%2F20270212T073000Z"));
  it("uses the whole day without a time", () => expect(calendarHref({ id: "1", name: "Haldi", date: "2027-02-28" }, "A")).toContain("dates=20270228%2F20270301"));
  it("needs a date", () => expect(calendarHref({ id: "1", name: "Haldi" }, "A")).toBeNull());
});
