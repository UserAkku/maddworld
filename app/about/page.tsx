import PageTransition from '@/components/layout/PageTransition';
import AboutHero from '@/components/sections/about/AboutHero';
import StorySection from '@/components/sections/about/StorySection';
import TimelineSection from '@/components/sections/about/TimelineSection';
import TeamSection from '@/components/sections/about/TeamSection';
import ValuesSection from '@/components/sections/about/ValuesSection';

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-black min-h-screen">
        <AboutHero />
        <StorySection />
        <TimelineSection />
        <TeamSection />
        <ValuesSection />
      </div>
    </PageTransition>
  );
}
