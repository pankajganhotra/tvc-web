import { sitemap } from "@tvc/seo";
import { site } from "../lib/seo";

export const dynamic = "force-static";
export default () => sitemap(site);
