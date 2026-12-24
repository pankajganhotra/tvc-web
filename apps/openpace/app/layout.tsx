import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { themeScript } from "./ui/theme-script";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

// Archivo condensed (wdth 75) for display, like the lettering on a race map; Inter for reading.
const f0 = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-disp", display: "swap" });
const f1 = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "OpenPace: a free run and ride tracker, in development",
  description: "OpenPace is a run and ride tracker in development for Android, with no subscription planned. Sketch a route, then join the waitlist.",
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FCFCF8" }, { color: "#111412" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${f0.variable} ${f1.variable}`} data-theme="light" suppressHydrationWarning>
      <body><script dangerouslySetInnerHTML={{ __html: themeScript }} />{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body>
    </html>
  );
}
