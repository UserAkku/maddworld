'use client';

import Image from 'next/image';
import { Play } from 'lucide-react';
import type { PortfolioVideo } from '@/types';
import { categoryName } from './CategoryFilter';
import { PlaceholderVisual } from './PortfolioCard';

export function VideoCard({
  item,
  index,
  onOpen,
}: {
  item: PortfolioVideo;
  index: number;
  onOpen: () => void;
}) {
  const isPlaceholder = item.thumbnailUrl.includes('placeholder');
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group overflow-hidden rounded-2xl border border-border bg-bg-secondary text-left transition hover:border-text-primary"
      aria-label={`Watch ${item.title}`}
    >
      <span className="relative block aspect-video overflow-hidden">
        {isPlaceholder ? (
          <PlaceholderVisual index={index + 1} />
        ) : (
          <Image
            src={item.thumbnailUrl}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/30 px-2 py-1 font-mono text-[10px] tracking-wider text-white">
          {item.format === 'short-form' ? 'SHORT' : 'LONG'}
        </span>
        {item.duration && (
          <span className="absolute right-4 top-4 rounded bg-black/70 px-2 py-1 font-mono text-[10px] text-white">
            {item.duration}
          </span>
        )}
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition group-hover:scale-110">
            <Play size={18} fill="currentColor" />
          </span>
        </span>
      </span>
      <span className="block p-4">
        <span className="inline-flex rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-text-secondary">
          {categoryName(item.category)}
        </span>
        <span className="mt-3 block font-display text-base font-bold tracking-[-0.04em]">
          {item.title}
        </span>
        <span className="mt-2 flex flex-wrap gap-2 text-xs text-text-secondary">
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </span>
      </span>
    </button>
  );
}
