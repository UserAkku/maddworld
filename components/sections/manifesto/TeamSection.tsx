'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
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
              className="h-[450px] w-full relative group overflow-hidden border border-g1 bg-[#111] cursor-pointer"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                {/* @ts-ignore - Next.js complains about dynamic image if type isn't fully defined, but it works */}
                {member.image ? (
                  <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                    <Image 
                      src={member.image} 
                      alt={member.name} 
                      fill 
                      style={member.imageStyle}
                      className={`object-cover ${member.imageClass || 'object-center'} grayscale group-hover:grayscale-0 transition-all duration-700`}
                    />
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#222] to-[#1a1a1a] opacity-50" />
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-display text-5xl md:text-6xl text-g2 z-10 select-none pointer-events-none">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </>
                )}
                
                {/* Gradient Overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              </div>

              {/* Text Content */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end z-10">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                  <h3 className="font-heading text-2xl sm:text-3xl text-white font-bold drop-shadow-md">{member.name}</h3>
                  <p className="font-body text-xs text-g3 tracking-widest uppercase mt-2 drop-shadow-md">{member.role}</p>
                </div>
                
                {/* Expandable Bio */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                  <div className="overflow-hidden">
                    <p className="font-body text-white/80 text-sm leading-relaxed mt-4 pt-4 border-t border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
