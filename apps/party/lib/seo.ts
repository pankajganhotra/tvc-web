import type { Site } from "@tvc/seo";
import { BRAND } from "./brand";

export const site: Site = {
  name: BRAND.name,
  url: BRAND.url,
  title: `${BRAND.name}: ${BRAND.tagline.toLowerCase()}`,
  description: BRAND.pitch,
  summary: `${BRAND.name} is a free web party game for 3 to 12 players: one big screen hosts, phones join with a 4-letter code, everyone writes a fake answer and hunts for the real one.`,
  paths: ["/", "/join", "/packs", "/evening", "/play/draw", "/play/tambola", "/privacy"],
  kind: "SoftwareApplication",
  applicationCategory: "GameApplication",
  operatingSystem: "Web",
};
