'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import BlueprintGrid from '@/components/ui/BlueprintGrid';
import MagneticButton from '@/components/ui/MagneticButton';
import { useCursorStore } from '@/store/useCursorStore';

export default function NotFound() {
  const { setCursorType } = useCursorStore();

  return (
    <div className="flex flex-col w-full bg-black min-h-screen justify-center items-center relative overflow-hidden">
      <BlueprintGrid opacity={0.06} />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-[clamp(100px,25vw,300px)] leading-[0.8] text-g1 opacity-50 select-none mb-8"
        >
          404
        </motion.div>

        <motion.h1 
          className="font-heading text-3xl md:text-5xl font-bold text-white uppercase mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          SIGNAL LOST
        </motion.h1>

        <motion.p 
          className="font-body text-g4 text-base md:text-lg mb-12 max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back to the blueprint.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link href="/" passHref legacyBehavior>
            <MagneticButton>
              <a 
                className="inline-block bg-white text-black px-8 py-4 font-body font-bold tracking-wider text-sm uppercase text-center"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                Return Home
              </a>
            </MagneticButton>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
