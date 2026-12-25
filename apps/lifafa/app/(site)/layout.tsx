import type { Metadata, Viewport } from "next";
import { BRAND } from "../../lib/brand";
import { Inter, Rozha_One } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { themeScript } from "@/components/theme/theme-script";
import { jsonLdHtml, metadata as seoMetadata } from "@tvc/seo";
import { site } from "../../lib/seo";
import "./globals.css";

const display = Rozha_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = seoMetadata(site);

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FFFDFB" }, { color: "#170c1a" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-theme="light" suppressHydrationWarning>
      <body><script dangerouslySetInnerHTML={{ __html: themeScript }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />{children}<Analytics /></body>
    </html>
  );
}
