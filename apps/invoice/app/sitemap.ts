import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy"].map((p) => ({ url: `https://invoice.thevibecoder.co.in${p}` }));
}
