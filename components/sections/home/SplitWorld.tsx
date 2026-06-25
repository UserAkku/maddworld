'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useCursorStore } from '@/store/useCursorStore';
import { cn } from '@/lib/utils';

export default function SplitWorld() {
  const [hoveredPanel, setHoveredPanel] = useState<'left' | 'right' | null>(null);
  const { setCursorType } = useCursorStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  // Smooth flex-based widths for desktop (1.3 + 0.7 = 2.0 -> 65% / 35% split)
  const leftFlex = hoveredPanel === 'left' ? 'md:flex-[1.3]' : hoveredPanel === 'right' ? 'md:flex-[0.7]' : 'md:flex-1';
  const rightFlex = hoveredPanel === 'right' ? 'md:flex-[1.3]' : hoveredPanel === 'left' ? 'md:flex-[0.7]' : 'md:flex-1';

  return (
    <section 
      ref={containerRef}
      className="w-full min-h-[100vh] md:min-h-[80vh] flex flex-col md:flex-row overflow-hidden border-b border-g1 bg-black"
    >
      {/* LEFT PANEL: MARKETING */}
      <div
        className={cn(
          "group relative min-h-[50vh] md:min-h-[80vh] bg-[#000] flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-16 md:py-20 overflow-hidden",
          "w-full md:w-auto flex-none md:flex-auto",
          "border-b border-g1 md:border-b-0 md:border-r md:border-white/20",
          "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          leftFlex
        )}
        onMouseEnter={() => {
          setHoveredPanel('left');
          setCursorType('hover');
        }}
        onMouseLeave={() => {
          setHoveredPanel(null);
          setCursorType('default');
        }}
      >
        {/* Huge Background Reveal Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <span 
            className={cn(
              "font-display text-[25vw] md:text-[12vw] leading-none text-white whitespace-nowrap",
              "transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
              hoveredPanel === 'left' ? "opacity-[0.03] scale-100" : "opacity-0 scale-90"
            )}
          >
            MKTG
          </span>
        </div>

        <motion.div 
          className={cn(
            "max-w-[400px] mx-auto md:mx-0 w-full origin-left relative z-10",
            "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            hoveredPanel === 'right' ? 'md:opacity-30 md:scale-95' : 'opacity-100 scale-100'
          )}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0, x: -40 },
            visible: { 
              opacity: 1, x: 0,
              transition: { duration: 0.6, delay: 0.1, staggerChildren: 0.1, delayChildren: 0.4 }
            }
          }}
        >

          <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white mb-6 md:mb-8 whitespace-nowrap">
            MARKETING
          </motion.h2>
          
          <ul className="flex flex-col gap-3 md:gap-4 mb-8 md:mb-12 font-body text-g4 text-sm md:text-base">
            {['Concept Marketing', 'Search Engine Optimization (SEO)', 'Answer Engine Optimization (AEO)', 'Performance Max'].map((item, i) => (
              <motion.li 
                key={i}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: { opacity: 1, x: 0 }
                }}
                className="group/item flex items-center gap-3 cursor-pointer transition-all duration-300 hover:translate-x-2 hover:text-white"
              >
                <span className="w-0 h-[1px] bg-white transition-all duration-300 group-hover/item:w-4" />
                {item}
              </motion.li>
            ))}
          </ul>

          <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
            <Link 
              href="/services" 
              className="group/link relative font-body text-xs md:text-sm text-white tracking-widest uppercase pb-1 inline-block"
            >
              Explore →
              <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white/20" />
              <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white origin-right scale-x-0 transition-transform duration-500 ease-out group-hover/link:origin-left group-hover/link:scale-x-100" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* RIGHT PANEL: DEVELOPMENT */}
      <div
        className={cn(
          "group relative min-h-[50vh] md:min-h-[80vh] bg-[#050505] flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-16 md:py-20 overflow-hidden",
          "w-full md:w-auto flex-none md:flex-auto",
          "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          rightFlex
        )}
        onMouseEnter={() => {
          setHoveredPanel('right');
          setCursorType('hover');
        }}
        onMouseLeave={() => {
          setHoveredPanel(null);
          setCursorType('default');
        }}
      >
        {/* Huge Background Reveal Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <span 
            className={cn(
              "font-display text-[25vw] md:text-[12vw] leading-none text-white whitespace-nowrap",
              "transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]",
              hoveredPanel === 'right' ? "opacity-[0.03] scale-100" : "opacity-0 scale-90"
            )}
          >
            DEV
          </span>
        </div>

        <motion.div 
          className={cn(
            "max-w-[400px] mx-auto md:mx-0 w-full origin-left relative z-10",
            "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            hoveredPanel === 'left' ? 'md:opacity-30 md:scale-95' : 'opacity-100 scale-100'
          )}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0, x: 40 },
            visible: { 
              opacity: 1, x: 0,
              transition: { duration: 0.6, delay: 0.3, staggerChildren: 0.1, delayChildren: 0.5 }
            }
          }}
        >

          <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white mb-6 md:mb-8 whitespace-nowrap">
            DEVELOPMENT
          </motion.h2>
          
          <ul className="flex flex-col gap-3 md:gap-4 mb-8 md:mb-12 font-body text-g4 text-sm md:text-base">
            {['Website Development', 'App Development', 'Software Development', 'Custom ERP Systems'].map((item, i) => (
              <motion.li 
                key={i}
                variants={{
                  hidden: { opacity: 0, x: 10 },
                  visible: { opacity: 1, x: 0 }
                }}
                className="group/item flex items-center gap-3 cursor-pointer transition-all duration-300 hover:translate-x-2 hover:text-white"
              >
                <span className="w-0 h-[1px] bg-white transition-all duration-300 group-hover/item:w-4" />
                {item}
              </motion.li>
            ))}
          </ul>

          <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
            <Link 
              href="/services" 
              className="group/link relative font-body text-xs md:text-sm text-white tracking-widest uppercase pb-1 inline-block"
            >
              Explore →
              <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white/20" />
              <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white origin-right scale-x-0 transition-transform duration-500 ease-out group-hover/link:origin-left group-hover/link:scale-x-100" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
