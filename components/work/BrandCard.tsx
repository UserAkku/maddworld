'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BrandCardProps {
  index: number;
  number: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  href?: string;
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
  mockup?: 'browser' | 'none';
}

export default function BrandCard({ index, number, name, tagline, description, image, href, objectPosition, objectFit = 'cover', mockup = 'none' }: BrandCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isReversed = index % 2 === 1;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Clip-path image reveal
      gsap.fromTo(
        card.querySelector('.image-clipper'),
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.4,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: card, start: 'top 65%', toggleActions: 'play none none none' },
        }
      );

      // Parallax inside image
      gsap.fromTo(
        card.querySelector('.image-inner'),
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
        }
      );

      // Text stagger
      const tl = gsap.timeline({
        scrollTrigger: { trigger: card, start: 'top 60%', toggleActions: 'play none none none' },
      });

      tl.from(card.querySelector('.card-number'), { opacity: 0, y: 20, duration: 0.5 })
        .from(card.querySelectorAll('.card-name-word'), {
          yPercent: 110, duration: 0.7, stagger: 0.05, ease: 'power3.out',
        }, '-=0.2')
        .from(card.querySelector('.card-tagline'), { opacity: 0, y: 15, duration: 0.5 }, '-=0.3')
        .from(card.querySelector('.card-description'), { opacity: 0, y: 20, duration: 0.6 }, '-=0.2');
    }, card);

    return () => ctx.revert();
  }, []);

  const nameWords = name.split(' ');

  return (
    <article
      ref={cardRef}
      className={`flex flex-col md:flex-row ${isReversed ? 'md:flex-row-reverse' : ''} md:min-h-screen border-b border-white/10`}
    >
      {/* TEXT PANEL - 40% */}
      <div className="order-2 md:order-none flex flex-col justify-center px-8 md:px-16 py-16 md:py-24 w-full md:w-[40%] gap-6 bg-black">
        {/* Eyebrow */}
        <span className="card-number font-body text-white/30 text-xs tracking-[0.3em] uppercase">
          MADDWORLD
        </span>

        {/* Brand name with word-by-word reveal */}
        <h2 className="font-display text-white text-[clamp(3.5rem,6vw,7rem)] leading-none tracking-tight overflow-hidden">
          {nameWords.map((word, i) => (
            <span key={i} className="overflow-hidden block">
              <span className="card-name-word inline-block">{word}</span>
            </span>
          ))}
        </h2>

        {/* Tagline */}
        <p className="card-tagline font-heading text-white/50 text-sm tracking-[0.2em] uppercase">
          {tagline}
        </p>

        {/* Divider */}
        <div className="w-12 h-px bg-white/20" />

        {/* Description */}
        <p className="card-description font-body text-white/70 text-base leading-relaxed max-w-[36ch]">
          {description}
        </p>

        {/* CTA */}
        {href && (
          <a
            href={href}
            className="group mt-4 flex items-center gap-3 font-heading text-white text-sm tracking-widest uppercase w-fit"
          >
            <span className="group-hover:mr-2 transition-all duration-300">Explore</span>
            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
          </a>
        )}
      </div>

      {/* IMAGE PANEL - 60% */}
      <div className={`order-1 md:order-none relative w-full md:w-[60%] flex flex-col justify-center overflow-hidden bg-black ${mockup === 'browser' ? 'py-12 md:py-0' : 'min-h-[50vh]'} md:min-h-screen`}>
        {/* Clip-path reveal wrapper */}
        <div className={`image-clipper ${mockup === 'browser' ? 'relative w-full px-6 md:p-16 lg:p-24' : 'absolute inset-0'} overflow-hidden flex items-center justify-center`}>
          {mockup === 'browser' ? (
            <div className="image-inner relative w-full rounded-xl overflow-hidden border border-white/10 bg-black shadow-2xl flex flex-col will-change-transform" style={{ aspectRatio: '16/10' }}>
              {/* Browser Bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a1a] border-b border-white/5 shrink-0">
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
              </div>
              {/* Image Content */}
              <div className="relative flex-1 w-full bg-black">
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="grayscale object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority={index === 0}
                  quality={100}
                />
              </div>
            </div>
          ) : (
            <div className={`image-inner absolute will-change-transform ${objectFit === 'contain' ? 'inset-0' : 'inset-[-10%]'}`}>
              <Image
                src={image}
                alt={name}
                fill
                className={`grayscale ${objectFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                style={{ objectPosition: objectPosition || 'center' }}
                sizes="(max-width: 768px) 100vw, 60vw"
                priority={index === 0}
                quality={100}
              />
              {/* Dark overlay for text legibility */}
              <div className="absolute inset-0 bg-black/20 pointer-events-none" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
