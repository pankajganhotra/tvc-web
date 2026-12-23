import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Fredoka, Inter } from "next/font/google";
import "./globals.css";

// Fredoka is the game's own UI font (assets/fonts in the app repo); Inter for reading.
const f0 = Fredoka({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-display", display: "swap" });
const f1 = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Kafila Run - one-thumb endless runner",
  description: "Swipe three lanes, hop barricades, dodge officers. A one-thumb endless runner for Android. Play a run in your browser, then join the Google Play test.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${f0.variable} ${f1.variable}`}>
      <body>{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body>
    </html>
  );
}
