import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header, Footer } from "../components/Shell";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://setuplab.thevibecoder.co.in"),
  title: { default: "Setup Lab: learn how chart setups can form, losses included", template: "%s | Setup Lab" },
  description: "Free education on Nifty and Bank Nifty chart setups, tested on frozen history with costs and losing trades shown. Not SEBI registered. Not investment advice.",
  openGraph: { title: "Setup Lab", description: "How chart setups can form, and how often they do not.", url: "https://setuplab.thevibecoder.co.in", siteName: "Setup Lab", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
