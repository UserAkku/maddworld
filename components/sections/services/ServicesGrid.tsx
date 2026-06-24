'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MARKETING_SERVICES, DEVELOPMENT_SERVICES } from '@/lib/constants';
import FilterToggle from './FilterToggle';
import ServiceDrawer from './ServiceDrawer';
import { useCursorStore } from '@/store/useCursorStore';

type Category = 'ALL' | 'MARKETING' | 'DEVELOPMENT';

// Combine and add category label
const allServices = [
  ...MARKETING_SERVICES.map(s => ({ ...s, category: 'MARKETING' })),
  ...DEVELOPMENT_SERVICES.map(s => ({ ...s, category: 'DEVELOPMENT' }))
];

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('ALL');
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const { setCursorType } = useCursorStore();

  const filteredServices = allServices.filter(s => 
    activeCategory === 'ALL' || s.category === activeCategory
  );

  return (
    <section className="w-full bg-black min-h-screen py-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative">
        
        {/* Sticky Filter Bar */}
        <div className="sticky top-20 md:top-24 z-40 bg-black/90 backdrop-blur-md py-6 mb-8 border-b border-g1">
          <FilterToggle 
            categories={['ALL', 'MARKETING', 'DEVELOPMENT']} 
            active={activeCategory}
            onChange={(cat) => setActiveCategory(cat as Category)}
          />
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-g1 border border-g1">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-black"
              >
                <motion.div
                  className="group relative h-full min-h-[260px] p-6 md:p-8 flex flex-col cursor-pointer bg-black overflow-hidden"
                  whileHover="hover"
                  onClick={() => setSelectedService(service)}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  {/* Hover Background - White fill */}
                  <motion.div 
                    className="absolute inset-0 bg-white origin-bottom z-0"
                    initial={{ scaleY: 0 }}
                    variants={{
                      hover: { scaleY: 1 }
                    }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Top row */}
                    <div className="flex justify-between items-start mb-8">
                      <motion.span 
                        className="font-display text-2xl text-g2"
                        variants={{ hover: { color: '#000000' } }}
                        transition={{ duration: 0.1 }}
                      >
                        {service.number}
                      </motion.span>
                      <motion.span 
                        className="font-body text-[10px] tracking-widest border px-2 py-1 uppercase"
                        variants={{ 
                          hover: { borderColor: '#000000', color: '#000000' } 
                        }}
                        initial={{ borderColor: '#222222', color: '#777777' }}
                      >
                        {service.category}
                      </motion.span>
                    </div>

                    {/* Content */}
                    <div className="mt-auto">
                      <motion.h3 
                        className="font-heading text-xl md:text-2xl font-bold mb-3"
                        variants={{ hover: { color: '#000000' } }}
                        initial={{ color: '#FFFFFF' }}
                      >
                        {service.name}
                      </motion.h3>
                      <motion.p 
                        className="font-body text-sm line-clamp-2"
                        variants={{ hover: { color: '#333333' } }}
                        initial={{ color: '#777777' }}
                      >
                        {service.description}
                      </motion.p>
                    </div>

                    {/* Arrow */}
                    <div className="absolute bottom-6 right-6 overflow-hidden w-6 h-6">
                      <motion.div 
                        className="absolute inset-0 flex items-center justify-center"
                        variants={{ hover: { y: '-100%' } }}
                        initial={{ y: '0%', color: '#777777' }}
                      >
                        →
                      </motion.div>
                      <motion.div 
                        className="absolute inset-0 flex items-center justify-center font-bold"
                        variants={{ hover: { y: '0%' } }}
                        initial={{ y: '100%', color: '#000000' }}
                      >
                        ↗
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ServiceDrawer 
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        service={selectedService}
        category={selectedService?.category || ''}
      />
    </section>
  );
}
