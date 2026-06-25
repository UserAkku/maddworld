'use client';

import { motion } from 'framer-motion';

const PHILOSOPHY_ITEMS = [
  {
    q: "Why Most Marketing Fails?",
    a: "Because it chases attention instead of creating value."
  },
  {
    q: "Why Quality Alone Is Not Enough?",
    a: "Quality earns trust. Differentiation earns demand."
  },
  {
    q: "Why Uniqueness Creates Demand?",
    a: "People remember what is different, not what is similar."
  },
  {
    q: "Our Philosophy on Growth",
    a: "Growth happens when strategy, creativity, and execution work as one."
  },
  {
    q: "Our Vision for Modern Brands",
    a: "To build brands that are impossible to ignore and impossible to replace."
  }
];

export default function PhilosophySection() {
  return (
    <section className="w-full bg-black py-24 md:py-32 lg:py-48 border-t border-g1 overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col gap-16 md:gap-24">
          {PHILOSOPHY_ITEMS.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
              className="flex flex-col gap-4 border-b border-[#222] pb-12 md:pb-16 last:border-0"
            >
              <h3 className="font-body text-[10px] md:text-xs tracking-[0.3em] text-g4 uppercase">
                {item.q}
              </h3>
              <p className="font-heading text-2xl md:text-4xl lg:text-5xl leading-tight text-white">
                {item.a}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
