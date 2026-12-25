import type { Layout } from "./types";

/** One generic CC0 photo set per kind of business (sources: docs/ASSETS.md). Illustrations only. */
export const IMG = {
  food: { hero: ["/img/food/hero-960.webp 960w", "/img/food/hero-1920.webp 1920w"], heroTall: "/img/food/hero-720p.webp" },
  store: { hero: ["/img/store/hero-960.webp 960w", "/img/store/hero-1920.webp 1920w"], heroTall: "/img/store/hero-720p.webp" },
  booking: { hero: ["/img/booking/hero-600.webp 600w", "/img/booking/hero-1000.webp 1000w"], heroTall: "" },
} as const;
export const card = (l: Layout, i: number) => `/img/${l}/${(i % 6) + 1}.webp`;

export const COPY: Record<Layout, { section: string; lede: string; cta: string }> = {
  food: { section: "Menu", lede: "Choose from the menu and send your order on WhatsApp. No app, no sign-up.", cta: "Order on WhatsApp" },
  booking: { section: "Services", lede: "Pick a service and a time that suits you. Your request comes straight to us on WhatsApp.", cta: "Book on WhatsApp" },
  store: { section: "The collection", lede: "Browse the collection and ask about any piece on WhatsApp.", cta: "Ask on WhatsApp" },
};

const LABEL: Record<string, string> = { clinic: "Clinic", salon: "Salon", gym: "Gym", restaurant: "Restaurant", cafe: "Café", boutique: "Boutique", shop: "Shop", coaching: "Coaching centre", hotel: "Hotel", builder: "Builder" };
export const kindLabel = (type: string) => LABEL[type] ?? "Local business";
