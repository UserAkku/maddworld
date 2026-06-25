'use client';

import CounterNumber from '@/components/ui/CounterNumber';

const ACHIEVEMENTS_STATS = [
  { target: 150, suffix: '+', label: 'Projects Delivered' },
  { target: 87, suffix: '%', label: 'Client Retention' },
  { target: 12, suffix: '', label: 'Services Mastered' },
  { target: 2, suffix: '+', label: 'Years Strong' },
];

export default function StatsStrip() {
  return (
    <section className="w-full bg-black border-b border-g1">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {ACHIEVEMENTS_STATS.map((stat, index) => (
            <CounterNumber
              key={index}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
