// Real pictures and footage of our own apps (exported from store and Instagram assets into public/studio).

export type Media = { kind: "image" | "video"; src: string; poster?: string; alt: string };
export type Screen = { src: string; alt: string; caption: string };

/** The one picture or clip that stands for each app, where we have one. */
export const appMedia: Record<string, Media> = {
  "kafila-run": {
    kind: "video",
    src: "/studio/kr-reel.mp4",
    poster: "/studio/kr-reel.jpg",
    alt: "Kafila Run gameplay: the march swipes between lanes and hops a barricade",
  },
  brickblocker: { kind: "image", src: "/studio/bb-play.jpg", alt: "Brick Blocker gameplay: glossy bricks, the ball and the paddle" },
};

/**
 * Each app page takes its app's own colour for actions and links, so no two app pages share the studio red.
 * Every value passes AA with white text and on the page ground (4.5:1 or better).
 */
export const appAccent: Record<string, string> = {
  "settle-up": "#2f55d4",
  hisaab: "#1f5e46",
  lifafa: "#8c1d2a",
  "kafila-run": "#a8460b",
  platewise: "#1e6b43",
  brickblocker: "#25347a",
};

/** Real app screens per app (from the store listings and test builds). */
export const appScreens: Record<string, Screen[]> = {
  "settle-up": [
    { src: "/studio/su-groups.jpg", alt: "Settle Up Groups screen: Office lunch, Flat 402 and Goa trip with who owes whom", caption: "Groups and balances" },
    { src: "/studio/su-friends.jpg", alt: "Settle Up Friends screen: each friend with what they owe you", caption: "Friends" },
    { src: "/studio/su-activity.jpg", alt: "Settle Up Activity screen: expenses by date with who paid", caption: "Activity" },
  ],
  hisaab: [
    { src: "/studio/hs-safe.jpg", alt: "Hisaab: income, fixed payments and savings give a safe-to-spend amount for today", caption: "Safe to spend today" },
    { src: "/studio/hs-tight.jpg", alt: "Hisaab with a tighter month: a smaller allowance and daily amount", caption: "A tighter month" },
  ],
  lifafa: [
    { src: "/studio/lf-share.jpg", alt: "Shagun Lifafa Share screen: the invite card with a QR code to send shagun", caption: "Share the invite" },
    { src: "/studio/lf-wishlist.jpg", alt: "Shagun Lifafa Wishlist: what the couple is saving for, with progress", caption: "The wishlist" },
  ],
  "kafila-run": [
    { src: "/studio/kr-hop.jpg", alt: "Kafila Run: the leader hops a striped barricade while the march follows", caption: "Hopping a barricade" },
    { src: "/studio/kr-barricades.jpg", alt: "Kafila Run: the march walks up a three-lane street towards barricades", caption: "Three lanes" },
    { src: "/studio/kr-officer.jpg", alt: "Kafila Run: an officer with a shield blocks the march's lane", caption: "An officer ahead" },
  ],
  platewise: [
    { src: "/studio/pw-today.jpg", alt: "PlateWise Today screen: calories remaining in a ring, protein, carbs and fat bars, and the day's meals", caption: "Today at a glance" },
    { src: "/studio/pw-log.jpg", alt: "PlateWise Log a meal screen: photo or description, with portions to adjust for each food it finds", caption: "Log a meal" },
    { src: "/studio/pw-progress.jpg", alt: "PlateWise Progress screen: current weight, goal and a trend chart", caption: "Weight and goal" },
  ],
  brickblocker: [
    { src: "/studio/bb-menu.jpg", alt: "Brick Blocker start screen with the play button over the brick wall", caption: "Start screen" },
    { src: "/studio/bb-play.jpg", alt: "Brick Blocker gameplay: rows of glossy bricks, the ball in flight and the paddle", caption: "A level in play" },
  ],
};
