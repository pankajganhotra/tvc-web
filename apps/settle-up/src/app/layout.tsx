import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { VisitCounter } from '@/components/Tracking';
import type { Metadata, Viewport } from 'next';
import { DM_Sans } from 'next/font/google';
import { themeScript } from '@/components/theme-script';
import './globals.css';

const dm = DM_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-dm' });

export const metadata: Metadata = {
  title: 'Settle Up: split shared expenses with anyone',
  description: 'Track shared expenses and balances with housemates, trips, groups, friends and family. Split any way you like and settle up in seconds. Free.',
  openGraph: { title: 'Settle Up', description: 'Less stress when sharing expenses with anyone.', type: 'website' },
};
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#F3F6EE' }, { color: '#0D0D0D' }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dm.variable} data-theme="dark" suppressHydrationWarning>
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
