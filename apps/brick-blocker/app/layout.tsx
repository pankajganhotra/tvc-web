import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter, Lilita_One } from "next/font/google";
import "./globals.css";
import { jsonLdHtml, metadata as seoMetadata } from "@tvc/seo";
import { site } from "../lib/seo";

const display = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = seoMetadata(site);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body>
    </html>
  );
}
