import type { Metadata, Viewport } from 'next';
import { Inter, Space_Mono, Outfit } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'Arial', 'sans-serif'],
});
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  preload: true,
  weight: ['400', '500', '600', '700', '800', '900'],
  fallback: ['system-ui', 'sans-serif'],
});
const spaceMono = Space_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
  preload: true,
  fallback: ['Courier New', 'monospace'],
});


const title = 'Maddworld - Where Ideas Win | Creative Agency';
const description =
  'Maddworld is a full-service creative agency offering video editing, motion graphics, graphic design, UGC content, and product photography for brands that want to stand out. Est. 2022.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://maddworld.in'),
  title,
  description,
  keywords: [
    'creative agency',
    'video editing',
    'motion graphics',
    'graphic design',
    'UGC content',
    'product photography',
    'social media creatives',
    'Reels editing',
    'YouTube editing',
    'brand identity',
    'maddworld',
  ],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Maddworld - Where Ideas Win',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
};

export const viewport: Viewport = { themeColor: '#0A0A0A' };

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Maddworld',
  description,
  foundingDate: '2022',
  url: 'https://maddworld.in',
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service' },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable} ${spaceMono.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  );
}
