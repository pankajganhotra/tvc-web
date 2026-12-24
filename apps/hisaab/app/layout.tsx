import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { themeScript } from "../components/theme/theme-script";
import "./globals.css";

const display = Fraunces({ weight: ["500", "600"], subsets: ["latin"], variable: "--font-display", display: "swap" });
const ui = Inter({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-ui", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hisaab.thevibecoder.co.in"),
  title: "Hisaab: your net worth and what you can spend today, kept on your phone",
  description:
    "A private Android app for Indian families: mutual funds, stocks, FDs, EPF, gold, property and loans in one net worth, next to a daily spending limit. No login, no ads, nothing to sell you.",
  openGraph: { title: "Hisaab", description: "What you own, what you owe, and what you can spend today. Private, on your phone.", images: ["/screens/home.webp"] },
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F4F5F2" }, { color: "#101318" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${ui.variable}`} data-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
