import type { Metadata, Viewport } from "next";
import { BRAND } from "../../lib/brand";
import { Cormorant_Garamond, Marcellus, Mukta, Pinyon_Script, Rozha_One } from "next/font/google";
import "./globals.css";

const display = Rozha_One({ subsets: ["latin", "devanagari"], weight: "400", variable: "--font-rozha", display: "swap" });
const body = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });
// The painted invites only, so no page preloads them. Hindi names fall back to Rozha.
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap", preload: false });
const temple = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-temple", display: "swap", preload: false });
const title = Cormorant_Garamond({ subsets: ["latin"], weight: "600", variable: "--font-title", display: "swap", preload: false });

export const metadata: Metadata = {
  title: BRAND,
  description: "Give a gift toward something the couple is saving for.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6efe3" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1713" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable} ${temple.variable} ${title.variable}`}>
      <body className="min-h-svh font-sans antialiased">{children}</body>
    </html>
  );
}
