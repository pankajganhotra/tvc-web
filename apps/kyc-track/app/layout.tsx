import type { Metadata, Viewport } from "next";
import { Inter, Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { themeScript } from "@/components/ui/theme-script";
import "./globals.css";

const disp = Schibsted_Grotesk({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-disp", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kyc-track.thevibecoder.co.in"),
  title: "KYC Track: every client's KYC, and what is due next",
  description: "Track PAN, Aadhaar, passport and address proof for every client. See what is pending, expiring or rejected before it holds up work. Android app in development.",
  openGraph: { title: "KYC Track", description: "Every client's KYC documents, and what is due next." },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F2F5F7" }, { color: "#0C1520" }] };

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
