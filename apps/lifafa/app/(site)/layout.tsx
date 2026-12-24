import type { Metadata, Viewport } from "next";
import { Inter, Rozha_One } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { themeScript } from "@/components/theme/theme-script";
import "./globals.css";

const display = Rozha_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Shagun Lifafa: wedding invite, RSVP and UPI shagun in one WhatsApp link",
  description: "Animated wedding invites with music, a head count for every function, and shagun by UPI, in one WhatsApp link. No app needed for guests.",
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FFFDFB" }, { color: "#170c1a" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-theme="light" suppressHydrationWarning>
      <body><script dangerouslySetInnerHTML={{ __html: themeScript }} />{children}<Analytics /></body>
    </html>
  );
}
