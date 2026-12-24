import type { Metadata, Viewport } from "next";
import { Gloock, Inter } from "next/font/google";
import { metadata as metadataFor, jsonLdHtml } from "@tvc/seo";
import { site } from "../lib/seo";
import "./globals.css";

const display = Gloock({ weight: "400", subsets: ["latin"], display: "swap", variable: "--display" });
const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--sans" });

export const metadata: Metadata = metadataFor(site);
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#15132B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />{children}</body></html>;
}
