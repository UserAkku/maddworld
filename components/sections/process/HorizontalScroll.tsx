'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '@/lib/constants';
import TextReveal from '@/components/ui/TextReveal';
import MagneticButton from '@/components/ui/MagneticButton';
import Link from 'next/link';

export default function HorizontalScroll() {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stepsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Only apply horizontal scroll on desktop
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const stepsContainer = stepsContainerRef.current;
      const pinWrapper = pinWrapperRef.current;
      const track = trackRef.current;

      if (!stepsContainer || !pinWrapper || !track) return;

      const totalWidth = stepsContainer.scrollWidth;

      const animation = gsap.to(stepsContainer, {
        x: () => -(totalWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrapper,
          start: 'top top',
          end: () => `+=${totalWidth - window.innerWidth}`,
          scrub: 1.2,
          pin: track,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      return () => {
        animation.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <>
      {/* Horizontal Scroll Section */}
      <section 
        ref={pinWrapperRef} 
        className="w-full bg-black relative"
        style={{ height: 'auto' }} // Set to auto, will be adjusted by GSAP for desktop, normal flow for mobile
      >
        <div 
          ref={trackRef} 
          className="md:h-screen w-full overflow-hidden flex flex-col md:flex-row md:sticky md:top-0"
        >
          <div 
            ref={stepsContainerRef}
            className="flex flex-col md:flex-row w-full md:w-auto"
          >
            {PROCESS_STEPS.map((step, index) => (
              <div 
                key={step.number} 
                className="w-full md:w-[85vw] h-auto md:h-screen shrink-0 p-8 md:px-16 lg:px-24 md:py-20 relative flex flex-col justify-center border-t md:border-t-0 md:border-l border-g1"
              >
                {/* BIG BACKGROUND NUMBER */}
                <div className="absolute bottom-0 right-0 md:right-12 font-display text-[200px] md:text-[300px] text-g1 opacity-[0.06] select-none pointer-events-none leading-none">
                  {step.number}
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-2xl">
                  <div className="font-body text-xs tracking-[0.3em] text-g3 mb-4 md:mb-6">
                    {step.number} / 06
                  </div>
                  
                  <div className="w-[1px] h-12 md:h-16 bg-white mb-4 md:mb-6 origin-top animate-pulse" />
                  
                  <h2 className="font-display text-5xl md:text-[clamp(60px,8vw,120px)] text-white leading-[0.85] mb-2 md:mb-4">
                    {step.title}
                  </h2>
                  
                  <h3 className="font-heading text-lg md:text-xl text-g4 italic mb-6 md:mb-8">
                    {step.subtitle}
                  </h3>
                  
                  <p className="font-body text-sm md:text-base text-g3 leading-relaxed max-w-[50ch]">
                    {step.description}
                  </p>
                </div>

                {/* Scroll Progress Indicator (Desktop only) */}
                <div className="absolute bottom-8 left-8 md:left-16 lg:left-24 hidden md:flex gap-2">
                  {PROCESS_STEPS.map((s, i) => (
                    <div 
                      key={s.number} 
                      className={`h-[2px] w-8 transition-colors duration-300 ${i === index ? 'bg-white' : 'bg-g2'}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Post-Scroll CTA Section */}
      <section className="w-full bg-black py-32 border-t border-g1 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-[0.04]" />
        
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-center relative z-10 flex flex-col items-center">
          <h2 className="font-display text-6xl md:text-9xl text-white leading-none mb-6">
            READY TO START?
          </h2>
          <div className="font-heading text-xl md:text-3xl text-g4 tracking-widest uppercase mb-16">
            <TextReveal text="LET'S BUILD SOMETHING THAT WINS." delay={0.2} />
          </div>
          
          <Link href="/contact" passHref legacyBehavior>
            <MagneticButton>
              <a className="inline-block bg-white text-black px-12 py-6 font-body font-bold tracking-widest text-sm md:text-base uppercase hover:bg-g5 transition-colors">
                Begin Your Project →
              </a>
            </MagneticButton>
          </Link>
        </div>
      </section>
    </>
  );
}
