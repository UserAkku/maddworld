'use client';

import { motion } from 'framer-motion';
import { TEAM } from '@/lib/constants';
import { useCursorStore } from '@/store/useCursorStore';

export default function TeamSection() {
  const { setCursorType } = useCursorStore();

  return (
    <section className="w-full bg-black py-24 md:py-32 border-b border-g1">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        <motion.h2 
          className="font-heading text-3xl md:text-5xl font-bold text-white uppercase mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6 }}
        >
          THE MINDS BEHIND
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {TEAM.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{ perspective: '1000px' }}
              className="h-[400px] w-full"
            >
              <motion.div 
                className="w-full h-full relative"
                style={{ transformStyle: 'preserve-3d' }}
                whileHover={{ rotateY: 180 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                {/* FRONT */}
                <div 
                  className="absolute inset-0 w-full h-full bg-[#111] border border-g1 flex flex-col p-6"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="flex-1 bg-[#1a1a1a] flex items-center justify-center mb-6 overflow-hidden relative">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#222] to-[#1a1a1a] opacity-50" />
                    <span className="font-display text-5xl md:text-6xl text-g2 z-10 select-none pointer-events-none">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl text-white font-bold">{member.name}</h3>
                  <p className="font-body text-xs text-g3 tracking-widest uppercase mt-2">{member.role}</p>
                </div>

                {/* BACK */}
                <div 
                  className="absolute inset-0 w-full h-full bg-white border border-white flex flex-col p-8"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <h3 className="font-heading text-2xl text-black font-bold">{member.name}</h3>
                  <p className="font-body text-xs text-g3 tracking-widest uppercase mt-2 pb-6 border-b border-g1">{member.role}</p>
                  
                  <div className="mt-6 flex-1 flex flex-col justify-between">
                    <p className="font-body text-black text-sm leading-relaxed">
                      {member.bio}
                    </p>
                    <p className="font-body text-xs text-g3 italic mt-6">
                      &quot;Building systems that win.&quot;
                    </p>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
