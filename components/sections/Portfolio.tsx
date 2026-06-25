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
  ImageFormat,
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
  const [imageFormat, setImageFormat] = useState<ImageFormat>('poster');
  const [imageOpen, setImageOpen] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState<PortfolioVideo | null>(null);
  const images = useMemo(
    () =>
      portfolioImages.filter(
        (item) => item.format === imageFormat && (category === 'all' || item.category === category),
      ),
    [category, imageFormat],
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
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    setImageOpen(null);
  }, [category]);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-y border-border bg-bg-secondary py-16 md:py-24"
    >
      <div className="container-page">
        <SectionLabel>Our Brands</SectionLabel>
        <h2 className="mt-5 whitespace-pre-line font-display text-4xl font-extrabold leading-[0.92] tracking-[-0.065em] sm:text-5xl">
          Brands That Speak{`\n`}For Themselves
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
        {tab === 'images' && (
          <div className="mt-7 inline-flex rounded-full border border-border p-1" role="tablist">
            {(['poster', 'carousel'] as ImageFormat[]).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={imageFormat === item}
                onClick={() => setImageFormat(item)}
                className={`min-h-8 rounded-full px-4 text-xs font-medium uppercase tracking-[0.1em] transition ${imageFormat === item ? 'bg-bg-primary text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
              >
                {item}s
              </button>
            ))}
          </div>
        )}
        {tab === 'videos' && (
          <div className="mt-7 inline-flex rounded-full border border-border p-1" role="tablist">
            {(['short-form', 'long-form'] as VideoFormat[]).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={format === item}
                onClick={() => setFormat(item)}
                className={`min-h-8 rounded-full px-4 text-xs font-medium uppercase tracking-[0.1em] transition ${format === item ? 'bg-bg-primary text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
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
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [current]);

  const isCarousel = item?.format === 'carousel' && item.images && item.images.length > 0;
  const activeImageUrl = isCarousel ? item!.images![slideIndex] : item?.imageUrl;
  const totalSlides = isCarousel ? item!.images!.length : images.length;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!item) return;
      if (event.key === 'ArrowLeft') {
        if (isCarousel) {
          setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
        } else {
          onChange((index - 1 + totalSlides) % totalSlides);
        }
      }
      if (event.key === 'ArrowRight') {
        if (isCarousel) {
          setSlideIndex((prev) => (prev + 1) % totalSlides);
        } else {
          onChange((index + 1) % totalSlides);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, isCarousel, totalSlides, index, onChange]);

  const handlePrev = () => {
    if (isCarousel) setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    else onChange((index - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    if (isCarousel) setSlideIndex((prev) => (prev + 1) % totalSlides);
    else onChange((index + 1) % totalSlides);
  };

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
              {activeImageUrl?.includes('placeholder') ? (
                <PlaceholderVisual index={index} />
              ) : activeImageUrl?.includes('youtube.com/embed') ? (
                <iframe
                  src={activeImageUrl}
                  className="absolute inset-0 h-full w-full border-0 bg-black"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <Image
                  src={activeImageUrl || ''}
                  alt={item.title}
                  fill
                  className="object-contain bg-black"
                  sizes="(max-width: 1024px) 100vw, 80vw"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-6 text-white">
                <p className="font-mono text-[10px] uppercase tracking-wider">
                  {categoryName(item.category)}
                  {isCarousel && ` • Slide ${slideIndex + 1} of ${totalSlides}`}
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
            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white backdrop-blur-sm"
                  aria-label={isCarousel ? "Previous slide" : "Previous image"}
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-white backdrop-blur-sm"
                  aria-label={isCarousel ? "Next slide" : "Next image"}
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
