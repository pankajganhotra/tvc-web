// node shot.mjs <url> <out.png> [width=390] [height=844]
import { createRequire } from "node:module";
const req = createRequire(process.env.PW_FROM || import.meta.url);
const { chromium } = req("playwright-core");
const [url, out, w = "390", h = "844"] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME });
const pg = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 2 });
const errs = []; pg.on("console", (m) => m.type() === "error" && errs.push(m.text()));
await pg.goto(url, { waitUntil: "networkidle" });
await pg.screenshot({ path: out, fullPage: process.argv.includes("--full") });
console.log(out, errs.length ? "console errors: " + errs.join(" | ") : "no console errors");
await b.close();
