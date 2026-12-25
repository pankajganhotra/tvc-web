import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "OpenPace: a free run and ride tracker, in development";
export default () => ogImage({ name: "OpenPace", line: "Track every run and ride. Pay nothing.", bg: "#111412", fg: "#FCFCF8", accent: "#C6F24E" });
