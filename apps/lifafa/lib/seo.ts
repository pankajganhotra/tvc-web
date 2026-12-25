import type { Site } from "@tvc/seo";
import { BRAND } from "./brand";

export const site: Site = {
  name: BRAND,
  url: "https://lifafa.thevibecoder.co.in",
  title: `${BRAND}: wedding invite, RSVP and UPI gifts in one WhatsApp link`,
  description: "Animated wedding invites with music, a head count for every function, and gifts by UPI, in one WhatsApp link. No app needed for guests.",
  summary: `${BRAND} makes animated wedding invites for Indian families. One WhatsApp link carries the invite, a head count for every function, and gifts by UPI. Guests need no app.`,
  paths: ["/", "/privacy-policy", "/terms"],
  kind: "SoftwareApplication",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
};
