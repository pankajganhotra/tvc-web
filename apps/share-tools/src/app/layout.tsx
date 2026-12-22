import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const site = "https://share.thevibecoder.co.in";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Throwback Collage Maker: make a 2016 photo collage in your browser",
  description:
    "Turn your photos into a throwback year collage with a hazy retro filter. 9-grid or story size, no login, no watermark, nothing uploaded.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Throwback Collage Maker",
    description: "Free throwback year photo collage. Private, in your browser, no signup.",
    url: site,
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}<Analytics /></body>
    </html>
  );
}
