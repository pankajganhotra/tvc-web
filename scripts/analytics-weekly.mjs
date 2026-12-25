#!/usr/bin/env node
// Weekly traffic table from Vercel Web Analytics (TVC-182). Needs VERCEL_TOKEN.
// Usage: node scripts/analytics-weekly.mjs  > table.md
import { execFileSync } from "node:child_process";
const SCOPE = "pankajganhotras-projects";
const PROJECTS = ["tvc-site","portfolio-site","pankaj-portfolio","invoice-site","hisaab-site","setup-lab-site","openpace-site","kyc-track-site","platewise-site","kafila-run-site","lifafa-site","pill-site","settle-up-site","brick-blocker-site","drape-site","tvc-share-tools","perfecthomes-demo","reelfarm","divine-leaf","lifafa","settle-up-web","platewise-web","lifafa-app","tvc-tpl-ecommerce","tvc-tpl-food","tvc-tpl-realestate"];
const q = (metric, project, since, until, extra = []) => {
  try {
    const out = execFileSync("vercel", ["metrics", metric, "--project", project, "--scope", SCOPE, "--since", since, ...(until ? ["--until", until] : []), "--granularity", "1d", "--json", "--token", process.env.VERCEL_TOKEN, ...extra], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    return JSON.parse(out.slice(out.indexOf("{"))).summary || [];
  } catch { return null; }
};
const PV = "vercel.analytics.page_view.count", EV = "vercel.analytics.event.count";
const visitors = (p, s, u) => { const r = q(PV, p, s, u, ["--group-by", "visitorId", "--limit", "500"]); return r && r.length; };
const rows = [];
for (const p of PROJECTS) {
  const now = visitors(p, "7d"); if (now === null) continue;
  const prev = visitors(p, "14d", "7d");
  const src = (q(PV, p, "7d", null, ["--group-by", "referrerHostname", "--limit", "5"]) || []).filter(r => r.referrerHostname)[0];
  const ev = (q(EV, p, "7d", null, ["--group-by", "eventName"]) || []).map(r => `${r.eventName} ${Object.values(r).find(v => typeof v === "number")}`).join(", ");
  rows.push(`| ${p} | ${now} | ${prev === null ? "–" : (now - prev >= 0 ? "+" : "") + (now - prev)} | ${src ? src.referrerHostname : "direct"} | ${ev || "–"} |`);
}
console.log(`**Weekly traffic, last 7 days to ${new Date().toISOString().slice(0, 10)}** (unique visitors; change vs the 7 days before; bots not filtered)\n\n| Site | Visitors | Change | Top source | Key actions |\n|---|---|---|---|---|\n${rows.join("\n")}`);
