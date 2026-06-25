import PageTransition from '@/components/layout/PageTransition';
import AboutHero from '@/components/sections/manifesto/AboutHero';
import StorySection from '@/components/sections/manifesto/StorySection';
import PhilosophySection from '@/components/sections/manifesto/PhilosophySection';
import TeamSection from '@/components/sections/manifesto/TeamSection';
import ValuesSection from '@/components/sections/manifesto/ValuesSection';

export default function ManifestoPage() {
  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-black min-h-screen">
        <AboutHero />
        <StorySection />
        <PhilosophySection />
        <TeamSection />
        <ValuesSection />
      </div>
    </PageTransition>
  );
}
