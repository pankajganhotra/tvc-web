import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const disp = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-disp", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.thevibecoder.co.in"),
  title: "Pankaj Ganhotra: full stack engineer, founder of TheVibeCoder",
  description: "Senior full stack engineer in New Delhi. Seven years of React, Next.js and NestJS products, and the TheVibeCoder studio. A small robot walks you down the résumé.",
  alternates: { canonical: "/" },
  openGraph: { images: ["/opengraph-image"], title: "Pankaj Ganhotra", description: "Senior full stack engineer and founder of TheVibeCoder. Walk through the résumé with a guide." },
};
export const viewport: Viewport = { themeColor: "#F6F7F4", colorScheme: "light" };

const ld = { "@context": "https://schema.org", "@type": "Person", name: "Pankaj Ganhotra", jobTitle: "Full stack engineer", url: "https://portfolio.thevibecoder.co.in", worksFor: { "@type": "Organization", name: "TheVibeCoder", url: "https://thevibecoder.co.in" } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${disp.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}
      </body>
    </html>
  );
}
