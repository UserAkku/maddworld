'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
  const [openIndex, setOpenIndex] = useState<number | null>(null); // Closed by default

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-black py-24 md:py-32 lg:py-48 border-t border-g1 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col">
          {PHILOSOPHY_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                className="flex flex-col border-b border-[#222] last:border-0 group/item"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="flex items-center justify-between w-full text-left cursor-pointer outline-none group py-8 md:py-12 relative overflow-hidden"
                >
                  <div className="flex items-baseline gap-6 md:gap-12 pr-8 relative z-10">
                    <span className={`font-body text-xs md:text-sm font-medium tracking-[0.2em] transition-colors duration-500 ${isOpen ? 'text-white' : 'text-g4 group-hover:text-gray-300'}`}>
                      0{index + 1}
                    </span>
                    <h3 
                      className={`font-heading uppercase tracking-wide text-2xl md:text-4xl lg:text-5xl transition-all duration-500 ease-out transform group-hover:translate-x-2 ${isOpen ? 'text-white' : 'text-gray-500 group-hover:text-white'}`}
                    >
                      {item.q}
                    </h3>
                  </div>
                  
                  {/* Plus/Minus Icon */}
                  <div className="flex-shrink-0 relative w-6 h-6 flex items-center justify-center z-10">
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute w-full h-[2px] transition-colors duration-500 ${isOpen ? 'bg-white' : 'bg-gray-500 group-hover:bg-white'}`}
                    />
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 90 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute w-full h-[2px] transition-colors duration-500 ${isOpen ? 'bg-white' : 'bg-gray-500 group-hover:bg-white'}`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.div 
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="pl-[3.5rem] md:pl-[4.5rem] pb-10 md:pb-16"
                      >
                        <p className="font-body text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-300 max-w-3xl">
                          {item.a}
                        </p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
