'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    // Check if visited
    const visited = localStorage.getItem('maddworld_visited');
    if (visited) {
      setSkip(true);
      // Still show briefly for transition effect
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 400);
      return () => clearTimeout(timer);
    } else {
      localStorage.setItem('maddworld_visited', '1');
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 2400); // 2.4s total duration
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black overflow-hidden"
          initial={{ y: 0 }}
          exit={{ y: '-100vh', transition: { duration: 0.6, ease: [0.87, 0, 0.13, 1] } }}
        >
          {/* Blueprint background phase 1 */}
          <motion.div 
            className="absolute inset-0 blueprint-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            transition={{ duration: 0.6 }}
          />

          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            {/* MW Monogram phase 2 */}
            <motion.div
              className="text-5xl md:text-[100px] font-display text-white leading-none text-center px-4"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: skip ? 0 : 0.5 }}
            >
              MADDWORLD
            </motion.div>

            {/* MADDWORLD Subtitle phase 3 */}
            <motion.div
              className="mt-4 font-heading text-g4 tracking-[0.4em] text-sm uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: skip ? 0.1 : 0.9 }}
            >
              MADDWORLD
            </motion.div>
          </div>

          {/* Horizontal line phase 4 */}
          <motion.div
            className="absolute bottom-1/4 h-[1px] bg-white left-0 right-0 origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3, ease: 'linear', delay: skip ? 0.2 : 1.3 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
