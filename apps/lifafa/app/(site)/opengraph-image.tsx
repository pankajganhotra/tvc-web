import { ogImage, ogSize } from "@tvc/seo/og";
import { BRAND } from "../../lib/brand";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${BRAND}: wedding invite, RSVP and UPI gifts in one WhatsApp link`;
export default () => ogImage({ name: BRAND, line: "Wedding invite, RSVP and UPI gifts in one link.", bg: "#2A1230", fg: "#FFFDFB", accent: "#F2A516" });
