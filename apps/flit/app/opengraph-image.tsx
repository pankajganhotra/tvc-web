import { ogImage, ogSize } from "@tvc/seo/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Flit: send files straight to anyone, no sign-up";
export default () => ogImage({ name: "Flit", line: "Send files straight to anyone. No sign-up.", bg: "#0A1020", fg: "#EAF0FA", accent: "#8EA2FF" });
