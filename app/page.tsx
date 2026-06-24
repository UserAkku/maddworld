import PageTransition from '@/components/layout/PageTransition';
import Hero from '@/components/sections/home/Hero';
import MarqueeSection from '@/components/sections/home/MarqueeSection';
import StatsSection from '@/components/sections/home/StatsSection';
import WorkTeaser from '@/components/sections/home/WorkTeaser';
import SplitWorld from '@/components/sections/home/SplitWorld';

export default function Home() {
  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-black">
        <Hero />
        <MarqueeSection />
        <StatsSection />
        <WorkTeaser />
        <SplitWorld />
      </div>
    </PageTransition>
  );
}
