'use client';

import Image from 'next/image';
import type { PortfolioImage } from '@/types';
import { categoryName } from './CategoryFilter';

export function PortfolioCard({
  item,
  index,
  onOpen,
}: {
  item: PortfolioImage;
  index: number;
  onOpen: () => void;
}) {
  const isPlaceholder = item.imageUrl.includes('placeholder');
  const height =
    item.format === 'carousel'
      ? 'aspect-[3/4]'
      : index % 3 === 1
        ? 'aspect-[4/5]'
        : index % 3 === 2
          ? 'aspect-[5/4]'
          : 'aspect-[3/4]';
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border text-left ${height}`}
      aria-label={`Open ${item.title}`}
    >
      {isPlaceholder ? (
        <PlaceholderVisual index={index} />
      ) : (
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-[400ms] group-hover:scale-105"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="absolute bottom-0 left-0 p-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="inline-flex rounded-full border border-white/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em]">
          {categoryName(item.category)}
        </span>
        <span className="mt-2 block font-display text-base font-bold tracking-[-0.04em]">
          {item.title}
        </span>
      </span>
    </button>
  );
}

export function PlaceholderVisual({
  index,
  className = '',
}: {
  index: number;
  className?: string;
}) {
  const variants = [
    'from-[#c9c4bc] via-[#827c70] to-[#232220] dark:from-[#302e2b] dark:via-[#6d6354] dark:to-[#141414]',
    'from-[#b6c2c5] via-[#7a8986] to-[#1d2423] dark:from-[#182120] dark:via-[#53605e] dark:to-[#0d0e0e]',
    'from-[#e0c9bd] via-[#bd8171] to-[#322326] dark:from-[#302224] dark:via-[#89554d] dark:to-[#161011]',
    'from-[#d0ccd6] via-[#91899f] to-[#2b2831] dark:from-[#26242c] dark:via-[#665d74] dark:to-[#121114]',
    'from-[#d7c7a9] via-[#b58f59] to-[#332819] dark:from-[#332819] dark:via-[#846039] dark:to-[#16110a]',
    'from-[#bbc3bd] via-[#72867b] to-[#1f2e27] dark:from-[#1e2923] dark:via-[#4f6256] dark:to-[#0e1410]',
  ];
  return (
    <span
      className={`card-grid-placeholder absolute inset-0 block overflow-hidden bg-gradient-to-br ${variants[index % variants.length]} ${className}`}
    >
      <span className="absolute -right-[12%] -top-[8%] h-[60%] w-[60%] rounded-full border border-white/25 bg-white/10" />
      <span className="absolute bottom-[15%] left-[10%] h-[46%] w-[46%] rotate-12 border border-white/30 bg-black/10" />
      <span className="absolute bottom-[7%] right-[10%] font-display text-4xl md:text-6xl font-extrabold tracking-[-0.1em] text-white/75">
        0{index + 1}
      </span>
    </span>
  );
}
