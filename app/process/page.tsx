import PageTransition from '@/components/layout/PageTransition';
import ProcessHero from '@/components/sections/process/ProcessHero';
import HorizontalScroll from '@/components/sections/process/HorizontalScroll';

export default function ProcessPage() {
  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-black min-h-screen">
        <ProcessHero />
        <HorizontalScroll />
      </div>
    </PageTransition>
  );
}
