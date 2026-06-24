'use client';

import { STATS } from '@/lib/constants';
import CounterNumber from '@/components/ui/CounterNumber';

export default function StatsSection() {
  return (
    <section className="w-full bg-black border-b border-g1">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32 lg:py-48">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {STATS.map((stat, index) => (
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
