import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "TVC - apps and products, built and shipped";
export default () => ogImage({ name: "TVC", line: "An independent studio that builds and ships apps and products.", bg: "#111418", fg: "#F4F1EA", accent: "#FF6B2C" });
