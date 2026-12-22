import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-mono" });
const title = "Free Invoice Generator: No Signup, PDF Download";
const description = "Make a clean PDF invoice in your browser. No signup, nothing uploaded, no watermark. Add line items, pick a currency, download.";
export const metadata: Metadata = {
  metadataBase: new URL("https://invoice.thevibecoder.co.in"),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { images: ["/opengraph-image"], title, description, url: "/", type: "website", siteName: "Invoice" },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"], title, description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ebe7dd" };

export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${inter.variable} ${mono.variable}`}><body>{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body></html>);
}
