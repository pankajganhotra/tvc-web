import { ogImage, ogSize } from "@tvc/seo/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Throwback Collage Maker: make a 2016 photo collage in your browser";
export default () => ogImage({ name: "Throwback Collage Maker", line: "Your 2016, printed. Private, in your browser.", bg: "#f4c542", fg: "#17130e", accent: "#b8261c" });
