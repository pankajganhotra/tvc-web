import type { Site } from "@tvc/seo";
import { FREE } from "./content";

export const site: Site = {
  name: "Setup Lab",
  url: "https://setuplab.thevibecoder.co.in",
  title: "Setup Lab: learn how chart setups can form, losses included",
  description: "Free education on Nifty and Bank Nifty chart setups, tested on frozen history with costs and losing trades shown. Not SEBI registered. Not investment advice.",
  summary: "Setup Lab is free education on Nifty and Bank Nifty chart setups, tested on frozen history with costs and losing trades shown. It is not SEBI registered and not investment advice.",
  paths: ["/", "/quiz", "/disclaimer", "/terms", "/refund", "/privacy", ...FREE.map((s) => `/setups/${s.slug}`)],
  kind: "WebSite",
};
