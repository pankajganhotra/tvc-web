import { recordOpen } from "@/lib/db";
const BOT = /bot|crawl|spider|preview|facebookexternalhit|slack|whatsapp|headless|lighthouse|googleimageproxy/i;
export async function POST(req: Request) {
  const { slug } = await req.json().catch(() => ({ slug: "" }));
  if (typeof slug !== "string" || !/^[a-z0-9-]{1,48}$/.test(slug)) return new Response(null, { status: 400 });
  if (BOT.test(req.headers.get("user-agent") ?? "")) return new Response(null, { status: 204 });
  await recordOpen(slug).catch(() => {});
  return new Response(null, { status: 204 });
}
