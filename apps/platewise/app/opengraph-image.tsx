import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "PlateWise: snap your plate, know your calories";
export default () => ogImage({ name: "PlateWise", line: "Snap your plate. Know your calories.", bg: "#121C17", fg: "#FBF6EC", accent: "#E9A23B" });
