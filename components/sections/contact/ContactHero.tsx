'use client';

import BlueprintGrid from '@/components/ui/BlueprintGrid';
import TextReveal from '@/components/ui/TextReveal';

export default function ContactHero() {
  return (
    <section className="relative w-full min-h-[30vh] flex items-end pb-16 bg-black overflow-hidden pt-32">
      <BlueprintGrid opacity={0.06} />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 w-full relative z-10">
        <div className="flex flex-col gap-6">
          <div className="font-body text-xs md:text-sm tracking-[0.3em] text-g3 uppercase">
            GET IN TOUCH
          </div>

          <h1 className="font-display text-[clamp(50px,9vw,130px)] leading-[0.85] text-white max-w-5xl">
            <TextReveal text="LET'S BUILD SOMETHING THAT WINS." delay={0.2} />
          </h1>
        </div>
      </div>
    </section>
  );
}
