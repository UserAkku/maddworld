'use client';

import { motion } from 'framer-motion';
import BlueprintGrid from '@/components/ui/BlueprintGrid';
import GlitchText from '@/components/ui/GlitchText';
import MagneticButton from '@/components/ui/MagneticButton';
import { clipLeft, clipRight, fadeUp } from '@/lib/animations';
import { useCursorStore } from '@/store/useCursorStore';
import Link from 'next/link';

export default function Hero() {
  const { setCursorType } = useCursorStore();

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center">
      <BlueprintGrid opacity={0.04} />

      {/* Decorative MW */}
      <div className="absolute -bottom-10 right-0 pointer-events-none opacity-[0.03] pr-4 md:pr-10">
        <h1 className="font-display text-[40vw] leading-none text-white select-none">
          MW
        </h1>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 w-full relative z-10">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-body text-xs md:text-sm tracking-[0.3em] text-g3 uppercase mb-8"
        >
          End-to-End Marketing & Tech Agency
        </motion.div>

        {/* Main Headline */}
        <div className="flex flex-col mb-6">
          <motion.div
            variants={clipLeft}
            initial="initial"
            animate="animate"
            className="overflow-hidden"
          >
            <h1 className="font-display text-[clamp(80px,15vw,200px)] leading-[0.85] text-white">
              WHERE
            </h1>
          </motion.div>
          <motion.div
            variants={clipRight}
            initial="initial"
            animate="animate"
            className="overflow-hidden"
          >
            <h1 className="font-display text-[clamp(80px,15vw,200px)] leading-[0.85] text-white">
              <GlitchText text="IDEAS WIN" triggerInterval={5000} />
            </h1>
          </motion.div>
        </div>

        {/* Subline */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          className="font-heading text-g4 tracking-[0.5em] text-sm md:text-md uppercase mb-12"
        >
          MADDWORLD
        </motion.div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1, staggerChildren: 0.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/contact" passHref legacyBehavior>
            <MagneticButton>
              <a 
                className="inline-block bg-white text-black px-8 py-4 font-body font-bold tracking-wider text-sm uppercase text-center"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                Start a Project
              </a>
            </MagneticButton>
          </Link>
          
          <Link href="/services" passHref legacyBehavior>
            <MagneticButton>
              <a 
                className="inline-block border border-white text-white px-8 py-4 font-body font-bold tracking-wider text-sm uppercase text-center hover:bg-white hover:text-black transition-colors duration-300"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                See Our Services
              </a>
            </MagneticButton>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-4 hidden md:flex">
        <span className="font-body text-xs text-g3 tracking-widest uppercase [writing-mode:vertical-rl] rotate-180">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-g3"
        />
      </div>
    </section>
  );
}
