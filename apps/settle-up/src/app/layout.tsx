import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { VisitCounter } from '@/components/Tracking';
import type { Metadata, Viewport } from 'next';
import { Inter, Schibsted_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-body' });
const disp = Schibsted_Grotesk({ subsets: ['latin'], weight: ['600', '700'], display: 'swap', variable: '--font-disp' });

export const metadata: Metadata = {
  title: 'Settle Up: who owes whom, worked out',
  description: 'Add what each person paid on a trip, in a flat or at dinner. Settle Up splits it equally, exactly or by percent and works out the fewest payments that square everyone. Free, no ads.',
  openGraph: { title: 'Settle Up', description: 'Everyone paid for something. Here is who owes whom.', type: 'website' },
};
export const viewport: Viewport = { themeColor: '#F6F6F1', colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${disp.variable}`}>
      <body>
                <a className="skip" href="#main">Skip to content</a>
        {children}
        {process.env.VERCEL_ENV === "production" && <><Analytics /><SpeedInsights /></>}
        <VisitCounter />
      </body>
    </html>
  );
}
