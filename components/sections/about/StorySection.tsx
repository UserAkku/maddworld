'use client';

import TextReveal from '@/components/ui/TextReveal';
import { motion } from 'framer-motion';

export default function StorySection() {
  return (
    <section className="w-full bg-black py-24 md:py-32 lg:py-48 border-b border-g1">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-[60%_40%] gap-16 lg:gap-20">
        
        {/* Left: Text Content */}
        <div className="flex flex-col">
          <h2 className="font-heading text-sm tracking-[0.3em] text-g3 uppercase mb-12">
            Our Story
          </h2>

          <div className="flex flex-col gap-8 font-body text-base md:text-lg lg:text-xl text-g4 leading-relaxed max-w-3xl">
            <p>
              <TextReveal text="Maddworld was founded on a simple premise: most marketing is noise. We built an agency designed specifically to cut through that noise with architectural precision and uncompromising creative strategy." delay={0.1} />
            </p>
            <p>
              <TextReveal text="We don't believe in vanity metrics or good-enough execution. We believe in building robust systems, whether that's a complex enterprise software architecture or a full-funnel acquisition campaign." delay={0.2} />
            </p>
            <p>
              <TextReveal text="Today, we are a collective of strategists, engineers, and creatives working from India for ambitious brands globally. We build ideas that win." delay={0.3} />
            </p>
          </div>
        </div>

        {/* Right: Visual Placeholder */}
        <div className="w-full h-full min-h-[400px] border border-g1 bg-[#111] relative overflow-hidden flex items-center justify-center group">
          {/* Diagonal pattern */}
          <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,#1A1A1A_20px,#1A1A1A_21px)] opacity-50" />
          
          <motion.div 
            className="z-10 bg-black/60 backdrop-blur-md px-8 py-4 border border-g2 font-body text-xs tracking-[0.3em] uppercase text-white"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            Founded 2022
          </motion.div>
        </div>

      </div>
    </section>
  );
}
