import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';

const milestones = [
  [
    '2022',
    'The Beginning',
    'Founded Maddworld with a vision to redefine creative output for Indian brands.',
  ],
  [
    '2023',
    'Growing Portfolio',
    'Expanded into motion graphics and product photography. Worked with 20+ brands.',
  ],
  [
    '2024',
    'Scaling Up',
    'Launched full UGC & shoot production service. Delivered 100+ pieces of content.',
  ],
  [
    '2025',
    'Building Stronger',
    'Deepened niche expertise across edtech, finance, and lifestyle verticals.',
  ],
];
const stats = [
  ['2022', 'Year Founded'],
  ['200+', 'Projects Completed'],
  ['100+', 'Brands Worked With'],
  ['3', 'Core Service Pillars'],
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16 md:py-24">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionLabel>Who We Are</SectionLabel>
            <h2 className="mt-5 whitespace-pre-line font-display text-4xl font-extrabold leading-[0.92] tracking-[-0.065em] sm:text-5xl">
              Creative Minds,{`\n`}Real Results.
            </h2>
            <div className="mt-8 max-w-2xl space-y-5 leading-loose text-text-secondary">
              <p>
                Maddworld is a full-service creative agency born in 2022 with one
                mission - to make brands impossible to ignore. We combine sharp visual
                storytelling with strategic creative thinking to build content that
                doesn&apos;t just look good, but actually works.
              </p>
              <p>
                From scroll-stopping reels to brand identities that stick, we handle
                every part of the creative process in-house. Our team of editors,
                designers, and content strategists work as a unified force - so your
                brand&apos;s voice stays consistent across every frame and pixel.
              </p>
            </div>
            <ol className="mt-10 space-y-7 border-l-2 border-border pl-6">
              {milestones.map(([year, title, body]) => (
                <li key={year}>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-text-secondary">
                    {year}
                  </p>
                  <h3 className="mt-1 font-display font-bold tracking-[-0.03em]">
                    {title}
                  </h3>
                  <p className="mt-1 max-w-lg text-sm leading-relaxed text-text-secondary">
                    {body}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="min-h-[380px]">
            <div className="relative mx-auto h-[370px] max-w-md">
              <MetricCard
                className="left-[4%] top-[15%] rotate-[-9deg] bg-bg-secondary"
                metric="SINCE"
                value="2022"
              />
              <MetricCard
                className="right-[1%] top-[26%] rotate-[7deg] bg-bg-tertiary [animation-delay:500ms]"
                metric="PROJECTS"
                value="50+"
              />
              <MetricCard
                className="bottom-[5%] left-[18%] rotate-[-2deg] bg-bg-primary [animation-delay:900ms]"
                metric="BRANDS"
                value="20+"
              />
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-12 text-center md:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label}>
              <p className="font-display text-4xl font-extrabold tracking-[-0.07em] sm:text-5xl">
                {value}
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                {label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function MetricCard({
  metric,
  value,
  className,
}: {
  metric: string;
  value: string;
  className: string;
}) {
  return (
    <div
      className={`absolute grid h-36 md:h-48 w-44 md:w-64 content-between rounded-2xl border border-border p-5 md:p-6 shadow-xl animate-bob ${className}`}
    >
      <p className="font-mono text-[10px] tracking-[0.16em] text-text-secondary">
        {metric}
      </p>
      <p className="font-display text-5xl md:text-6xl font-extrabold tracking-[-0.1em]">{value}</p>
    </div>
  );
}
