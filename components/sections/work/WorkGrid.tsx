'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PLACEHOLDER_PROJECTS } from '@/lib/constants';
import FilterToggle from '@/components/sections/services/FilterToggle';
import ProjectOverlay from './ProjectOverlay';
import { useCursorStore } from '@/store/useCursorStore';
import { cn } from '@/lib/utils';

type Category = 'ALL' | 'MARKETING' | 'DEVELOPMENT';

export default function WorkGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('ALL');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const { setCursorType } = useCursorStore();

  const filteredProjects = PLACEHOLDER_PROJECTS.filter(p => 
    activeCategory === 'ALL' || p.category === activeCategory
  );

  const handleNext = () => {
    if (!selectedProjectId) return;
    const currentIndex = filteredProjects.findIndex(p => p.id === selectedProjectId);
    const nextIndex = (currentIndex + 1) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIndex].id);
  };

  const handlePrev = () => {
    if (!selectedProjectId) return;
    const currentIndex = filteredProjects.findIndex(p => p.id === selectedProjectId);
    const prevIndex = (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[prevIndex].id);
  };

  return (
    <section className="w-full bg-black py-16 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative">
        
        {/* Filter Toggle */}
        <div className="mb-12 md:mb-16">
          <FilterToggle 
            categories={['ALL', 'MARKETING', 'DEVELOPMENT']} 
            active={activeCategory}
            onChange={(cat) => setActiveCategory(cat as Category)}
          />
        </div>

        {/* CSS Columns Grid */}
        <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid relative w-full overflow-hidden bg-[#111] group cursor-pointer border border-g1"
                onClick={() => setSelectedProjectId(project.id)}
                onMouseEnter={() => setCursorType('view')}
                onMouseLeave={() => setCursorType('default')}
              >
                <div 
                  className={cn(
                    "w-full relative bg-[#111] transition-transform duration-700 ease-out group-hover:scale-102 flex flex-col items-center justify-center overflow-hidden",
                    project.size === 'large' ? "aspect-[2/3]" : project.size === 'small' ? "aspect-[4/3]" : "aspect-square"
                  )}
                >
                  {/* Decorative Background */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#111] opacity-50" />
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_20px)]" />

                  {/* Placeholder Initials */}
                  <div className="font-display text-6xl md:text-8xl text-g2 z-10 opacity-30 select-none">
                    {project.name.split(' ').map(w => w[0]).join('')}
                  </div>

                  {/* Hover Overlay "VIEW" */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                    <div className="border border-white bg-black/40 backdrop-blur-md text-white text-xs tracking-widest px-4 py-2 uppercase font-body transform scale-95 group-hover:scale-100 transition-transform duration-500">
                      View Project
                    </div>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-heading text-2xl font-bold text-white mb-1 leading-tight">
                      {project.name}
                    </h3>
                    <p className="font-body text-xs text-g3 tracking-widest uppercase">
                      {project.category} · {project.year}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      <ProjectOverlay 
        isOpen={!!selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        projectId={selectedProjectId}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}
