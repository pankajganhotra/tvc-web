import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Flit: send a file from phone to laptop, no sign-up";
export default () => ogImage({ name: "Flit", line: "Phone to laptop. No sign-up.", bg: "#0A1020", fg: "#EAF0FA", accent: "#8EA2FF" });
