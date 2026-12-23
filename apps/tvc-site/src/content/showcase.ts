// Presentation for registry apps: which ones the home strip pins and what their card shows (paths under /public):
// phone screenshots of the app, or a 16:10 cover of its site when the app has no screens yet.
// Status, name, tagline and links come from the registry, never from here. Apps not listed get an icon tile.
export const showcase: Record<string, { featured?: boolean; cover?: string; screenshots?: string[] }> = {
  platewise: { featured: true, screenshots: ["/studio/pw-today.jpg", "/studio/pw-log.jpg", "/studio/pw-progress.jpg"] },
  lifafa: { screenshots: ["/studio/lf-wishlist.jpg", "/studio/lf-share.jpg"] },
  brickblocker: { screenshots: ["/studio/bb-menu.jpg", "/studio/bb-play.jpg"] },
  "kafila-run": { screenshots: ["/studio/kr-hop.jpg", "/studio/kr-barricades.jpg", "/studio/kr-officer.jpg"] },
  "crumble-cup": { screenshots: ["/studio/cc-play.jpg", "/studio/cc-mithai.jpg", "/studio/cc-shop.jpg"] },
  pill: { cover: "/projects/live-pill.webp" },
  "settle-up": { screenshots: ["/studio/su-groups.jpg", "/studio/su-friends.jpg", "/studio/su-activity.jpg"] },
  hisaab: { screenshots: ["/studio/hs-safe.jpg", "/studio/hs-tight.jpg"] },
  drape: { cover: "/projects/drape.webp" },
  "kyc-track": { cover: "/projects/kyc-track.webp" },
  openpace: { cover: "/projects/openpace.webp" },
};
