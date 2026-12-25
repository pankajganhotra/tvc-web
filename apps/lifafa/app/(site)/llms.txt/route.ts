import { llmsTxt } from "@tvc/seo";
import { site } from "../../../lib/seo";

export const dynamic = "force-static";
export const GET = () => new Response(llmsTxt(site), { headers: { "content-type": "text/plain; charset=utf-8" } });
