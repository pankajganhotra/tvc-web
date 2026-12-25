import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Setup Lab: learn how chart setups can form, losses included";
export default () => ogImage({ name: "Setup Lab", line: "How chart setups can form. Losses included.", bg: "#10151c", fg: "#f1f4f8", accent: "#4cc2a0" });
