import type { MetadataRoute } from "next";
import { FREE } from "../lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const b = "https://setuplab.thevibecoder.co.in";
  return ["", "/quiz", "/disclaimer", "/terms", "/refund", "/privacy", ...FREE.map((s) => `/setups/${s.slug}`)].map((p) => ({ url: b + p }));
}
