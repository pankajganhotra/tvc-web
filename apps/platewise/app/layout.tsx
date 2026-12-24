import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { themeScript } from "@/components/theme-script";
import { VisitCounter } from "@/components/Tracking";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["600"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "PlateWise: snap your plate, know your calories",
  description:
    "A calorie and diet tracker that understands regional home cooking, from dal and rotis to pasta and stir-fries. Snap a photo, get dishes, portions and calories in seconds.",
};

export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FBF6EC" }, { color: "#121C17" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} data-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip" href="#main">Skip to content</a>
        {children}
        {process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}
        <VisitCounter />
      </body>
    </html>
  );
}
