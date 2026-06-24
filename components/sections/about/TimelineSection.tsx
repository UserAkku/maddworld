'use client';

import { motion } from 'framer-motion';

const MILESTONES = [
  { year: '2022', title: 'MADDWORLD Founded' },
  { year: '2023', title: 'First 10 Clients Won' },
  { year: '2024', title: 'Expanded to Development Services' },
  { year: '2025', title: '50+ Brands Served' },
];

export default function TimelineSection() {
  return (
    <section className="w-full bg-black py-24 md:py-32 lg:py-48 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-white uppercase mb-24 md:mb-32 text-center md:text-left">
          THE TIMELINE
        </h2>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden md:block relative w-full h-[300px]">
          {/* Main Line */}
          <motion.div 
            className="absolute top-1/2 left-0 w-full h-[1px] bg-white origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* Milestones */}
          {MILESTONES.map((milestone, i) => {
            const leftPosition = `${(i / (MILESTONES.length - 1)) * 100}%`;
            
            return (
              <div 
                key={milestone.year} 
                className="absolute top-1/2 w-0 h-0 flex flex-col items-center"
                style={{ left: leftPosition }}
              >
                {/* Dot */}
                <motion.div 
                  className="w-3 h-3 bg-white rounded-full -mt-1.5 shrink-0 relative z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: [0, 1.5, 1] }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.5, delay: 0.5 + (i * 0.2) }}
                />
                
                {/* Card */}
                <motion.div 
                  className="mt-8 bg-[#080808] border border-g1 p-4 w-[200px] text-center"
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.5, delay: 0.7 + (i * 0.2) }}
                >
                  <div className="font-display text-3xl text-white mb-2">{milestone.year}</div>
                  <div className="font-body text-xs text-g4">{milestone.title}</div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden relative flex flex-col gap-16 pl-6">
          {/* Main Line */}
          <motion.div 
            className="absolute top-0 bottom-0 left-0 w-[1px] bg-white origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {MILESTONES.map((milestone, i) => (
            <div key={milestone.year} className="relative w-full">
              {/* Dot */}
              <motion.div 
                className="absolute -left-[29px] top-4 w-3 h-3 bg-white rounded-full"
                initial={{ scale: 0 }}
                whileInView={{ scale: [0, 1.5, 1] }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              />
              
              {/* Card */}
              <motion.div 
                className="bg-[#080808] border border-g1 p-6 ml-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, delay: 0.2 + (i * 0.2) }}
              >
                <div className="font-display text-4xl text-white mb-2">{milestone.year}</div>
                <div className="font-body text-sm text-g4">{milestone.title}</div>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
