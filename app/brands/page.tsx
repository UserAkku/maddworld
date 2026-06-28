import type { Metadata } from 'next';
import HeroMarquee from '@/components/work/HeroMarquee';
import BrandsList from '@/components/work/BrandsList';
import PageTransition from '@/components/layout/PageTransition';

export const metadata: Metadata = {
  title: 'Our Brands - Maddworld',
  description:
    'Performance marketing, brand architecture, and precision software - built to win. Where ideas win.',
};

export default function BrandsPage() {
  return (
    <PageTransition>
      <main className="bg-black min-h-screen overflow-x-hidden w-full">
        <HeroMarquee />
        <BrandsList />
      </main>
    </PageTransition>
  );
}
