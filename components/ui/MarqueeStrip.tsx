'use client';

import { cn } from '@/lib/utils';

interface MarqueeStripProps {
  items: string[];
  direction: 'left' | 'right';
  speed?: 'normal' | 'slow';
  size?: 'sm' | 'lg';
}

export default function MarqueeStrip({ 
  items, 
  direction, 
  size = 'sm' 
}: MarqueeStripProps) {
  const isLg = size === 'lg';
  const animationClass = direction === 'left' ? 'marquee-left' : 'marquee-right';

  return (
    <div className="w-full overflow-hidden flex relative group">
      <div 
        className={cn(
          "flex whitespace-nowrap will-change-transform",
          animationClass,
          "group-hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, i) => {
          // If the item is just a separator
          if (item === '×' || item === '·' || item === '—') {
            return (
              <span 
                key={i} 
                className={cn(
                  "mx-4 md:mx-8", 
                  isLg ? "text-g2 text-4xl md:text-8xl font-display" : "text-g3 text-sm md:text-base font-body"
                )}
              >
                {item}
              </span>
            );
          }

          // Text items
          const isOutline = i % 4 === 2; // Alternate style
          
          return (
            <span 
              key={i} 
              className={cn(
                "whitespace-nowrap",
                isLg ? "font-display text-5xl md:text-8xl" : "font-body text-sm md:text-base tracking-widest uppercase",
                isOutline 
                  ? "text-transparent [-webkit-text-stroke:1px_white]" 
                  : "text-white"
              )}
            >
              {item}
            </span>
          );
        })}
      </div>
      
      {/* Duplicate for seamless loop */}
      <div 
        className={cn(
          "flex whitespace-nowrap will-change-transform absolute top-0",
          direction === 'left' ? "left-full marquee-left" : "right-full marquee-right",
          "group-hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, i) => {
          if (item === '×' || item === '·' || item === '—') {
            return (
              <span 
                key={`dup-${i}`} 
                className={cn(
                  "mx-4 md:mx-8", 
                  isLg ? "text-g2 text-4xl md:text-8xl font-display" : "text-g3 text-sm md:text-base font-body"
                )}
              >
                {item}
              </span>
            );
          }

          const isOutline = i % 4 === 2;
          
          return (
            <span 
              key={`dup-${i}`} 
              className={cn(
                "whitespace-nowrap",
                isLg ? "font-display text-5xl md:text-8xl" : "font-body text-sm md:text-base tracking-widest uppercase",
                isOutline 
                  ? "text-transparent [-webkit-text-stroke:1px_white]" 
                  : "text-white"
              )}
            >
              {item}
            </span>
          );
        })}
      </div>
    </div>
  );
}
