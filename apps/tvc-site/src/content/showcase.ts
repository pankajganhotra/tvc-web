// Presentation for registry apps: which ones the home strip pins and what their card shows (paths under /public):
// a 16:10 photo of its landing page, or phone screenshots of an app that has none. `site` is the product's own website.
// Status, name, tagline and links come from the registry, never from here. Apps not listed get an icon tile.
export const showcase: Record<string, { featured?: boolean; site?: string; cover?: string; screenshots?: string[] }> = {
  platewise: { featured: true, site: "https://platewise.thevibecoder.co.in", cover: "/projects/platewise.webp" },
  lifafa: { site: "https://lifafa.thevibecoder.co.in", cover: "/projects/lifafa-invites.webp" },
  brickblocker: { site: "https://brickblocker.thevibecoder.co.in", cover: "/projects/brickblocker.webp" },
  "kafila-run": { site: "https://kafila-run.thevibecoder.co.in", cover: "/projects/kafila-run.webp" },
  "crumble-cup": { screenshots: ["/studio/cc-play.jpg", "/studio/cc-mithai.jpg", "/studio/cc-shop.jpg"] },
  pill: { site: "https://pill.thevibecoder.co.in", cover: "/projects/live-pill.webp" },
  "settle-up": { site: "https://settle-up.thevibecoder.co.in", cover: "/projects/settle-up.webp" },
  hisaab: { site: "https://hisaab.thevibecoder.co.in", cover: "/projects/hisaab.webp" },
  drape: { site: "https://drape.thevibecoder.co.in", cover: "/projects/drape.webp" },
  "kyc-track": { site: "https://kyc-track.thevibecoder.co.in", cover: "/projects/kyc-track.webp" },
  openpace: { site: "https://openpace.thevibecoder.co.in", cover: "/projects/openpace.webp" },
};
