'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useCursorStore } from '@/store/useCursorStore';

interface FilterToggleProps {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

export default function FilterToggle({ categories, active, onChange }: FilterToggleProps) {
  const { setCursorType } = useCursorStore();

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className={cn(
              "relative px-6 py-3 font-body text-sm tracking-widest uppercase border transition-colors duration-300",
              isActive ? "border-white text-black" : "border-g1 text-g3 hover:text-white"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="filterBg"
                className="absolute inset-0 bg-white z-0"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}
