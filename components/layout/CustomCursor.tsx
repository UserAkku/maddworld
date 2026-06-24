'use client';

import { useEffect, useRef, useState } from 'react';
import { useCursorStore } from '@/store/useCursorStore';
import { cn } from '@/lib/utils';
import { useMousePosition } from '@/hooks/useMousePosition';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const { cursorType, setVisible } = useCursorStore();
  const { x, y } = useMousePosition();
  const [isReady, setIsReady] = useState(false);
  
  const ringRef = useRef<HTMLDivElement>(null);
  
  // Keep track of current smoothed position
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only show cursor after first move to avoid flash at 0,0
    if (!isReady && x !== 0 && y !== 0) {
      setIsReady(true);
      setVisible(true);
      currentPos.current = { x, y };
    }
  }, [x, y, isReady, setVisible]);

  useEffect(() => {
    let rafId: number;
    
    const animate = () => {
      // Lerp for the ring
      currentPos.current.x += (x - currentPos.current.x) * 0.12;
      currentPos.current.y += (y - currentPos.current.y) * 0.12;
      
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${currentPos.current.x}px, ${currentPos.current.y}px) translate(-50%, -50%)`;
      }
      
      rafId = requestAnimationFrame(animate);
    };
    
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [x, y]);

  if (!isReady) return null;

  return (
    <>
      {/* Small dot (immediate) */}
      <div 
        className={cn(
          "fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference transition-all duration-300 ease-out",
          cursorType === 'default' ? 'w-2 h-2 rounded-full bg-white opacity-100' : 'w-0 h-0 opacity-0',
          cursorType === 'text' ? 'w-[1px] h-6 bg-white opacity-100 rounded-none' : ''
        )}
        style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
      />
      
      {/* Large ring (smoothed) */}
      <div 
        ref={ringRef}
        className={cn(
          "fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center transition-all duration-300 ease-out",
          cursorType === 'default' ? 'w-9 h-9 border-2 border-white rounded-full bg-transparent' : '',
          cursorType === 'hover' ? 'w-14 h-14 bg-white rounded-full border-none' : '',
          cursorType === 'view' ? 'w-20 h-20 bg-white rounded-full border-none' : '',
          cursorType === 'drag' ? 'w-20 h-20 bg-white rounded-full border-none' : '',
          cursorType === 'text' ? 'w-6 h-6 border-[1px] border-white rounded-full bg-transparent' : ''
        )}
      >
        {cursorType === 'view' && (
          <span className="text-black font-body text-[10px] tracking-wider uppercase mix-blend-normal font-bold">View</span>
        )}
        {cursorType === 'drag' && (
          <span className="text-black text-xl mix-blend-normal">↔</span>
        )}
      </div>
    </>
  );
}
