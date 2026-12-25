import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Settle Up: split shared expenses with anyone";
export default () => ogImage({ name: "Settle Up", line: "Less stress when sharing expenses with anyone.", bg: "#0D0D0D", fg: "#F0F0F0", accent: "#C8F08F" });
