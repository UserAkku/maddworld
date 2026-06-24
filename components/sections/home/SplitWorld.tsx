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

  return (
    <section 
      ref={containerRef}
      className="w-full min-h-[80vh] flex overflow-hidden relative border-b border-g1 bg-black"
    >
      {/* Central Divider Line */}
      <motion.div 
        className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white z-20 pointer-events-none"
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'top', left: 'calc(50% - 0.5px)' }}
      />

      {/* LEFT PANEL: MARKETING */}
      <motion.div
        layout
        className={cn(
          "relative h-full min-h-[80vh] bg-[#000] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-20 overflow-hidden",
          "border-r border-transparent md:border-r-0"
        )}
        style={{ width: hoveredPanel === 'left' ? '65%' : hoveredPanel === 'right' ? '35%' : '50%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onMouseEnter={() => {
          setHoveredPanel('left');
          setCursorType('hover');
        }}
        onMouseLeave={() => {
          setHoveredPanel(null);
          setCursorType('default');
        }}
      >
        <motion.div 
          className="max-w-[400px]"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className="font-heading text-sm text-g3 mb-4 block">01</span>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-white mb-8">
            MARKETING
          </h2>
          <ul className="flex flex-col gap-4 mb-12 font-body text-g4">
            <li className="hover:text-white transition-colors cursor-pointer">Concept Marketing</li>
            <li className="hover:text-white transition-colors cursor-pointer">Search Engine Optimization (SEO)</li>
            <li className="hover:text-white transition-colors cursor-pointer">Answer Engine Optimization (AEO)</li>
            <li className="hover:text-white transition-colors cursor-pointer">Performance Max</li>
          </ul>
          <Link 
            href="/services" 
            className="font-body text-sm text-white tracking-widest uppercase border-b border-white pb-1 inline-block"
          >
            Explore →
          </Link>
        </motion.div>
      </motion.div>

      {/* RIGHT PANEL: DEVELOPMENT */}
      <motion.div
        layout
        className="relative h-full min-h-[80vh] bg-[#080808] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-20 overflow-hidden"
        style={{ width: hoveredPanel === 'right' ? '65%' : hoveredPanel === 'left' ? '35%' : '50%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onMouseEnter={() => {
          setHoveredPanel('right');
          setCursorType('hover');
        }}
        onMouseLeave={() => {
          setHoveredPanel(null);
          setCursorType('default');
        }}
      >
        <motion.div 
          className="max-w-[400px] ml-auto md:ml-0"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className="font-heading text-sm text-g3 mb-4 block">02</span>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-white mb-8">
            DEVELOPMENT
          </h2>
          <ul className="flex flex-col gap-4 mb-12 font-body text-g4">
            <li className="hover:text-white transition-colors cursor-pointer">Website Development</li>
            <li className="hover:text-white transition-colors cursor-pointer">App Development</li>
            <li className="hover:text-white transition-colors cursor-pointer">Software Development</li>
            <li className="hover:text-white transition-colors cursor-pointer">Custom ERP Systems</li>
          </ul>
          <Link 
            href="/services" 
            className="font-body text-sm text-white tracking-widest uppercase border-b border-white pb-1 inline-block"
          >
            Explore →
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
