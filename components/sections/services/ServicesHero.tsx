'use client';

import { motion } from 'framer-motion';
import BlueprintGrid from '@/components/ui/BlueprintGrid';
import { clipLeft, fadeUp } from '@/lib/animations';

export default function ServicesHero() {
  return (
    <section className="relative w-full min-h-[40vh] flex items-end pb-16 bg-black overflow-hidden pt-32">
      <BlueprintGrid opacity={0.06} />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 w-full relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 w-full">
          
          <div className="flex flex-col flex-1">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-body text-xs md:text-sm tracking-[0.3em] text-g3 uppercase mb-6"
            >
              What We Do
            </motion.div>

            {/* Title */}
            <motion.div
              variants={clipLeft}
              initial="initial"
              animate="animate"
              className="overflow-hidden"
            >
              <h1 className="font-display text-[clamp(60px,10vw,140px)] leading-[0.85] text-white">
                OUR SERVICES
              </h1>
            </motion.div>
          </div>

          {/* Description */}
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.4 }}
            className="md:max-w-[320px] lg:max-w-[400px] pb-2"
          >
            <p className="font-body text-g4 text-sm md:text-base leading-relaxed">
              12 marketing services + 5 development solutions. Built for brands that want to win.
            </p>
          </motion.div>
        </div>

        {/* Divider line below title */}
        <motion.div 
          className="w-full h-[1px] bg-white mt-8 origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </section>
  );
}
