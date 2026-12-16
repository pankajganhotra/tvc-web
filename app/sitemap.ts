import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy"].map((p) => ({ url: `https://pill.thevibecoder.co.in${p}` }));
}
