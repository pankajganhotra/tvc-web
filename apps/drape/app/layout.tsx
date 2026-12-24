import type { Metadata, Viewport } from "next";
import { Gloock, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { themeScript } from "@/components/ui/theme-script";
import "./globals.css";

const disp = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-disp", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://drape.thevibecoder.co.in"),
  title: "Drape: outfits from the clothes you already own",
  description: "Photograph your clothes once. Drape cuts each piece out, sorts your wardrobe and puts outfits together for where you are going. Android app in development.",
  openGraph: { title: "Drape", description: "Outfits from the clothes you already own." },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#E5E9E0" }, { color: "#121519" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${disp.variable} ${body.variable}`} data-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip" href="#main">Skip to content</a>
        {children}
        {process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}
      </body>
    </html>
  );
}
