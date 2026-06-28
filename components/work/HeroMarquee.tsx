'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ROWS = [
  { text: 'GOOD BRANDS', color: 'text-white' },
  { text: 'FOLLOW THE RULES.', color: 'text-g3' },
  { text: 'GREAT ONES', color: 'text-white' },
  { text: 'WRITE NEW ONES.', color: 'text-g3' },
  { text: "WE'RE HERE", color: 'text-white' },
  { text: 'FOR THE GREAT ONES.', color: 'text-g3' },
];

export default function HeroMarquee() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Wait for framer motion intro to complete before adding scroll animation
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        gsap.to('.hero-line', {
          x: '40vw',
          opacity: 0,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: scopeRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }, scopeRef);

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={scopeRef}
      className="relative w-full overflow-hidden pt-36 md:pt-44 pb-24 bg-black px-6 md:px-12 lg:px-20 border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto w-full">
        {ROWS.map((row, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: 'easeOut' }}
            className="mb-1 md:mb-2"
          >
            <h2
              className={`hero-line font-display text-[clamp(2rem,7vw,8.5rem)] leading-[0.9] tracking-tight uppercase ${row.color} will-change-transform`}
            >
              {row.text}
            </h2>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
