'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCursorStore } from '@/store/useCursorStore';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Brands', href: '/brands' },
  { name: 'Achievements', href: '/achievements' },
  { name: 'Process', href: '/process' },
  { name: 'Manifesto', href: '/manifesto' },
  { name: 'Contact', href: '/contact' },
];

const LOGOS = [
  { src: '/logos/buff&bae-logo-light.svg', className: 'h-[30px] md:h-[40px]' },
  { src: '/logos/cue7ven-logo-light.svg', className: 'h-[30px] md:h-[40px]' },
  { src: '/logos/healthcityvistaar-logo-light.svg', className: 'h-[35px] md:h-[45px]' },
  { src: '/logos/physicswallah-logo-light.svg', className: 'h-[35px] md:h-[45px]' },
  { src: '/logos/carmell.webp', className: 'h-[18px] md:h-[26px]' },
  { src: '/logos/elevai.avif', className: 'h-[18px] md:h-[24px]' },
  { src: '/logos/artifactinteriors.png', className: 'h-[45px] md:h-[60px] scale-[1.4]' },
  { src: '/logos/bandhanam.png', className: 'h-[45px] md:h-[60px] scale-[1.4]' },
  { src: '/logos/igreenvolt.webp', className: 'h-[30px] md:h-[40px]' },
  { src: '/logos/tatahitachi.png', className: 'h-[30px] md:h-[40px]' },
  { src: '/logos/maison-rivina.svg', className: 'h-[40px] md:h-[50px] scale-[1.2]' },
];

export default function Footer() {
  const { setCursorType } = useCursorStore();

  return (
    <footer className="w-full bg-black relative border-t border-g1 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.02] pointer-events-none" />

      {/* Zone 1: Trust & Logos Marquee */}
      <div className="w-full border-b border-g1 overflow-hidden pt-12 md:pt-16 pb-8 md:pb-12 flex flex-col group">
        
        {/* Trust Text & CTA */}
        <div className="flex flex-col items-center justify-center gap-6 mb-12 px-6">
          <p className="font-body text-xs md:text-sm text-g3 tracking-widest uppercase text-center">
            Trusted by 200+ brands worldwide
          </p>
          <Link 
            href="/contact" 
            className="font-body text-xs text-white tracking-widest uppercase border border-g2 px-6 py-3 hover:bg-white hover:text-black transition-all"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            Book a Call
          </Link>
        </div>

        {/* Logos Marquee */}
        <div className="w-full flex">
          <div className="flex shrink-0 items-center animate-[marquee-left_25s_linear_infinite] will-change-transform group-hover:[animation-play-state:paused]">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center">
                {LOGOS.map((logo, idx) => (
                  <div key={idx} className="mx-10 md:mx-16 flex justify-center opacity-40 hover:opacity-100 transition-opacity">
                    <Image src={logo.src} alt={`Brand Logo ${idx}`} width={240} height={100} className={`object-contain w-auto brightness-0 invert transition-all ${logo.className}`} />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="flex shrink-0 items-center animate-[marquee-left_25s_linear_infinite] will-change-transform group-hover:[animation-play-state:paused]" aria-hidden="true">
            {[...Array(4)].map((_, i) => (
              <div key={`dup-${i}`} className="flex items-center">
                {LOGOS.map((logo, idx) => (
                  <div key={`dup-logo-${idx}`} className="mx-10 md:mx-16 flex justify-center opacity-40 hover:opacity-100 transition-opacity">
                    <Image src={logo.src} alt={`Brand Logo ${idx}`} width={240} height={100} className={`object-contain w-auto brightness-0 invert transition-all ${logo.className}`} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Zone 2: Main Footer */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          
          {/* Col 1 */}
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-5xl md:text-7xl text-white">MADDWORLD</h2>
            <p className="font-heading text-g4 text-sm tracking-[0.2em] uppercase">
              Where Ideas Win.
            </p>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-body text-xs text-g3 uppercase tracking-widest mb-2">Navigation</h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="font-body text-g4 hover:text-white transition-colors text-sm uppercase tracking-wider"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-body text-xs text-g3 uppercase tracking-widest mb-2">Contact</h3>
            <a 
              href="mailto:Development@madworldd.com"
              className="font-body text-g4 hover:text-white transition-colors text-sm"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              Development@madworldd.com
            </a>
            <a 
              href="mailto:Marketing@madworldd.com"
              className="font-body text-g4 hover:text-white transition-colors text-sm"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              Marketing@madworldd.com
            </a>
            <div className="flex gap-6 mt-4">
              <Link href="/" className="font-body text-g4 hover:text-white text-sm" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>Instagram</Link>
              <Link href="/" className="font-body text-g4 hover:text-white text-sm" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>LinkedIn</Link>
              <Link href="/" className="font-body text-g4 hover:text-white text-sm" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>Twitter</Link>
            </div>
          </div>

        </div>
      </div>

      {/* Zone 3: Bottom Bar */}
      <div className="border-t border-g1">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-g3 uppercase tracking-widest text-center md:text-left">
            © {new Date().getFullYear()} MADDWORLD. ALL RIGHTS RESERVED.
          </p>
          <p className="font-body text-xs text-g3 uppercase tracking-widest text-center md:text-right">
            WHERE IDEAS WIN
          </p>
        </div>
      </div>
    </footer>
  );
}
