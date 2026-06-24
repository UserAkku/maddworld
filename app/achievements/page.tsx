import PageTransition from '@/components/layout/PageTransition';
import AchievementsHero from '@/components/sections/achievements/AchievementsHero';
import StatsStrip from '@/components/sections/achievements/StatsStrip';
import VideoShowcase from '@/components/sections/achievements/VideoShowcase';
import AchievementsList from '@/components/sections/achievements/AchievementsList';

export default function AchievementsPage() {
  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-black min-h-screen">
        <AchievementsHero />
        <StatsStrip />
        <VideoShowcase />
        <AchievementsList />
      </div>
    </PageTransition>
  );
}
