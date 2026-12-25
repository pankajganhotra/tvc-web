import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { inter, serif } from "./fonts";
import { jsonLdHtml, metadata as seoMetadata } from "@tvc/seo";
import { site } from "../lib/seo";
import "./globals.css";


export const metadata: Metadata = seoMetadata(site);

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f4c542" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body>
    </html>
  );
}
