import type { PortfolioCategory } from '@/types';
import { cn } from '@/lib/utils';

const labels: Record<PortfolioCategory, string> = {
  all: 'All',
  brand: 'Brand',
  marketing: 'Marketing',
  lifestyle: 'Lifestyle',
  interior: 'Interior',
  food: 'Food',
  edtech: 'Edtech',
  healthcare: 'Healthcare',
};

export const categories = Object.keys(labels) as PortfolioCategory[];

export function categoryName(category: PortfolioCategory) {
  return labels[category];
}

export function CategoryFilter({
  value,
  onChange,
}: {
  value: PortfolioCategory;
  onChange: (category: PortfolioCategory) => void;
}) {
  return (
    <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter work by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          className={cn(
            'min-h-9 rounded-full border border-border px-4 font-mono text-[10px] uppercase tracking-[0.1em] transition',
            value === category
              ? 'bg-accent text-bg-primary'
              : 'text-text-secondary hover:border-text-primary hover:text-text-primary',
          )}
          aria-pressed={value === category}
        >
          {labels[category]}
        </button>
      ))}
    </div>
  );
}
