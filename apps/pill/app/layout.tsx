import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { themeScript } from "@/components/theme/theme-script";
import { jsonLdHtml } from "@tvc/seo";
import { site } from "../lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-display" });

const title = "Live pill: notch widgets for your Android phone";
const description = "A live pill around your camera notch showing cricket scores, UPI, train status and festival themes. Free with 4 themes. Pro ₹199 lifetime. No ads.";
export const metadata: Metadata = {
  metadataBase: new URL("https://pill.thevibecoder.co.in"),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { images: ["/opengraph-image"], title, description, url: "/", type: "website", siteName: "Live pill" },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"], title, description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: [{ media: "(prefers-color-scheme: light)", color: "#dfe8ef" }, { color: "#0c1117" }] };

export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${inter.variable} ${display.variable}`} data-theme="light" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{ __html: themeScript }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body></html>);
}
