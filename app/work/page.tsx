import PageTransition from '@/components/layout/PageTransition';
import WorkHero from '@/components/sections/work/WorkHero';
import WorkGrid from '@/components/sections/work/WorkGrid';

export default function WorkPage() {
  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-black min-h-screen">
        <WorkHero />
        <WorkGrid />
      </div>
    </PageTransition>
  );
}
