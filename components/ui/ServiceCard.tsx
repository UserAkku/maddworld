import { Camera, PenTool, Video } from 'lucide-react';
import type { Service } from '@/types';

const icons = { video: Video, graphics: PenTool, photography: Camera };

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.category];
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-bg-secondary p-8 transition-colors duration-200 hover:border-text-primary">
      <span className="absolute bottom-0 left-0 top-0 w-[3px] origin-top scale-y-0 bg-accent transition-transform duration-200 group-hover:scale-y-100" />
      <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
      <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.04em]">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        {service.description}
      </p>
      <div className="mt-6 border-t border-border pt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-secondary">
          Includes
        </p>
        <ul
          className="mt-3 flex flex-wrap gap-2"
          aria-label={`${service.title} inclusions`}
        >
          {service.items.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
