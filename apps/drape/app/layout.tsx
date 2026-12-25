import type { Metadata, Viewport } from "next";
import { Gloock, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { themeScript } from "@/components/ui/theme-script";
import { jsonLdHtml, metadata as seoMetadata } from "@tvc/seo";
import { site } from "../lib/seo";
import "./globals.css";

const disp = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-disp", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = seoMetadata(site);
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#E5E9E0" }, { color: "#121519" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${disp.variable} ${body.variable}`} data-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />
        <a className="skip" href="#main">Skip to content</a>
        {children}
        {process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}
      </body>
    </html>
  );
}
