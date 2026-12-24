import type { Metadata, Viewport } from "next";
import { Inter, Bricolage_Grotesque, Fraunces, Instrument_Serif } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--f-body" });
const bric = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", variable: "--f-booking" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", variable: "--f-food" });
const instr = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-store" });
// seo-audit: noindex: true (private concept pages, no sitemap/llms/json-ld by design)
export const metadata: Metadata = { alternates: { canonical: "https://demo.thevibecoder.co.in" }, robots: { index: false, follow: false, nocache: true }, title: "Concept by TVC" };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${bric.variable} ${fraunces.variable} ${instr.variable}`}><body>{children}</body></html>;
}
