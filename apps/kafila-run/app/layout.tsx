import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Bowlby_One, Figtree } from "next/font/google";
import "./globals.css";

const f0 = Bowlby_One({ weight:"400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const f1 = Figtree({ weight:["400","600"], subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Kafila Run - one-thumb endless runner",
  description: "Swipe three lanes, hop barricades, dodge officers. A one-thumb endless runner with no ads, no accounts and no data collected.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${f0.variable} ${f1.variable}`}>
      <body>{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body>
    </html>
  );
}
