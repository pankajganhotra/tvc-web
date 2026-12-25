import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { jsonLdHtml, metadata as seoMetadata } from "@tvc/seo";
import { site } from "../lib/seo";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--sans", display: "swap" });

export const metadata: Metadata = seoMetadata(site);
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F3F6FA" }, { media: "(prefers-color-scheme: dark)", color: "#0A1020" }] };

export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />{children}</body></html>;
}
