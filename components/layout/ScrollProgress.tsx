'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';
import { motion, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const progress = useScrollProgress();
  
  // Use framer-motion spring for smoother progress
  const scaleY = useSpring(progress / 100, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed left-0 top-0 bottom-0 w-[3px] bg-s3 z-50 hidden md:block">
      <motion.div 
        className="w-full bg-white origin-top h-full"
        style={{ scaleY }}
      />
    </div>
  );
}
