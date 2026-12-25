import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { VisitCounter } from '@/components/Tracking';
import type { Metadata, Viewport } from 'next';
import { DM_Sans } from 'next/font/google';
import { themeScript } from '@/components/theme-script';
import { jsonLdHtml, metadata as seoMetadata } from '@tvc/seo';
import { site } from '../lib/seo';
import './globals.css';

const dm = DM_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-dm' });

export const metadata: Metadata = seoMetadata(site);
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#F3F6EE' }, { color: '#0D0D0D' }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dm.variable} data-theme="dark" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(site) }} />
        <a className="skip" href="#main">Skip to content</a>
        {children}
        {process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}
        <VisitCounter />
      </body>
    </html>
  );
}
