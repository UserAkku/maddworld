'use client';

import { motion } from 'framer-motion';
import { PLACEHOLDER_PROJECTS } from '@/lib/constants';
import { clipLeft, clipRight } from '@/lib/animations';
import MagneticButton from '@/components/ui/MagneticButton';
import { useCursorStore } from '@/store/useCursorStore';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function WorkTeaser() {
  const { setCursorType } = useCursorStore();
  const projects = PLACEHOLDER_PROJECTS.slice(0, 3); // Take first 3

  return (
    <section className="w-full bg-black py-24 md:py-32 lg:py-48">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 md:mb-24">
          <motion.h2 
            className="font-heading text-3xl md:text-5xl font-bold text-white uppercase"
            variants={clipLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-10%" }}
          >
            Selected Work
          </motion.h2>
          
          <motion.div 
            className="flex-1 h-[1px] bg-g1 hidden md:block mx-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'center' }}
          />
          
          <motion.div
            variants={clipRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-10%" }}
          >
            <Link 
              href="/work" 
              className="font-body text-sm text-g3 hover:text-white transition-colors tracking-widest uppercase flex items-center gap-2"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              View All <span>→</span>
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href="/work" passHref legacyBehavior>
                <MagneticButton strength={0.15} className="block w-full h-full">
                  <a
                    className="block relative w-full aspect-[4/3] bg-[#111] overflow-hidden border border-g1 group"
                    onMouseEnter={() => setCursorType('view')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    {/* Placeholder content - replace with next/image later */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#111] opacity-50 group-hover:scale-105 transition-transform duration-700 ease-out" />
                    
                    {/* Top left badge */}
                    <div className="absolute top-6 left-6 font-body text-[10px] text-g3 tracking-widest uppercase border border-g1 px-2 py-1 bg-black/50 backdrop-blur-sm">
                      {project.category}
                    </div>

                    {/* Hover "View Project" Pill */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none">
                      <div className="border border-white bg-black/40 backdrop-blur-md text-white text-xs tracking-widest px-4 py-2 uppercase font-body">
                        View Project
                      </div>
                    </div>

                    {/* Bottom Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent flex flex-col gap-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="font-heading text-xl md:text-2xl text-white font-bold">{project.name}</h3>
                      <p className="font-body text-sm text-g3">{project.year}</p>
                    </div>
                  </a>
                </MagneticButton>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
