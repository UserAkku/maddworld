'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const ticker =
  'VIDEO EDITING · MOTION GRAPHICS · GRAPHIC DESIGN · PRODUCT PHOTOGRAPHY · UGC CONTENT · SOCIAL MEDIA CREATIVES · GOOGLE ADS · REELS & SHORTS · BRAND IDENTITY · CONTENT STRATEGY ·';

function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setCount(value);
      return;
    }
    const started = performance.now();
    const duration = 1500;
    let frame = 0;
    const render = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion, value]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

function Frames() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      animate={reduced ? undefined : { y: [-9, 9, -9], rotate: [-1, 1, -1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto h-[330px] w-full max-w-md sm:h-[440px]"
      aria-hidden="true"
    >
      <div className="absolute left-[4%] top-[10%] h-[58%] w-[72%] rounded-2xl border border-border bg-bg-secondary shadow-2xl" />
      <div className="absolute left-[15%] top-[21%] h-[58%] w-[72%] rounded-2xl border border-border bg-bg-tertiary" />
      <div className="absolute right-[5%] top-[4%] h-[60%] w-[57%] rounded-2xl border border-text-primary/30 bg-bg-primary p-5">
        <div className="h-2 w-16 rounded-full bg-text-primary/20" />
        <div className="mt-3 h-2 w-10 rounded-full bg-text-primary/10" />
        <div className="absolute bottom-5 left-5 right-5 h-[45%] rounded-xl border border-border bg-bg-secondary" />
      </div>
      <svg
        viewBox="0 0 360 440"
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        <motion.path
          d="M25 380C95 310 240 405 338 250"
          stroke="currentColor"
          className="text-text-primary/35"
          strokeWidth="1"
          strokeDasharray="6 7"
          animate={reduced ? undefined : { pathLength: [0.3, 1, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="27" cy="380" r="5" className="fill-text-primary" />
        <circle cx="337" cy="250" r="5" className="fill-text-primary" />
      </svg>
      <div className="absolute bottom-[3%] left-[10%] grid h-20 w-20 place-items-center rounded-full border border-border bg-bg-primary font-mono text-[10px] tracking-widest">
        MOVE
      </div>
    </motion.div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const words = ["We Don't Make", 'Content. We', 'Create Brand', 'Obsessions.'];
  const stats = [
    { value: 3, suffix: '+', label: 'Years Active' },
    { value: 200, suffix: '+', label: 'Projects Delivered' },
    { value: 100, suffix: '+', label: 'Brands Served' },
  ];
  return (
    <section id="hero" className="scroll-mt-20 pt-[72px]">
      <div className="container-page grid min-h-[calc(100svh-72px)] items-center gap-8 py-10 md:grid-cols-5 md:py-12 lg:gap-12">
        <div className="md:col-span-3">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs tracking-[0.2em] text-text-secondary"
          >
            CREATIVE AGENCY · EST. 2022
          </motion.p>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[0.9] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
            {words.map((word, index) => (
              <motion.span
                key={word}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.65 }}
            className="mt-6 max-w-xl text-base font-light leading-relaxed text-text-secondary"
          >
            In a world flooded with content, attention has become the rarest currency. We create cinematic visuals, strategic storytelling, and high-impact content designed to make brands impossible to ignore. From premium product films to social-first campaigns, every frame is crafted to elevate perception, build trust, and drive results.
          </motion.p>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button href="#portfolio">
              See Our Brands <ArrowDownRight size={16} className="ml-1" />
            </Button>
            <Button href="#contact" variant="secondary">
              Get In Touch
            </Button>
          </motion.div>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-5 sm:mt-12">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl font-bold tracking-[-0.06em]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <Frames />
        </div>
      </div>
      <div className="overflow-hidden border-y border-border py-4">
        <div className="flex w-max animate-marquee whitespace-nowrap font-mono text-[10px] tracking-[0.16em] text-text-secondary">
          <span>{ticker}&nbsp;</span>
          <span>{ticker}&nbsp;</span>
          <span>{ticker}&nbsp;</span>
        </div>
      </div>
    </section>
  );
}
