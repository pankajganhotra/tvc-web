import type { Site } from "@tvc/seo";
import { getShared } from "@/lib/registry";

export function site(): Site {
  const { website, shortName } = getShared().developer;
  return {
    name: `${shortName} - TheVibeCoder`,
    url: website,
    title: `${shortName} - apps and products, built and shipped`,
    description: "TVC is an independent studio that builds and ships mobile apps, and engineers products for founders end to end.",
    summary: "TVC (TheVibeCoder) is an independent studio that builds and ships Android apps and web products, and takes on product engineering work for founders.",
    paths: ["/", "/work", "/tools", "/privacy"],
    kind: "Organization",
  };
}
