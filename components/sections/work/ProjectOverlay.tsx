'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCursorStore } from '@/store/useCursorStore';
import { PLACEHOLDER_PROJECTS } from '@/lib/constants';

interface ProjectOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string | null;
  onNext: () => void;
  onPrev: () => void;
}

export default function ProjectOverlay({ isOpen, onClose, projectId, onNext, onPrev }: ProjectOverlayProps) {
  const { setCursorType, setVisible } = useCursorStore();
  
  const project = PLACEHOLDER_PROJECTS.find(p => p.id === projectId);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          className="fixed inset-0 z-[400] bg-black overflow-y-auto"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="fixed top-6 right-6 md:top-8 md:right-12 z-50 p-2 text-white/70 hover:text-white transition-colors"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            <X size={32} />
          </button>

          <div className="min-h-screen flex flex-col pt-24 md:pt-32 pb-16">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 w-full flex-grow flex flex-col">
              
              {/* Top Section: Split Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 lg:gap-20 mb-24">
                
                {/* Left Col: Info */}
                <div className="flex flex-col">
                  <div className="inline-block border border-g1 px-3 py-1 mb-8 self-start">
                    <span className="font-body text-[10px] tracking-widest text-g3 uppercase">
                      {project.category}
                    </span>
                  </div>
                  
                  <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-none mb-8">
                    {project.name}
                  </h1>

                  <div className="flex flex-col gap-6 font-body text-sm text-g4 mb-12">
                    <div className="grid grid-cols-2 border-b border-g1 pb-4">
                      <span className="text-g3">Client</span>
                      <span className="text-white">Confidential</span>
                    </div>
                    <div className="grid grid-cols-2 border-b border-g1 pb-4">
                      <span className="text-g3">Year</span>
                      <span className="text-white">{project.year}</span>
                    </div>
                    <div className="grid grid-cols-2 border-b border-g1 pb-4">
                      <span className="text-g3">Services</span>
                      <span className="text-white">Strategy, Identity, Development</span>
                    </div>
                  </div>

                  <p className="font-body text-lg text-g4 leading-relaxed mb-12">
                    A complete transformation of the brand&apos;s digital presence, establishing a new visual language and scalable architecture that drove immediate growth.
                  </p>

                  <div className="flex items-center gap-6 mt-auto text-g3 font-body text-xs tracking-widest uppercase">
                    <button onClick={onPrev} className="hover:text-white flex items-center gap-2 transition-colors">
                      <ArrowLeft size={16} /> Prev
                    </button>
                    <span>|</span>
                    <button onClick={onNext} className="hover:text-white flex items-center gap-2 transition-colors">
                      Next <ArrowRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Right Col: Images Grid */}
                <div className="flex flex-col gap-6">
                  {/* Hero Image */}
                  <div className="w-full aspect-[4/3] bg-[#111] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#111] opacity-50" />
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_20px)]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-display text-4xl text-g2">HERO ASSET</span>
                    </div>
                  </div>
                  {/* Secondary Images */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="w-full aspect-square bg-[#111] relative overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#111] opacity-50" />
                    </div>
                    <div className="w-full aspect-square bg-[#111] relative overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#111] opacity-50" />
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Section: The Story */}
              <div className="border-t border-g1 pt-24 mb-24">
                <h2 className="font-heading text-3xl text-white mb-16 text-center">THE STORY</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
                  <div className="flex flex-col">
                    <h3 className="font-body text-xs tracking-widest text-g3 uppercase mb-6">01. The Problem</h3>
                    <p className="font-body text-g4 text-sm leading-relaxed">
                      The brand was lost in a sea of generic competitors. They needed a way to cut through the noise and establish themselves as the definitive premium choice in their category without alienating their core audience.
                    </p>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-body text-xs tracking-widest text-g3 uppercase mb-6">02. The Approach</h3>
                    <p className="font-body text-g4 text-sm leading-relaxed">
                      We stripped away everything non-essential. A minimalist, architecturally inspired design system paired with aggressive, intent-driven performance marketing to capture high-value leads immediately.
                    </p>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-body text-xs tracking-widest text-g3 uppercase mb-6">03. The Results</h3>
                    <div className="font-display text-4xl md:text-6xl text-white mb-2">300%</div>
                    <p className="font-body text-g4 text-sm leading-relaxed">
                      Increase in qualified lead generation within the first quarter of launch, alongside a 45% reduction in customer acquisition cost.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="border-t border-g1 py-24 flex justify-center">
                <a href="/contact" className="inline-flex items-center gap-4 border border-white px-12 py-6 hover:bg-white hover:text-black transition-colors group">
                  <span className="font-body text-sm tracking-widest uppercase font-bold">Start Your Project</span>
                  <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                </a>
              </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
