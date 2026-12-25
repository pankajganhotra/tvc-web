export type Layout = "booking" | "food" | "store";
export type Service = { name: string; note?: string; price?: string };
export type Prospect = {
  name: string; type: string; area: string; phone: string;
  services: Service[]; brand?: string; hours?: string; address?: string;
};
/** business type -> layout. */
export const LAYOUT_OF: Record<string, Layout> = {
  clinic: "booking", salon: "booking", gym: "booking",
  restaurant: "food", cafe: "food",
  boutique: "store", shop: "store",
  coaching: "booking", hotel: "booking", builder: "store",
};
export const TYPES = Object.keys(LAYOUT_OF);
/** Per-type wording on the shared layouts. Generic only: no claims about the business. */
export const COPY: Record<string, { h2: string; legend: string; when: string[]; whenLegend: string; send: string; list: string; lede?: string; ask?: string; fine?: string }> = {
  coaching: { h2: "Ask for a demo class", legend: "Choose a course", whenLegend: "Preferred batch", when: ["Morning", "Afternoon", "Evening"], send: "Ask about a demo class on WhatsApp", list: "Courses", lede: "Pick a course and a batch that suits you, then ask about a demo class on WhatsApp." },
  hotel: { h2: "Ask about a stay", legend: "Choose a room type", whenLegend: "Preferred stay", when: ["Weekday", "Weekend", "Longer stay"], send: "Ask about availability on WhatsApp", list: "Rooms and stays", lede: "Choose a room type and when you would like to stay, then ask about availability on WhatsApp." },
  builder: { h2: "", legend: "", whenLegend: "", when: [], send: "", list: "Projects", lede: "See a project you like? Ask for a site visit on WhatsApp.", ask: "Ask for a site visit", fine: "Sample screen. Nothing is booked here; this only opens a WhatsApp message." },
};
