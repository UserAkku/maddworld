'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface GlitchTextProps {
  text: string;
  className?: string;
  triggerInterval?: number;
}

export default function GlitchText({ text, className, triggerInterval = 5000 }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 500); // 0.5s glitch duration
    }, triggerInterval);

    return () => clearInterval(intervalId);
  }, [triggerInterval]);

  return (
    <span className={cn("relative inline-block", className)}>
      <span className={cn("relative z-10", isGlitching ? "opacity-0" : "opacity-100")}>{text}</span>
      
      {/* Glitch layers visible only when active */}
      {isGlitching && (
        <>
          <span 
            className="absolute inset-0 z-20 text-white animate-[glitch-1_0.5s_infinite_linear]"
          >
            {text}
          </span>
          <span 
            className="absolute inset-0 z-20 text-white animate-[glitch-2_0.5s_infinite_linear]"
          >
            {text}
          </span>
        </>
      )}
    </span>
  );
}
