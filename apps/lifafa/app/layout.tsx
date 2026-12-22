import type { Metadata } from "next";
import { Inter, Rozha_One } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const display = Rozha_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Shagun Lifafa: wedding invite, RSVP and UPI shagun in one WhatsApp link",
  description: "Shagun pages with UPI work today. Invites and RSVP per function are coming. Free up to 30 guest families, ₹499 once for unlimited.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}<Analytics /></body>
    </html>
  );
}
