import type { Metadata, Viewport } from "next";
import { Gloock, Inter } from "next/font/google";
import { BRAND } from "../lib/brand";
import "./globals.css";

const display = Gloock({ weight: "400", subsets: ["latin"], display: "swap", variable: "--display" });
const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--sans" });

export const metadata: Metadata = { title: `${BRAND.name}: ${BRAND.tagline.toLowerCase()}`, description: BRAND.pitch };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#15132B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>;
}
