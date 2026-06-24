'use client';

import { motion } from 'framer-motion';

const ACHIEVEMENTS_DATA = [
  {
    number: '01',
    statement: 'TRANSFORMED 50+ BRANDS ACROSS INDIA',
    subtext: 'From concept to execution across multiple industries'
  },
  {
    number: '02',
    statement: 'GENERATED ₹10CR+ IN ATTRIBUTED REVENUE',
    subtext: 'Through performance max and acquisition campaigns'
  },
  {
    number: '03',
    statement: 'BUILT 15+ ENTERPRISE SOFTWARE SYSTEMS',
    subtext: 'Robust, scalable infrastructure for modern businesses'
  },
  {
    number: '04',
    statement: 'MAINTAINED 100% CLIENT RETENTION RATE',
    subtext: 'Our partners stay because the results compound'
  }
];

export default function AchievementsList() {
  return (
    <section className="w-full bg-black py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        <motion.h2 
          className="font-heading text-3xl md:text-5xl font-bold text-white uppercase mb-16"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          OUR ACHIEVEMENTS
        </motion.h2>

        <div className="flex flex-col w-full border-t border-g1">
          {ACHIEVEMENTS_DATA.map((item, i) => (
            <motion.div
              key={item.number}
              className="relative py-12 md:py-16 border-b border-g1 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden group"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Background hover effect */}
              <div className="absolute inset-0 bg-[#080808] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out -z-10" />

              <div className="absolute top-1/2 -translate-y-1/2 left-0 md:left-6 font-display text-[120px] md:text-[160px] text-g1 opacity-30 select-none pointer-events-none group-hover:text-g2 transition-colors duration-500">
                {item.number}
              </div>

              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between w-full md:pl-32 lg:pl-48">
                <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl text-white font-bold max-w-2xl mb-4 md:mb-0 group-hover:translate-x-4 transition-transform duration-500">
                  {item.statement}
                </h3>
                <p className="font-body text-sm text-g4 max-w-xs md:text-right group-hover:-translate-x-4 transition-transform duration-500">
                  {item.subtext}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
