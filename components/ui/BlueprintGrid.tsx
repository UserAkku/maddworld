import { cn } from '@/lib/utils';

interface BlueprintGridProps {
  opacity?: number;
  size?: number;
  className?: string;
}

export default function BlueprintGrid({ opacity = 0.04, size = 60, className }: BlueprintGridProps) {
  return (
    <div 
      className={cn("absolute inset-0 pointer-events-none overflow-hidden z-0", className)}
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,${opacity}) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,${opacity}) 1px, transparent 1px)
        `,
        backgroundSize: `${size}px ${size}px`
      }}
    />
  );
}
