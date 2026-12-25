import type { Site } from "@tvc/seo";
import { getShared } from "@/lib/registry";

export function site(): Site {
  const { developer: { website, shortName }, social } = getShared();
  return {
    name: `${shortName} - TheVibeCoder`,
    url: website,
    title: `${shortName} - apps and products, built and shipped`,
    description: "TVC (TheVibeCoder) is an independent software studio in India. We build websites, web apps and Android apps for founders and local businesses, at fixed prices.",
    summary: "TVC (TheVibeCoder) is an independent studio that builds and ships Android apps and web products, and takes on product engineering work for founders.",
    paths: ["/", "/work", "/about", "/contact", "/tools", "/privacy"],
    kind: "Organization",
    ...(social.instagram ? { sameAs: [social.instagram] } : {}),
  };
}
