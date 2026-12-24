// Static SEO/GEO gate: every Next app must ship robots, sitemap, llms.txt, JSON-LD, canonical and a share image.
// Apps in scripts/seo-baseline.json are not migrated yet; remove an app from it when its PR lands. Usage: node scripts/seo-audit.mjs
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../apps/", import.meta.url).pathname;
const baseline = JSON.parse(readFileSync(new URL("./seo-baseline.json", import.meta.url), "utf8"));
const walk = (d) =>
  readdirSync(d).flatMap((f) => {
    if (f === "node_modules" || f === ".next") return [];
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let bad = 0;
for (const app of readdirSync(root)) {
  const dir = join(root, app);
  if (!existsSync(join(dir, "next.config.mjs")) && !existsSync(join(dir, "next.config.ts"))) continue;
  const files = walk(dir).filter((f) => /\.(tsx?|jsx?|mjs|txt)$/.test(f));
  const has = (re) => files.some((f) => re.test(f));
  const src = files.filter((f) => /\.(tsx?|jsx?)$/.test(f)).map((f) => readFileSync(f, "utf8")).join("\n");
  const noindex = /seo\.noindex|noindex:\s*true/.test(src);
  const checks = {
    robots: has(/[\\/]robots\.(t|j)sx?$|[\\/]robots\.txt$/),
    sitemap: noindex || has(/[\\/]sitemap\.(t|j)sx?$|[\\/]sitemap\.xml$/),
    "llms.txt": noindex || has(/llms\.txt[\\/]route\.(t|j)s$|[\\/]llms\.txt$/),
    "json-ld": noindex || /ld\+json/.test(src),
    canonical: /canonical/.test(src) || /@tvc\/seo/.test(src),
    "share image": noindex || has(/opengraph-image\.(t|j)sx?$|[\\/]og\.(png|jpg)$/) || /openGraph[^}]*images/.test(src),
  };
  const missing = Object.keys(checks).filter((k) => !checks[k]);
  if (!missing.length) console.log(`ok   ${app}`);
  else if (baseline.includes(app)) console.log(`base ${app}: missing ${missing.join(", ")}`);
  else { console.log(`FAIL ${app}: missing ${missing.join(", ")}`); bad++; }
}
process.exit(bad ? 1 : 0);
