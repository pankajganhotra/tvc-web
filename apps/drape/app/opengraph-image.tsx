import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Drape: outfits from the clothes you already own";
export default () => ogImage({ name: "Drape", line: "Outfits from the clothes you already own.", bg: "#121519", fg: "#E5E9E0", accent: "#D8B98A" });
