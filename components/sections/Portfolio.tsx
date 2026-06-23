'use client';

import Image from 'next/image';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clapperboard, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { portfolioImages, portfolioVideos } from '@/data/portfolio';
import type {
  PortfolioCategory,
  PortfolioImage,
  PortfolioVideo,
  VideoFormat,
} from '@/types';
import { CategoryFilter, categoryName } from '@/components/ui/CategoryFilter';
import { PlaceholderVisual, PortfolioCard } from '@/components/ui/PortfolioCard';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { VideoCard } from '@/components/ui/VideoCard';

type Tab = 'images' | 'videos';

export function Portfolio() {
  const [tab, setTab] = useState<Tab>('images');
  const [category, setCategory] = useState<PortfolioCategory>('all');
  const [format, setFormat] = useState<VideoFormat>('short-form');
  const [imageOpen, setImageOpen] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState<PortfolioVideo | null>(null);
  const images = useMemo(
    () =>
      portfolioImages.filter(
        (item) => category === 'all' || item.category === category,
      ),
    [category],
  );
  const videos = useMemo(
    () =>
      portfolioVideos.filter(
        (item) =>
          item.format === format && (category === 'all' || item.category === category),
      ),
    [category, format],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setImageOpen(null);
        setVideoOpen(null);
      }
      if (imageOpen !== null && event.key === 'ArrowLeft')
        setImageOpen((current) =>
          current === null ? null : (current - 1 + images.length) % images.length,
        );
      if (imageOpen !== null && event.key === 'ArrowRight')
        setImageOpen((current) =>
          current === null ? null : (current + 1) % images.length,
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [imageOpen, images.length]);

  useEffect(() => {
    setImageOpen(null);
  }, [category]);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-y border-border bg-bg-secondary py-16 md:py-24"
    >
      <div className="container-page">
        <SectionLabel>Our Work</SectionLabel>
        <h2 className="mt-5 whitespace-pre-line font-display text-4xl font-extrabold leading-[0.92] tracking-[-0.065em] sm:text-5xl">
          Work That Speaks{`\n`}For Itself
        </h2>
        <div
          className="mt-12 inline-flex rounded-full border border-border p-1"
          role="tablist"
          aria-label="Portfolio type"
        >
          {(['images', 'videos'] as Tab[]).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => setTab(item)}
              className={`min-h-9 rounded-full px-5 text-sm font-medium capitalize transition ${tab === item ? 'bg-accent text-bg-primary' : 'text-text-secondary hover:text-text-primary'}`}
            >
              {item}
            </button>
          ))}
        </div>
        {tab === 'videos' && (
          <div className="mt-7 inline-flex rounded-full border border-border p-1">
            {(['short-form', 'long-form'] as VideoFormat[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFormat(item)}
                className={`min-h-8 rounded-full px-4 font-mono text-[10px] uppercase tracking-wider transition ${format === item ? 'bg-accent text-bg-primary' : 'text-text-secondary'}`}
              >
                {item.replace('-', ' ')}
              </button>
            ))}
          </div>
        )}
        <CategoryFilter value={category} onChange={setCategory} />
        <AnimatePresence mode="wait">
          <motion.div
            key={`${tab}-${category}-${format}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-8"
          >
            {tab === 'images' ? (
              <ImageGrid images={images} onOpen={setImageOpen} />
            ) : (
              <VideoGrid videos={videos} onOpen={setVideoOpen} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <ImageLightbox
        images={images}
        current={imageOpen}
        onClose={() => setImageOpen(null)}
        onChange={setImageOpen}
      />
      <VideoModal item={videoOpen} onClose={() => setVideoOpen(null)} />
    </section>
  );
}

function EmptyState() {
  return (
    <div className="grid min-h-64 place-items-center border border-dashed border-border text-center">
      <div>
        <Clapperboard className="mx-auto text-text-secondary" size={26} />
        <p className="mt-3 text-text-secondary">No work here yet. Check back soon.</p>
      </div>
    </div>
  );
}
function ImageGrid({
  images,
  onOpen,
}: {
  images: PortfolioImage[];
  onOpen: (index: number) => void;
}) {
  return images.length ? (
    <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
      {images.map((item, index) => (
        <PortfolioCard
          key={item.id}
          item={item}
          index={index}
          onOpen={() => onOpen(index)}
        />
      ))}
    </div>
  ) : (
    <EmptyState />
  );
}
function VideoGrid({
  videos,
  onOpen,
}: {
  videos: PortfolioVideo[];
  onOpen: (video: PortfolioVideo) => void;
}) {
  return videos.length ? (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {videos.map((item, index) => (
        <VideoCard
          key={item.id}
          item={item}
          index={index}
          onOpen={() => onOpen(item)}
        />
      ))}
    </div>
  ) : (
    <EmptyState />
  );
}

function ImageLightbox({
  images,
  current,
  onClose,
  onChange,
}: {
  images: PortfolioImage[];
  current: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const index = current ?? 0;
  const item = current === null ? null : images[index];
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.96 }}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] max-h-[80svh] overflow-hidden">
              {item.imageUrl.includes('placeholder') ? (
                <PlaceholderVisual index={index} />
              ) : (
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-contain bg-black"
                  sizes="(max-width: 1024px) 100vw, 80vw"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-6 text-white">
                <p className="font-mono text-[10px] uppercase tracking-wider">
                  {categoryName(item.category)}
                </p>
                <p className="mt-2 font-display text-2xl font-bold">{item.title}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/30 text-white backdrop-blur-sm"
              aria-label="Close image"
            >
              <X size={20} />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onChange((index - 1 + images.length) % images.length)}
                  className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white backdrop-blur-sm"
                  aria-label="Previous image"
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={() => onChange((index + 1) % images.length)}
                  className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white backdrop-blur-sm"
                  aria-label="Next image"
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function VideoModal({
  item,
  onClose,
}: {
  item: PortfolioVideo | null;
  onClose: () => void;
}) {
  if (!item) return null;
  const isYoutube =
    item.videoUrl.includes('youtube.com') || item.videoUrl.includes('youtu.be');
  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-video">
          {item.videoUrl ? (
            isYoutube ? (
              <iframe
                src={item.videoUrl}
                title={item.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <video src={item.videoUrl} controls autoPlay className="h-full w-full" />
            )
          ) : (
            <div className="grid h-full place-items-center text-center text-white">
              <div>
                <Clapperboard className="mx-auto" />
                <p className="mt-3 font-display text-xl font-bold">Video coming soon</p>
                <p className="mt-1 text-sm text-white/60">
                  Add the final video URL in data/portfolio.ts
                </p>
              </div>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/30 text-white backdrop-blur-sm"
          aria-label="Close video"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}
