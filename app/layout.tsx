import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Syne, Space_Grotesk } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/react';
import RootProviders from '@/components/layout/RootProviders';
import './globals.css';

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

const space = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const title = 'MADDWORLD | WHERE IDEAS WIN';
const description = 'End-to-end marketing and technology agency. We build ideas that win.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://maddworld.in'),
  title,
  description,
  keywords: ['creative agency', 'marketing', 'development', 'branding', 'maddworld'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#000000' };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bebas.variable} ${syne.variable} ${space.variable}`}>
      <body>
        <RootProviders>
          {children}
        </RootProviders>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
        <Analytics />
      </body>
    </html>
  );
}
