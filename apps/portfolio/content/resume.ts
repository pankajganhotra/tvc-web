// Every fact here comes from the owner's own material: the folio site copy (carried into
// tvc-site content/studio.ts), the TVC app registry (www.thevibecoder.co.in/apps.json,
// snapshot 2026-12-23) and tvc-site content/projects.json. Education is left out until
// the owner sends it (TVC-104). Client names stay private.

export const person = {
  name: "Pankaj Ganhotra",
  role: "Senior full-stack engineer",
  years: 6,
  location: "India, working remotely",
  email: "support@thevibecoder.co.in",
  studio: { name: "TheVibeCoder", url: "https://www.thevibecoder.co.in" },
};

export type Gesture = "Wave" | "ThumbsUp" | "Yes" | "Idle";

/** One stop per section; the guide stops here and says `line`. */
export const stops: { id: string; label: string; gesture: Gesture; line: string }[] = [
  { id: "hello", label: "Hello", gesture: "Wave", line: "Hi. I'm standing in for Pankaj today. Scroll and I'll walk you down his résumé." },
  { id: "apps", label: "Apps", gesture: "ThumbsUp", line: "These are his own Android apps. The status on each one is its real Play track today." },
  { id: "web", label: "Web work", gesture: "Yes", line: "Sites and tools he shipped for clients and for TVC. Every one opens live." },
  { id: "experience", label: "Experience", gesture: "Idle", line: "Six years of client platforms, newest first. Client names stay private." },
  { id: "stack", label: "Stack", gesture: "Yes", line: "The tools behind all of that, grouped by where they run." },
  { id: "contact", label: "Contact", gesture: "Wave", line: "That's the walk. If you have something to build, write to him." },
];

export type AppEntry = { slug: string; name: string; tagline: string; stage: string; play?: string; page: string };

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;
const page = (slug: string) => `https://www.thevibecoder.co.in/apps/${slug}`;

export const apps: AppEntry[] = [
  { slug: "settle-up", name: "Settle Up", tagline: "Split expenses and settle up with friends", stage: "Closed testing", play: play("com.settle.up"), page: page("settle-up") },
  { slug: "kafila-run", name: "Kafila Run", tagline: "Swipe across 3 lanes, hop barricades and keep the march going", stage: "Closed testing", play: play("com.kafilarun.game"), page: page("kafila-run") },
  { slug: "brickblocker", name: "Brick Blocker", tagline: "Drag the paddle, bounce the ball, break every brick", stage: "Closed testing", play: play("in.co.thevibecoder.brickblocker"), page: page("brickblocker") },
  { slug: "platewise", name: "PlateWise", tagline: "Snap your plate, know your calories", stage: "Internal testing", play: play("in.co.thevibecoder.platewise"), page: page("platewise") },
  { slug: "lifafa", name: "Shagun Lifafa", tagline: "Wedding wishlist: guests give shagun toward what you are saving for", stage: "Internal testing", play: play("in.co.thevibecoder.lifafa"), page: page("lifafa") },
  { slug: "hisaab", name: "Hisaab", tagline: "AI budget tracker: salary, EMIs, RDs and a safe-to-spend number", stage: "In development", page: page("hisaab") },
  { slug: "drape", name: "Drape", tagline: "Your AI wardrobe stylist", stage: "In development", page: page("drape") },
  { slug: "openpace", name: "OpenPace", tagline: "Every Strava feature, free", stage: "In development", page: page("openpace") },
  { slug: "kyc-track", name: "KYC Track", tagline: "Track KYC documents and verification status", stage: "In development", page: page("kyc-track") },
  { slug: "reelfarm", name: "Reelfarm", tagline: "Pick a niche, get scheduled videos", stage: "In development", page: page("reelfarm") },
];

export const web = [
  { name: "Reelfarm", kind: "SaaS", note: "Makes faceless short videos and posts them for you, every day.", cover: "dashboard.webp", url: "https://reelfarm.thevibecoder.co.in" },
  { name: "Divine Leaf", kind: "Client store", note: "Online store for an organic henna brand.", cover: "divine-leaf.webp", url: "https://www.divineleaf.in" },
  { name: "Invoice Generator", kind: "Free tool", note: "Free invoices as a clean PDF, in your browser. No signup.", cover: "invoice-generator.webp", url: "https://invoice.thevibecoder.co.in" },
  { name: "Real estate template", kind: "Template", note: "Fly from the skyline into the building and pick your floor.", cover: "real-estate-desktop.webp", url: "https://tvc-tpl-realestate.vercel.app" },
  { name: "Throwback Collage", kind: "Free tool", note: "A retro photo collage made in your browser. Photos stay on your phone.", cover: "throwback-collage.webp", url: "https://share.thevibecoder.co.in" },
  { name: "Perfect Homes", kind: "Client site, in progress", note: "A new site for a Faridabad property advisor, with search and a 3D home tour.", cover: "perfect-homes.webp", url: "https://perfecthomes.thevibecoder.co.in" },
];

export const experience = [
  { years: "Now", title: "TheVibeCoder", sector: "Own studio", outcome: "Android apps on Google Play, SaaS like Reelfarm, and websites for clients.", stack: ["Flutter", "Next.js", "Supabase", "three.js"] },
  { years: "2025–26", title: "Crypto trading and investment platform", sector: "Fintech", outcome: "Live market data, order tickets and portfolio analytics behind permissions assembled at runtime, per role and per feature.", stack: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Socket.io"] },
  { years: "2023–25", title: "Web3 gaming platform", sector: "Gaming", outcome: "Solana wallet sign-in, in-house Phaser and Pixi games on RGS math models, and analytics for operators.", stack: ["Next.js", "NestJS", "Solana", "Phaser", "Pixi.js"] },
  { years: "2021–23", title: "Tele-medicine consultation suite", sector: "Healthcare", outcome: "Admin, doctor and patient portals on one design system, with WebRTC video visits and digital prescriptions.", stack: ["React", "Node.js", "WebRTC", "MongoDB"] },
  { years: "2020–21", title: "Behavioural analytics platform", sector: "Analytics", outcome: "A lightweight tracker SDK and batched ingestion feeding heatmaps, funnels and session replay at high event volume.", stack: ["MERN", "Redis", "Custom SDK"] },
  { years: "2019–21", title: "Enterprise CMS and college ERP", sector: "Education", outcome: "Enrollment, grading and reporting automated across departments, replacing manual spreadsheets.", stack: ["MongoDB", "Express", "React", "Node.js"] },
];

export const stack = [
  { where: "On the phone", tools: ["Flutter", "Dart", "Android", "Google Play releases", "AdMob"] },
  { where: "In the browser", tools: ["React", "Next.js", "TypeScript", "three.js", "Phaser", "Pixi.js"] },
  { where: "On the server", tools: ["Node.js", "NestJS", "Express", "PostgreSQL", "MongoDB", "Redis", "Supabase"] },
  { where: "In real time", tools: ["Socket.io", "WebRTC", "Solana wallets", "Queue pipelines"] },
];
