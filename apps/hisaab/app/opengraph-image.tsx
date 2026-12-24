import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Hisaab: what you own, what you owe, what you can spend today";
export default () => ogImage({ name: "Hisaab", line: "What you own, what you owe, and what you can spend today. Private, on your phone.", bg: "#101318", fg: "#F4F5F2", accent: "#7FD1AE" });
