import { prune } from "@/lib/db";
export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) return new Response(null, { status: 401 });
  return Response.json({ removed: await prune() });
}
