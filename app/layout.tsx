import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const title = "Live pill: notch widgets for your Android phone";
const description = "A live pill around your camera notch showing cricket scores, UPI, train status and festival themes. Free with 4 themes. Pro ₹199 lifetime. No ads.";
export const metadata: Metadata = {
  metadataBase: new URL("https://pill.thevibecoder.co.in"),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { images: ["/opengraph-image"], title, description, url: "/", type: "website", siteName: "Live pill" },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"], title, description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={inter.variable}><body>{children}<Analytics /></body></html>);
}
