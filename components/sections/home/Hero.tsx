'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BlueprintGrid from '@/components/ui/BlueprintGrid';
import MagneticButton from '@/components/ui/MagneticButton';
import { useCursorStore } from '@/store/useCursorStore';
import Link from 'next/link';
import ParticleText from '@/components/ui/ParticleText';

const PHASES_DESKTOP = [
  "",
  "WHERE",
  "IDEA WINS",
  "MADDWORLD",
  "WHERE IDEA WINS"
];

const PHASES_MOBILE = [
  "",
  "WHERE",
  "IDEA\nWINS",
  "MADDWORLD",
  "WHERE\nIDEA\nWINS"
];

export default function Hero() {
  const { setCursorType } = useCursorStore();
  const [step, setStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // set initial
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (step < PHASES_DESKTOP.length - 1) {
      // Moderate transition: 500ms initial blank, then 2500ms per word to allow assembly and reading
      const delay = step === 0 ? 500 : 2500;
      const timer = setTimeout(() => {
        setStep(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const isFinalStep = step === PHASES_DESKTOP.length - 1;

  const currentText = isMobile ? PHASES_MOBILE[step] : PHASES_DESKTOP[step];

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex flex-col items-center justify-center">
      <BlueprintGrid opacity={0.04} />



      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute top-[20vh] md:top-32 w-full px-4 font-body text-[10px] md:text-sm tracking-[0.2em] md:tracking-[0.3em] text-g3 uppercase z-20 text-center"
      >
        Growth-Driven Creative Agency
      </motion.div>

      {/* Particle Text Full Screen Container */}
      <div className="absolute inset-0 z-10 pointer-events-auto">
        <ParticleText text={currentText} />
      </div>

      {/* CTA Row - Appears on final step */}
      <AnimatePresence>
        {isFinalStep && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }} // delayed so particles form first
            className="absolute bottom-20 md:bottom-32 w-full px-6 sm:w-auto flex flex-col sm:flex-row justify-center gap-4 z-20 pointer-events-auto"
          >
            <Link href="/contact" passHref legacyBehavior>
              <MagneticButton className="w-full sm:w-auto">
                <a 
                  className="block w-full sm:w-auto bg-white text-black px-6 py-4 sm:px-8 sm:py-4 font-body font-bold tracking-wider text-xs sm:text-sm uppercase text-center"
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  Start a Project
                </a>
              </MagneticButton>
            </Link>
            
            <Link href="/services" passHref legacyBehavior>
              <MagneticButton className="w-full sm:w-auto">
                <a 
                  className="block w-full sm:w-auto border border-white text-white px-6 py-4 sm:px-8 sm:py-4 font-body font-bold tracking-wider text-xs sm:text-sm uppercase text-center hover:bg-white hover:text-black transition-colors duration-300"
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  See Our Services
                </a>
              </MagneticButton>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-4 hidden md:flex z-20">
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
