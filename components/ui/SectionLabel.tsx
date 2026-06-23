import { cn } from '@/lib/utils';

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'font-mono text-xs uppercase tracking-[0.2em] text-text-secondary',
        className,
      )}
    >
      {children}
    </p>
  );
}
