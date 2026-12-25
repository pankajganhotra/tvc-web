import { robots } from "@tvc/seo";
import { site } from "../lib/seo";

export default () => {
  const r = robots(site);
  return { ...r, rules: r.rules.map((x) => ({ ...x, disallow: "/api/" })) };
};
