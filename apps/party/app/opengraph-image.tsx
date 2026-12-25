import { ogImage, ogSize } from "@tvc/seo/og";
import { BRAND } from "../lib/brand";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${BRAND.name}: ${BRAND.tagline}`;
export default () => ogImage({ name: BRAND.name, line: "Lie well. Spot the truth. Phones are the buzzers.", bg: "#15132B", fg: "#F6EFDF", accent: "#F2A516" });
