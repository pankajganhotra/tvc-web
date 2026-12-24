export type Layout = "booking" | "food" | "store";
export type Service = { name: string; note?: string; price?: string };
export type Prospect = {
  name: string; type: string; area: string; phone: string;
  services: Service[]; brand?: string; hours?: string; address?: string;
};
/** business type -> layout. hotel, coaching, builder come next. */
export const LAYOUT_OF: Record<string, Layout> = {
  clinic: "booking", salon: "booking", gym: "booking",
  restaurant: "food", cafe: "food",
  boutique: "store", shop: "store",
};
export const TYPES = Object.keys(LAYOUT_OF);
