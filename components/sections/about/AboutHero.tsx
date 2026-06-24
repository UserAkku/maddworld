'use client';

import { motion } from 'framer-motion';
import BlueprintGrid from '@/components/ui/BlueprintGrid';
import GlitchText from '@/components/ui/GlitchText';
import TextReveal from '@/components/ui/TextReveal';

export default function AboutHero() {
  const letters = "MADDWORLD".split('');

  return (
    <section className="relative w-full min-h-[100vh] flex flex-col justify-center items-center bg-black overflow-hidden">
      <BlueprintGrid opacity={0.04} />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Letter by letter MADDWORLD */}
        <div className="flex overflow-hidden mb-6">
          {letters.map((char, index) => (
            <motion.span
              key={index}
              className="font-display text-[clamp(80px,18vw,250px)] leading-[0.8] text-white"
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 + 0.2 }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="font-heading text-xl md:text-3xl text-g4"
        >
          <GlitchText text="WHERE IDEAS WIN" triggerInterval={6000} />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-12 w-[1px] h-24 bg-gradient-to-b from-white/50 to-transparent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      />
    </section>
  );
}
