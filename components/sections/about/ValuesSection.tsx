'use client';

import { motion } from 'framer-motion';
import { VALUES } from '@/lib/constants';

export default function ValuesSection() {
  return (
    <section className="w-full bg-black pt-24 md:pt-32 pb-32 md:pb-48">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-white uppercase mb-16 md:mb-24">
          CORE VALUES
        </h2>

        <div className="flex flex-col w-full border-t border-g1">
          {VALUES.map((value, i) => (
            <motion.div
              key={value.name}
              className="py-10 md:py-16 border-b border-g1 flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-12 relative group"
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left: Value Name */}
              <h3 className="font-display text-5xl md:text-7xl lg:text-8xl text-white w-full lg:w-1/2 leading-none group-hover:text-g4 transition-colors duration-500">
                {value.name}
              </h3>

              {/* Right: Description & Number */}
              <div className="flex flex-col md:flex-row md:items-center justify-between w-full lg:w-1/2 gap-8">
                <p className="font-body text-g3 text-sm md:text-base leading-relaxed max-w-sm">
                  {value.description}
                </p>
                <div className="font-display text-4xl md:text-6xl text-g2 select-none self-start md:self-auto group-hover:text-white transition-colors duration-500">
                  0{i + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
