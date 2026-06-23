import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ThemeLogo } from '@/components/ui/ThemeLogo';

const services = [
  'Video Editing',
  'Motion Graphics',
  'Graphic Design',
  'Photography',
  'UGC Content',
  'Brand Identity',
];
const company = [
  { label: 'Home', href: '#hero' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <ThemeLogo />
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">
            Where ideas win
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-text-secondary">
            A creative studio crafting video, design, and content that makes brands
            unforgettable.
          </p>
          <p className="mt-5 font-mono text-xs text-text-secondary">Est. 2022</p>
        </div>
        <FooterList
          heading="Services"
          items={services.map((label) => ({ label, href: '#services' }))}
        />
        <FooterList heading="Company" items={company} />
        <div>
          <p className="font-display font-bold">Get In Touch</p>
          <a
            href="mailto:hello@maddworld.in"
            className="mt-5 block text-sm text-text-secondary transition hover:text-text-primary"
          >
            hello@maddworld.in
          </a>
          <a
            href="tel:+910000000000"
            className="mt-3 block text-sm text-text-secondary transition hover:text-text-primary"
          >
            +91 00000 00000
          </a>
          <Link
            href="#contact"
            className="mt-7 inline-flex items-center gap-1 text-sm font-medium underline decoration-border underline-offset-4 transition hover:decoration-text-primary"
          >
            Start a Project <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="container-page flex flex-col gap-3 border-t border-border py-6 font-mono text-[10px] text-text-secondary sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Maddworld. All rights reserved.</p>
        <p>Designed &amp; built with ♥</p>
      </div>
    </footer>
  );
}

function FooterList({
  heading,
  items,
}: {
  heading: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="font-display font-bold">{heading}</p>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-sm text-text-secondary transition hover:text-text-primary"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
