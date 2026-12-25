import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Brick Blocker - one-thumb brick breaker";
export default () => ogImage({ name: "Brick Blocker", line: "One-thumb brick breaker. No ads.", bg: "#13213C", fg: "#FFF6EC", accent: "#FFC93C" });
