import { robots } from "@tvc/seo";
import { site } from "../lib/seo";

export const dynamic = "force-static";
export default () => robots(site);
