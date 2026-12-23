import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Fredoka, Inter } from "next/font/google";
import { metadata as metadataFor, jsonLdHtml } from "@tvc/seo";
import { site } from "../lib/seo";
import "./globals.css";

// Fredoka is the game's own UI font (assets/fonts in the app repo); Inter for reading.
const f0 = Fredoka({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-display", display: "swap" });
const f1 = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = metadataFor(site);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${f0.variable} ${f1.variable}`}>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body>
    </html>
  );
}
