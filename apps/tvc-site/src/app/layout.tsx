import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { jsonLdHtml } from "@tvc/seo";
import { getShared } from "@/lib/registry";
import { site } from "@/lib/seo";
import "./globals.css";

// Display face: a geometric grotesque, tight when big. Body: Inter. Mono: small labels and indexes only.
const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const { developer } = getShared();
// The site's own name: the studio's short name and its address. developer.displayName stays the legal/Play developer name.
const siteName = `${developer.shortName} — ${developer.domain}`;

export const metadata: Metadata = {
  metadataBase: new URL(developer.website),
  title: { default: siteName, template: `%s · ${developer.shortName}` },
  description:
    "TVC is an independent studio that builds and ships mobile apps, and engineers products for founders end to end.",
  authors: [{ name: developer.displayName, url: developer.website }],
  openGraph: { siteName, url: developer.website, type: "website" },
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} ${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site()) }} />{children}{process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}</body>
    </html>
  );
}
