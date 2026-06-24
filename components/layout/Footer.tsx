'use client';

import Link from 'next/link';
import { useCursorStore } from '@/store/useCursorStore';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
  { name: 'Achievements', href: '/achievements' },
  { name: 'Process', href: '/process' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Footer() {
  const { setCursorType } = useCursorStore();

  return (
    <footer className="w-full bg-black relative border-t border-g1 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.02] pointer-events-none" />

      {/* Zone 1: Marquee */}
      <div className="w-full border-b border-g1 overflow-hidden py-4">
        <div className="flex whitespace-nowrap animate-[marquee-left_20s_linear_infinite] will-change-transform">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="font-display text-4xl md:text-6xl text-g2 mx-4 whitespace-nowrap">
              MADDWORLD <span className="mx-4 text-g3">·</span> WHERE IDEAS WIN <span className="mx-4 text-g3">·</span>
            </span>
          ))}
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
              href="mailto:hello@maddworld.in"
              className="font-body text-g4 hover:text-white transition-colors text-sm"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              hello@maddworld.in
            </a>
            <div className="flex gap-6 mt-4">
              <a href="#" className="font-body text-g4 hover:text-white text-sm" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>Instagram</a>
              <a href="#" className="font-body text-g4 hover:text-white text-sm" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>LinkedIn</a>
              <a href="#" className="font-body text-g4 hover:text-white text-sm" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>Twitter</a>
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
