'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { drawerSlide } from '@/lib/animations';
import { useCursorStore } from '@/store/useCursorStore';
import MagneticButton from '@/components/ui/MagneticButton';
import Link from 'next/link';

interface ServiceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  service: any; // Using any here for brevity, you might want to type this properly based on constants
  category: string;
}

export default function ServiceDrawer({ isOpen, onClose, service, category }: ServiceDrawerProps) {
  const { setCursorType } = useCursorStore();

  return (
    <AnimatePresence>
      {isOpen && service && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[299] backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            variants={drawerSlide}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed top-0 right-0 h-[100vh] w-full md:w-[60vw] lg:w-[45vw] bg-[#0A0A0A] z-[300] border-l border-g1 overflow-y-auto"
          >
            <div className="p-8 md:p-12 min-h-full flex flex-col relative">
              
              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center text-g3 hover:text-white transition-colors border border-g1 bg-black/50 backdrop-blur-md z-10"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                <X size={24} />
              </button>

              {/* Decorative Number */}
              <div className="absolute top-8 right-24 pointer-events-none select-none">
                <span className="font-display text-[120px] leading-none text-g1 opacity-30">
                  {service.number}
                </span>
              </div>

              {/* Header Content */}
              <div className="mt-20 md:mt-24 mb-12">
                <div className="inline-block border border-g1 px-3 py-1 mb-6">
                  <span className="font-body text-[10px] tracking-widest text-g3 uppercase">
                    {category}
                  </span>
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 pr-12">
                  {service.name}
                </h2>
                <p className="font-body text-base text-g4 leading-relaxed max-w-lg">
                  {service.description}
                </p>
              </div>

              {/* Details Content (Placeholder paragraphs) */}
              <div className="flex flex-col gap-8 mb-16">
                <div>
                  <h3 className="font-body text-xs tracking-widest text-white uppercase mb-4">The Approach</h3>
                  <p className="font-body text-sm text-g3 leading-relaxed">
                    We approach every project with a strategy-first mindset. Before we write a single line of code or design a single pixel, we dive deep into the mechanics of your business. This ensures that what we build doesn&apos;t just look good, but actually performs in the real world.
                  </p>
                </div>
                
                <div className="p-6 border border-g1 bg-[#111]">
                  <h3 className="font-body text-xs tracking-widest text-white uppercase mb-4">What You Get</h3>
                  <ul className="flex flex-col gap-3 font-body text-sm text-g4">
                    <li className="flex items-start gap-3">
                      <span className="text-white mt-[2px]">→</span>
                      Comprehensive strategy roadmap and architecture
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-white mt-[2px]">→</span>
                      End-to-end implementation and execution
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-white mt-[2px]">→</span>
                      Data-driven optimization and scaling
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-white mt-[2px]">→</span>
                      Weekly transparent reporting
                    </li>
                  </ul>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="mt-auto pt-8 border-t border-g1">
                <div className="font-body text-xs text-g3 mb-6">
                  Trusted by 50+ ambitious brands
                </div>
                <Link href="/contact" passHref legacyBehavior>
                  <MagneticButton className="block w-full">
                    <a
                      className="block w-full py-5 bg-white text-black font-body font-bold text-sm tracking-widest uppercase text-center hover:bg-g5 transition-colors"
                      onMouseEnter={() => setCursorType('hover')}
                      onMouseLeave={() => setCursorType('default')}
                      onClick={onClose}
                    >
                      Start This Project →
                    </a>
                  </MagneticButton>
                </Link>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
