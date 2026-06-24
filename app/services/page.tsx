import PageTransition from '@/components/layout/PageTransition';
import ServicesHero from '@/components/sections/services/ServicesHero';
import ServicesGrid from '@/components/sections/services/ServicesGrid';

export default function ServicesPage() {
  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-black min-h-screen">
        <ServicesHero />
        <ServicesGrid />
      </div>
    </PageTransition>
  );
}
