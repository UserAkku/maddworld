'use client';

import MarqueeStrip from '@/components/ui/MarqueeStrip';

export default function MarqueeSection() {
  return (
    <section className="w-full border-y border-g1 bg-black overflow-hidden flex flex-col">
      {/* Row 1: Large Marquee */}
      <div className="py-6 md:py-10">
        <MarqueeStrip 
          direction="left" 
          size="lg" 
          items={["MARKETING", "×", "DEVELOPMENT", "×", "STRATEGY", "×", "GROWTH", "×", "BRANDING", "×", "TECHNOLOGY", "×"]}
        />
      </div>

      {/* Row 2: Small Marquee */}
      <div className="border-t border-g1 py-4">
        <MarqueeStrip 
          direction="right" 
          size="sm" 
          items={["CONCEPT MARKETING", "·", "SEO", "·", "AEO", "·", "GEO", "·", "AISO", "·", "SOFTWARE DEV", "·", "APP DEVELOPMENT", "·", "BRAND POSITIONING", "·", "PERFORMANCE MAX", "·"]}
        />
      </div>
    </section>
  );
}
