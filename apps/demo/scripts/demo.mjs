#!/usr/bin/env node
// tvc-demo new|delete|opens|list  (see README)
import postgres from "postgres";
import { readFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const BASE = process.env.DEMO_BASE_URL || "https://demo.thevibecoder.co.in";
const TYPES = ["clinic","salon","gym","restaurant","cafe","boutique","shop","coaching","hotel","builder"];
const url = process.env.DEMO_DATABASE_URL || readFileSync((process.env.TVC_DIR || "/home/user/.tvc") + "/supabase-reelfarm-dburl", "utf8").trim();
const sql = postgres(url, { max: 1, prepare: false });
const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 48);
const arg = (n) => { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : undefined; };
const [cmd, ...rest] = process.argv.slice(2);
try {
  if (cmd === "new") {
    const need = (k) => arg(k) ?? (() => { throw new Error(`--${k} required`); })();
    const name = need("name"), type = need("type"), area = need("area"), phone = need("phone");
    if (!TYPES.includes(type)) throw new Error("type must be one of " + TYPES.join(", "));
    if (!/^#[0-9a-f]{6}$/i.test(arg("brand") ?? "#000000")) throw new Error("--brand must be #rrggbb");
    // --services "Name|note|price;Name2" : only facts from the business's public listing
    const services = need("services").split(";").map((x) => { const [n, note, price] = x.split("|"); return { name: n.trim(), ...(note?.trim() && { note: note.trim() }), ...(price?.trim() && { price: price.trim() }) }; });
    const slug = arg("slug") || slugify(name);
    const data = { name, type, area, phone, services, brand: arg("brand"), hours: arg("hours"), address: arg("address") };
    await sql`insert into demo_prospects(slug,data) values(${slug},${sql.json(data)})
      on conflict(slug) do update set data=excluded.data, deleted_at=null, expires_at=now()+interval '60 days'`;
    const link = `${BASE}/${slug}`;
    console.log(link);
    if (!process.argv.includes("--no-shot")) {
      mkdirSync("demo-shots", { recursive: true });
      const out = `demo-shots/${slug}.png`;
      execFileSync("node", [new URL("./shot.mjs", import.meta.url).pathname, link, out], { stdio: "inherit" });
      console.log("screenshot: " + out);
    }
  } else if (cmd === "delete") {
    const r = await sql`update demo_prospects set deleted_at=now() where slug=${rest[0]} returning slug`;
    console.log(r.length ? "deleted " + rest[0] : "no such slug");
  } else if (cmd === "opens" || cmd === "list") {
    console.table(await sql`select p.slug, p.data->>'name' name, p.data->>'type' type, p.expires_at::date expires, count(o.id)::int opens, max(o.opened_at) last_open
      from demo_prospects p left join demo_opens o using(slug) where p.deleted_at is null group by p.slug order by max(o.opened_at) desc nulls last`);
  } else console.log("usage: tvc-demo new --name --type --area --phone --services \"A|note|price;B\" [--brand #hex --hours --address --slug] | delete <slug> | opens");
} catch (e) { console.error(e.message); process.exitCode = 1; } finally { await sql.end(); }
