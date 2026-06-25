'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';

interface CounterNumberProps {
  target: number;
  suffix?: string;
  label: string;
}

export default function CounterNumber({ target, suffix = '', label }: CounterNumberProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (isInView) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: () => {
          setDisplayValue(Math.round(obj.val));
        }
      });
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="flex flex-col relative pt-10">
      <motion.div 
        className="absolute top-0 left-0 right-0 h-[1px] bg-white origin-left"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="font-display text-5xl md:text-8xl lg:text-9xl text-white leading-none">
        {displayValue}{suffix}
      </div>
      <div className="font-body text-xs tracking-[0.3em] text-g3 uppercase mt-4">
        {label}
      </div>
    </div>
  );
}
