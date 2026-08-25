'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { setCursorType } = useCursorStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 w-full transition-all duration-300",
          mobileMenuOpen ? "z-[300]" : "z-[100]",
          scrolled && !mobileMenuOpen ? "bg-black/90 backdrop-blur-sm border-b border-g1" : "bg-transparent border-transparent"
        )}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 h-20 md:h-24 flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/"
            className="z-[201] relative flex items-center"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image 
              src="/logos/maddworld-logo-light.svg" 
              alt="Maddworld" 
              width={140} 
              height={32} 
              className="w-28 md:w-36 h-auto"
              priority 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
              
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative font-body text-sm tracking-wider uppercase transition-colors duration-200",
                    isActive ? "text-white" : "text-g4 hover:text-white"
                  )}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-2 left-0 right-0 h-[2px] bg-white origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-[201]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            aria-label="Toggle menu"
          >
            <motion.div 
              className="w-8 h-[2px] bg-white rounded-full origin-center"
              animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div 
              className="w-8 h-[2px] bg-white rounded-full"
              animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div 
              className="w-8 h-[2px] bg-white rounded-full origin-center"
              animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </header>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[200] bg-black blueprint-grid flex flex-col pt-[120px] md:pt-[140px] pb-8 px-6 md:px-12 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((link, i) => (
                <div key={link.name} className="overflow-hidden">
                  <motion.div
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                  >
                    <Link
                      href={link.href}
                      className="font-display text-5xl md:text-7xl text-white block hover:text-g4 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                    <span className="font-body text-xs text-g3 uppercase tracking-widest mt-1 block">
                      Navigate to {link.name}
                    </span>
                  </motion.div>
                </div>
              ))}
            </nav>

            <motion.div 
              className="mt-auto mb-12 flex flex-col gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="h-[1px] w-full bg-g1" />
              <div className="flex justify-between items-center font-body text-sm text-g4">
                <a href="mailto:Development@madworldd.com" className="hover:text-white transition-colors">Development@madworldd.com</a>
                <div className="flex gap-4">
                  <a href="#" className="hover:text-white transition-colors">IG</a>
                  <a href="#" className="hover:text-white transition-colors">LI</a>
                  <a href="#" className="hover:text-white transition-colors">X</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
