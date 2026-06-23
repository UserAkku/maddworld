import { services } from '@/data/services';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ServiceCard } from '@/components/ui/ServiceCard';

const groups = [
  { label: 'Video & Motion', ids: ['video-editing', 'motion'] },
  {
    label: 'Creative Design',
    ids: ['social-design', 'advertising', 'identity', 'print'],
  },
  { label: 'Production', ids: ['product-photo', 'brand-photo', 'ugc'] },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-16 md:py-24">
      <div className="container-page">
        <Reveal>
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="mt-5 max-w-2xl whitespace-pre-line font-display text-4xl font-extrabold leading-[0.92] tracking-[-0.065em] sm:text-5xl">
            Creative Services{`\n`}That Deliver Results
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-text-secondary">
            Everything your brand needs to look sharp, tell stories, and grow - under
            one roof.
          </p>
        </Reveal>
        <div className="mt-14 space-y-16">
          {groups.map((group) => (
            <Reveal key={group.label}>
              <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
                {group.label}
              </p>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {services
                  .filter((service) => group.ids.includes(service.id))
                  .map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 text-center">
          <p className="text-lg text-text-secondary">
            Have something in mind? Let&apos;s talk.
          </p>
          <Button href="#contact" className="mt-5">
            Start a Project
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
