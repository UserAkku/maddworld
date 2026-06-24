'use client';

import BlueprintGrid from '@/components/ui/BlueprintGrid';
import TextReveal from '@/components/ui/TextReveal';

export default function ProcessHero() {
  return (
    <section className="relative w-full min-h-[50vh] flex items-center bg-black overflow-hidden pt-32">
      <BlueprintGrid opacity={0.06} />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 w-full relative z-10">
        <div className="flex flex-col gap-6">
          <div className="font-body text-xs md:text-sm tracking-[0.3em] text-g3 uppercase">
            THE PROCESS
          </div>

          <h1 className="font-display text-[clamp(40px,6vw,100px)] leading-[0.9] text-white max-w-4xl">
            <TextReveal text="How we turn ambitious ideas into results that compound." delay={0.2} />
          </h1>
        </div>
      </div>
    </section>
  );
}
