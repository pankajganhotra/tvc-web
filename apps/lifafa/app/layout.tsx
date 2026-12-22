import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const f0 = Cormorant_Garamond({ weight:["600","700"],style:["normal","italic"], subsets: ["latin"], variable: "--font-display", display: "swap" });
const f1 = Manrope({ weight:["400","600"], subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Lifafa Invites: wedding invite, RSVP and shagun in one WhatsApp link",
  description: "One WhatsApp link for your wedding invite, guest RSVPs and UPI shagun. Free up to 30 guests, ₹499 once for unlimited.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${f0.variable} ${f1.variable}`}>
      <body>{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body>
    </html>
  );
}
