import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { themeScript } from "../components/theme/theme-script";
import { jsonLdHtml, metadata as seoMetadata } from "@tvc/seo";
import { site } from "../lib/seo";
import "./globals.css";

const display = Fraunces({ weight: ["500", "600"], subsets: ["latin"], variable: "--font-display", display: "swap" });
const ui = Inter({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-ui", display: "swap" });

export const metadata: Metadata = seoMetadata(site);

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F4F5F2" }, { color: "#101318" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${ui.variable}`} data-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
