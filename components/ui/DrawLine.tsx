'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface DrawLineProps {
  direction?: 'horizontal' | 'vertical';
  className?: string;
  color?: string;
}

export default function DrawLine({ 
  direction = 'horizontal', 
  className,
  color = 'bg-white'
}: DrawLineProps) {
  const isHorizontal = direction === 'horizontal';

  return (
    <motion.div
      className={cn(
        color,
        isHorizontal ? "w-full h-[1px] origin-left" : "h-full w-[1px] origin-top",
        className
      )}
      initial={isHorizontal ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={isHorizontal ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
